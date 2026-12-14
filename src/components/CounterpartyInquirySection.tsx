"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageContext";
import { EditorialReveal } from "./EditorialReveal";

export function CounterpartyInquirySection() {
  const { t } = useLanguage();
  const { inquiry } = SITE_CONFIG;

  const openContactModal = () => {
    window.dispatchEvent(new CustomEvent("open-counterparty-inquiry"));
  };

  return (
    <section
      id="counterparty-inquiry"
      className="border-b border-[#E5E7EB] bg-[#F8F9FA] py-16 md:py-20"
    >
      <div className="mx-auto max-w-site px-6">
        <EditorialReveal>
          <div className="relative mx-auto flex min-h-[340px] max-w-7xl items-stretch justify-end overflow-hidden rounded-2xl bg-[#0B0D10] md:min-h-[380px]">
            {/* Static night Marina Bay skyline photograph */}
            <Image
              src={inquiry.imagePath}
              alt={inquiry.imageAlt}
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-left"
            />

            {/* Left-to-right dark slate gradient blending skyline into #0B0D10 right block */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(11, 13, 16, 0.04) 0%, rgba(11, 13, 16, 0.14) 48%, rgba(11, 13, 16, 0.80) 70%, rgba(11, 13, 16, 0.96) 100%)",
              }}
            />
            {/* Mobile overlay & bottom legibility scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 md:hidden"
              style={{
                background:
                  "linear-gradient(180deg, rgba(11, 13, 16, 0.35) 0%, rgba(11, 13, 16, 0.72) 55%, rgba(11, 13, 16, 0.88) 100%)",
              }}
            />

            {/* Right-aligned content & CTA block matching sample vertical alignment */}
            <div className="relative z-10 flex w-full max-w-md flex-col justify-between px-8 pt-14 pb-10 text-left sm:px-10 md:px-12 md:pt-20 md:pb-12">
              <div>
                <p
                  data-i18n="inquiry.eyebrow"
                  className="font-mono text-xs font-medium tracking-[0.16em] text-[#D4AF37] uppercase tabular-nums"
                >
                  {t("inquiry.eyebrow")}
                </p>
                <h2
                  data-i18n="inquiry.headline"
                  className="mt-3 font-[family-name:var(--font-heading)] text-2xl leading-tight font-medium tracking-[-0.025em] text-white md:text-3xl"
                >
                  {t("inquiry.headline")}
                </h2>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={openContactModal}
                  aria-haspopup="dialog"
                  className="group inline-flex items-center gap-2.5 rounded-md bg-white px-6 py-3 text-sm font-medium text-[#0B0D10] transition-colors duration-200 ease-out hover:bg-gray-100"
                >
                  <span data-i18n="inquiry.cta">{t("inquiry.cta")}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
