"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { WORLD_COUNTRIES_PATH } from "@/data/worldMapPath";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations";
import { EditorialReveal } from "./EditorialReveal";

interface MapPin {
  id: string;
  city: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: "start" | "middle" | "end";
  isHq?: boolean;
}

const MAP_PINS: MapPin[] = [
  {
    id: "london",
    city: "LONDON",
    x: 581,
    y: 111,
    labelX: 567,
    labelY: 115,
    anchor: "end",
  },
  {
    id: "rotterdam",
    city: "ROTTERDAM",
    x: 598,
    y: 109,
    labelX: 612,
    labelY: 113,
    anchor: "start",
  },
  {
    id: "accra",
    city: "ACCRA",
    x: 582,
    y: 291,
    labelX: 582,
    labelY: 311,
    anchor: "middle",
  },
  {
    id: "dubai",
    city: "DUBAI",
    x: 772,
    y: 214,
    labelX: 772,
    labelY: 234,
    anchor: "middle",
  },
  {
    id: "singapore",
    city: "SINGAPORE",
    x: 939,
    y: 308,
    labelX: 939,
    labelY: 336,
    anchor: "middle",
    isHq: true,
  },
  {
    id: "hong-kong",
    city: "HONG KONG",
    x: 974,
    y: 226,
    labelX: 988,
    labelY: 230,
    anchor: "start",
  },
];

export function LocationsSection() {
  const { t } = useLanguage();
  const { locations } = SITE_CONFIG;
  const [officeOpen, setOfficeOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!officeOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOfficeOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOfficeOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [officeOpen]);

  return (
    <section
      id="locations"
      className="border-b border-[#E5E7EB] bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-site px-6">
        {/* Centered Header (no subheadline below H2) */}
        <EditorialReveal>
          <div className="text-center">
            <p
              data-i18n="locations.eyebrow"
              className="font-mono text-xs font-medium tracking-[0.16em] text-[#9E7B3B] uppercase tabular-nums"
            >
              {t("locations.eyebrow")}
            </p>
            <h2
              data-i18n="locations.headline"
              className="mt-3 font-[family-name:var(--font-heading)] text-3xl leading-[1.15] font-medium tracking-[-0.025em] text-[#111827] md:text-4xl"
            >
              {t("locations.headline")}
            </h2>
          </div>
        </EditorialReveal>

        {/* Clean static SVG World Map directly on background */}
        <EditorialReveal delay={0.08}>
          <div className="mx-auto mt-12 max-w-5xl">
            <svg
              viewBox="0 0 1200 540"
              role="img"
              aria-label="Global trade corridors map highlighting London, Rotterdam, Accra, Dubai, Singapore, and Hong Kong"
              className="h-auto w-full select-none"
            >
              <path
                d={WORLD_COUNTRIES_PATH}
                fill="#86898F"
                stroke="#FFFFFF"
                strokeWidth="0.65"
                strokeLinejoin="round"
              />

              {MAP_PINS.map((pin) => (
                <g key={pin.id}>
                  {pin.isHq ? (
                    <>
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="16"
                        fill="#9E7B3B"
                        fillOpacity="0.22"
                      />
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="10"
                        fill="#FFFFFF"
                        fillOpacity="0.9"
                        stroke="#9E7B3B"
                        strokeWidth="1.25"
                      />
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="4.5"
                        fill="#9E7B3B"
                        stroke="#FFFFFF"
                        strokeWidth="1.2"
                      />
                    </>
                  ) : (
                    <>
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="7"
                        fill="#FFFFFF"
                        stroke="#9E7B3B"
                        strokeWidth="1.25"
                      />
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="3.2"
                        fill="#9E7B3B"
                      />
                    </>
                  )}

                  <text
                    x={pin.labelX}
                    y={pin.labelY}
                    textAnchor={pin.anchor}
                    fontSize="11"
                    fontWeight="500"
                    letterSpacing="1.76"
                    fill="#111827"
                    paintOrder="stroke"
                    stroke="#FFFFFF"
                    strokeWidth="4"
                    strokeLinejoin="round"
                    data-i18n={`locations.city.${pin.id}`}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {t(`locations.city.${pin.id}` as TranslationKey)}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </EditorialReveal>

        {/* Centered "Find our office ->" button + floating office popup */}
        <div className="mt-10 flex justify-center">
          <div ref={wrapperRef} className="relative inline-flex justify-center">
            <button
              type="button"
              onClick={() => setOfficeOpen((prev) => !prev)}
              aria-expanded={officeOpen}
              aria-controls="singapore-office-popover"
              className="group inline-flex h-11 items-center gap-3 rounded-sm bg-[#111827] px-6 text-xs font-medium tracking-[0.1em] text-white transition-colors duration-[250ms] ease-out hover:bg-[#9E7B3B]"
            >
              <span data-i18n="locations.button">{t("locations.button")}</span>
              <ArrowRight
                className="h-4 w-4 text-[#D4B46A] transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:text-white"
                aria-hidden="true"
              />
            </button>

            {officeOpen && (
              <div
                id="singapore-office-popover"
                role="dialog"
                aria-label={locations.office.title}
                className="absolute bottom-full left-1/2 z-30 mb-3 w-[min(22rem,calc(100vw-3rem))] -translate-x-1/2 rounded-sm border border-[#E5E7EB] bg-white p-5 text-left shadow-[0_12px_32px_rgba(11,19,32,0.12)] md:bottom-0 md:left-full md:mb-0 md:ml-4 md:w-80 md:translate-x-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <p
                    data-i18n="locations.office.title"
                    className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#111827] uppercase tabular-nums"
                  >
                    {t("locations.office.title")}
                  </p>
                  <button
                    type="button"
                    onClick={() => setOfficeOpen(false)}
                    aria-label="Close office details"
                    className="-mt-1.5 -mr-1.5 inline-flex h-9 w-9 shrink-0 items-center justify-center text-[#4B5563] transition-colors duration-200 hover:text-[#111827] sm:h-7 sm:w-7"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <p
                  data-i18n="locations.office.address"
                  className="mt-2 text-xs leading-[1.6] font-normal text-[#4B5563]"
                >
                  {t("locations.office.address")}
                </p>

                <div className="mt-1.5 flex flex-col gap-0.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-1.5">
                  <span className="font-mono text-[11px] tracking-[0.06em] text-[#4B5563] tabular-nums">
                    {locations.office.phone}
                  </span>
                  <span aria-hidden="true" className="hidden text-[#4B5563] sm:inline">
                    &middot;
                  </span>
                  <a
                    href={`mailto:${locations.office.email}`}
                    className="inline-flex min-h-[32px] items-center font-sans text-xs text-[#111827] underline decoration-[#9E7B3B]/60 underline-offset-2 transition-colors duration-200 hover:text-[#9E7B3B] sm:min-h-0"
                  >
                    {locations.office.email}
                  </a>
                </div>

                <div className="mt-3 flex items-center gap-2 border-t border-[#E5E7EB] pt-2.5">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#9E7B3B]"
                  />
                  <span
                    data-i18n="locations.office.active"
                    className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#4B5563] uppercase tabular-nums"
                  >
                    {t("locations.office.active")}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
