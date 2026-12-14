"use client";

import { memo, useEffect, useRef, useState } from "react";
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

const CORRIDOR_ROUTES = [
  { id: "accra-london", d: "M 582 291 Q 548 202 581 111" },
  { id: "accra-dubai", d: "M 582 291 Q 676 234 772 214" },
  { id: "rotterdam-dubai", d: "M 598 109 Q 695 148 772 214" },
  { id: "dubai-singapore", d: "M 772 214 Q 866 244 939 308" },
  { id: "singapore-hong-kong", d: "M 939 308 Q 966 268 974 226" },
];

const WorldMapLandmass = memo(function WorldMapLandmass() {
  return (
    <path
      d={WORLD_COUNTRIES_PATH}
      fill="#86898F"
      stroke="#FFFFFF"
      strokeWidth="0.65"
      strokeLinejoin="round"
    />
  );
});

export function LocationsSection() {
  const { t } = useLanguage();
  const { locations } = SITE_CONFIG;
  const [officeOpen, setOfficeOpen] = useState(false);
  const [scrollState, setScrollState] = useState({
    progress: 0,
    isMobile: false,
  });
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;

    const computeScrollState = () => {
      rafId = 0;
      const isMobile = window.innerWidth < 768;

      if (mediaQuery.matches) {
        setScrollState((prev) =>
          prev.progress === 0 && prev.isMobile === isMobile
            ? prev
            : { progress: 0, isMobile },
        );
        return;
      }

      const container = mapContainerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Normalize 0.0 when entering lower viewport -> 1.0 when centered in viewport
      const startTop = vh * 0.92;
      const centeredTop = Math.min(
        vh * 0.44,
        Math.max(72, (vh - rect.height) * 0.5),
      );
      const span = Math.max(120, startTop - centeredTop);
      const raw = (startTop - rect.top) / span;
      const clamped = Math.max(0, Math.min(1, raw));
      const eased = clamped * clamped * (3 - 2 * clamped);

      setScrollState((prev) => {
        if (
          Math.abs(prev.progress - eased) < 0.0015 &&
          prev.isMobile === isMobile
        ) {
          return prev;
        }
        return { progress: eased, isMobile };
      });
    };

    const scheduleUpdate = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(computeScrollState);
    };

    computeScrollState();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    mediaQuery.addEventListener("change", scheduleUpdate);

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      mediaQuery.removeEventListener("change", scheduleUpdate);
    };
  }, []);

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

  const { progress, isMobile } = scrollState;
  const maxScale = isMobile ? 1.45 : 1.62;
  const currentScale = 1 + (maxScale - 1) * progress;
  const translateX = (isMobile ? -28.5 : -29) * progress;
  const translateY = (isMobile ? -2 : -5) * progress;
  const invLabelScale = 1 / currentScale;
  const labelOpacity = 0.45 + 0.55 * progress;
  const routeOpacity = 0.06 + 0.62 * progress;
  const pulseOpacity = 0.14 + 0.36 * progress;
  const pinHaloOpacity = 0.35 + 0.65 * progress;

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

        {/* Bidirectional Scroll-Scrubbed SVG World Map */}
        <div
          ref={mapContainerRef}
          className="relative mx-auto mt-12 flex h-[300px] w-full max-w-5xl items-center justify-center overflow-hidden sm:h-[450px] md:h-[550px]"
        >
          <div
            className="flex h-full w-full items-center justify-center"
            style={{
              transform: `translate(${translateX.toFixed(3)}%, ${translateY.toFixed(3)}%) scale(${currentScale.toFixed(4)})`,
              transformOrigin: "64% 45%",
              willChange: "transform",
              transition: "transform 0.12s linear",
            }}
          >
            <svg
              viewBox="0 0 1200 540"
              role="img"
              aria-label="Global trade corridors map highlighting London, Rotterdam, Accra, Dubai, Singapore, and Hong Kong"
              className="h-auto max-h-full w-full select-none"
            >
              <WorldMapLandmass />

              {/* Dashed Trade Corridor Route Lines */}
              <g aria-hidden="true" style={{ opacity: routeOpacity }}>
                {CORRIDOR_ROUTES.map((route) => (
                  <path
                    key={route.id}
                    d={route.d}
                    fill="none"
                    stroke="#9E7B3B"
                    strokeWidth={1.35 * invLabelScale}
                    strokeDasharray={`${4.5 * invLabelScale} ${3.5 * invLabelScale}`}
                    strokeLinecap="round"
                  />
                ))}
              </g>

              {MAP_PINS.map((pin) => (
                <g key={pin.id}>
                  {pin.isHq ? (
                    <>
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r={16 + progress * 4}
                        fill="#9E7B3B"
                        fillOpacity={pulseOpacity}
                      />
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="10"
                        fill="#FFFFFF"
                        fillOpacity={pinHaloOpacity}
                        stroke="#9E7B3B"
                        strokeWidth={1.25 * invLabelScale}
                        strokeOpacity={pinHaloOpacity}
                      />
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="4.5"
                        fill="#9E7B3B"
                        stroke="#FFFFFF"
                        strokeWidth={1.2 * invLabelScale}
                      />
                    </>
                  ) : (
                    <>
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r={7 + progress * 2.2}
                        fill="none"
                        stroke="#9E7B3B"
                        strokeOpacity={pulseOpacity}
                        strokeWidth={1 * invLabelScale}
                      />
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="7"
                        fill="#FFFFFF"
                        fillOpacity={0.65 + 0.35 * progress}
                        stroke="#9E7B3B"
                        strokeWidth={1.25 * invLabelScale}
                        strokeOpacity={pinHaloOpacity}
                      />
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r="3.2"
                        fill="#9E7B3B"
                      />
                    </>
                  )}

                  <g
                    transform={`translate(${pin.labelX} ${pin.labelY}) scale(${invLabelScale.toFixed(4)})`}
                  >
                    <text
                      x={0}
                      y={0}
                      textAnchor={pin.anchor}
                      fontSize="11"
                      fontWeight="500"
                      letterSpacing="1.76"
                      fill="#111827"
                      fillOpacity={labelOpacity}
                      paintOrder="stroke"
                      stroke="#FFFFFF"
                      strokeOpacity={0.7 + 0.3 * progress}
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
                </g>
              ))}
            </svg>
          </div>
        </div>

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
