import { GoogleGenerativeAI, SchemaType, type FunctionDeclaration, type Part } from "@google/generative-ai";
import { chatSystemPrompt } from "@/lib/knowledge/chat/prompt";
import { findFaqMatch } from "@/lib/knowledge/chat/data";
import { personalityRules, sleepyLine } from "@/lib/knowledge/chat/personality";
import { isPricingOpen, pricingOpensLabel } from "@/lib/pricing-time";

// While the /pricing page is locked, the chat shouldn't send people there
const pricingNote = () =>
  isPricingOpen()
    ? ""
    : `\n\n# Pricing page\nThe /pricing page opens on ${pricingOpensLabel()}. Until then don't link to it. If someone asks about cost, give a short summary of the plans here and offer a free 30-minute call.`;
import { CAL_LINK, bookMeeting, calendarLines, checkAvailability, findNextAvailable, safeTimeZone } from "@/lib/booking";

export const runtime = "nodejs";

// Knowledge lives in lib/knowledge/* (projects, experience, LinkedIn, reviews, pricing, FAQ).
// Meeting booking lives in lib/booking.ts (Cal.com).
const MODEL = "gemini-3.1-flash-lite";
const MAX_MESSAGE_LENGTH = 500;
const MAX_HISTORY = 16;
const MAX_TOOL_ROUNDS = 4;

type ChatMessage = { role: "user" | "assistant"; content: string };

/* ── Tiny in-memory rate limit (per server instance) ─────────── */
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 40;
}

// AI unavailable: answer from the FAQ if it matches, otherwise a playful "boss is asleep" line
const offline = (q: string, tz: string) => findFaqMatch(q)?.answer ?? sleepyLine(tz);
const text = (body: string, status = 200) =>
  new Response(body, { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });

/* ── Booking tools the model can call ─────────────────────────── */
const tools: FunctionDeclaration[] = [
  {
    name: "check_availability",
    description:
      "Get Shahryar's free 30-minute meeting times on one specific date, in the visitor's time zone. If that day is full it also returns the next free day.",
    parameters: {
      type: SchemaType.OBJECT,
      properties: { date: { type: SchemaType.STRING, description: "The date as YYYY-MM-DD" } },
      required: ["date"],
    },
  },
  {
    name: "find_next_available",
    description:
      "Find the nearest day with free meeting times. Use when the visitor says any time works, asks for the earliest slot, or doesn't name a date.",
    parameters: {
      type: SchemaType.OBJECT,
      properties: {
        after_date: { type: SchemaType.STRING, description: "Optional YYYY-MM-DD to search from. Leave empty for today." },
      },
    },
  },
  {
    name: "book_meeting",
    description:
      "Book the meeting. Only call after the visitor picked a time from the available list, gave their name and email, and clearly confirmed.",
    parameters: {
      type: SchemaType.OBJECT,
      properties: {
        date: { type: SchemaType.STRING, description: "Date of the chosen slot as YYYY-MM-DD" },
        time: { type: SchemaType.STRING, description: "The 'time' value of the chosen slot (24-hour HH:MM, visitor's time zone)" },
        name: { type: SchemaType.STRING, description: "Visitor's full name" },
        email: { type: SchemaType.STRING, description: "Visitor's email" },
        topic: { type: SchemaType.STRING, description: "What they want to discuss" },
      },
      required: ["date", "time", "name", "email"],
    },
  },
];

async function runTool(name: string, args: Record<string, unknown>, tz: string, ip: string) {
  try {
    if (name === "check_availability") return await checkAvailability(args.date, tz);
    if (name === "find_next_available") return await findNextAvailable(args.after_date, tz);
    if (name === "book_meeting") return await bookMeeting(args, tz, ip);
    return { error: `Unknown tool ${name}` };
  } catch (e) {
    console.error("Chat tool failed", name, e instanceof Error ? e.message : e);
    return { error: `The calendar isn't responding right now. Share the booking link instead: ${CAL_LINK}` };
  }
}

