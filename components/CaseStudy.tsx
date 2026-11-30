"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { site } from "@/lib/content";
import { imageSize } from "@/lib/case-study-sizes";
import type {
  CaseStudy as Study,
  CaseStudyBlock,
  CaseStudyCompare,
  CaseStudyImage,
  CaseStudyPoll,
  CaseStudySection,
  CaseStudyStrip,
} from "@/lib/case-studies";
import Cursor from "./Cursor";

gsap.registerPlugin(ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, "0");

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** First letter in italic serif, like the hero and menu */
function Cap({ text }: { text: string }) {
  return (
    <>
      <span className="cap">{text.charAt(0)}</span>
      {text.slice(1)}
    </>
  );
}

/** Numbers like "35%" count up when they scroll into view */
function WithCounts({ text }: { text: string }) {
  const parts = text.split(/(\d+(?:\.\d+)?%?\+?)/);
  return (
    <>
      {parts.map((p, i) =>
        /^\d/.test(p) ? (
          <span key={i} className="cs-count" data-count={parseFloat(p)} data-suffix={p.replace(/^[\d.]+/, "")}>
            {p}
          </span>
        ) : (
          p
        )
      )}
    </>
  );
}

/* ── Images ─────────────────────────────────────────────────── */
type ZoomFn = (img: { src: string; alt: string }) => void;

function Figure({ img, onZoom, className = "", sizes }: { img: CaseStudyImage; onZoom: ZoomFn; className?: string; sizes: string }) {
  if (!img.src) return null;
  const [w, h] = imageSize[img.src] ?? [1600, 1000];
  return (
    <figure className={`cs-figure ${className}`} data-reveal-img>
      <button
        type="button"
        className="cs-figure-btn"
        onClick={() => onZoom({ src: img.src!, alt: img.alt })}
        data-cursor="Zoom"
        aria-label={`Enlarge: ${img.alt}`}
      >
        <Image src={img.src} alt={img.alt} width={w} height={h} sizes={sizes} />
      </button>
      <figcaption>{img.alt}</figcaption>
    </figure>
  );
}

