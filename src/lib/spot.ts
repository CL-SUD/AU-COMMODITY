"use client";

import { useEffect, useState } from "react";

// The site is a static export, so every price is fetched by the visitor's
// browser. All feeds are free, need no key, and allow browser requests.

export type MetalSymbol = "XAU" | "XAG";

export const TROY_OUNCES_PER_KG = 32.1507466;

const CACHE_TTL_MS = 15 * 60_000;
const SPOT_REFRESH_MS = 15 * 60_000;
const FX_REFRESH_MS = 60 * 60_000;

const CACHE_KEYS = {
  XAU: "meridian_spot_xau_v1",
  XAG: "meridian_spot_xag_v1",
  FX: "meridian_fx_usd_sgd_v1",
} as const;

const METAL_SOURCES: Record<MetalSymbol, readonly string[]> = {
  XAU: [
    "https://api.gold-api.com/price/XAU",
    "https://forex-data-feed.swissquote.com/public-quotes/bboquotes/instrument/XAU/USD",
  ],
  XAG: [
    "https://api.gold-api.com/price/XAG",
    "https://forex-data-feed.swissquote.com/public-quotes/bboquotes/instrument/XAG/USD",
  ],
};

// USD -> SGD. Primary: ECB daily reference rate via Frankfurter.
const FX_SOURCES = [
  {
    name: "ECB reference rate",
    url: "https://api.frankfurter.app/latest?from=USD&to=SGD",
    read: (d: { rates?: { SGD?: unknown }; date?: unknown }) => ({
      rate: Number(d.rates?.SGD),
      date: typeof d.date === "string" ? d.date : null,
    }),
  },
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

export interface SpotQuote {
  perOunce: number;
  updatedAt: Date;
}

export type GoldQuote = SpotQuote;

export interface FxQuote {
  rate: number;
  date: string | null;
  source: string;
}

interface CacheEnvelope<T> {
  cachedAt: number;
  data: T;
}

function readCache<T>(key: string, maxAgeMs: number): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEnvelope<T>;
    if (
      typeof parsed?.cachedAt !== "number" ||
      Date.now() - parsed.cachedAt > maxAgeMs
    ) {
      return null;
    }
    return parsed.data ?? null;
  } catch {
    return null;
  }
}

