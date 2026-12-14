"use client";

import { useEffect, useRef, useState } from "react";

interface IngotSpec {
  id: string;
  cx: number;
  topY: number;
  bottomY: number;
  topWidth: number;
  bottomWidth: number;
  insetX: number;
  insetY: number;
  /** Starting horizontal parallax offset at progress = 0 (px in SVG units). */
  initialOffsetX: number;
}

const INGOTS: IngotSpec[] = [
  {
    id: "ingot-small",
    cx: 205,
    topY: 97,
    bottomY: 125,
    topWidth: 136,
    bottomWidth: 184,
    insetX: 8,
    insetY: 4.5,
    initialOffsetX: 55,
  },
  {
    id: "ingot-medium",
    cx: 542,
    topY: 46,
    bottomY: 82,
    topWidth: 176,
    bottomWidth: 236,
    insetX: 10,
    insetY: 5.5,
    initialOffsetX: -55,
  },
  {
    id: "ingot-large",
    cx: 1015,
    topY: 55,
    bottomY: 115,
    topWidth: 268,
    bottomWidth: 356,
    insetX: 14,
    insetY: 8.5,
    initialOffsetX: 55,
  },
];

const DATUM_NODES = [365, 720, 1310] as const;

function renderIngot(spec: IngotSpec, progress: number) {
  const {
    id,
    cx,
    topY,
    bottomY,
    topWidth,
    bottomWidth,
    insetX,
    insetY,
    initialOffsetX,
  } = spec;

  const tl: [number, number] = [cx - topWidth / 2, topY];
  const tr: [number, number] = [cx + topWidth / 2, topY];
  const br: [number, number] = [cx + bottomWidth / 2, bottomY];
  const bl: [number, number] = [cx - bottomWidth / 2, bottomY];

  const itl: [number, number] = [tl[0] + insetX, topY + insetY];
  const itr: [number, number] = [tr[0] - insetX, topY + insetY];
  const ibr: [number, number] = [br[0] - insetX, bottomY - insetY];
  const ibl: [number, number] = [bl[0] + insetX, bottomY - insetY];

  const toPoints = (pts: [number, number][]) =>
    pts.map(([x, y]) => `${x},${y}`).join(" ");

  const offsetX = initialOffsetX * (1 - progress);

  return (
    <g
      key={id}
      stroke="#9E7B3B"
      fill="none"
      strokeLinejoin="miter"
      style={{
        transform: `translateX(${offsetX.toFixed(2)}px)`,
        opacity: progress,
        willChange: "transform, opacity",
        transition: "transform 0.12s linear, opacity 0.15s linear",
      }}
    >
      <polygon
        points={toPoints([tl, tr, br, bl])}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
      <polygon
        points={toPoints([itl, itr, ibr, ibl])}
        strokeWidth="1"
        strokeOpacity="0.65"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1={tl[0]}
        y1={tl[1]}
        x2={itl[0]}
        y2={itl[1]}
        strokeWidth="1"
        strokeOpacity="0.65"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1={tr[0]}
        y1={tr[1]}
        x2={itr[0]}
        y2={itr[1]}
        strokeWidth="1"
        strokeOpacity="0.65"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1={br[0]}
        y1={br[1]}
        x2={ibr[0]}
        y2={ibr[1]}
        strokeWidth="1"
        strokeOpacity="0.65"
        vectorEffect="non-scaling-stroke"
      />
      <line
        x1={bl[0]}
        y1={bl[1]}
        x2={ibl[0]}
        y2={ibl[1]}
        strokeWidth="1"
        strokeOpacity="0.65"
        vectorEffect="non-scaling-stroke"
      />
    </g>
  );
}

/** Full-bleed architectural divider depicting staggered bullion ingots along meridian datum lines. */
export function BullionDivider() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;

      if (mediaQuery.matches) {
        setProgress((prev) => (prev === 1 ? prev : 1));
        return;
      }

      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Scrub 0.0 (entering bottom viewport) -> 1.0 (rising to mid viewport), reversible on scroll up
      const startTop = vh * 0.96;
      const endTop = vh * 0.52;
      const span = Math.max(100, startTop - endTop);
      const raw = (startTop - rect.top) / span;
      const clamped = Math.max(0, Math.min(1, raw));
      const eased = clamped * clamped * (3 - 2 * clamped);

      setProgress((prev) => (Math.abs(prev - eased) < 0.0015 ? prev : eased));
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    mediaQuery.addEventListener("change", scheduleUpdate);

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      mediaQuery.removeEventListener("change", scheduleUpdate);
    };
  }, []);

  const axisScaleX = 0.35 + 0.65 * progress;
  const axisOpacity = 0.3 + 0.7 * progress;
  const waveOpacity = 0.25 + 0.75 * progress;

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden py-10 md:py-14"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 170"
        preserveAspectRatio="xMidYMid meet"
        className="block h-[100px] w-full overflow-visible md:h-[170px]"
        role="presentation"
      >
        {/* Edge-to-edge horizontal datum baseline expanding from center */}
        <line
          x1="-600"
          y1="85"
          x2="2040"
          y2="85"
          stroke="#9E7B3B"
          strokeOpacity="0.45"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
          style={{
            transform: `scaleX(${axisScaleX.toFixed(4)})`,
            transformOrigin: "720px 85px",
            transformBox: "view-box",
            opacity: axisOpacity,
            willChange: "transform, opacity",
            transition: "transform 0.12s linear, opacity 0.15s linear",
          }}
        />

        {/* Subtle gray sine-wave guide curves */}
        <g
          style={{
            opacity: waveOpacity,
            willChange: "opacity",
            transition: "opacity 0.15s linear",
          }}
        >
          <path
            d="M -600,50 C -220,50 -40,55 40,85 C 120,115 155,142 205,142 C 255,142 285,120 365,85 C 445,50 490,28 542,28 C 595,28 625,50 720,85 C 815,120 935,148 1015,148 C 1095,148 1215,120 1310,85 C 1405,50 1620,50 2040,50"
            fill="none"
            stroke="#64748B"
            strokeOpacity="0.35"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M -600,118 C -220,118 -40,109 40,85 C 120,61 155,52 205,52 C 255,52 285,61 365,85 C 445,109 490,122 542,122 C 595,122 625,120 720,85 C 815,50 935,22 1015,22 C 1095,22 1215,50 1310,85 C 1405,120 1620,120 2040,120"
            fill="none"
            stroke="#64748B"
            strokeOpacity="0.35"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </g>

        {/* Vertical hairline ticks & 4px solid gold node dots riding out with center axis */}
        {DATUM_NODES.map((x) => {
          const driftX = (x - 720) * (axisScaleX - 1);
          return (
            <g
              key={x}
              style={{
                transform: `translateX(${driftX.toFixed(2)}px)`,
                opacity: axisOpacity,
                willChange: "transform, opacity",
                transition: "transform 0.12s linear, opacity 0.15s linear",
              }}
            >
              <line
                x1={x}
                y1="77"
                x2={x}
                y2="93"
                stroke="#9E7B3B"
                strokeOpacity="0.45"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
              <circle cx={x} cy="85" r="2" fill="#9E7B3B" />
            </g>
          );
        })}

        {/* Three staggered bullion ingot outlines with opposing horizontal parallax */}
        {INGOTS.map((spec) => renderIngot(spec, progress))}
      </svg>
    </div>
  );
}
