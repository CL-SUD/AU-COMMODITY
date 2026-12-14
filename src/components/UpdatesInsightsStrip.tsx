"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations";
import wgcUpdates from "../../data/wgc-updates.json";
import {
  EditorialStaggerGrid,
  EditorialStaggerItem,
} from "./EditorialReveal";
import {
  MarketBriefDrawer,
  type WgcUpdateItem,
} from "./MarketBriefDrawer";

const ALL_ITEMS = wgcUpdates.items as WgcUpdateItem[];
const TICKER_ITEMS = ALL_ITEMS.slice(0, 3);

export function UpdatesInsightsStrip() {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <section
        aria-label="Updates and Market Insights"
        className="border-b border-gray-200 bg-white"
      >
        <div className="mx-auto max-w-site px-6 py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-10">
            <p
              data-i18n="updates.label"
              className="shrink-0 font-mono text-[11px] font-medium tracking-[0.16em] text-[#A8823A] uppercase tabular-nums"
            >
              {t("updates.label")}
            </p>

            <EditorialStaggerGrid className="grid flex-1 grid-cols-1 divide-y divide-gray-200 md:grid-cols-3 md:divide-x md:divide-y-0">
              {TICKER_ITEMS.map((item, idx) => (
                <EditorialStaggerItem
                  key={item.url}
                  className={
                    idx === 0
                      ? "py-3 md:py-0 md:pr-6"
                      : idx === TICKER_ITEMS.length - 1
                        ? "py-3 md:py-0 md:pl-6"
                        : "py-3 md:px-6 md:py-0"
                  }
                >
                  <div
                    onClick={() => setActiveIndex(idx)}
                    className="group flex cursor-pointer items-center justify-between gap-4 transition-colors duration-300 ease-out"
                  >
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveIndex(idx);
                      }}
                      aria-haspopup="dialog"
                      aria-expanded={activeIndex === idx}
                      aria-controls="market-brief-drawer"
                      className="min-w-0 flex-1 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8823A]"
                    >
                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-[11px] font-normal tracking-[0.16em] text-[#4B5563] uppercase tabular-nums">
                        <span className="whitespace-nowrap">{item.date}</span>
                        <span aria-hidden="true" className="text-gray-300">
                          /
                        </span>
                        <span
                          data-i18n={`updates.cat.${item.category}`}
                          className="whitespace-nowrap"
                        >
                          {t(`updates.cat.${item.category}` as TranslationKey) || item.category}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-sm leading-[1.6] font-medium text-[#111827] transition-colors duration-300 ease-out group-hover:text-[#A8823A]">
                        {item.title}
                      </p>
                    </button>

                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open directly on World Gold Council"
                      aria-label={`Open "${item.title}" directly on World Gold Council`}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center text-[#4B5563] transition-all duration-300 ease-out group-hover:translate-x-1 hover:text-[#A8823A] group-hover:text-[#A8823A] sm:h-8 sm:w-8"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </EditorialStaggerItem>
              ))}
            </EditorialStaggerGrid>
          </div>
        </div>
      </section>

      <MarketBriefDrawer
        items={ALL_ITEMS}
        activeIndex={activeIndex}
        sourceLabel={wgcUpdates.source}
        onClose={() => setActiveIndex(null)}
        onSelectIndex={(index) => setActiveIndex(index)}
      />
    </>
  );
}