function writeCache<T>(key: string, data: T): void {
  if (typeof window === "undefined") return;
  try {
    const payload: CacheEnvelope<T> = { cachedAt: Date.now(), data };
    window.localStorage.setItem(key, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

async function fetchJson(url: string) {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

function parseGoldApiQuote(data: unknown): SpotQuote | null {
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;
  const record = data as { price?: unknown; updatedAt?: unknown };
  const price = Number(record.price);
  if (!Number.isFinite(price) || price <= 0) return null;
  const stamp =
    typeof record.updatedAt === "string" ? new Date(record.updatedAt) : new Date();
  return {
    perOunce: price,
    updatedAt: Number.isNaN(stamp.getTime()) ? new Date() : stamp,
  };
}

function parseSwissquoteQuote(data: unknown): SpotQuote | null {
  if (!Array.isArray(data) || data.length === 0) return null;
  const first = data[0] as {
    spreadProfilePrices?: Array<{ bid?: unknown; ask?: unknown }>;
  };
  const profiles = first?.spreadProfilePrices;
  if (!Array.isArray(profiles) || profiles.length === 0) return null;
  for (const profile of profiles) {
    const bid = Number(profile?.bid);
    const ask = Number(profile?.ask);
    if (Number.isFinite(bid) && Number.isFinite(ask) && bid > 0 && ask > 0) {
      return { perOunce: (bid + ask) / 2, updatedAt: new Date() };
    }
  }
  return null;
}

async function loadMetalFromNetwork(symbol: MetalSymbol): Promise<SpotQuote> {
  for (const url of METAL_SOURCES[symbol]) {
    try {
      const json = await fetchJson(url);
      const quote = url.includes("swissquote.com")
        ? parseSwissquoteQuote(json)
        : parseGoldApiQuote(json);
      if (quote) {
        writeCache(CACHE_KEYS[symbol], {
          perOunce: quote.perOunce,
          updatedAt: quote.updatedAt.toISOString(),
        });
        return quote;
      }
    } catch {
      // Fall through to fallback endpoint
    }
  }
  throw new Error(`No ${symbol} spot price`);
}

async function loadMetalWithCache(symbol: MetalSymbol): Promise<SpotQuote> {
  const cached = readCache<{ perOunce: number; updatedAt: string }>(
    CACHE_KEYS[symbol],
    CACHE_TTL_MS,
  );
  if (
    cached &&
    Number.isFinite(cached.perOunce) &&
    cached.perOunce > 0 &&
    typeof cached.updatedAt === "string"
  ) {
    const stamp = new Date(cached.updatedAt);
    if (!Number.isNaN(stamp.getTime())) {
      return { perOunce: cached.perOunce, updatedAt: stamp };
    }
  }
  return loadMetalFromNetwork(symbol);
}

async function loadFxFromNetwork(): Promise<FxQuote> {
  for (const source of FX_SOURCES) {
    try {
      const { rate, date } = source.read(await fetchJson(source.url));
      // Sanity bound: USD/SGD has traded between ~1.2 and ~1.8 for decades.
      if (Number.isFinite(rate) && rate > 1 && rate < 2.5) {
        const quote = { rate, date, source: source.name };
        writeCache(CACHE_KEYS.FX, quote);
        return quote;
      }
    } catch {
      // Try the next source.
    }
  }
  throw new Error("No FX rate");
}

async function loadFxWithCache(): Promise<FxQuote> {
  const cached = readCache<FxQuote>(CACHE_KEYS.FX, CACHE_TTL_MS);
  if (
    cached &&
    Number.isFinite(cached.rate) &&
    cached.rate > 1 &&
    cached.rate < 2.5 &&
    typeof cached.source === "string"
  ) {
    return cached;
  }
  return loadFxFromNetwork();
}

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

const loadXau = () => loadMetalWithCache("XAU");
const loadXag = () => loadMetalWithCache("XAG");

/** Spot gold (USD per troy ounce), cached 15 minutes in localStorage. */
export function useGoldSpot() {
  return usePolled(loadXau, SPOT_REFRESH_MS);
}

/** Spot silver (USD per troy ounce), cached 15 minutes in localStorage. */
export function useSilverSpot() {
  return usePolled(loadXag, SPOT_REFRESH_MS);
}

/** USD -> SGD rate with its source, cached 15 minutes in localStorage. */
export function useUsdSgd() {
  return usePolled(loadFxWithCache, FX_REFRESH_MS);
}

/** Parallel XAU, XAG, and USD/SGD feeds for the rotating hero spot ticker. */
export function usePreciousMetalsSpot() {
  const [state, setState] = useState<{
    xau: SpotQuote | null;
    xag: SpotQuote | null;
    fx: FxQuote | null;
    xauFailed: boolean;
    xagFailed: boolean;
    fxFailed: boolean;
  }>({
    xau: null,
    xag: null,
    fx: null,
    xauFailed: false,
    xagFailed: false,
    fxFailed: false,
  });

  useEffect(() => {
    let cancelled = false;

    const loadAll = async () => {
      const [xauRes, xagRes, fxRes] = await Promise.allSettled([
        loadMetalWithCache("XAU"),
        loadMetalWithCache("XAG"),
        loadFxWithCache(),
      ]);

      if (cancelled) return;

      setState((prev) => ({
        xau: xauRes.status === "fulfilled" ? xauRes.value : prev.xau,
        xag: xagRes.status === "fulfilled" ? xagRes.value : prev.xag,
        fx: fxRes.status === "fulfilled" ? fxRes.value : prev.fx,
        xauFailed: xauRes.status === "rejected" && prev.xau === null,
        xagFailed: xagRes.status === "rejected" && prev.xag === null,
        fxFailed: fxRes.status === "rejected" && prev.fx === null,
      }));
    };

    loadAll();
    const id = window.setInterval(loadAll, SPOT_REFRESH_MS);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  return state;
}
