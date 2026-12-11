"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_CONFIG } from "@/config/site";

const DURATION_MS = 1200;

/** Matches the site's cubic-bezier(0.22, 1, 0.36, 1) closely enough. */
const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

/**
 * Returns a 0..1 progress value that runs once, the first time `ref` scrolls
 * into view. Starts and stays at 1 for reduced-motion users or without
 * IntersectionObserver, so the final figures always show.
 */
function useCountUp<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (
      !el ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION_MS);
          setProgress(easeOutQuart(t));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        setProgress(0);
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return { ref, progress };
}

function AnimatedAuFineness() {
  const { ref, progress } = useCountUp<HTMLSpanElement>();

  return (
    <span ref={ref} className="inline-flex items-baseline whitespace-nowrap">
      <span className="inline-block min-w-[4.4ch]">
        {(999.9 * progress).toFixed(1)}
      </span>
      <span className="ml-1">AU</span>
    </span>
  );
}

export function OperationalSnapshot() {
  return (
    <section
      aria-label="Key Operational Metrics"
      className="bg-[#0B0D10]"
      style={{
        borderTop: "1px solid rgba(158, 123, 59, 0.28)",
        borderBottom: "1px solid rgba(158, 123, 59, 0.28)",
      }}
    >
      <div className="mx-auto max-w-site px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {SITE_CONFIG.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-7 sm:py-9 ${
                idx % 2 === 0
                  ? "border-r border-white/[0.08] pr-4 sm:pr-6"
                  : "pl-4 sm:pl-6"
              } ${
                idx >= 2
                  ? "border-t border-white/[0.08] lg:border-t-0"
                  : ""
              } ${
                idx === 0
                  ? "lg:pr-8 lg:pl-0"
                  : idx === SITE_CONFIG.metrics.length - 1
                    ? "lg:border-r-0 lg:pr-0 lg:pl-8"
                    : "lg:border-r lg:border-white/[0.08] lg:px-8"
              }`}
            >
              <p className="tabular-data font-[family-name:var(--font-heading)] text-base font-semibold tracking-[-0.02em] text-[#F8F9FA] sm:text-xl xl:text-2xl">
                {metric.kind === "au-fineness" ? (
                  <AnimatedAuFineness />
                ) : (
                  <span className="whitespace-nowrap">{metric.value}</span>
                )}
              </p>
              <p className="mt-1.5 text-xs tracking-[0.02em] text-[#9CA3AF] sm:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
