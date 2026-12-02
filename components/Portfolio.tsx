"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Image from "next/image";
import { site } from "@/lib/content";
import Chars from "./Chars";
import Preloader from "./Preloader";
import Cursor from "./Cursor";
import Chat from "./Chat";
import SnapsGallery from "./SnapsGallery";
import SnapsViewer from "./SnapsViewer";
import { usePricingOpen } from "@/lib/pricing-lock";
import { isPricingOpen, pricingOpensLabel } from "@/lib/pricing-time";
import { reviews } from "@/lib/knowledge/reviews";

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  { id: "intro", label: "Index" },
  { id: "work", label: "Work" },
  { id: "snaps", label: "Snaps" },
  { id: "about", label: "About" },
  { id: "reviews", label: "Reviews" },
  { id: "manifesto", label: "Manifesto" },
  { id: "contact", label: "Contact" },
];

// Shown in the menu (Index and Snaps stay reachable by scrolling and /#snaps links)
const MENU = SECTIONS.filter((s) => s.id !== "intro" && s.id !== "snaps");

const pad = (n: number) => String(n).padStart(2, "0");

function LockIcon() {
  return (
    <svg className="lock-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** "Shahryar Minhas" — first letter of each word in the serif, the rest in the sans. */
function NameLine({ text }: { text: string }) {
  return (
    <span className="chars" aria-label={text} role="text">
      {text.split(" ").map((word, wi, arr) => (
        <span className="word" key={wi} aria-hidden="true">
          {[...word].map((c, ci) => (
            <span className={`char ${ci === 0 ? "cap" : ""}`} key={ci}>
              {c}
            </span>
          ))}
          {wi < arr.length - 1 && <span className="char space">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

/** Second hero line that swaps through the roles with a character roll. */
function RoleLine({ active }: { active: boolean }) {
  const [index, setIndex] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const first = useRef(true);

  useLayoutEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const chars = ref.current?.querySelectorAll(".char");
    if (chars?.length)
      gsap.fromTo(chars, { yPercent: 115 }, { yPercent: 0, stagger: 0.03, duration: 0.9, ease: "expo.out" });
  }, [index]);

  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      const chars = ref.current?.querySelectorAll(".char");
      if (!chars?.length) return;
      gsap.to(chars, {
        yPercent: -115,
        stagger: 0.02,
        duration: 0.45,
        ease: "power3.in",
        onComplete: () => setIndex((i) => (i + 1) % site.roles.length),
      });
    }, 2800);
    return () => clearInterval(id);
  }, [active]);

  return (
    <span ref={ref} className="role-line" aria-live="off">
      <Chars key={index} text={site.roles[index]} />
    </span>
  );
}

/** A testimonial with a short preview that expands in place. */
function ReviewCard({ r, i }: { r: (typeof reviews)[number]; i: number }) {
  const [open, setOpen] = useState(false);
  const short = r.quote.length > 190 ? r.quote.slice(0, r.quote.lastIndexOf(" ", 180)) + "…" : r.quote;
  return (
    <figure className={`review review--${i % 3}`}>
      <div className="review-inner" data-speed={(i % 3) * 0.25 + 0.15}>
        <span className="review-mark serif" aria-hidden="true">
          “
        </span>
        <blockquote data-lenis-prevent className={open ? "is-open" : ""} data-reveal="fade">
          {open ? r.quote : short}
        </blockquote>
        {short !== r.quote && (
          <button className="review-more" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            {open ? "Show less" : "Read more"}
          </button>
        )}
        <figcaption>
          <Image src={r.avatar} alt="" width={52} height={52} className="review-avatar" />
          <span>
            <strong>{r.name}</strong>
            <em>{r.role}</em>
          </span>
        </figcaption>
      </div>
    </figure>
  );
}

export default function Portfolio() {
  const root = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const hTween = useRef<gsap.core.Tween | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [snapsOpen, setSnapsOpen] = useState(false);
  const pricingOpen = usePricingOpen();
  const opensOn = pricingOpensLabel();
  const [chatStarted, setChatStarted] = useState(false);

  /* ── Smooth scroll ─────────────────────────────────────────── */
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.085, gestureOrientation: "both", smoothWheel: true });
    lenisRef.current = lenis;
    lenis.stop();
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // Velocity skew on large type
    const skew = { v: 0 };
    const setSkew = () => root.current?.style.setProperty("--skew", `${skew.v.toFixed(2)}deg`);
    lenis.on("scroll", ({ velocity }: Lenis) => {
      if (!window.matchMedia("(min-width: 900px)").matches) return;
      const v = gsap.utils.clamp(-7, 7, velocity * -0.22);
      if (Math.abs(v) > Math.abs(skew.v)) {
        skew.v = v;
        gsap.to(skew, { v: 0, duration: 0.9, ease: "power3", overwrite: true, onUpdate: setSkew });
      }
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  /* ── Lock scroll while preloading / menu open ─────────────── */
  useEffect(() => {
    const l = lenisRef.current;
    if (!l) return;
    if (loaded && !menuOpen && !snapsOpen) l.start();
    else l.stop();
  }, [loaded, menuOpen, snapsOpen]);

  /* ── Horizontal scroll + scroll-driven animation ──────────── */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set("[data-hero] .char", { yPercent: 115 });
      gsap.set("[data-hero-fade]", { autoAlpha: 0, y: 20 });

      const mm = gsap.matchMedia();
      // GSAP only runs this when at least one condition matches, so phones need their own entry.
      mm.add(
        {
          desktop: "(min-width: 900px)",
          mobile: "(max-width: 899px)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (c) => {
        const { desktop, reduce } = c.conditions as { desktop: boolean; reduce: boolean };
        let ca: gsap.core.Tween | undefined;
        const setProgress = (p: number) => {
          if (!progress.current) return;
          progress.current.style.setProperty("--p", String(p)); // used by the vertical mobile bar
          gsap.set(progress.current, { scaleX: p });
        };

        if (desktop) {
          const el = track.current!;
          const dist = () => el.scrollWidth - window.innerWidth;
          ca = gsap.to(el, {
            x: () => -dist(),
            ease: "none",
            scrollTrigger: {
              trigger: wrap.current,
              pin: true,
              scrub: true,
              end: () => `+=${dist()}`,
              invalidateOnRefresh: true,
              onUpdate: (self) => setProgress(self.progress),
            },
          });
          hTween.current = ca;
        } else {
          // Phones: the Snaps slide is hidden; it opens as a gallery from the Work section instead
          ScrollTrigger.create({ start: 0, end: "max", onUpdate: (self) => setProgress(self.progress) });
        }

        // Hide the progress bar once the final (contact) slide takes over
        const contact = document.getElementById("contact");
        if (contact) {
          ScrollTrigger.create({
            trigger: contact,
            containerAnimation: ca,
            start: desktop ? "left 60%" : "top 60%",
            onEnter: () => progress.current?.parentElement?.classList.add("is-hidden"),
            onLeaveBack: () => progress.current?.parentElement?.classList.remove("is-hidden"),
          });
        }

        const at = (trigger: Element, start = "85%") => ({
          trigger,
          containerAnimation: ca,
          start: desktop ? `left ${start}` : `top ${start}`,
        });

        if (reduce) return;

        // Each slide's trailing edge curves more as it slides away
        gsap.utils.toArray<HTMLElement>(".panel:not(:last-child)").forEach((panel) =>
          gsap.fromTo(
            panel,
            { "--r": "0px" },
            {
              "--r": desktop ? "56px" : "32px", // gentle, medium curve at its fullest
              ease: "none",
              scrollTrigger: desktop
                ? { trigger: panel, containerAnimation: ca, start: "right right", end: "right left", scrub: true }
                : { trigger: panel, start: "bottom bottom", end: "bottom top", scrub: true },
            }
          )
        );

        gsap.utils.toArray<HTMLElement>('[data-reveal="chars"]').forEach((el) =>
          gsap.from(el.querySelectorAll(".char"), {
            yPercent: 115,
            rotate: 4,
            stagger: 0.022,
            duration: 1.1,
            ease: "expo.out",
            scrollTrigger: at(el),
          })
        );
        gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) =>
          gsap.from(el, {
            autoAlpha: 0,
            [desktop ? "x" : "y"]: 50,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: at(el, "90%"),
          })
        );
        gsap.utils.toArray<HTMLElement>('[data-reveal="line"]').forEach((el) =>
          gsap.from(el, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: at(el, "95%"),
          })
        );
        gsap.utils.toArray<HTMLElement>('[data-reveal="clip"]').forEach((el) =>
          gsap.fromTo(
            el,
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", scrollTrigger: at(el, "90%") }
          )
        );
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
          const end = parseInt(el.dataset.count || "0", 10);
          const suffix = el.dataset.suffix || "";
          const o = { v: 0 };
          gsap.to(o, {
            v: end,
            duration: 2,
            ease: "power3.out",
            scrollTrigger: at(el, "90%"),
            onUpdate: () => (el.textContent = Math.round(o.v) + suffix),
          });
        });

        // Scrubbed motion: parallax, marquees, inner image drift
        const scrub = (trigger: Element) =>
          desktop
            ? { trigger, containerAnimation: ca, start: "left right", end: "right left", scrub: true }
            : { trigger, start: "top bottom", end: "bottom top", scrub: true };

        gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
          const s = parseFloat(el.dataset.speed || "0");
          const axis = desktop ? "x" : "y";
          const size = () => (desktop ? window.innerWidth : window.innerHeight);
          gsap.fromTo(
            el,
            { [axis]: () => size() * 0.12 * s },
            { [axis]: () => size() * -0.12 * s, ease: "none", scrollTrigger: scrub(el.parentElement!) }
          );
        });
        gsap.utils.toArray<HTMLElement>(".marquee-row").forEach((row, i) => {
          const dir = i % 2 ? 1 : -1;
          gsap.fromTo(
            row,
            { xPercent: dir * -12 },
            { xPercent: dir * 12, ease: "none", scrollTrigger: scrub(row.closest(".panel")!) }
          );
        });
        gsap.utils.toArray<HTMLElement>(".cover-art").forEach((img) =>
          gsap.fromTo(
            img,
            { [desktop ? "xPercent" : "yPercent"]: -8 },
            { [desktop ? "xPercent" : "yPercent"]: 8, ease: "none", scrollTrigger: scrub(img.parentElement!) }
          )
        );
        gsap.utils.toArray<HTMLElement>(".spin").forEach((el) =>
          gsap.to(el, { rotate: 360, ease: "none", scrollTrigger: { ...scrub(el), end: desktop ? "+=4000" : "+=2000" } })
        );

        return () => {
          hTween.current = null;
        };
      });
    }, root);
    return () => ctx.revert();
  }, []);

  /* ── Intro animation after preloader ──────────────────────── */
  useEffect(() => {
    if (!loaded) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline()
        .to("[data-hero] .char", { yPercent: 0, stagger: 0.035, duration: 1.4, ease: "expo.out" })
        .to("[data-hero-fade]", { autoAlpha: 1, y: 0, stagger: 0.06, duration: 1, ease: "expo.out" }, 0.5);
      ScrollTrigger.refresh();
    }, root);
    return () => ctx.kill();
  }, [loaded]);

  /* ── Navigation ───────────────────────────────────────────── */
  const goTo = useCallback((id: string, instant = false) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    const lenis = lenisRef.current;
    if (!el || !lenis) return;
    lenis.start();
    // Keep the address bar in sync so a section can be shared as /#about, /#contact…
    const hash = id === "intro" ? "" : `#${id}`;
    if (window.location.hash !== hash) {
      history.replaceState(null, "", `${window.location.pathname}${window.location.search}${hash}`);
    }
    const opts = instant ? { immediate: true, force: true } : { duration: 1.8 };
    const st = hTween.current?.scrollTrigger;
    if (st) {
      const max = st.end - st.start;
      lenis.scrollTo(st.start + Math.min(el.offsetLeft, max), opts);
    } else {
      lenis.scrollTo(el, opts);
    }
  }, []);

  /* ── Deep links: /#about, /#work, /#contact… ──────────────── */
  useEffect(() => {
    if (!loaded) return;
    const fromHash = (instant: boolean) => {
      const id = decodeURIComponent(window.location.hash.slice(1)).toLowerCase();
      if (!id) return;
      if (id === "pricing") {
        if (isPricingOpen()) window.location.href = "/pricing"; // locked until launch: stay on the home page
        return;
      }
      const target = id === "index" || id === "home" ? "intro" : id;
      if (target === "snaps" && window.matchMedia("(max-width: 899px)").matches) {
        setSnapsOpen(true); // phones show Snaps as a gallery, not a slide
        return;
      }
      if (SECTIONS.some((sec) => sec.id === target)) goTo(target, instant);
    };
    // Wait a frame so ScrollTrigger has measured the horizontal track
    const t = window.setTimeout(() => fromHash(true), 60);
    const onHash = () => fromHash(false);
    window.addEventListener("hashchange", onHash);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", onHash);
    };
  }, [loaded, goTo]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const z = (i: number) => ({ zIndex: 20 - i }) as React.CSSProperties;

  return (
    <div ref={root} className={`site ${loaded ? "is-loaded" : ""}`}>
      <Preloader onReveal={() => setLoaded(true)} />
      <Cursor />
      <SnapsViewer images={site.gallery} open={snapsOpen} onClose={() => setSnapsOpen(false)} />
      <div className="grain" aria-hidden="true" />

      {/* ── Header ── */}
      <header className="nav">
        <div className="nav-left">
          <button className="circle logo" onClick={() => goTo("intro")} data-cursor="Home" aria-label="Back to start">
            {site.initials}
          </button>
          <button
            className={`circle menu-btn ${menuOpen ? "is-open" : ""}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <i />
            <i />
            <i />
          </button>
        </div>
        <nav className="nav-socials" aria-label="Social links">
          {site.socials.map((s, i) => (
            <span key={s.label} className="nav-social">
              <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                <span className="ns-short" aria-hidden="true">{s.short}</span>
                <span className="ns-full" aria-hidden="true">{s.label}</span>
              </a>
              {i < site.socials.length - 1 && <span className="nav-dot">·</span>}
            </span>
          ))}
        </nav>
      </header>

      <div className="progress" aria-hidden="true">
        <span ref={progress} />
      </div>

      {/* ── Fullscreen menu ── */}
      <div id="site-menu" className={`menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <ul>
          {MENU.map((s, i) => (
            <li key={s.id} style={{ "--i": i } as React.CSSProperties}>
              <button onClick={() => goTo(s.id)} tabIndex={menuOpen ? 0 : -1}>
                <span className="menu-idx">{pad(i + 1)}</span>
                <span className="menu-label">{s.label}</span>
                <Arrow className="menu-arrow" />
              </button>
            </li>
          ))}
          <li style={{ "--i": MENU.length } as React.CSSProperties}>
            {pricingOpen ? (
              <a href="/pricing" tabIndex={menuOpen ? 0 : -1}>
                <span className="menu-idx">{pad(MENU.length + 1)}</span>
                <span className="menu-label">Pricing</span>
                <Arrow className="menu-arrow" />
              </a>
            ) : (
              <span className="menu-locked" aria-disabled="true" title={`Opens ${opensOn}`}>
                <span className="menu-idx">{pad(MENU.length + 1)}</span>
                <span className="menu-label">Pricing</span>
                <LockIcon />
              </span>
            )}
          </li>
        </ul>
        <div className="menu-foot">
          <a href={`mailto:${site.email}`} tabIndex={menuOpen ? 0 : -1}>
            {site.email}
          </a>
          <div>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" tabIndex={menuOpen ? 0 : -1}>
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Horizontal track ── */}
      <main ref={wrap} className="h-wrap">
        <div ref={track} className="h-track">
          {/* 01 — Hero */}
          <section id="intro" className="panel hero t-black" style={z(0)}>
            <div className="hero-top">
              <p className="hero-intro" data-hero-fade>
                {site.intro}
              </p>
            </div>

            <h1 className="hero-title skew">
              <span className="line" data-hero>
                <NameLine text={`${site.first} ${site.last}`} />
              </span>
              <span className="line" data-hero>
                <RoleLine active={loaded} />
              </span>
            </h1>

            <div className="hero-bottom">
              <div className="hero-bottom-row">
                <span className="meta" data-hero-fade>
                  <i className="live-dot" /> {site.availability}
                </span>
                <span className="scroll-cue" data-hero-fade>
                  <span className="desk">Scroll to explore</span>
                  <span className="mob">Scroll</span>
                  <Arrow />
                </span>
              </div>
            </div>
          </section>

          {/* 02 — Work */}
          <section id="work" className="panel work t-bone" style={z(1)}>
            <h2 className="v-title skew">
              <span className="line" data-reveal="chars">
                <Chars text="Selected" />
              </span>
              <span className="line serif" data-reveal="chars">
                <Chars text="Work" />
                <sup className="count">({pad(site.projects.length)})</sup>
              </span>
            </h2>

            {site.projects.map((p, i) => (
              <a
                key={p.title}
                href={p.href || undefined}
                target={p.href.startsWith("http") ? "_blank" : undefined}
                rel={p.href.startsWith("http") ? "noreferrer" : undefined}
                className={`card card--${i % 3}`}
                data-cursor={p.href ? "View" : "Soon"}
                style={{ "--h": p.hue } as React.CSSProperties}
              >
                <div className="card-media" data-reveal="clip">
                  <div className="cover-art generated has-img">
                    <Image src={p.image} alt={p.title} fill sizes="(max-width: 899px) 100vw, 34vw" />
                  </div>
                  {p.href && (
                    <span className="card-go" aria-hidden="true">
                      <Arrow />
                    </span>
                  )}
                </div>
                <div className="card-info">
                  <span className="card-idx">{pad(i + 1)}.</span>
                  <h3 className="card-title line" data-reveal="chars">
                    <Chars text={p.title} />
                  </h3>
                  <span className="card-meta">{p.category}</span>
                  <span className="card-cta">
                    {p.href ? "Case study" : "Coming soon"} <Arrow />
                  </span>
                  <p className="card-summary">{p.summary}</p>
                </div>
              </a>
            ))}
            {/* Phones only: Selected Snaps opens as a gallery instead of its own slide */}
            <button type="button" className="snaps-open" onClick={() => setSnapsOpen(true)}>
              <span className="snaps-open-thumbs" aria-hidden="true">
                {site.gallery.slice(0, 3).map((src) => (
                  <span key={src}>
                    <Image src={src} alt="" fill sizes="64px" />
                  </span>
                ))}
              </span>
              <span className="snaps-open-text">
                See some snaps <small>({pad(site.gallery.length)} shots)</small>
              </span>
              <Arrow />
            </button>
          </section>

          {/* 03 — Selected snaps (scrolling gallery) */}
          <SnapsGallery
            images={site.gallery}
            className="t-night"
            style={z(2)}
            title={
              <h2 className="v-title skew">
                <span className="line" data-reveal="chars">
                  <Chars text="Selected" />
                </span>
                <span className="line serif" data-reveal="chars">
                  <Chars text="Snaps" />
                  <sup className="count">({pad(site.gallery.length)})</sup>
                </span>
              </h2>
            }
          />

          {/* 04 — Marquee */}
          <section className="panel marquee t-mint" style={z(3)} aria-hidden="true">
            <div className="marquee-inner">
              {site.marquee.map((words, i) => (
                <div className={`marquee-row ${i === 1 ? "serif outline" : ""}`} key={i}>
                  <div className={`marquee-loop ${i % 2 ? "rev" : ""}`}>
                    {[0, 1, 2, 3].map((k) =>
                      words.map((w) => (
                        <span key={`${k}-${w}`}>
                          {w}
                          <i className="star">✺</i>
                        </span>
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 05 — About */}
          <section id="about" className="panel about t-ink" style={z(4)}>
            <div className="about-statement skew">
              <span className="meta" data-reveal="fade">
                (About)
              </span>
              {site.statement.map((l, i) => (
                <span key={l} className={`line ${i === 1 ? "serif" : ""}`} data-reveal="chars">
                  <Chars text={l} />
                </span>
              ))}
            </div>

            <figure className="portrait" data-reveal="clip" data-cursor="Hello">
              <div className="cover-art portrait-img">
                <Image src={site.portrait} alt={`${site.first} ${site.last}`} fill sizes="(max-width: 899px) 100vw, 32vw" />
              </div>
              <figcaption>
                <span>{site.first}</span>
                <span className="serif">{site.last}</span>
              </figcaption>
              <svg className="spin badge" viewBox="0 0 100 100" aria-hidden="true">
                <defs>
                  <path id="circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                </defs>
                <text>
                  <textPath href="#circle">Open to work ✺ Let&apos;s talk ✺ </textPath>
                </text>
              </svg>
            </figure>

            <div className="about-text">
              {site.about.map((p, i) => (
                <p key={i} data-reveal="fade" className={i === 0 ? "lead" : ""}>
                  {p}
                </p>
              ))}
              <div className="stats">
                {site.stats.map((s) => {
                  const n = parseInt(s.value, 10);
                  const suffix = s.value.replace(/^\d+/, "");
                  return (
                    <div key={s.label} className="stat" data-reveal="fade">
                      <span className="stat-num serif" data-count={n} data-suffix={suffix}>
                        {s.value}
                      </span>
                      <span className="stat-label">{s.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="about-exp">
              <span className="meta" data-reveal="fade">
                (Experience)
              </span>
              <ul className="services">
                {site.experience.map((x, i) => (
                  <li key={x.company} data-reveal="fade">
                    <span>{pad(i + 1)}</span>
                    <strong>{x.company}</strong>
                    <em>{x.role}</em>
                    <time>{x.years}</time>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 06 — Reviews */}
          <section id="reviews" className="panel reviews t-lilac" style={z(5)}>
            <h2 className="v-title skew">
              <span className="line" data-reveal="chars">
                <Chars text="Kind" />
              </span>
              <span className="line serif" data-reveal="chars">
                <Chars text="words" />
              </span>
            </h2>
            {reviews.map((r, i) => (
              <ReviewCard key={r.id} r={r} i={i} />
            ))}
            <div className="reviews-cta">
              <p className="reviews-cta-title" data-reveal="fade">
                Ready to <em className="serif">start?</em>
              </p>
              {pricingOpen ? (
                <a href="/pricing" className="pill pill--dark" data-cursor="Plans">
                  See pricing <Arrow />
                </a>
              ) : (
                <span className="pill pill--dark is-locked" aria-disabled="true" title={`Opens ${opensOn}`}>
                  See pricing <LockIcon />
                </span>
              )}
              <button className="pill" onClick={() => goTo("contact")}>
                Ask me anything <Arrow />
              </button>
            </div>
          </section>

          {/* 07 — Manifesto */}
          <section id="manifesto" className="panel manifesto t-forest" style={z(6)}>
            <h2 className="v-title skew">
              <span className="line" data-reveal="chars">
                <Chars text="Manifesto" />
              </span>
            </h2>
            {site.manifesto.map((m, i) => (
              <article key={m.title} className={`principle principle--${i}`}>
                <div className="principle-inner" data-speed={i * 0.35 + 0.2}>
                  <span className="principle-num serif" data-reveal="fade">
                    {pad(i + 1)}
                  </span>
                  <span className="rule" data-reveal="line" />
                  <h3 className="line" data-reveal="chars">
                    <Chars text={m.title} />
                  </h3>
                  <p className="kicker serif" data-reveal="fade">
                    {m.kicker}
                  </p>
                  <p className="body" data-reveal="fade">
                    {m.body}
                  </p>
                </div>
              </article>
            ))}
          </section>

          {/* 08 — Contact + chat */}
          <section id="contact" className={`panel contact t-white ${chatStarted ? "is-chatting" : ""}`} style={z(7)}>
            <div className="contact-top">
              <a className="contact-mail" href={`mailto:${site.email}`} data-cursor="Write">
                <span className="roll" data-text={site.email}>
                  <span>{site.email}</span>
                </span>
                <Arrow />
              </a>
              <a className="contact-mail" href={site.whatsappHref} target="_blank" rel="noreferrer" data-cursor="Chat">
                <span className="roll" data-text="WhatsApp">
                  <span>WhatsApp</span>
                </span>
                <Arrow />
              </a>
            </div>

            <h2 className="contact-title skew">
              <span className="line" data-reveal="chars">
                <Chars text="Let's make" />
              </span>
              <span className="line serif" data-reveal="chars">
                <Chars text="something great" />
              </span>
            </h2>

            <div className="contact-cta">
              {pricingOpen ? (
                <a className="pill pill--small" href="/pricing">
                  See pricing <Arrow />
                </a>
              ) : (
                <span className="pill pill--small is-locked" aria-disabled="true" title={`Opens ${opensOn}`}>
                  See pricing <LockIcon />
                </span>
              )}
            </div>

            <Chat onStart={() => setChatStarted(true)} />

            <div className="foot-row">
              <span>
                © {new Date().getFullYear()} {site.first} {site.last}
              </span>
              <button onClick={() => goTo("intro")} className="back">
                Back to start <Arrow className="up" />
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
