"use client";

import { useEffect, useState } from "react";
import { isPricingOpen } from "./pricing-time";

/**
 * Pricing buttons stay locked until site.pricingOpensAt, then unlock on their own.
 * Starts locked (matches the pre-rendered page) and re-checks every minute in the browser.
 */
export function usePricingOpen() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const check = () => setOpen(isPricingOpen());
    check();
    if (isPricingOpen()) return;
    const t = window.setInterval(check, 60_000);
    return () => window.clearInterval(t);
  }, []);
  return open;
}
