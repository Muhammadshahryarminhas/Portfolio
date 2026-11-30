"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/content";
import { FOLLOWUP_MARKER, faqSuggestions, followUpPool } from "@/lib/knowledge/chat/data";
import { sleepyLine } from "@/lib/knowledge/chat/personality";

const visitorTz = () => Intl.DateTimeFormat().resolvedOptions().timeZone;

type Msg = { role: "user" | "assistant"; content: string };

const norm = (q: string) => q.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim();

/** Split a streamed reply into the visible answer and the follow-up questions after the marker */
function splitReply(raw: string) {
  const at = raw.indexOf(FOLLOWUP_MARKER);
  if (at === -1) {
    // Hide a marker that is still arriving ("[", "[[NE"…)
    const partial = raw.lastIndexOf("[");
    const visible = partial !== -1 && FOLLOWUP_MARKER.startsWith(raw.slice(partial)) ? raw.slice(0, partial) : raw;
    return { answer: visible.trimEnd(), next: [] as string[] };
  }
  const next = raw
    .slice(at + FOLLOWUP_MARKER.length)
    .split("|")
    .map((q) => q.trim().replace(/^[-•\d.\s]+/, ""))
    .filter((q) => q.length > 3 && q.length < 90);
  return { answer: raw.slice(0, at).trimEnd(), next };
}

export default function Chat({ onStart }: { onStart?: () => void }) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [chips, setChips] = useState<string[]>([...faqSuggestions]);
  const thread = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const started = messages.length > 0;

  useEffect(() => {
    thread.current?.scrollTo({ top: thread.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const setLast = (content: string) =>
    setMessages((m) => [...m.slice(0, -1), { role: "assistant", content }]);

  /** Fresh suggestions: the AI's follow-ups first, topped up from the backup pool, never ones already asked */
  function pickNext(next: string[], history: Msg[]) {
    const asked = new Set(history.filter((m) => m.role === "user").map((m) => norm(m.content)));
    const out: string[] = [];
    for (const q of [...next, ...followUpPool]) {
      const k = norm(q);
      if (!asked.has(k) && !out.some((o) => norm(o) === k)) out.push(q);
      if (out.length === 3) break;
    }
    return out;
  }

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    if (!started) onStart?.();
    const history: Msg[] = [...messages, { role: "user", content: q }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, timeZone: visitorTz() }),
      });
      if (!res.ok || !res.body) throw new Error(String(res.status));
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let raw = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        raw += decoder.decode(value, { stream: true });
        setLast(splitReply(raw).answer);
      }
      const { answer, next } = splitReply(raw);
      if (!answer) setLast(sleepyLine(visitorTz()));
      setChips(pickNext(next, history));
    } catch {
      setLast(sleepyLine(visitorTz()));
      setChips(pickNext([], history));
    } finally {
      setBusy(false);
      inputRef.current?.focus({ preventScroll: true });
    }
  }

  return (
    <div className={`chat ${started ? "is-started" : ""}`}>
      {started && (
        <div className="chat-thread" ref={thread} data-lenis-prevent aria-live="polite">
          {messages.map((m, i) => (
            <div key={i} className={`msg msg--${m.role}`}>
              <span className="msg-who">{m.role === "user" ? "You" : site.first}</span>
              <p>
                {m.content || (
                  <span className="typing" aria-label="Typing">
                    <i />
                    <i />
                    <i />
                  </span>
                )}
              </p>
            </div>
          ))}
        </div>
      )}

      <form
        className="chat-form"
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        <input
          ref={inputRef}
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={started ? "Ask a follow-up…" : "Ask anything…"}
          aria-label="Ask me anything"
          maxLength={500}
          autoComplete="off"
        />
        <button className="chat-send" type="submit" disabled={busy || !input.trim()} data-cursor="Send" aria-label="Send">
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </button>
      </form>

      {chips.length > 0 && (
        <div className={`chat-chips ${busy ? "is-busy" : ""}`} aria-label="Suggested questions">
          {chips.map((s) => (
            <button key={s} type="button" onClick={() => ask(s)} disabled={busy}>
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
