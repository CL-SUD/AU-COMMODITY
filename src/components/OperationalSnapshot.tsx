"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/config/site";

const COUNT_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function AnimatedFineness() {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [fineness, setFineness] = useState(999.9);
  const [karat, setKarat] = useState(24);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;

    const c1 = animate(0, 999.9, {
      duration: 1.2,
      ease: COUNT_EASE,
      onUpdate: (latest) => setFineness(latest),
      onComplete: () => setFineness(999.9),
    });

    const c2 = animate(0, 24, {
      duration: 1.2,
      ease: COUNT_EASE,
      onUpdate: (latest) => setKarat(Math.round(latest)),
      onComplete: () => setKarat(24),
    });

    return () => {
      c1.stop();
      c2.stop();
    };
  }, [inView, prefersReducedMotion]);

  return (
    <span ref={ref} className="inline-flex items-baseline">
      <span className="inline-block min-w-[5ch]">
        {fineness.toFixed(1)}
      </span>
      <span className="mx-1.5">/</span>
      <span className="inline-block min-w-[3ch]">{karat}K</span>
    </span>
  );
}

function AnimatedPercentage() {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [pct, setPct] = useState(100);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;

    const controls = animate(0, 100, {
      duration: 1.2,
      ease: COUNT_EASE,
      onUpdate: (latest) => setPct(Math.round(latest)),
      onComplete: () => setPct(100),
    });

    return () => controls.stop();
  }, [inView, prefersReducedMotion]);

  return (
    <span ref={ref} className="inline-block min-w-[4.5ch]">
      {pct}%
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
