"use client";

import { useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations";

export interface WgcUpdateItem {
  title: string;
  date: string;
  url: string;
  category: string;
  author?: string;
  highlights: string[];
}

interface MarketBriefDrawerProps {
  items: WgcUpdateItem[];
  activeIndex: number | null;
  sourceLabel: string;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function MarketBriefDrawer({
  items,
  activeIndex,
  sourceLabel,
  onClose,
  onSelectIndex,
}: MarketBriefDrawerProps) {
  const { t } = useLanguage();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isOpen = activeIndex !== null && Boolean(items[activeIndex]);
  const activeItem = isOpen && activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight" && activeIndex !== null) {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (event.key === "ArrowLeft" && activeIndex !== null) {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onSelectIndex]);

  const highlights = activeItem?.highlights ?? [];
  const total = items.length;
  const currentNum = activeIndex !== null ? activeIndex + 1 : 1;

  return (
    <>
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        data-open={isOpen ? "" : undefined}
        className="brief-backdrop fixed inset-0 z-[65] bg-[#0B1320]/70 backdrop-blur-[2px]"
      />

      {/* Slide-over Quick-Brief Drawer */}
      <aside
        id="market-brief-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={activeItem ? activeItem.title : "Market Brief Preview"}
        aria-hidden={!isOpen}
        inert={!isOpen}
        data-open={isOpen ? "" : undefined}
        className="brief-drawer fixed inset-y-0 right-0 z-[70] flex w-full max-w-xl flex-col border-l border-[#A8823A]/30 bg-[#050505] text-white"
      >
        {/* Top Metadata Bar */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/12 px-6 sm:px-8">
          <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-[#D4B46A] uppercase tabular-nums">
            <span>{activeItem?.date ?? ""}</span>
            <span aria-hidden="true" className="text-white/30">
              /
            </span>
            <span data-i18n={activeItem ? `updates.cat.${activeItem.category}` : undefined}>
              {activeItem
                ? (t(`updates.cat.${activeItem.category}` as TranslationKey) || activeItem.category)
                : ""}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close market brief drawer"
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-colors duration-[250ms] ease-out hover:border-[#A8823A] hover:text-[#D4B46A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        {activeItem && (
          <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-8 sm:py-10">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-gray-400 uppercase tabular-nums">
              {sourceLabel}
              {activeItem.author ? ` · ${activeItem.author}` : ""}
            </p>

            <h2 className="mt-4 font-[family-name:var(--font-heading)] text-2xl leading-[1.22] font-medium tracking-[-0.025em] text-white sm:text-[28px]">
              {activeItem.title}
            </h2>

            <div
              aria-hidden="true"
              className="my-7 h-px w-full bg-white/12"
            />

            <div>
              <p
                data-i18n="updates.highlights"
                className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#D4B46A] uppercase tabular-nums"
              >
                {t("updates.highlights")}
              </p>

              {highlights.length > 0 ? (
                <ul className="mt-5 space-y-4">
                  {highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3.5 text-sm leading-[1.6] font-normal text-gray-300 sm:text-[15px]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-[#A8823A]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p
                  data-i18n="updates.fallback"
                  className="mt-4 text-sm leading-[1.6] font-normal text-gray-300"
                >
                  {t("updates.fallback")}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Footer Actions */}
        {activeItem && (
          <div className="shrink-0 border-t border-white/12 bg-[#050505] px-6 py-6 sm:px-8">
            {total > 1 && activeIndex !== null && (
              <div className="mb-5 flex items-center justify-between border-b border-white/12 pb-4">
                <span className="font-mono text-[11px] font-normal tracking-[0.16em] text-gray-400 uppercase tabular-nums">
                  {t("updates.brief")} {String(currentNum).padStart(2, "0")} /{" "}
                  {String(total).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectIndex((activeIndex - 1 + total) % total)
                    }
                    className="inline-flex h-10 items-center gap-1.5 border border-white/15 px-3.5 text-[11px] font-medium tracking-[0.14em] text-gray-300 uppercase transition-colors duration-[250ms] ease-out hover:border-[#A8823A] hover:text-white sm:h-8 sm:px-3"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span data-i18n="updates.prev">{t("updates.prev")}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectIndex((activeIndex + 1) % total)}
                    className="inline-flex h-10 items-center gap-1.5 border border-white/15 px-3.5 text-[11px] font-medium tracking-[0.14em] text-gray-300 uppercase transition-colors duration-[250ms] ease-out hover:border-[#A8823A] hover:text-white sm:h-8 sm:px-3"
                  >
                    <span data-i18n="updates.next">{t("updates.next")}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            <a
              href={activeItem.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex w-full items-center justify-between border border-[#A8823A] bg-[#A8823A] px-5 py-3.5 text-xs font-medium tracking-[0.14em] text-[#050505] uppercase transition-colors duration-[250ms] ease-out hover:border-[#D4B46A] hover:bg-[#D4B46A]"
            >
              <span data-i18n="updates.readFull">{t("updates.readFull")}</span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        )}
      </aside>
    </>
  );
}
