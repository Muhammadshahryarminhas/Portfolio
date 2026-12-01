"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

/** Phone-only gallery screen for Selected Snaps: a grid of thumbnails, tap one to view it full size. */
export default function SnapsViewer({
  images,
  open,
  onClose,
}: {
  images: readonly string[];
  open: boolean;
  onClose: () => void;
}) {
  const [active, setActive] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);

  const go = (dir: number) =>
    setActive((i) => (i === null ? i : (i + dir + images.length) % images.length));

  useEffect(() => {
    if (!open) {
      setActive(null);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") (active !== null ? setActive(null) : onClose());
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, active]);

  if (!open) return null;

  return (
    <div className="snaps-viewer" role="dialog" aria-modal="true" aria-label="Selected snaps">
      <header className="sv-head">
        <p className="sv-title">
          Selected <span className="serif">Snaps</span> <sup>({String(images.length).padStart(2, "0")})</sup>
        </p>
        <button type="button" className="circle sv-close" onClick={onClose} aria-label="Close gallery">
          ×
        </button>
      </header>

      <div className="sv-grid" data-lenis-prevent>
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            className="sv-thumb"
            style={{ "--i": i } as React.CSSProperties}
            onClick={() => setActive(i)}
            aria-label={`Open snap ${i + 1}`}
          >
            <Image src={src} alt="" fill sizes="50vw" />
          </button>
        ))}
      </div>

      {active !== null && (
        <div
          className="sv-full"
          onClick={() => setActive(null)}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            touchX.current = null;
            if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          }}
        >
          <div className="sv-full-img" key={active}>
            <Image src={images[active]} alt={`Project snap ${active + 1}`} fill sizes="100vw" priority />
          </div>
          <div className="sv-full-bar" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="circle" onClick={() => go(-1)} aria-label="Previous snap">
              ←
            </button>
            <span>
              {String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
            <button type="button" className="circle" onClick={() => go(1)} aria-label="Next snap">
              →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
