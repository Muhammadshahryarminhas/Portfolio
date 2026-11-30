"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/** Blend-mode cursor that grows and shows a label over elements with data-cursor="Label". */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = dot.current!;
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    let current = "";

    const move = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      el.classList.add("is-visible");
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button");
      const next = target ? target.dataset.cursor ?? "link" : "";
      if (next !== current) {
        current = next;
        setLabel(next === "link" ? "" : next);
        el.classList.toggle("is-link", next === "link");
        el.classList.toggle("is-label", !!next && next !== "link");
      }
    };
    const leave = () => el.classList.remove("is-visible");
    // Clicking hides the label straight away (e.g. the menu button turning into an X)
    const press = () => {
      current = "link";
      setLabel("");
      el.classList.remove("is-label");
      el.classList.add("is-link");
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", press);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="cursor" ref={dot} aria-hidden="true">
      <span>{label}</span>
    </div>
  );
}
