import { SITE_CONFIG } from "@/config/site";
import { BullionDivider } from "./BullionDivider";
import {
  EditorialReveal,
  EditorialStaggerGrid,
  EditorialStaggerItem,
} from "./EditorialReveal";

export function WhatWeDoSection() {
  const { whatWeDo } = SITE_CONFIG;

  return (
    <section
      id="what-we-do"
      className="border-b border-[#E5E7EB] bg-[#F5F6F8] py-20 md:py-28"
    >
      <div className="mx-auto max-w-site px-6">
        {/* Asymmetric Trafigura-style top split */}
        <EditorialReveal>
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#9E7B3B] uppercase tabular-nums">
                {whatWeDo.eyebrow}
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-heading)] text-3xl leading-[1.15] font-medium tracking-[-0.025em] text-[#111827] md:text-4xl">
                {whatWeDo.headline}
              </h2>
            </div>

            <div className="space-y-5 lg:col-span-7 lg:pt-8">
              <p className="font-[family-name:var(--font-heading)] text-xl leading-[1.45] font-medium tracking-[-0.025em] text-[#0B0D10] md:text-[22px]">
                {whatWeDo.leadStatement}
              </p>
              <p className="text-base leading-[1.6] font-normal text-[#4B5563] md:text-[17px]">
                {whatWeDo.description}
              </p>
            </div>
          </div>
        </EditorialReveal>
      </div>

      {/* Full-bleed architectural bullion & meridian section divider */}
      <BullionDivider />

      {/* 3 Architectural Supply Chain & Assay Pillars */}
      <div id="supply-chain-assay" className="mx-auto max-w-site px-6">
        <EditorialReveal>
            <div className="mb-8 flex items-center justify-between">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#A8823A] uppercase tabular-nums">
                {whatWeDo.pillarsEyebrow}
              </p>
              <span className="hidden font-mono text-xs font-medium tracking-[0.16em] text-[#4B5563] uppercase tabular-nums sm:inline">
                01 — 03 CORE OPERATIONS
              </span>
            </div>
          </EditorialReveal>

          <EditorialStaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {whatWeDo.pillars.map((pillar) => (
              <EditorialStaggerItem key={pillar.index} className="flex">
                <article className="group relative flex w-full flex-col justify-between rounded-none border border-[#E5E7EB] bg-white p-8 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#111827]/35">
                  {/* 1px top border in #A8823A scaling 0% -> 100% horizontally on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[#A8823A] transition-transform duration-300 ease-out group-hover:scale-x-100"
                  />

                  <div>
                    <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-4">
                      <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#A8823A] uppercase tabular-nums">
                        {pillar.index}
                      </span>
                      <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#4B5563] uppercase tabular-nums">
                        {pillar.specTag}
                      </span>
                    </div>

                    <h3 className="mt-6 font-[family-name:var(--font-heading)] text-xl font-medium tracking-[-0.025em] text-[#111827]">
                      <span className="font-mono text-sm font-medium tracking-[0.16em] text-[#4B5563] uppercase tabular-nums">
                        {pillar.index} /{" "}
                      </span>
                      {pillar.title}
                    </h3>

                    <p className="mt-4 text-sm leading-[1.6] font-normal text-[#4B5563] md:text-[15px]">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4">
                    <div className="h-px w-8 bg-[#A8823A] transition-all duration-300 ease-out group-hover:w-14" />
                  </div>
                </article>
              </EditorialStaggerItem>
            ))}
          </EditorialStaggerGrid>
      </div>
    </section>
  );
}
