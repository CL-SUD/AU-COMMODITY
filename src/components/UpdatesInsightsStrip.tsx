import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import {
  EditorialStaggerGrid,
  EditorialStaggerItem,
} from "./EditorialReveal";

export function UpdatesInsightsStrip() {
  const { updatesStrip } = SITE_CONFIG;

  return (
    <section
      aria-label="Updates and Market Insights"
      className="border-b border-gray-200 bg-white"
    >
      <div className="mx-auto max-w-site px-6 py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-10">
          <p className="shrink-0 text-[11px] font-semibold tracking-[0.2em] text-[#A8823A] uppercase">
            {updatesStrip.label}
          </p>

          <EditorialStaggerGrid className="grid flex-1 grid-cols-1 divide-y divide-gray-200 md:grid-cols-3 md:divide-x md:divide-y-0">
            {updatesStrip.items.map((item, idx) => (
              <EditorialStaggerItem
                key={item.title}
                className={
                  idx === 0
                    ? "py-3 md:py-0 md:pr-6"
                    : idx === updatesStrip.items.length - 1
                      ? "py-3 md:py-0 md:pl-6"
                      : "py-3 md:px-6 md:py-0"
                }
              >
                <a
                  href={item.href}
                  className="group flex items-center justify-between gap-4 transition-colors duration-300 ease-out"
                >
                  <div>
                    <div className="tabular-data flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[10.5px] tracking-[0.1em] text-[#4B5563] uppercase">
                      <span className="whitespace-nowrap">{item.date}</span>
                      <span aria-hidden="true" className="text-gray-300">
                        /
                      </span>
                      <span className="whitespace-nowrap">{item.category}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#111827] transition-colors duration-300 ease-out group-hover:text-[#A8823A]">
                      {item.title}
                    </p>
                  </div>

                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-[#4B5563] transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:text-[#A8823A]"
                    aria-hidden="true"
                  />
                </a>
              </EditorialStaggerItem>
            ))}
          </EditorialStaggerGrid>
        </div>
      </div>
    </section>
  );
}
