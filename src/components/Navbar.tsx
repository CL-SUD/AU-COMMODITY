"use client";

import { useEffect, useState } from "react";
import { Check, Lock, Mail, MapPin, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations";
import { withBase } from "@/lib/paths";
import { BrandMark } from "./BrandMark";
import { ContactUsModal } from "./ContactUsModal";

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);
  const [loginNoteOpen, setLoginNoteOpen] = useState(false);

  // The client portal isn't built yet: the button shows a short notice.
  useEffect(() => {
    if (!loginNoteOpen) return;
    const id = window.setTimeout(() => setLoginNoteOpen(false), 3500);
    return () => window.clearTimeout(id);
  }, [loginNoteOpen]);

  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  const handleInquiryTrigger = () => {
    setDrawerOpen(false);
    window.dispatchEvent(new CustomEvent("open-counterparty-inquiry"));
  };

  const handleDrawerLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    isInquiry?: boolean,
  ) => {
    setDrawerOpen(false);
    if (isInquiry) {
      event.preventDefault();
      window.dispatchEvent(new CustomEvent("open-counterparty-inquiry"));
    }
  };

  const handleSectionJump = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    setDrawerOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      event.preventDefault();
      window.requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: "smooth" });
      });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 h-20 border-b border-[#E5E7EB] bg-white md:bg-white/95 md:backdrop-blur-sm">
        <div className="mx-auto grid h-full max-w-site grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 sm:gap-4 sm:px-6">
          {/* Left Zone: Minimal Square Hamburger Menu Trigger & EN / 简 Toggle */}
          <div className="flex items-center gap-2 justify-self-start sm:gap-2.5">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#E5E7EB] text-[#111827] transition-colors duration-[250ms] ease-out hover:border-[#A8823A] sm:h-[42px] sm:w-[42px]"
              aria-expanded={drawerOpen}
              aria-controls="institutional-nav-drawer"
              aria-label={t("nav.openMenuAria")}
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={toggleLang}
              aria-label={
                lang === "en" ? "Switch language to Simplified Chinese" : "Switch language to English"
              }
              aria-pressed={lang === "zh-CN"}
              className="inline-flex h-10 items-center border border-[#E5E7EB] px-2.5 font-mono text-[11px] font-medium tracking-[0.12em] whitespace-nowrap transition-colors duration-[250ms] ease-out hover:border-[#9E7B3B] sm:h-[42px] sm:px-3 sm:text-xs"
            >
              <span
                className={
                  lang === "en"
                    ? "text-[#9E7B3B]"
                    : "text-[#4B5563]"
                }
              >
                EN
              </span>
              <span aria-hidden="true" className="mx-1 text-[#D1D5DB]">
                /
              </span>
              <span
                className={
                  lang === "zh-CN"
                    ? "text-[#9E7B3B]"
                    : "text-[#4B5563]"
                }
              >
                简
              </span>
            </button>
          </div>

          {/* Center Zone: Dead-Center Brand Emblem & Wordmark */}
          <a
            href={withBase("/")}
            className="flex items-center justify-center gap-2.5 justify-self-center text-[#0B0D10] transition-opacity duration-[250ms] ease-out hover:opacity-85 sm:gap-3"
            aria-label={`${SITE_CONFIG.company.shortName} Home`}
          >
            <BrandMark tone="dark" className="h-8 w-8 shrink-0" />
            <span className="hidden text-xs font-medium tracking-[0.18em] text-[#0B0D10] uppercase md:inline md:whitespace-nowrap lg:text-sm lg:tracking-[0.2em]">
              {SITE_CONFIG.company.name}
            </span>
          </a>

          {/* Right Zone: Client Login Only */}
          <div className="relative justify-self-end">
            <button
              type="button"
              onClick={() => setLoginNoteOpen((open) => !open)}
              aria-expanded={loginNoteOpen}
              aria-controls="client-login-note"
              className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap bg-[#0B1320] px-3 text-[10px] font-medium tracking-[0.12em] text-white uppercase transition-colors duration-[250ms] ease-out hover:bg-[#A8823A] sm:h-10 sm:gap-2 sm:px-3.5 sm:text-xs sm:tracking-[0.16em]"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sm:hidden" data-i18n="nav.loginShort">
                {t("nav.loginShort")}
              </span>
              <span className="hidden sm:inline" data-i18n="nav.clientLogin">
                {t("nav.clientLogin")}
              </span>
            </button>
            <p
              id="client-login-note"
              role="status"
              data-i18n="nav.loginPortalNote"
              className={`absolute top-full right-0 mt-2 w-56 border border-[#E5E7EB] bg-white px-4 py-3 text-xs leading-relaxed text-[#4B5563] shadow-sm transition-opacity duration-[250ms] ease-out ${
                loginNoteOpen ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {loginNoteOpen ? t("nav.loginPortalNote") : ""}
            </p>
          </div>
        </div>
      </header>

      <div
        id="institutional-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Site Navigation Index"
        aria-hidden={!drawerOpen}
        inert={!drawerOpen}
        data-open={drawerOpen ? "" : undefined}
        style={{
          background:
            "linear-gradient(45deg, #07090D 0%, #111526 52%, #2A1E17 100%)",
        }}
        className="nav-drawer fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain text-white"
      >
        {/* Subtle angular geometric facet linework strictly in top-left & bottom-right corners */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="pointer-events-none fixed inset-0 z-0 h-full w-full"
        >
          {/* Top-left corner angular facets */}
          <g fill="none" strokeWidth="1">
            <polygon
              points="0,0 240,0 96,128 0,94"
              fill="rgba(197, 160, 89, 0.025)"
              stroke="rgba(148, 163, 184, 0.08)"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="0"
              y1="168"
              x2="288"
              y2="0"
              stroke="rgba(197, 160, 89, 0.14)"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="0"
              y1="38"
              x2="178"
              y2="146"
              stroke="rgba(148, 163, 184, 0.08)"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="96"
              y1="128"
              x2="148"
              y2="0"
              stroke="rgba(197, 160, 89, 0.14)"
              vectorEffect="non-scaling-stroke"
            />
          </g>

          {/* Bottom-right corner angular facets (clear of central 01-05 column) */}
          <g fill="none" strokeWidth="1">
            <polygon
              points="1440,460 1440,900 960,900 1205,655"
              fill="rgba(197, 160, 89, 0.025)"
              stroke="rgba(197, 160, 89, 0.14)"
              vectorEffect="non-scaling-stroke"
            />
            <polygon
              points="1440,615 1440,900 1120,900"
              stroke="rgba(148, 163, 184, 0.08)"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="910"
              y1="900"
              x2="1440"
              y2="520"
              stroke="rgba(148, 163, 184, 0.08)"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="1065"
              y1="900"
              x2="1365"
              y2="470"
              stroke="rgba(197, 160, 89, 0.14)"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="1175"
              y1="680"
              x2="1440"
              y2="785"
              stroke="rgba(148, 163, 184, 0.08)"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        </svg>

        {/* Top bar: standalone white X aligned identically to navbar hamburger */}
        <div className="relative z-10 h-20 shrink-0">
          <div className="mx-auto flex h-full max-w-site items-center px-4 sm:px-6">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center p-2 text-white transition-colors duration-[250ms] ease-out hover:text-[#D4B46A] sm:h-[42px] sm:w-[42px]"
              aria-label={t("nav.closeMenuAria")}
            >
              <X className="h-[21px] w-[21px]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Brand mark + numbered 01–05 navigation items */}
        <div className="relative z-10 mx-auto flex w-full max-w-site flex-1 flex-col justify-between px-4 pt-2 pb-8 sm:px-6 md:pt-4 md:pb-8">
          <div>
            <div className="mb-6 flex items-center gap-3 md:mb-7">
              <BrandMark tone="light" className="h-8 w-8 shrink-0" />
              <span className="text-sm font-medium tracking-[0.2em] text-white uppercase">
                {SITE_CONFIG.company.name}
              </span>
            </div>

            <nav
              aria-label="Full-Screen Index Navigation"
              onMouseLeave={() => setHoveredIndex(null)}
              className="max-w-3xl divide-y divide-white/12 border-t border-b border-white/12"
            >
              {SITE_CONFIG.drawerLinks.map((item, idx) => {
                const isActive = hoveredIndex === item.index;
                const isDimmed = hoveredIndex !== null && !isActive;

                return (
                  <div
                    key={item.index}
                    className="drawer-item"
                    style={{
                      transitionDelay: drawerOpen
                        ? `${0.14 + idx * 0.06}s`
                        : "0s",
                    }}
                  >
                    <a
                      href={withBase(item.href)}
                      onMouseEnter={() => setHoveredIndex(item.index)}
                      onFocus={() => setHoveredIndex(item.index)}
                      onBlur={() => setHoveredIndex(null)}
                      onClick={(event) =>
                        handleDrawerLinkClick(event, item.isInquiry)
                      }
                      className={`relative flex items-center justify-between gap-6 py-5 pl-5 transition-opacity duration-[250ms] ease-out md:py-6 ${
                        isDimmed ? "opacity-40" : "opacity-100"
                      }`}
                    >
                      {/* Thin gold vertical indicator bar beside active link */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-4 bottom-4 left-0 w-[2px] bg-[#A8823A] transition-transform duration-[250ms] ease-out ${
                          isActive ? "scale-y-100" : "scale-y-0"
                        }`}
                      />

                      <div className="flex items-baseline gap-6 md:gap-10">
                        <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#D4B46A] uppercase tabular-nums">
                          {item.index}
                        </span>
                        <div>
                          <p
                            data-i18n={`nav.drawer.${item.index}.label`}
                            className="font-[family-name:var(--font-heading)] text-2xl leading-[1.2] font-medium tracking-[-0.025em] text-white md:text-3xl"
                          >
                            {t(`nav.drawer.${item.index}.label` as TranslationKey)}
                          </p>
                          <p
                            data-i18n={`nav.drawer.${item.index}.sub`}
                            className="mt-1 text-xs leading-[1.6] font-normal text-gray-400 md:text-sm"
                          >
                            {t(`nav.drawer.${item.index}.sub` as TranslationKey)}
                          </p>
                        </div>
                      </div>

                      <span
                        aria-hidden="true"
                        className={`font-mono text-xs tracking-[0.16em] text-[#D4B46A] uppercase tabular-nums transition-transform duration-300 ease-out ${
                          isActive ? "translate-x-1" : "translate-x-0"
                        }`}
                      >
                        &rarr;
                      </span>
                    </a>
                  </div>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bottom-left utility bar separated by subtle full-width horizontal hairline */}
        <div className="relative z-10 shrink-0 border-t border-white/[0.08]">
          <div className="mx-auto flex max-w-site flex-wrap items-center gap-7 px-4 py-5 text-xs text-gray-300 sm:px-6 md:text-sm">
            <button
              type="button"
              onClick={handleInquiryTrigger}
              className="inline-flex items-center gap-2 transition-colors duration-[250ms] ease-out hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 text-[#D4B46A]" aria-hidden="true" />
              <span data-i18n="nav.utility.contactUs">{t("nav.utility.contactUs")}</span>
            </button>
            <a
              href={withBase("/#locations")}
              onClick={(e) => handleSectionJump(e, "locations")}
              className="inline-flex items-center gap-2 transition-colors duration-[250ms] ease-out hover:text-white"
            >
              <MapPin
                className="h-3.5 w-3.5 text-[#D4B46A]"
                aria-hidden="true"
              />
              <span data-i18n="nav.utility.locations">{t("nav.utility.locations")}</span>
            </a>
            <a
              href={withBase("/#compliance")}
              onClick={(e) => handleSectionJump(e, "compliance")}
              className="inline-flex items-center gap-2 transition-colors duration-[250ms] ease-out hover:text-white"
            >
              <Check
                className="h-3.5 w-3.5 text-[#D4B46A]"
                aria-hidden="true"
              />
              <span data-i18n="nav.utility.compliance">{t("nav.utility.compliance")}</span>
            </a>
          </div>
        </div>
      </div>

      <ContactUsModal />
    </>
  );
}