/* ── Before / after slider ─────────────────────────────────── */
function Compare({ data }: { data: CaseStudyCompare }) {
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const [w, h] = imageSize[data.after.src] ?? [1600, 1000];

  const setFromX = (clientX: number) => {
    const r = box.current!.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  // A little "peek" the first time it scrolls into view, so people know it moves
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const o = { v: 50 };
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top 70%",
      once: true,
      onEnter: () =>
        gsap
          .timeline({ onUpdate: () => !dragging.current && setPos(o.v) })
          .to(o, { v: 22, duration: 0.9, ease: "power3.inOut" })
          .to(o, { v: 78, duration: 1.1, ease: "power3.inOut" })
          .to(o, { v: 50, duration: 0.9, ease: "power3.inOut" }),
    });
    return () => st.kill();
  }, []);

  return (
    <div className="cs-compare" data-reveal-img>
      <div
        ref={box}
        className="cs-compare-box"
        style={{ aspectRatio: `${w} / ${h}`, "--pos": `${pos}%` } as React.CSSProperties}
        data-cursor="Drag"
        onPointerDown={(e) => {
          dragging.current = true;
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          setFromX(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && setFromX(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        <Image src={data.before.src} alt={data.before.alt} fill sizes="(max-width: 899px) 100vw, 60vw" />
        <div className="cs-compare-after">
          <Image src={data.after.src} alt={data.after.alt} fill sizes="(max-width: 899px) 100vw, 60vw" />
        </div>
        <span className="cs-compare-label is-before">{data.before.label}</span>
        <span className="cs-compare-label is-after">{data.after.label}</span>
        <div className="cs-compare-handle" aria-hidden="true">
          <span>
            <Arrow className="flip" />
            <Arrow />
          </span>
        </div>
        <input
          className="cs-compare-range"
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Compare ${data.before.label} and ${data.after.label}`}
        />
      </div>
      {data.caption && <p className="cs-caption">{data.caption}</p>}
    </div>
  );
}

/* ── Sideways strip of phone screens ───────────────────────── */
function Strip({ data, onZoom }: { data: CaseStudyStrip; onZoom: ZoomFn }) {
  return (
    <div className="cs-strip" data-strip>
      {data.title && (
        <p className="cs-strip-title meta">
          {data.title} <span>· {pad(data.images.length)} screens</span>
        </p>
      )}
      <div className="cs-strip-track" data-strip-track data-lenis-prevent-touch>
        {data.images.map((img, i) => {
          const [w, h] = imageSize[img.src] ?? [428, 926];
          return (
            <figure key={img.src} className="cs-screen" style={{ "--i": i } as React.CSSProperties}>
              <button
                type="button"
                className="cs-figure-btn"
                onClick={() => onZoom(img)}
                data-cursor="Zoom"
                aria-label={`Enlarge: ${img.alt}`}
              >
                <Image src={img.src} alt={img.alt} width={w} height={h} sizes="(max-width: 899px) 62vw, 22vw" />
              </button>
              <figcaption>
                <span>{pad(i + 1)}</span> {img.alt}
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}

/* ── Project timeline: bars grow to each phase's length ─────── */
function Timeline({ phases }: { phases: { label: string; weeks: number }[] }) {
  const total = phases.reduce((a, p) => a + p.weeks, 0);
  let start = 0;
  return (
    <div className="cs-timeline" data-timeline>
      {phases.map((p) => {
        const row = (
          <div key={p.label} className="cs-tl-row">
            <span className="cs-tl-label">{p.label}</span>
            <span className="cs-tl-track">
              <span
                className="cs-tl-bar"
                style={{ left: `${(start / total) * 100}%`, width: `${(p.weeks / total) * 100}%` } as React.CSSProperties}
              >
                {p.weeks} {p.weeks === 1 ? "week" : "weeks"}
              </span>
            </span>
          </div>
        );
        start += p.weeks * 0.8; // phases overlap a little
        return row;
      })}
    </div>
  );
}

/* ── Survey chart: pick a question, the bars animate ───────── */
function Poll({ poll }: { poll: CaseStudyPoll }) {
  const [q, setQ] = useState(0);
  const [shown, setShown] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const st = ScrollTrigger.create({ trigger: box.current, start: "top 80%", once: true, onEnter: () => setShown(true) });
    return () => st.kill();
  }, []);
  const current = poll.questions[q];
  const max = Math.max(...current.answers.map((a) => a.value));
  return (
    <div className={`cs-poll ${shown ? "is-shown" : ""}`} ref={box} data-reveal>
      <div className="cs-poll-tabs" role="tablist" aria-label="Survey questions">
        {poll.questions.map((item, i) => (
          <button
            key={item.q}
            type="button"
            role="tab"
            aria-selected={i === q}
            className={i === q ? "is-active" : ""}
            onClick={() => setQ(i)}
          >
            {pad(i + 1)}
          </button>
        ))}
      </div>
      <p className="cs-poll-q" key={`q-${q}`}>
        {current.q}
      </p>
      <ul className="cs-poll-bars" key={`a-${q}`}>
        {current.answers.map((a, i) => (
          <li key={a.label} className={a.value === max ? "is-top" : ""} style={{ "--v": a.value, "--i": i } as React.CSSProperties}>
            <span className="cs-poll-label">{a.label}</span>
            <span className="cs-poll-track">
              <span className="cs-poll-fill" />
            </span>
            <span className="cs-poll-val">{a.value}%</span>
          </li>
        ))}
      </ul>
      {poll.note && <p className="cs-caption">{poll.note}</p>}
    </div>
  );
}

/* ── Colour swatches: click to copy ────────────────────────── */
function Palette({ colors }: { colors: { name: string; hex: string }[] }) {
  const [copied, setCopied] = useState("");
  return (
    <div className="cs-palette" data-reveal>
      {colors.map((c) => (
        <button
          key={c.hex}
          type="button"
          className="cs-swatch"
          data-cursor="Copy"
          onClick={() => {
            navigator.clipboard?.writeText(c.hex).catch(() => {});
            setCopied(c.hex);
            window.setTimeout(() => setCopied((v) => (v === c.hex ? "" : v)), 1400);
          }}
          aria-label={`Copy ${c.name} ${c.hex}`}
        >
          <span className="cs-swatch-chip" style={{ background: c.hex }} />
          <span className="cs-swatch-name">{c.name}</span>
          <span className="cs-swatch-hex">{copied === c.hex ? "Copied" : c.hex}</span>
        </button>
      ))}
    </div>
  );
}

/* ── Content pieces ────────────────────────────────────────── */
function Paragraphs({ body, lead = false }: { body?: string[]; lead?: boolean }) {
  if (!body?.length) return null;
  return (
    <div className="cs-body">
      {body.map((p, i) => (
        <p key={i} className={lead && i === 0 ? "cs-lead" : ""} data-reveal>
          {p}
        </p>
      ))}
    </div>
  );
}

function Chips({ items }: { items?: string[] }) {
  if (!items?.length) return null;
  return (
    <ul className="cs-chips" data-reveal>
      {items.map((b) => (
        <li key={b}>{b}</li>
      ))}
    </ul>
  );
}

function Block({ block, onZoom }: { block: CaseStudyBlock; onZoom: ZoomFn }) {
  const outcome = block.layout === "outcome";
  return (
    <div className={`cs-block ${block.layout ? `is-${block.layout}` : ""}`}>
      <h3 className="cs-block-title" data-reveal>
        {block.title}
      </h3>
      <div className="cs-block-text">
        <Paragraphs body={block.body} />
        <Chips items={block.bullets} />
      </div>
      {block.cards && (
        <div className={`cs-cards ${outcome ? "is-outcome" : ""}`}>
          {block.cards.map((c, i) => (
            <article key={c.title} className="cs-card" data-reveal>
              <span className="cs-card-idx">{pad(i + 1)}</span>
              <h4>{c.title}</h4>
              {c.body.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </article>
          ))}
        </div>
      )}
      {(block.decision || block.decisionBullets) && (
        <div className="cs-decision" data-reveal>
          <span className="meta">My decision</span>
          {block.decision && <p>{block.decision}</p>}
          {block.decisionBullets && (
            <ul>
              {block.decisionBullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </div>
      )}
      {block.compare && <Compare data={block.compare} />}
      {block.images?.map((img) => (
        <Figure key={img.src} img={img} onZoom={onZoom} sizes="(max-width: 899px) 100vw, 62vw" />
      ))}
    </div>
  );
}

function Section({ s, index, theme, onZoom }: { s: CaseStudySection; index: number; theme: string; onZoom: ZoomFn }) {
  return (
    <section id={s.id} className={`cs-sec ${theme}`} data-chapter={s.title} style={{ zIndex: index + 2 }}>
      <div className="cs-sec-grid">
        <header className="cs-sec-head">
          <span className="cs-sec-idx">{pad(index + 1)}</span>
          <h2 className="cs-sec-title" data-reveal>
            <Cap text={s.title} />
          </h2>
        </header>
        <div className="cs-sec-content">
          {s.quote && (
            <blockquote className="cs-quote" data-reveal>
              <p>“{s.quote.text}”</p>
              <footer>
                <strong>{s.quote.name}</strong> · {s.quote.role}
              </footer>
            </blockquote>
          )}
          <Paragraphs body={s.body} lead={!s.quote} />
          {s.timeline && <Timeline phases={s.timeline} />}
          {s.poll && <Poll poll={s.poll} />}
          {s.palette && <Palette colors={s.palette} />}
          <Chips items={s.bullets} />
          {s.flow && (
            <ol className="cs-flow" data-reveal>
              {s.flow.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ol>
          )}
          {s.items && (
            <div className="cs-items">
              {s.items.map((it, i) => (
                <article key={it.title} className="cs-item" data-reveal>
                  <span className="cs-item-idx">{pad(i + 1)}</span>
                  <div>
                    <h3>
                      <WithCounts text={it.title} />
                    </h3>
                    <p>{it.body}</p>
                    <Chips items={it.bullets} />
                    {it.image && (
                      <Figure img={it.image} onZoom={onZoom} className="is-inline" sizes="(max-width: 899px) 100vw, 40vw" />
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
          {s.images?.map((img) => (
            <Figure key={img.src} img={img} onZoom={onZoom} sizes="(max-width: 899px) 100vw, 62vw" />
          ))}
          {s.blocks?.map((b) => (
            <Block key={b.title} block={b} onZoom={onZoom} />
          ))}
        </div>
      </div>
      {s.strip && <Strip data={s.strip} onZoom={onZoom} />}
    </section>
  );
}

/* ── Page ──────────────────────────────────────────────────── */
export default function CaseStudy({ study, next, index }: { study: Study; next: Study; index: number }) {
  const root = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(-1);
  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [zoom, setZoom] = useState<{ src: string; alt: string } | null>(null);

  const nextCard = site.projects.find((p) => p.href === `/work/${next.id}`);
  const chapters = study.sections.map((s) => ({ id: s.id, title: s.title }));
  const facts = [
    { k: "Role", v: study.roleLine },
    { k: "Timeline", v: (study.timelineLines ?? [study.timeline]).join(" · ") },
    { k: "Team", v: study.teamMembers.join(", ") },
    { k: "Focus", v: study.tags.join(" · ") },
  ];

  /* Smooth scroll */
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  /* Pause page scroll while the zoom view or chapter list is open */
  useEffect(() => {
    const l = lenisRef.current;
    if (!l) return;
    if (zoom) l.stop();
    else l.start();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setZoom(null);
      setChaptersOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  /* Scroll-driven motion */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      // Progress bar
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => bar.current && gsap.set(bar.current, { scaleX: self.progress }),
      });

      // Active chapter
      gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((sec, i) =>
        ScrollTrigger.create({
          trigger: sec,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
          onLeaveBack: () => i === 0 && setActive(-1),
        })
      );

      if (reduce) return;

      // Hero entrance
      gsap
        .timeline({ delay: 0.15 })
        .from(".cs-hero-title .ch", { yPercent: 110, stagger: 0.03, duration: 1.3, ease: "expo.out" })
        .from("[data-hero-fade]", { autoAlpha: 0, y: 24, stagger: 0.08, duration: 1, ease: "expo.out" }, 0.4)
        .from(".cs-hero-media", { clipPath: "inset(18% 12% 0% 12% round 28px)", duration: 1.6, ease: "expo.inOut" }, 0.3);
      gsap.to(".cs-hero-media img", {
        yPercent: 8,
        scale: 1.06,
        ease: "none",
        scrollTrigger: { trigger: ".cs-hero-media", start: "top top", end: "bottom top", scrub: true },
      });

      // Text rises in
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(els, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, stagger: 0.07, duration: 1, ease: "expo.out" }),
      });
      gsap.set("[data-reveal]", { autoAlpha: 0 });

      // Images unmask
      gsap.utils.toArray<HTMLElement>("[data-reveal-img]").forEach((el) =>
        gsap.fromTo(
          el,
          { clipPath: "inset(10% 6% 10% 6% round 24px)", scale: 0.96 },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            scale: 1,
            duration: 1.4,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        )
      );

      // Timeline bars draw in
      gsap.utils.toArray<HTMLElement>("[data-timeline]").forEach((el) =>
        gsap.from(el.querySelectorAll(".cs-tl-bar"), {
          scaleX: 0,
          transformOrigin: "left center",
          stagger: 0.12,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        })
      );

      // Numbers count up
      gsap.utils.toArray<HTMLElement>(".cs-count").forEach((el) => {
        const end = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? "";
        const o = { v: 0 };
        gsap.to(o, {
          v: end,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
          onUpdate: () => (el.textContent = Math.round(o.v) + suffix),
        });
      });

      // Phone strips: pinned and scrolled sideways on wide screens, swipeable on phones
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-strip]").forEach((strip) => {
          const track = strip.querySelector<HTMLElement>("[data-strip-track]")!;
          const dist = () => Math.max(0, track.scrollWidth - strip.clientWidth);
          gsap.to(track, {
            x: () => -dist(),
            ease: "none",
            scrollTrigger: {
              trigger: strip,
              start: "center center",
              end: () => `+=${dist()}`,
              pin: true,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });
          gsap.from(track.children, {
            y: 80,
            autoAlpha: 0,
            stagger: 0.06,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: strip, start: "top 80%", once: true },
          });
        });
      });
    }, root);
    return () => ctx.revert();
  }, [study.id]);

  const goTo = useCallback((id: string) => {
    setChaptersOpen(false);
    const el = document.getElementById(id);
    if (el) lenisRef.current?.scrollTo(el, { offset: -20, duration: 1.6 });
  }, []);

  const themes = ["t-paper", "t-ink"];

  return (
    <div ref={root} className="site is-loaded cs t-black" style={{ "--cs": study.heroAccent } as React.CSSProperties}>
      <Cursor />

      <header className="cs-nav">
        <div className="nav-left">
          <Link href="/" className="circle logo" data-cursor="Home" aria-label="Back to the portfolio">
            {site.initials}
          </Link>
          <Link href="/#work" className="cs-back">
            <Arrow className="flip" /> All work
          </Link>
        </div>
        <span className="cs-nav-brand">{study.brand}</span>
        <span className="cs-progress" aria-hidden="true">
          <span ref={bar} />
        </span>
      </header>

      {/* Chapter picker */}
      <div className={`cs-chapters ${active >= 0 ? "is-visible" : ""} ${chaptersOpen ? "is-open" : ""}`}>
        <button
          type="button"
          className="cs-chapters-btn"
          onClick={() => setChaptersOpen((o) => !o)}
          aria-expanded={chaptersOpen}
          aria-controls="cs-chapter-list"
        >
          <span className="cs-chapters-num">
            {pad(Math.max(active, 0) + 1)}/{pad(chapters.length)}
          </span>
          <span className="cs-chapters-name">{chapters[Math.max(active, 0)]?.title}</span>
          <i aria-hidden="true" />
        </button>
        <ol id="cs-chapter-list" className="cs-chapters-list" data-lenis-prevent>
          {chapters.map((c, i) => (
            <li key={c.id}>
              <button type="button" className={i === active ? "is-active" : ""} onClick={() => goTo(c.id)}>
                <span>{pad(i + 1)}</span> {c.title}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <main>
        {/* Hero */}
        <section className="cs-hero t-black">
          <div className="cs-hero-top">
            <p className="meta" data-hero-fade>
              Case study {pad(index + 1)} · {study.tags[0]}
            </p>
            <h1 className="cs-hero-title" aria-label={study.brand}>
              <span className="cs-line" aria-hidden="true">
                {study.brand.split(" ").map((word, wi, all) => (
                  <span key={wi} className="cs-word">
                    {[...word].map((c, i) => (
                      <span key={i} className={`ch ${wi === 0 && i === 0 ? "cap" : ""}`}>
                        {c}
                      </span>
                    ))}
                    {wi < all.length - 1 && <span className="ch">{"\u00a0"}</span>}
                  </span>
                ))}
              </span>
            </h1>
            <p className="cs-hero-heading" data-hero-fade>
              {study.heading}
            </p>
          </div>
          <dl className="cs-facts">
            {facts.map((f) => (
              <div key={f.k} data-hero-fade>
                <dt className="meta">{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
          {study.heroImage.src && (
            <div className="cs-hero-media">
              <Image
                src={study.heroImage.src}
                alt={study.heroImage.alt}
                fill
                priority
                sizes="100vw"
                className={study.heroImage.fit === "contain" ? "is-contain" : ""}
              />
            </div>
          )}
        </section>

        {/* Overview */}
        <section className="cs-sec cs-overview t-white" style={{ zIndex: 1 }}>
          <div className="cs-sec-grid">
            <header className="cs-sec-head">
              <span className="cs-sec-idx">00</span>
              <h2 className="cs-sec-title" data-reveal>
                <Cap text="Overview" />
              </h2>
            </header>
            <div className="cs-sec-content">
              <p className="cs-statement" data-reveal>
                {study.shortDescription}
              </p>
              <Paragraphs body={study.intro} />
            </div>
          </div>
        </section>

        {study.sections.map((s, i) => (
          <Section key={s.id} s={s} index={i} theme={themes[i % 2]} onZoom={setZoom} />
        ))}

        {/* Next project */}
        <section className="cs-next t-black" style={{ zIndex: study.sections.length + 3 }}>
          <div className="cs-next-actions">
            <Link href="/#contact" className="pill">
              Ask me about this project <Arrow />
            </Link>
            <Link href="/#work" className="pill pill--dark">
              All work <Arrow />
            </Link>
          </div>
          <Link
            href={`/work/${next.id}`}
            className="cs-next-card"
            data-cursor="Next"
            style={{ "--cs": next.heroAccent } as React.CSSProperties}
          >
            <span className="meta">Next project</span>
            <span className="cs-next-title">
              <Cap text={next.brand} />
            </span>
            <span className="cs-next-sub">{next.shortDescription}</span>
            {nextCard ? (
              // Same hand-and-phone artwork as the home page card, without its gradient backdrop
              <span className="cs-next-media is-cutout">
                <Image src={nextCard.image} alt="" fill sizes="(max-width: 899px) 100vw, 50vw" />
              </span>
            ) : (
              next.heroImage.src && (
                <span className="cs-next-media">
                  <Image src={next.heroImage.src} alt="" fill sizes="(max-width: 899px) 100vw, 50vw" />
                </span>
              )
            )}
            <span className="cs-next-go" aria-hidden="true">
              <Arrow />
            </span>
          </Link>
          <div className="foot-row">
            <span>
              © {new Date().getFullYear()} {site.first} {site.last}
            </span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </section>
      </main>

      {/* Zoom view */}
      {zoom && (
        <div className="cs-zoom" role="dialog" aria-modal="true" aria-label={zoom.alt} onClick={() => setZoom(null)}>
          <button type="button" className="cs-zoom-close circle" aria-label="Close" onClick={() => setZoom(null)}>
            <span aria-hidden="true">×</span>
          </button>
          <div className="cs-zoom-img" data-lenis-prevent>
            <Image
              src={zoom.src}
              alt={zoom.alt}
              width={imageSize[zoom.src]?.[0] ?? 1600}
              height={imageSize[zoom.src]?.[1] ?? 1000}
              sizes="100vw"
            />
          </div>
          <p className="cs-zoom-cap">{zoom.alt}</p>
        </div>
      )}
    </div>
  );
}
