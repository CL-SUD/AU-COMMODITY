"use client";

import { useEffect, useState } from "react";

// Free, keyless spot-price feed that allows browser requests. The site is a
// static export, so the price is fetched by the visitor's browser.
const FEED_URL = "https://api.gold-api.com/price/XAU";
const REFRESH_MS = 60_000;
const TROY_OUNCES_PER_KG = 32.1507466;

interface Quote {
  perOunce: number;
  updatedAt: Date;
}

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const time = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "UTC",
});

export function GoldPriceTicker() {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const res = await fetch(FEED_URL, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: { price?: unknown; updatedAt?: unknown } = await res.json();
        const price = Number(data.price);
        if (!Number.isFinite(price) || price <= 0) throw new Error("No price");
        const stamp =
          typeof data.updatedAt === "string" ? new Date(data.updatedAt) : new Date();
        if (!cancelled) {
          setQuote({
            perOunce: price,
            updatedAt: Number.isNaN(stamp.getTime()) ? new Date() : stamp,
          });
          setFailed(false);
        }
      } catch {
        // Keep showing the last good quote; only flag failure if we have none.
        if (!cancelled) setFailed(true);
      }
    }

    load();
    const id = window.setInterval(load, REFRESH_MS);
    return () => {
      cancelled = true;
      window.clearInterval(id);
    };
  }, []);

  const rows = [
    { label: "Per troy ounce", value: quote ? usd.format(quote.perOunce) : null },
    {
      label: "Per kilogram",
      value: quote ? usd.format(quote.perOunce * TROY_OUNCES_PER_KG) : null,
    },
  ];

  return (
    <aside
      aria-label="Spot gold price"
      aria-live="polite"
      className="w-full max-w-sm border border-white/12 bg-[#0B1320]/70 backdrop-blur-sm"
    >
      <div className="flex items-center justify-between border-b border-white/12 px-6 py-4">
        <p className="text-xs font-medium tracking-[0.2em] text-[#D4B46A] uppercase">
          Spot Gold · XAU/USD
        </p>
        <span className="flex items-center gap-2 text-[11px] tracking-[0.15em] text-gray-400 uppercase">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full ${
              quote ? "bg-emerald-400" : "bg-gray-500"
            }`}
          />
          {quote ? "Live" : failed ? "Offline" : "Loading"}
        </span>
      </div>

      <dl className="divide-y divide-white/12">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline justify-between gap-6 px-6 py-5">
            <dt className="text-sm text-gray-300">{row.label}</dt>
            <dd className="font-[family-name:var(--font-heading)] text-2xl font-medium tracking-[-0.01em] text-white tabular-nums">
              {row.value ?? <span className="text-gray-500">—</span>}
            </dd>
          </div>
        ))}
      </dl>

      <p className="border-t border-white/12 px-6 py-3 text-[11px] tracking-[0.08em] text-gray-400">
        {quote
          ? `Indicative spot · Updated ${time.format(quote.updatedAt)} UTC`
          : failed
            ? "Indicative spot · Price feed unavailable"
            : "Indicative spot · Fetching price…"}
      </p>
    </aside>
  );
}
