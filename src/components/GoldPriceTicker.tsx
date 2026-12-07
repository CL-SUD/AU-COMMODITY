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

const TROY_OUNCES_PER_KG = 32.1507466;

interface GoldQuote {
  perOunce: number;
  updatedAt: Date;
}

interface FxQuote {
  rate: number;
  date: string | null;
  source: string;
}

const amount = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
// Explicit prefixes so the two dollar columns can't be confused.
const usd = (n: number) => `$${amount.format(n)}`;
const sgd = (n: number) => `S$${amount.format(n)}`;

const time = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
});

const day = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  timeZone: "UTC",
});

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

export function GoldPriceTicker() {
  const { value: gold, failed: goldFailed } = usePolled(loadGold, GOLD_REFRESH_MS);
  const { value: fx, failed: fxFailed } = usePolled(loadFx, FX_REFRESH_MS);

  const rows = [
    { label: "Troy oz", ounces: 1 },
    { label: "Kilogram", ounces: TROY_OUNCES_PER_KG },
  ].map((row) => {
    const inUsd = gold ? gold.perOunce * row.ounces : null;
    return {
      label: row.label,
      usd: inUsd !== null ? usd(inUsd) : null,
      sgd: inUsd !== null && fx ? sgd(inUsd * fx.rate) : null,
    };
  });

  const status = gold ? "Live" : goldFailed ? "Offline" : "Loading";

  const fxLine = fx
    ? `USD/SGD ${fx.rate.toFixed(4)} · ${fx.source}${
        fx.date ? `, ${day.format(new Date(`${fx.date}T00:00:00Z`))}` : ""
      }`
    : fxFailed
      ? "USD/SGD rate unavailable"
      : "Fetching USD/SGD rate…";

  const goldLine = gold
    ? `Indicative spot · Updated ${time.format(gold.updatedAt)} UTC`
    : goldFailed
      ? "Indicative spot · Price feed unavailable"
      : "Indicative spot · Fetching price…";

  const dash = <span className="text-gray-500">—</span>;

  return (
    <aside
      aria-label="Spot gold price"
      aria-live="polite"
      className="w-full max-w-md border border-white/12 bg-[#0B1320]/70 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between border-b border-white/12 px-4 py-4 sm:px-6">
        <p className="text-xs font-medium tracking-[0.2em] text-[#D4B46A] uppercase">
          Spot Gold · XAU
        </p>
        <span className="flex items-center gap-2 text-[11px] tracking-[0.15em] text-gray-400 uppercase">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${gold ? "bg-emerald-400" : "bg-gray-500"}`}
          />
          {status}
        </span>
      </div>

      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-white/12 text-[11px] tracking-[0.15em] text-gray-400 uppercase">
            <th scope="col" className="py-3 pr-2 pl-4 font-medium sm:pl-6">
              <span className="sr-only">Unit</span>
            </th>
            <th scope="col" className="py-3 pr-4 text-right font-medium sm:pr-6">
              USD
            </th>
            <th scope="col" className="py-3 pr-4 text-right font-medium sm:pr-6">
              SGD
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/12">
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="py-5 pr-2 pl-4 text-sm font-normal whitespace-nowrap text-gray-300 sm:pl-6">
                {row.label}
              </th>
              <td className="py-5 pr-4 text-right font-[family-name:var(--font-heading)] text-base sm:pr-6 sm:text-lg md:text-xl font-medium tracking-[-0.01em] whitespace-nowrap text-white tabular-nums">
                {row.usd ?? dash}
              </td>
              <td className="py-5 pr-4 text-right font-[family-name:var(--font-heading)] text-base sm:pr-6 sm:text-lg md:text-xl font-medium tracking-[-0.01em] whitespace-nowrap text-white tabular-nums">
                {row.sgd ?? dash}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="space-y-1 border-t border-white/12 px-4 py-3 sm:px-6 text-[11px] tracking-[0.08em] text-gray-400">
        <p>{goldLine}</p>
        <p>{fxLine}</p>
      </div>
    </aside>
  );
}
