"use client";

import { SITE_CONFIG } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations";

export function OperationalSnapshot() {
  const { t } = useLanguage();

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
          {SITE_CONFIG.metrics.map((metric, idx) => {
            const num = String(idx + 1).padStart(2, "0");
            const valueKey = `metrics.${num}.value` as TranslationKey;
            const labelKey = `metrics.${num}.label` as TranslationKey;

            return (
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
                <p className="font-[family-name:var(--font-heading)] text-[13px] font-medium tracking-[-0.025em] text-[#F8F9FA] tabular-nums min-[400px]:text-[15px] sm:text-xl xl:text-2xl">
                  <span data-i18n={valueKey} className="whitespace-nowrap">
                    {t(valueKey)}
                  </span>
                </p>
                <p
                  data-i18n={labelKey}
                  className="mt-1.5 font-mono text-[11px] leading-[1.6] font-normal tracking-[0.16em] text-[#9CA3AF] uppercase tabular-nums sm:text-xs"
                >
                  {t(labelKey)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
