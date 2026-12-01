import { forwardRef } from "react";
import Image from "next/image";

/* Deterministic "random" so server and client render the same layout */
function seeded(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Props = {
  images: readonly string[];
  title: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

const SnapsGallery = forwardRef<HTMLElement, Props>(function SnapsGallery(
  { images, title, className = "", style },
  ref
) {
  const rand = seeded(11);
  const layout = images.map((src, i) => ({
    src,
    w: 0.72 + rand() * 0.56, // relative size
    // vertical position 0..1 — high / low / middle rhythm with jitter so it reads as scattered
    y: Math.min(1, Math.max(0, [0.04, 0.92, 0.48][i % 3] + (rand() - 0.5) * 0.3)),
    gap: rand(),
    rot: (rand() - 0.5) * 7, // degrees
  }));

  return (
    <section ref={ref} id="snaps" className={`panel gallery ${className}`} style={style}>
      {title}
      <div className="gallery-row">
        {layout.map((item, i) => (
          <figure
            key={item.src}
            className="snap"
            style={
              {
                "--w": item.w,
                "--y": item.y,
                "--g": item.gap,
                "--rot": `${item.rot}deg`,
              } as React.CSSProperties
            }
          >
            {/* Responsive sizes: phones download a fraction of the full 1400px file */}
            <Image src={item.src} alt={`Project snap ${i + 1}`} fill sizes="(max-width: 899px) 92vw, 45vw" />
          </figure>
        ))}
      </div>
    </section>
  );
});

export default SnapsGallery;
