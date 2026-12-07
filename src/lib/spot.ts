"use client";

import { useEffect, useState } from "react";

// The site is a static export, so every price is fetched by the visitor's
// browser. All three feeds are free, need no key and allow browser requests.

// Spot gold in USD per troy ounce.
const GOLD_URL = "https://api.gold-api.com/price/XAU";
const GOLD_REFRESH_MS = 60_000;

// USD -> SGD. Primary: European Central Bank daily reference rate, served by
// Frankfurter. Fallback: ExchangeRate-API's free daily rate. The ECB updates
// once per working day (~16:00 CET), so hourly polling is plenty.
const FX_SOURCES = [
  {
    name: "ECB reference rate",
    url: "https://api.frankfurter.dev/v1/latest?base=USD&symbols=SGD",
    read: (d: { rates?: { SGD?: unknown }; date?: unknown }) => ({
      rate: Number(d.rates?.SGD),
      date: typeof d.date === "string" ? d.date : null,
    }),
  },
  {
    name: "ExchangeRate-API",
    url: "https://open.er-api.com/v6/latest/USD",
    read: (d: { rates?: { SGD?: unknown }; time_last_update_utc?: unknown }) => ({
      rate: Number(d.rates?.SGD),
      date:
        typeof d.time_last_update_utc === "string"
          ? new Date(d.time_last_update_utc).toISOString().slice(0, 10)
          : null,
    }),
  },
] as const;
const FX_REFRESH_MS = 60 * 60_000;

export const TROY_OUNCES_PER_KG = 32.1507466;

export interface GoldQuote {
  perOunce: number;
  updatedAt: Date;
}

export interface FxQuote {
  rate: number;
  date: string | null;
  source: string;
}

async function fetchJson(url: string) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

/**
 * Fetches with `load` now and every `ms`. Keeps the last good value when a
 * refresh fails, and reports failure only while there is no value at all.
 */
function usePolled<T>(load: () => Promise<T>, ms: number) {
  const [value, setValue] = useState<T | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const run = () =>
      load().then(
        (v) => {
          if (!cancelled) {
            setValue(v);
            setFailed(false);
          }
        },
        () => {
          if (!cancelled) setFailed(true);
        },
      );
    run();
    const id = window.setInterval(run, ms);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, [load, ms]);

  return { value, failed: failed && value === null };
}

async function loadGold(): Promise<GoldQuote> {
  const data: { price?: unknown; updatedAt?: unknown } = await fetchJson(GOLD_URL);
  const price = Number(data.price);
  if (!Number.isFinite(price) || price <= 0) throw new Error("No gold price");
  const stamp = typeof data.updatedAt === "string" ? new Date(data.updatedAt) : new Date();
  return { perOunce: price, updatedAt: Number.isNaN(stamp.getTime()) ? new Date() : stamp };
}

async function loadFx(): Promise<FxQuote> {
  for (const source of FX_SOURCES) {
    try {
      const { rate, date } = source.read(await fetchJson(source.url));
      // Sanity bound: USD/SGD has traded between ~1.2 and ~1.8 for decades.
      if (Number.isFinite(rate) && rate > 1 && rate < 2.5) {
        return { rate, date, source: source.name };
      }
    } catch {
      // Try the next source.
    }
  }
  throw new Error("No FX rate");
}

/** Spot gold (USD per troy ounce), refreshed every minute. */
export function useGoldSpot() {
  return usePolled(loadGold, GOLD_REFRESH_MS);
}

/** USD -> SGD rate with its source, refreshed hourly. */
export function useUsdSgd() {
  return usePolled(loadFx, FX_REFRESH_MS);
}