function bookingContext(tz: string) {
  return `

# Booking a meeting (live calendar)
The visitor's time zone is ${tz}. Use this calendar to turn day names into dates, never count days yourself:
${calendarLines(tz)}
Every time you mention is in their time zone, and you can say so once.
The meeting is a free 30-minute "Design Discussion" call with me on Cal.com.
How to book:
- When someone wants to book, meet, schedule or have a call, ask which day suits them. Don't ask for their name or email yet.
- When they name a day ("Thursday", "tomorrow", "next Monday", a date), work out the exact YYYY-MM-DD from today and call check_availability.
- If they say any time works, ask for the earliest or soonest, or say they don't mind, ALWAYS call find_next_available (even if you already offered other days) and offer the nearest times it returns.
- Always check the calendar again with a tool for each new day or request. Never reuse times from earlier messages without checking.
- Never make up times. Only offer times returned by the tools. Offer at most 4 to 6 times in one message, spread across the day.
- If the day they asked for is full, say so and offer the next free day from the tool result.
- Once they pick a time, ask for their name, email and what they'd like to discuss, in one short message.
- Before booking, repeat the day, time, name and email in one sentence and ask them to confirm.
- Only after a clear yes, call book_meeting with the slot's date and its 24-hour time value (e.g. 14:30).
- After a successful booking, tell them it's confirmed and that a calendar invite is on its way to their email.
- If something fails, apologise briefly and share ${CAL_LINK}.
- Times like 2:30 PM are fine to write even though you normally avoid colons. List times naturally ("10 AM, 12:30 PM or 3 PM"), never with | symbols.
- Name the weekday and date with the times so there's no confusion, for example "Wednesday 2 Dec".
- While booking, the ${"[[NEXT]]"} suggestions should be quick replies the visitor might send next, such as times you offered ("2:30 PM"), "Any time works", "Another day" or "Yes, book it".`;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return text("You're asking a lot quickly, give me a minute and try again.");

  let history: ChatMessage[];
  let tz: string;
  try {
    const body = await req.json();
    tz = safeTimeZone(body?.timeZone);
    history = (Array.isArray(body?.messages) ? body.messages : [])
      .filter(
        (m: Partial<ChatMessage>) =>
          (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim()
      )
      .map((m: ChatMessage) => ({ role: m.role, content: m.content.slice(0, MAX_MESSAGE_LENGTH) }));
  } catch {
    return text("Bad request", 400);
  }

  const last = history.pop();
  if (!last || last.role !== "user") return text("Bad request", 400);
  const past = history.slice(-MAX_HISTORY);
  while (past.length && past[0].role !== "user") past.shift(); // Gemini history must start with a user turn

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return text(offline(last.content, tz));

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      let sent = false;
      const write = (t: string) => {
        if (!t) return;
        controller.enqueue(encoder.encode(t));
        sent = true;
      };
      try {
        const model = new GoogleGenerativeAI(apiKey).getGenerativeModel({
          model: MODEL,
          systemInstruction: chatSystemPrompt + personalityRules(tz, last.content) + bookingContext(tz) + pricingNote(),
          tools: [{ functionDeclarations: tools }],
        });
        const chat = model.startChat({
          history: past.map((m) => ({ role: m.role === "user" ? "user" : "model", parts: [{ text: m.content }] })),
        });

        // Gemini's free tier sometimes returns 503 "high demand" — retry once before falling back
        const send = async (msg: string | Part[]) => {
          try {
            return await chat.sendMessageStream(msg);
          } catch (first) {
            if (!/503|overloaded|high demand/i.test(String(first))) throw first;
            await new Promise((r) => setTimeout(r, 900));
            return await chat.sendMessageStream(msg);
          }
        };

        let message: string | Part[] = last.content;
        for (let round = 0; round <= MAX_TOOL_ROUNDS; round++) {
          const result = await send(message);
          for await (const chunk of result.stream) {
            const hasText = chunk.candidates?.[0]?.content?.parts?.some((p) => typeof p.text === "string");
            if (hasText) write(chunk.text());
          }
          const calls = (await result.response).functionCalls();
          if (!calls?.length) break;
          // Run the calendar tools, then let the model answer with the results
          const responses: Part[] = [];
          for (const call of calls) {
            const output = await runTool(call.name, (call.args ?? {}) as Record<string, unknown>, tz, ip);
            responses.push({ functionResponse: { name: call.name, response: output as object } });
          }
          message = responses;
        }
        if (!sent) write(offline(last.content, tz));
      } catch (error) {
        console.error("Chat: Gemini request failed", error instanceof Error ? error.message : error);
        if (!sent) write(offline(last.content, tz));
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
