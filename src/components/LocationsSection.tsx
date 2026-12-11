"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Mail, MapPin, Phone, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { WORLD_LAND_PATH } from "@/data/worldMapPath";
import { EditorialReveal } from "./EditorialReveal";

interface HubNode {
  id: string;
  city: string;
  subtext: string;
  region: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: "start" | "middle" | "end";
  isHq?: boolean;
}

const HUB_NODES: HubNode[] = [
  {
    id: "accra",
    city: "ACCRA",
    subtext: "Origin Gateway",
    region: "West Africa",
    x: 582,
    y: 292,
    labelX: 564,
    labelY: 288,
    anchor: "end",
  },
  {
    id: "dubai",
    city: "DUBAI",
    subtext: "Settlement Hub",
    region: "Middle East",
    x: 772,
    y: 213,
    labelX: 788,
    labelY: 196,
    anchor: "start",
  },
  {
    id: "singapore",
    city: "SINGAPORE",
    subtext: "Regional HQ & Settlement",
    region: "Southeast Asia",
    x: 939,
    y: 309,
    labelX: 956,
    labelY: 326,
    anchor: "start",
    isHq: true,
  },
  {
    id: "hong-kong",
    city: "HONG KONG",
    subtext: "Settlement Hub",
    region: "East Asia",
    x: 974,
    y: 224,
    labelX: 992,
    labelY: 218,
    anchor: "start",
  },
];

