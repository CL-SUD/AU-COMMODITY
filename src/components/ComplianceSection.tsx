import { SITE_CONFIG } from "@/config/site";
import {
  EditorialReveal,
  EditorialStaggerGrid,
  EditorialStaggerItem,
} from "./EditorialReveal";

export function ComplianceSection() {
  const { compliance } = SITE_CONFIG;

  return (
    <section
      id="compliance"
      className="border-b border-white/12 bg-[#0B1320] py-28 text-white"
    >
      <div className="mx-auto max-w-site px-6">
        <EditorialReveal>
          <div className="grid grid-cols-1 items-end gap-8 border-b border-white/12 pb-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#D4B46A] uppercase tabular-nums">
                {compliance.eyebrow}
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-heading)] text-3xl leading-[1.15] font-medium tracking-[-0.025em] text-white md:text-4xl">
                {compliance.headline}
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm leading-[1.6] font-normal text-gray-300 md:text-base">
                {compliance.intro}
              </p>
            </div>
          </div>
        </EditorialReveal>

        <EditorialStaggerGrid className="mt-12 grid grid-cols-1 divide-y divide-white/12 border-b border-white/12 md:grid-cols-3 md:divide-x md:divide-y-0">
          {compliance.columns.map((item, idx) => (
            <EditorialStaggerItem
              key={item.title}
              className={`rounded-none border-t border-[#A8823A] py-8 shadow-none md:pb-10 ${
                idx === 0
                  ? "md:pr-8"
                  : idx === compliance.columns.length - 1
                    ? "md:pl-8"
                    : "md:px-8"
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/12 pb-4">
                <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#D4B46A] uppercase tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              <h3 className="mt-5 font-[family-name:var(--font-heading)] text-xl font-medium tracking-[-0.025em] text-white">
                {item.title}
              </h3>

              <p className="mt-4 text-sm leading-[1.6] font-normal text-gray-300">
                {item.detail}
              </p>
            </EditorialStaggerItem>
          ))}
        </EditorialStaggerGrid>
      </div>
    </section>
  );
}
