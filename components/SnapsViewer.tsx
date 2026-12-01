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
  const [drag, setDrag] = useState(0); // finger offset in px while swiping
  const touchX = useRef<number | null>(null);
  const moved = useRef(false);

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
          <i className="icon icon-close" aria-hidden="true" />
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
        <div className="sv-full">
          <button type="button" className="circle sv-close sv-full-close" onClick={() => setActive(null)} aria-label="Back to all snaps">
            <i className="icon icon-close" aria-hidden="true" />
          </button>
          <div
            className="sv-stage"
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
              moved.current = false;
            }}
            onTouchMove={(e) => {
              if (touchX.current === null) return;
              const dx = e.touches[0].clientX - touchX.current;
              if (Math.abs(dx) > 6) moved.current = true;
              setDrag(dx);
            }}
            onTouchEnd={() => {
              if (touchX.current === null) return;
              touchX.current = null;
              if (Math.abs(drag) > 50) go(drag < 0 ? 1 : -1);
              setDrag(0);
            }}
          >
            {/* All shots sit in one row; the row slides so the current one is centred */}
            <div
              className={`sv-track ${drag ? "is-dragging" : ""}`}
              style={{ transform: `translateX(calc(${-active * 100}% + ${drag}px))` }}
            >
              {images.map((src, i) => (
                <div key={src} className={`sv-slide ${i === active ? "is-active" : ""}`} aria-hidden={i !== active}>
                  <div className="sv-slide-img">
                    <Image src={src} alt={`Project snap ${i + 1}`} fill sizes="100vw" priority={Math.abs(i - active) <= 1} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="sv-full-bar">
            <button type="button" className="circle" onClick={() => go(-1)} aria-label="Previous snap">
              <i className="icon icon-chevron" aria-hidden="true" />
            </button>
            <span>
              {String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </span>
            <button type="button" className="circle" onClick={() => go(1)} aria-label="Next snap">
              <i className="icon icon-chevron is-next" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
