import Image from "next/image";
import { SITE_CONFIG } from "@/config/site";
import { EditorialReveal } from "./EditorialReveal";

export function SourcingAssaySection() {
  const { sourcingAssay } = SITE_CONFIG;

  return (
    <section
      id="sourcing-assay"
      className="border-b border-[#E5E7EB] bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-site px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[11fr_9fr] lg:gap-16">
          {/* Left 55%: Sharp architectural 4:3 frame with slow 1.03x hover zoom */}
          <EditorialReveal>
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-none border border-[#E5E7EB] bg-[#0B1320]">
              <Image
                src={sourcingAssay.imagePath}
                alt={sourcingAssay.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover object-[82%_58%] transition-transform duration-[700ms] ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1320]/65 via-transparent to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/15 bg-[#0B1320]/70 px-5 py-3 backdrop-blur-[2px]">
                <span className="tabular-data text-[11px] font-medium tracking-[0.18em] text-[#D4B46A] uppercase">
                  VERIFIED CUSTODY &amp; ASSAY
                </span>
                <span className="tabular-data text-[11px] tracking-[0.16em] text-gray-300 uppercase">
                  999.9 FINENESS BENCHMARK
                </span>
              </div>
            </div>
          </EditorialReveal>

          {/* Right 45%: Generous whitespace block with eyebrow, large statement, and 1px separator */}
          <EditorialReveal delay={0.08}>
            <div className="lg:pl-6">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A8823A] uppercase">
                {sourcingAssay.eyebrow}
              </p>

              <h2 className="mt-5 font-[family-name:var(--font-heading)] text-2xl leading-[1.25] font-medium tracking-[-0.02em] text-[#111827] md:text-3xl">
                {sourcingAssay.statement}
              </h2>

              <div aria-hidden="true" className="my-8 h-px w-full bg-[#E5E7EB]" />

              <p className="text-base leading-[1.75] text-[#4B5563]">
                {sourcingAssay.detail}
              </p>

              <div className="mt-8 grid grid-cols-2 divide-x divide-[#E5E7EB] border-t border-[#E5E7EB] pt-6">
                {sourcingAssay.specs.map((spec, idx) => (
                  <div
                    key={spec.label}
                    className={idx === 0 ? "pr-6" : "pl-6"}
                  >
                    <p className="text-[11px] font-semibold tracking-[0.16em] text-[#4B5563] uppercase">
                      {spec.label}
                    </p>
                    <p className="tabular-data mt-1.5 text-sm font-semibold text-[#111827]">
                      {spec.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