export function LocationsSection() {
  const { locations } = SITE_CONFIG;
  const [officeModalOpen, setOfficeModalOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!officeModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus({ preventScroll: true });
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOfficeModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [officeModalOpen]);

  return (
    <>
      <section
        id="locations"
        className="border-b border-[#E5E7EB] bg-white py-20 md:py-28"
      >
        <div className="mx-auto max-w-site px-6">
          <EditorialReveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-gold tracking-wider text-xs font-semibold uppercase">
                  {locations.eyebrow}
                </span>
                <h2 className="mt-3 font-[family-name:var(--font-heading)] text-3xl leading-[1.15] font-semibold tracking-[-0.02em] text-[#111827] md:text-4xl">
                  {locations.headline}
                </h2>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => setOfficeModalOpen(true)}
                  aria-haspopup="dialog"
                  aria-expanded={officeModalOpen}
                  aria-controls="singapore-office-modal"
                  className="group inline-flex h-11 items-center gap-3 bg-[#111827] px-6 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors duration-[250ms] ease-out hover:bg-[#9E7B3B]"
                >
                  <span>{locations.buttonLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#D4B46A] transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:text-white"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </EditorialReveal>

          {/* Centered minimalist SVG World Map */}
          <EditorialReveal delay={0.08}>
            <div className="mx-auto mt-12 max-w-6xl border border-[#E5E7EB] bg-[#FAFBFD] p-4 sm:p-8">
              <svg
                viewBox="0 0 1200 540"
                role="img"
                aria-label="Global operational network map highlighting Accra, Dubai, Singapore, and Hong Kong"
                className="mx-auto h-auto w-full select-none"
              >
                {/* Landmass silhouettes */}
                <path
                  d={WORLD_LAND_PATH}
                  fill="#E2E8F0"
                  stroke="#CBD5E1"
                  strokeWidth="0.8"
                  strokeLinejoin="round"
                />

                {/* Subtle corridor connections linking the 4 hubs */}
                <g
                  fill="none"
                  stroke="#9E7B3B"
                  strokeWidth="1.15"
                  strokeOpacity="0.38"
                  strokeDasharray="4 4"
                >
                  <path d="M582,292 Q677,210 772,213" />
                  <path d="M772,213 Q870,225 939,309" />
                  <path d="M772,213 Q878,185 974,224" />
                  <path d="M939,309 Q966,272 974,224" />
                </g>

                {/* Exactly 4 branded location pins */}
                {HUB_NODES.map((hub) => (
                  <g
                    key={hub.id}
                    onClick={
                      hub.isHq ? () => setOfficeModalOpen(true) : undefined
                    }
                    className={hub.isHq ? "cursor-pointer" : undefined}
                  >
                    {/* Pulsing golden indicator ring for Singapore Regional HQ */}
                    {hub.isHq && (
                      <circle
                        cx={hub.x}
                        cy={hub.y}
                        r="14"
                        fill="none"
                        stroke="#9E7B3B"
                        strokeWidth="1.5"
                        className="location-pulse-ring"
                      />
                    )}

                    {/* Subtle gold outer ring */}
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r={hub.isHq ? 10 : 8}
                      fill="#9E7B3B"
                      fillOpacity="0.14"
                      stroke="#9E7B3B"
                      strokeWidth="1.25"
                    />

                    {/* Solid center pin */}
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r={hub.isHq ? 4.2 : 3.4}
                      fill={hub.isHq ? "#9E7B3B" : "#111827"}
                      stroke="#FFFFFF"
                      strokeWidth="1.2"
                    />

                    {/* City & subtext labels with crisp halo for map readability */}
                    <text
                      x={hub.labelX}
                      y={hub.labelY}
                      textAnchor={hub.anchor}
                      fontSize="12.5"
                      fontWeight="700"
                      letterSpacing="1.8"
                      fill="#111827"
                      paintOrder="stroke"
                      stroke="#FAFBFD"
                      strokeWidth="4"
                      strokeLinejoin="round"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {hub.city}
                    </text>
                    <text
                      x={hub.labelX}
                      y={hub.labelY + 15}
                      textAnchor={hub.anchor}
                      fontSize="10.5"
                      fontWeight="500"
                      fill={hub.isHq ? "#9E7B3B" : "#4B5563"}
                      paintOrder="stroke"
                      stroke="#FAFBFD"
                      strokeWidth="4"
                      strokeLinejoin="round"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {hub.subtext}
                    </text>
                  </g>
                ))}
              </svg>

              {/* Accessible hub summary row beneath map */}
              <div className="mt-6 grid grid-cols-1 divide-y divide-[#E5E7EB] border-t border-[#E5E7EB] pt-5 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
                {HUB_NODES.map((hub, idx) => (
                  <div
                    key={hub.id}
                    className={`py-3 sm:py-2 ${
                      idx === 0
                        ? "lg:pr-5"
                        : idx === HUB_NODES.length - 1
                          ? "lg:pl-5"
                          : "lg:px-5"
                    } ${idx % 2 === 1 ? "sm:pl-5 lg:pl-5" : "sm:pr-5"}`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          hub.isHq ? "bg-[#9E7B3B]" : "bg-[#111827]"
                        }`}
                      />
                      <span className="text-xs font-semibold tracking-[0.14em] text-[#111827] uppercase">
                        {hub.city}
                      </span>
                      <span className="text-[11px] text-[#4B5563]">
                        · {hub.region}
                      </span>
                    </div>
                    <p className="mt-1 pl-3.5 text-xs text-[#4B5563]">
                      {hub.subtext}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Singapore Regional HQ Modal / Popup Card */}
      {officeModalOpen && (
        <div
          onClick={() => setOfficeModalOpen(false)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B1320]/65 px-4 backdrop-blur-[2px]"
        >
          <div
            id="singapore-office-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="singapore-office-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md border border-[#E5E7EB] bg-white p-7 shadow-lg sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] pb-5">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[#9E7B3B]"
                  />
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-[#9E7B3B] uppercase">
                    Active Office
                  </span>
                </div>
                <h3
                  id="singapore-office-title"
                  className="mt-2 font-[family-name:var(--font-heading)] text-lg font-semibold tracking-[-0.01em] text-[#111827]"
                >
                  {locations.office.title}
                </h3>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setOfficeModalOpen(false)}
                aria-label="Close office details"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#E5E7EB] text-[#4B5563] transition-colors duration-[250ms] ease-out hover:border-[#9E7B3B] hover:text-[#111827]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <dl className="mt-6 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7B3B]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#4B5563] uppercase">
                    Address
                  </dt>
                  <dd className="mt-1 text-[#111827]">
                    {locations.office.address}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7B3B]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#4B5563] uppercase">
                    Phone
                  </dt>
                  <dd className="tabular-data mt-1 text-[#111827]">
                    {locations.office.phone}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7B3B]"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#4B5563] uppercase">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${locations.office.email}`}
                      className="font-medium text-[#111827] underline decoration-[#9E7B3B] underline-offset-4 transition-colors duration-[250ms] ease-out hover:text-[#9E7B3B]"
                    >
                      {locations.office.email}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>
          </div>
        </div>
      )}
    </>
  );
}
