"use client";

import { TROY_OUNCES_PER_KG, useGoldSpot, useUsdSgd } from "@/lib/spot";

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

export function GoldPriceTicker() {
  const { value: gold, failed: goldFailed } = useGoldSpot();
  const { value: fx, failed: fxFailed } = useUsdSgd();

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
      className="w-full max-w-md border border-white/12 bg-[#0B1320]/85 md:bg-[#0B1320]/70 md:backdrop-blur-sm"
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
