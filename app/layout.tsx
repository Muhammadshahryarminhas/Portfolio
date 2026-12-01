import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/content";

const sans = Inter_Tight({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

// Shown in the browser tab and in link previews (WhatsApp, LinkedIn, Slack, iMessage, X…).
// The favicon (icon.png, apple-icon.png) and share image (opengraph-image.png) live in /app.
const TITLE = `${site.first} ${site.last} - Product Designer`;
const DESCRIPTION = site.intro;
const SITE_URL = "https://shahryar.website";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: TITLE,
  authors: [{ name: `${site.first} ${site.last}`, url: SITE_URL }],
  creator: `${site.first} ${site.last}`,
  keywords: ["Product Designer", "UI/UX Designer", "AI", "SaaS", "Portfolio", `${site.first} ${site.last}`],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: `${site.first} ${site.last}`,
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
