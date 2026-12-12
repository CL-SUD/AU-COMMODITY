import { SITE_CONFIG } from "@/config/site";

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
              <p className="font-[family-name:var(--font-heading)] text-[15px] font-medium tracking-[-0.025em] text-[#F8F9FA] tabular-nums sm:text-xl xl:text-2xl">
                <span className="whitespace-nowrap">{metric.value}</span>
              </p>
              <p className="mt-1.5 font-mono text-[11px] leading-[1.6] font-normal tracking-[0.16em] text-[#9CA3AF] uppercase tabular-nums sm:text-xs">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
