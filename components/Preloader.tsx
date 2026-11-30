"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { site } from "@/lib/content";

export default function Preloader({ onReveal }: { onReveal: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const revealRef = useRef(onReveal);
  revealRef.current = onReveal;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const counter = { v: 0 };
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const dur = reduce ? 0.4 : 2.4;

      gsap
        .timeline({ delay: 0.2 })
        .from(".pre-word .char", { yPercent: 110, stagger: 0.04, duration: 1, ease: "expo.out" }, 0)
        .to(
          counter,
          {
            v: 100,
            duration: dur,
            ease: "power3.inOut",
            onUpdate: () => {
              if (num.current) num.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          0
        )
        .to(".pre-bar span", { scaleX: 1, duration: dur, ease: "power3.inOut" }, 0)
        .to(".pre-word .char, .pre-num", { yPercent: -160, stagger: 0.02, duration: 0.7, ease: "expo.in" })
        .to(root.current, { clipPath: "inset(0% 0% 100% 0%)", duration: 1.2, ease: "expo.inOut" }, "-=0.1")
        .add(() => revealRef.current(), "-=0.75")
        .set(root.current, { display: "none" });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <div className="pre-top">
        <span />
        <span className="meta">{site.roles[0]}</span>
      </div>
      <div className="pre-word line">
        {[..."Loading"].map((c, i) => (
          <span className="char" key={i}>
            {c === " " ? " " : c}
          </span>
        ))}
      </div>
      <div className="pre-bottom">
        <div className="pre-bar">
          <span />
        </div>
        <div className="line">
          <span className="pre-num" ref={num}>
            000
          </span>
        </div>
      </div>
    </div>
  );
}
