"use client";

import { useId, useMemo, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { HistoryPoint, MetalSymbol } from "@/lib/spot";

interface SpotSparklineProps {
  points: HistoryPoint[];
  metal: MetalSymbol;
  isFading: boolean;
}

const SVG_W = 360;
const SVG_H = 72;
const PAD_X = 4;
const PAD_TOP = 8;
const PAD_BOTTOM = 6;

const priceFmt = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const shortDateFmt = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  timeZone: "UTC",
});

function formatDateUpper(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return shortDateFmt.format(parsed).toUpperCase();
}

export function SpotSparkline({ points, metal, isFading }: SpotSparklineProps) {
  const { t } = useLanguage();
  const gradId = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const [scrubIndex, setScrubIndex] = useState<number | null>(null);

  const isGold = metal === "XAU";
  const strokeColor = isGold ? "#C5A059" : "#CBD5E1";
  const gradientStop = isGold
    ? "rgba(197, 160, 89, 0.18)"
    : "rgba(203, 213, 225, 0.18)";

  const stats = useMemo(() => {
    if (points.length === 0) {
      return {
        coords: [] as Array<{ x: number; y: number; point: HistoryPoint }>,
        linePath: "",
        areaPath: "",
        low: 0,
        high: 0,
        pctChange: 0,
      };
    }

    let low = points[0].close;
    let high = points[0].close;
    for (const p of points) {
      if (p.close < low) low = p.close;
      if (p.close > high) high = p.close;
    }

    const first = points[0].close;
    const last = points[points.length - 1].close;
    const pctChange = first > 0 ? ((last - first) / first) * 100 : 0;

    const spanX = SVG_W - PAD_X * 2;
    const spanY = SVG_H - PAD_TOP - PAD_BOTTOM;
    const range = high - low || 1;

    const coords = points.map((point, idx) => {
      const ratioX = points.length > 1 ? idx / (points.length - 1) : 0.5;
      const ratioY = (point.close - low) / range;
      const x = PAD_X + ratioX * spanX;
      const y = PAD_TOP + (1 - ratioY) * spanY;
      return { x, y, point };
    });

    const linePath = coords
      .map(
        (c, i) =>
          `${i === 0 ? "M" : "L"}${c.x.toFixed(2)},${c.y.toFixed(2)}`,
      )
      .join(" ");

    const lastCoord = coords[coords.length - 1];
    const firstCoord = coords[0];
    const areaPath = `${linePath} L${lastCoord.x.toFixed(2)},${SVG_H} L${firstCoord.x.toFixed(2)},${SVG_H} Z`;

    return { coords, linePath, areaPath, low, high, pctChange };
  }, [points]);

  const updateScrubFromClientX = (clientX: number) => {
    const svg = svgRef.current;
    if (!svg || stats.coords.length === 0) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const idx = Math.round(ratio * (stats.coords.length - 1));
    setScrubIndex(idx);
  };

  const activePoint =
    scrubIndex !== null ? (stats.coords[scrubIndex] ?? null) : null;

  const pctSign = stats.pctChange >= 0 ? "+" : "";
  const pctColor =
    stats.pctChange >= 0 ? "text-emerald-400" : "text-rose-300";

  return (
    <div
      className={`border-t border-white/12 px-4 pt-3 pb-2.5 transition-opacity duration-300 ease-out sm:px-6 ${
        isFading ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Desk Readout Strip */}
      <div className="mb-2 flex items-center justify-between gap-3 font-mono text-[11px] font-medium tracking-[0.16em] uppercase tabular-nums">
        <span className={`font-medium whitespace-nowrap ${pctColor}`}>
          {pctSign}
          {stats.pctChange.toFixed(1)}% {t("spot.3mSuffix")}
        </span>

        {activePoint ? (
          <span className="font-medium whitespace-nowrap text-white">
            {formatDateUpper(activePoint.point.date)} · $
            {priceFmt.format(activePoint.point.close)}
          </span>
        ) : (
          <span className="whitespace-nowrap text-gray-400">
            {t("spot.low")} ${priceFmt.format(stats.low)} · {t("spot.high")} $
            {priceFmt.format(stats.high)}
          </span>
        )}
      </div>

      {/* Interactive Sparkline */}
      <svg
        ref={svgRef}
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        role="img"
        aria-label={`3-month daily ${metal} price movement sparkline`}
        onMouseMove={(e) => updateScrubFromClientX(e.clientX)}
        onMouseLeave={() => setScrubIndex(null)}
        onTouchStart={(e) => {
          if (e.touches[0]) updateScrubFromClientX(e.touches[0].clientX);
        }}
        onTouchMove={(e) => {
          if (e.touches[0]) updateScrubFromClientX(e.touches[0].clientX);
        }}
        onTouchEnd={() => setScrubIndex(null)}
        onTouchCancel={() => setScrubIndex(null)}
        className="h-[68px] w-full touch-none select-none"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={gradientStop} />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
          </linearGradient>
        </defs>

        {stats.areaPath && (
          <path d={stats.areaPath} fill={`url(#${gradId})`} />
        )}

        {stats.linePath && (
          <path
            d={stats.linePath}
            fill="none"
            stroke={strokeColor}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {activePoint && (
          <g pointerEvents="none">
            <line
              x1={activePoint.x}
              y1={4}
              x2={activePoint.x}
              y2={SVG_H - 2}
              stroke="rgba(255, 255, 255, 0.28)"
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <circle
              cx={activePoint.x}
              cy={activePoint.y}
              r="5.5"
              fill={strokeColor}
              fillOpacity="0.28"
            />
            <circle
              cx={activePoint.x}
              cy={activePoint.y}
              r="2.75"
              fill={strokeColor}
              stroke="#0B1320"
              strokeWidth="1.25"
            />
          </g>
        )}
      </svg>
    </div>
  );
}
