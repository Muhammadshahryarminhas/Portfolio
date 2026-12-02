import { site } from "./content";

// Server-safe helpers for the pricing launch (site.pricingOpensAt). The browser hook lives in pricing-lock.ts.

/** True once the pricing launch time has passed */
export const isPricingOpen = (now = Date.now()) => now >= new Date(site.pricingOpensAt).getTime();

/** The opening day's name, e.g. "Saturday" (the lock is meant for a date within the week) */
export const pricingOpensLabel = () =>
  new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Asia/Karachi" }).format(new Date(site.pricingOpensAt));
