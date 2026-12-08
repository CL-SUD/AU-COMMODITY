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

function AnimatedFineness() {
  const { ref, progress } = useCountUp<HTMLSpanElement>();

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <span className="inline-block min-w-[5ch]">
        {(999.9 * progress).toFixed(1)}
      </span>
      <span className="mx-1.5">/</span>
      <span className="inline-block min-w-[3ch]">{Math.round(24 * progress)}K</span>
    </span>
  );
}

function AnimatedPercentage() {
  const { ref, progress } = useCountUp<HTMLSpanElement>();

  return (
    <span ref={ref} className="inline-block min-w-[4.5ch]">
      {Math.round(100 * progress)}%
    </span>
  );
}

export function OperationalSnapshot() {
  return (
    <section
      aria-label="Key Operational Metrics"
      className="border-b border-[#E5E7EB] bg-white"
    >
      <div className="mx-auto max-w-site px-6">
        <div className="grid grid-cols-1 divide-y divide-[#E5E7EB] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {SITE_CONFIG.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-8 sm:py-10 ${
                idx === 0
                  ? "lg:pr-8"
                  : idx === SITE_CONFIG.metrics.length - 1
                    ? "lg:pl-8"
                    : "lg:px-8"
              } ${idx % 2 === 1 ? "sm:pl-8 lg:pl-8" : "sm:pr-8"} ${
                idx >= 2 ? "sm:border-t sm:border-[#E5E7EB] lg:border-t-0" : ""
              }`}
            >
              <p className="tabular-data text-xl font-semibold tracking-[-0.02em] text-[#111827] lg:text-[21px] xl:text-2xl">
                {metric.kind === "fineness" ? (
                  <AnimatedFineness />
                ) : metric.kind === "percentage" ? (
                  <AnimatedPercentage />
                ) : (
                  <span className="whitespace-nowrap">{metric.value}</span>
                )}
              </p>
              <p className="mt-2 text-sm text-[#4B5563]">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
