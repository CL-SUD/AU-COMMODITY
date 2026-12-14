"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import {
  type MetalSymbol,
  TROY_OUNCES_PER_KG,
  useMetalsHistory,
  usePreciousMetalsSpot,
} from "@/lib/spot";
import { SpotSparkline } from "./SpotSparkline";

const ROTATION_INTERVAL_MS = 7500;
const FADE_SWAP_MS = 150;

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

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function GoldPriceTicker() {
  const { t } = useLanguage();
  const { xau, xag, fx, xauFailed, xagFailed } =
    usePreciousMetalsSpot();
  const history = useMetalsHistory(xau, xag);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  const [targetMetal, setTargetMetal] = useState<MetalSymbol>("XAU");
  const [displayedMetal, setDisplayedMetal] = useState<MetalSymbol>("XAU");
  const [isFading, setIsFading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isChartPinned, setIsChartPinned] = useState(false);
  const fadeTimerRef = useRef<number | null>(null);

  const switchMetal = useCallback(
    (next: MetalSymbol) => {
      setTargetMetal(next);
      if (next === displayedMetal && !isFading) return;

      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
      }

      if (prefersReducedMotion) {
        setDisplayedMetal(next);
        setIsFading(false);
        return;
      }

      setIsFading(true);
      fadeTimerRef.current = window.setTimeout(() => {
        setDisplayedMetal(next);
        setIsFading(false);
        fadeTimerRef.current = null;
      }, FADE_SWAP_MS);
    },
    [displayedMetal, isFading, prefersReducedMotion],
  );

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isHovered || isChartPinned || prefersReducedMotion) return;

    const timer = window.setTimeout(() => {
      switchMetal(targetMetal === "XAU" ? "XAG" : "XAU");
    }, ROTATION_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [targetMetal, isHovered, isChartPinned, prefersReducedMotion, switchMetal]);

  const handleDesktopMouseEnter = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      setIsHovered(true);
    }
  };

  const handleDesktopMouseLeave = () => {
    setIsHovered(false);
  };

  const isGold = displayedMetal === "XAU";
  const activeQuote = isGold ? xau : xag;
  const activeFailed = isGold ? xauFailed : xagFailed;
  const activeHistory = isGold ? history.XAU : history.XAG;
  const isChartOpen = isHovered || isChartPinned;

  const rows = [
    { key: "spot.troyOz" as const, label: t("spot.troyOz"), ounces: 1 },
    { key: "spot.kilogram" as const, label: t("spot.kilogram"), ounces: TROY_OUNCES_PER_KG },
  ].map((row) => {
    const inUsd = activeQuote ? activeQuote.perOunce * row.ounces : null;
    return {
      key: row.key,
      label: row.label,
      usd: inUsd !== null ? usd(inUsd) : null,
      sgd: inUsd !== null && fx ? sgd(inUsd * fx.rate) : null,
    };
  });

  const statusKey = activeQuote
    ? ("spot.live" as const)
    : activeFailed
      ? ("spot.cached" as const)
      : ("spot.connecting" as const);
  const status = t(statusKey);

  const fxLine = fx
    ? `USD/SGD ${fx.rate.toFixed(4)} · ${t("spot.ecbRate")}${
        fx.date ? `, ${day.format(new Date(`${fx.date}T00:00:00Z`))}` : ""
      }`
    : t("spot.loadingFx");

  const metalLine = activeQuote
    ? `${t("spot.indicative")} · ${t("spot.updated")} ${time.format(activeQuote.updatedAt)} UTC`
    : `${t("spot.indicative")} · ${t("spot.loadingQuote")}`;

  const dash = <span className="text-gray-500">—</span>;
  const fadeClass = `transition-opacity duration-300 ease-out ${
    isFading ? "opacity-0" : "opacity-100"
  }`;

  return (
    <aside
      aria-label="Spot precious metals price"
      aria-live="polite"
      onMouseEnter={handleDesktopMouseEnter}
      onMouseLeave={handleDesktopMouseLeave}
      className="w-full max-w-md border border-white/12 bg-[#0B1320]/85 sm:w-[440px] md:bg-[#0B1320]/70 md:backdrop-blur-sm"
    >
      <div className="flex items-center justify-between gap-2 border-b border-white/12 px-4 py-3.5 sm:gap-3 sm:px-6 sm:py-4">
        <p
          data-i18n={isGold ? "spot.goldLabel" : "spot.silverLabel"}
          className={`font-mono text-[10px] font-medium tracking-[0.08em] whitespace-nowrap uppercase tabular-nums sm:text-xs sm:tracking-[0.16em] ${
            isGold ? "text-[#D4AF37]" : "text-[#CBD5E1]"
          } ${fadeClass}`}
        >
          {isGold ? t("spot.goldLabel") : t("spot.silverLabel")}
        </p>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div
            role="tablist"
            aria-label="Switch spot metal"
            className="flex items-center gap-0.5 font-mono text-[10px] font-medium tracking-[0.08em] uppercase tabular-nums sm:gap-1.5 sm:text-[11px] sm:tracking-[0.16em]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={targetMetal === "XAU"}
              onClick={() => switchMetal("XAU")}
              className={`-my-1.5 inline-flex min-h-[36px] cursor-pointer items-center px-1 transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] sm:my-0 sm:min-h-0 sm:px-0 ${
                targetMetal === "XAU"
                  ? "text-[#D4AF37]"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              XAU
            </button>
            <span aria-hidden="true" className="text-white/20">
              |
            </span>
            <button
              type="button"
              role="tab"
              aria-selected={targetMetal === "XAG"}
              onClick={() => switchMetal("XAG")}
              className={`-my-1.5 inline-flex min-h-[36px] cursor-pointer items-center px-1 transition-colors duration-200 focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-[#CBD5E1] sm:my-0 sm:min-h-0 sm:px-0 ${
                targetMetal === "XAG"
                  ? "text-[#CBD5E1]"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              XAG
            </button>
          </div>

          <span
            data-i18n={statusKey}
            className="flex items-center gap-1.5 font-mono text-[10px] font-medium tracking-[0.08em] whitespace-nowrap text-gray-400 uppercase tabular-nums sm:text-[11px] sm:tracking-[0.16em]"
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${activeQuote ? "bg-emerald-400" : "bg-gray-500"}`}
            />
            {status}
          </span>
        </div>
      </div>

      <table className="w-full table-fixed text-left">
        <thead>
          <tr className="border-b border-white/12 font-mono text-[11px] font-medium tracking-[0.16em] text-gray-400 uppercase tabular-nums">
            <th scope="col" className="w-[26%] py-2.5 pr-2 pl-4 align-middle font-medium sm:pl-6">
              <span className="sr-only">Unit</span>
              <div
                aria-hidden="true"
                className={`flex h-[46px] w-[46px] flex-col items-center justify-between rounded-[2px] p-[4px] normal-case tracking-normal select-none transition-opacity duration-300 ease-out ${
                  isFading ? "opacity-0" : "opacity-100"
                }`}
                style={
                  isGold
                    ? {
                        border: "1.5px solid #C5A059",
                        color: "#C5A059",
                        backgroundColor: "rgba(197, 160, 89, 0.08)",
                      }
                    : {
                        border: "1.5px solid #CBD5E1",
                        color: "#CBD5E1",
                        backgroundColor: "rgba(203, 213, 225, 0.08)",
                      }
                }
              >
                <span className="self-start font-mono text-[9px] leading-none font-medium tabular-nums">
                  {isGold ? "79" : "47"}
                </span>
                <span className="font-[family-name:var(--font-heading)] text-[18px] leading-none font-medium tracking-[-0.025em]">
                  {isGold ? "Au" : "Ag"}
                </span>
                <span className="font-mono text-[8px] leading-none opacity-80 tabular-nums">
                  {isGold ? "196.97" : "107.87"}
                </span>
              </div>
            </th>
            <th scope="col" className="w-[37%] py-2.5 pr-4 text-right align-middle font-medium sm:pr-6">
              USD
            </th>
            <th scope="col" className="w-[37%] py-2.5 pr-4 text-right align-middle font-medium sm:pr-6">
              SGD
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/12">
          {rows.map((row) => (
            <tr key={row.key}>
              <th
                scope="row"
                data-i18n={row.key}
                className="py-5 pr-2 pl-4 text-sm font-normal whitespace-nowrap text-gray-300 sm:pl-6"
              >
                {row.label}
              </th>
              <td
                className={`py-5 pr-4 text-right font-[family-name:var(--font-heading)] text-base font-medium tracking-[-0.025em] whitespace-nowrap text-white tabular-nums sm:pr-6 sm:text-lg md:text-xl ${fadeClass}`}
              >
                {row.usd ?? dash}
              </td>
              <td
                className={`py-5 pr-4 text-right font-[family-name:var(--font-heading)] text-base font-medium tracking-[-0.025em] whitespace-nowrap text-white tabular-nums sm:pr-6 sm:text-lg md:text-xl ${fadeClass}`}
              >
                {row.sgd ?? dash}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Expandable 3-Month Sparkline Drawer */}
      <div
        id="spot-chart-drawer"
        aria-hidden={isChartOpen ? "false" : "true"}
        inert={!isChartOpen}
        className="grid transition-[grid-template-rows,opacity] duration-[250ms] ease-out"
        style={{
          gridTemplateRows: isChartOpen ? "1fr" : "0fr",
          opacity: isChartOpen ? 1 : 0,
        }}
      >
        <div className="overflow-hidden">
          <SpotSparkline
            points={activeHistory}
            metal={displayedMetal}
            isFading={isFading}
          />
        </div>
      </div>

      <div className="flex items-end justify-between gap-3 border-t border-white/12 px-4 py-3 font-mono text-[11px] font-normal tracking-[0.1em] text-gray-400 uppercase tabular-nums sm:px-6">
        <div className="min-w-0 space-y-1">
          <p className={fadeClass}>{metalLine}</p>
          <p>{fxLine}</p>
        </div>

        <button
          type="button"
          onClick={() => setIsChartPinned((prev) => !prev)}
          aria-expanded={isChartOpen}
          aria-controls="spot-chart-drawer"
          className={`inline-flex min-h-[36px] shrink-0 cursor-pointer items-center border px-2.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.16em] whitespace-nowrap uppercase tabular-nums transition-colors duration-200 sm:min-h-0 sm:px-2 sm:py-1 ${
            isChartOpen
              ? isGold
                ? "border-[#C5A059]/60 text-[#C5A059]"
                : "border-[#CBD5E1]/60 text-[#CBD5E1]"
              : "border-white/15 text-gray-300 hover:border-white/35 hover:text-white"
          }`}
        >
          <span data-i18n="spot.chartBtn">{t("spot.chartBtn")}</span>{" "}
          {isChartOpen ? "▴" : "▾"}
        </button>
      </div>
    </aside>
  );
}
