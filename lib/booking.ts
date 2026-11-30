// Cal.com booking for the portfolio chat (server only).
// Availability and booking use Cal.com's public API v2 — no key is needed for a public event type.
// If Cal.com ever requires one, set CAL_API_KEY in .env.local and it is sent automatically.

const CAL = "https://api.cal.com/v2";
export const CAL_USERNAME = "meetshahryarminhas";
export const CAL_EVENT = "designdiscussion";
export const CAL_LINK = `https://cal.com/${CAL_USERNAME}/${CAL_EVENT}`;
export const OWNER_TZ = "Asia/Karachi";

function headers(version: string): HeadersInit {
  const h: Record<string, string> = { "cal-api-version": version, "Content-Type": "application/json" };
  if (process.env.CAL_API_KEY) h.Authorization = `Bearer ${process.env.CAL_API_KEY}`;
  return h;
}

export function safeTimeZone(tz: unknown): string {
  if (typeof tz !== "string" || !tz) return OWNER_TZ;
  try {
    new Intl.DateTimeFormat("en", { timeZone: tz });
    return tz;
  } catch {
    return OWNER_TZ;
  }
}

/** YYYY-MM-DD for a moment in a time zone */
export function dateIn(tz: string, d = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

const addDays = (ymd: string, n: number) => {
  const d = new Date(`${ymd}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
};

export function label(iso: string, tz: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: tz,
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso));
}

type Slot = { start: string; time: string; label: string };

/** 24h "HH:MM" of a moment in a time zone */
const hhmm = (iso: string, tz: string) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(iso));

/** Day name for a YYYY-MM-DD, e.g. "Sunday 6 Dec" */
export const dayName = (ymd: string) =>
  new Intl.DateTimeFormat("en-US", { timeZone: "UTC", weekday: "long", day: "numeric", month: "short" }).format(
    new Date(`${ymd}T12:00:00Z`)
  );

/** Prefer slots between 8 AM and 9 PM for the visitor; fall back to all if none */
function sociable(list: Slot[], tz: string) {
  const hour = (iso: string) =>
    Number(new Intl.DateTimeFormat("en-US", { timeZone: tz, hour: "numeric", hourCycle: "h23" }).format(new Date(iso)));
  const nice = list.filter((s) => hour(s.start) >= 8 && hour(s.start) < 21);
  return nice.length ? nice : list;
}

/** Next N days as "Weekday D Mon = YYYY-MM-DD" lines so the model never miscounts dates */
export function calendarLines(tz: string, days = 21) {
  const today = dateIn(tz);
  return Array.from({ length: days }, (_, i) => {
    const d = addDays(today, i);
    return `${dayName(d)} = ${d}${i === 0 ? " (today)" : i === 1 ? " (tomorrow)" : ""}`;
  }).join("\n");
}

/** Free 30-minute slots between two dates (inclusive), in the visitor's time zone */
async function slots(from: string, to: string, tz: string): Promise<Record<string, Slot[]>> {
  const url = `${CAL}/slots?eventTypeSlug=${CAL_EVENT}&username=${CAL_USERNAME}&start=${from}&end=${to}&timeZone=${encodeURIComponent(tz)}`;
  const res = await fetch(url, { headers: headers("2024-09-04"), cache: "no-store" });
  if (!res.ok) throw new Error(`Cal.com slots ${res.status}`);
  const json = (await res.json()) as { data?: Record<string, { start: string }[]> };
  const now = Date.now() + 30 * 60_000; // nothing that starts in the next 30 minutes
  const out: Record<string, Slot[]> = {};
  for (const [day, list] of Object.entries(json.data ?? {})) {
    const free = list.filter((s) => new Date(s.start).getTime() > now).map((s) => ({ start: s.start, time: hhmm(s.start, tz), label: label(s.start, tz) }));
    if (free.length) out[day] = free;
  }
  return out;
}

const isYmd = (s: unknown): s is string => typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s);

/** Tool: free times on one day (falls back to the next free day if it's full) */
export async function checkAvailability(date: unknown, tz: string) {
  const today = dateIn(tz);
  if (!isYmd(date)) return { error: "Date must be YYYY-MM-DD." };
  if (date < today) return { error: `That date is in the past. Today is ${today}.` };
  const day = sociable((await slots(date, date, tz))[date] ?? [], tz);
  if (day.length) return { date, day: dayName(date), timeZone: tz, available: day };
  const next = await findNextAvailable(addDays(date, 1), tz);
  return { date, day: dayName(date), timeZone: tz, available: [], note: `No free times on ${dayName(date)}.`, nextAvailable: next };
}

/** Tool: the nearest day with free times, from a date onwards (looks 3 weeks ahead) */
export async function findNextAvailable(after: unknown, tz: string) {
  const from = isYmd(after) && after > dateIn(tz) ? after : dateIn(tz);
  const all = await slots(from, addDays(from, 21), tz);
  const day = Object.keys(all).sort()[0];
  if (!day) return { timeZone: tz, available: [], note: "Nothing free in the next 3 weeks." };
  return { date: day, day: dayName(day), timeZone: tz, available: sociable(all[day], tz).slice(0, 10) };
}

/* ── Booking ──────────────────────────────────────────────────── */
const bookingsByIp = new Map<string, number[]>();
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function bookMeeting(
  args: { date?: unknown; time?: unknown; name?: unknown; email?: unknown; topic?: unknown },
  tz: string,
  ip: string
) {
  const name = typeof args.name === "string" ? args.name.trim().slice(0, 80) : "";
  const email = typeof args.email === "string" ? args.email.trim().slice(0, 120) : "";
  const topic = typeof args.topic === "string" ? args.topic.trim().slice(0, 500) : "";
  const time = typeof args.time === "string" ? args.time.trim().padStart(5, "0") : "";
  if (name.length < 2) return { error: "Need the visitor's name." };
  if (!EMAIL.test(email)) return { error: "That email doesn't look valid. Ask for it again." };
  if (!isYmd(args.date) || !/^\d{2}:\d{2}$/.test(time)) {
    return { error: "Need the date as YYYY-MM-DD and the time as 24-hour HH:MM from the available list." };
  }
  const ymd = args.date;

  // At most 2 bookings per visitor per day
  const dayAgo = Date.now() - 24 * 3600_000;
  const recent = (bookingsByIp.get(ip) ?? []).filter((t) => t > dayAgo);
  if (recent.length >= 2) return { error: `Booking limit reached. Share the booking link instead: ${CAL_LINK}` };

  // Resolve the visitor's local date + time to the real Cal.com slot, and check it's still free
  const free = (await slots(ymd, ymd, tz))[ymd] ?? [];
  const slot = free.find((s) => s.time === time);
  if (!slot) return { error: `${time} on ${dayName(ymd)} isn't free.`, available: sociable(free, tz).slice(0, 8) };
  const when = new Date(slot.start);

  const res = await fetch(`${CAL}/bookings`, {
    method: "POST",
    headers: headers("2024-08-13"),
    body: JSON.stringify({
      start: when.toISOString(),
      eventTypeSlug: CAL_EVENT,
      username: CAL_USERNAME,
      attendee: { name, email, timeZone: tz, language: "en" },
      bookingFieldsResponses: topic ? { notes: topic } : undefined,
      metadata: { source: "portfolio-chat" },
    }),
  });
  const json = (await res.json().catch(() => ({}))) as { status?: string; data?: { uid?: string }; error?: { message?: string } };
  if (!res.ok || json.status !== "success") {
    console.error("Cal.com booking failed", res.status, json.error?.message);
    return { error: `Booking didn't go through. Share the booking link instead: ${CAL_LINK}` };
  }
  bookingsByIp.set(ip, [...recent, Date.now()]);
  console.log(`Cal.com booking created: ${json.data?.uid} at ${when.toISOString()}`);
  return { booked: true, when: label(when.toISOString(), tz), timeZone: tz, name, email, uid: json.data?.uid };
}
