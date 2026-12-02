import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/content";
import { notFound } from "next/navigation";
import { isPricingOpen } from "@/lib/pricing-time";
import "./pricing.css";

// Re-check the launch time every minute, so the page unlocks by itself (see site.pricingOpensAt)
export const revalidate = 60;

export const metadata: Metadata = {
  title: `Pricing - ${site.first} ${site.last}`,
  description: "Launch-ready MVP redesigns, a monthly design retainer, or a full-time product designer.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    type: "website",
    url: "/pricing",
    siteName: `${site.first} ${site.last}`,
    title: `Pricing - ${site.first} ${site.last}`,
    description: "Launch-ready MVP redesigns, a monthly design retainer, or a full-time product designer.",
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Pricing - ${site.first} ${site.last}`,
    description: "Launch-ready MVP redesigns, a monthly design retainer, or a full-time product designer.",
    images: ["/opengraph-image.png"],
  },
};

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 12h15m0 0-6-6m6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function PricingPage() {
  // Until the launch time the page simply doesn't exist (404); it opens by itself afterwards
  if (!isPricingOpen()) notFound();
  const mail = (plan: string) =>
    `mailto:${site.email}?subject=${encodeURIComponent(`${plan} — let's talk`)}`;

  return (
    <div className="pricing-page t-black">
      <header className="p-nav">
        <div className="nav-left">
          <Link href="/" className="circle logo" aria-label="Back to the portfolio">
            {site.initials}
          </Link>
          <Link href="/" className="p-back">
            <Arrow className="up" /> Back to portfolio
          </Link>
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

      <section className="p-hero">
        <h1 className="p-title">
          <span className="p-line">
            <span>Choose your</span>
          </span>
          <span className="p-line serif">
            <span>path forward</span>
          </span>
        </h1>
        <p className="p-intro">
          Three ways to work together — from a fixed-price MVP sprint to a designer embedded in your team. Every
          option starts with a free 30-minute strategy call.
        </p>
      </section>

      <section className="p-plans">
        {site.pricing.map((plan, i) => (
          <article
            key={plan.name}
            className={`plan ${plan.featured ? "plan--featured" : ""}`}
            style={{ "--i": i } as React.CSSProperties}
          >
            <div className="plan-head">
              <span className="plan-tag">{plan.tag}</span>
              <h2 className="plan-name">{plan.name}</h2>
              <p className="plan-blurb">{plan.blurb}</p>
            </div>
            <div className="plan-price">
              <span className="serif">{plan.price}</span>
              <small>{plan.unit}</small>
            </div>
            <span className="plan-timeline">{plan.timeline}</span>
            <ul className="plan-list">
              {plan.features.map((f) => (
                <li key={f}>
                  <i aria-hidden="true" />
                  {f}
                </li>
              ))}
            </ul>
            {plan.extras.length > 0 && (
              <ul className="plan-extras">
                {plan.extras.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            )}
            <a className="plan-cta" href={mail(plan.name)}>
              {plan.cta} <Arrow />
            </a>
          </article>
        ))}
      </section>

      <section className="p-foot">
        <p className="p-foot-title">
          Not sure which fits? <em className="serif">Just ask.</em>
        </p>
        <div className="p-foot-actions">
          <Link href="/#contact" className="pill pill--light">
            Ask me anything <Arrow />
          </Link>
          <a href={`mailto:${site.email}`} className="pill pill--light">
            {site.email} <Arrow />
          </a>
        </div>
        <div className="foot-row">
          <span>
            © {new Date().getFullYear()} {site.first} {site.last}
          </span>
          <Link href="/" className="back">
            Back to portfolio <Arrow className="up" />
          </Link>
        </div>
      </section>
    </div>
  );
}
