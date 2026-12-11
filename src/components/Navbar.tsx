"use client";

import { useEffect, useState } from "react";
import { Lock, Menu, X } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { withBase } from "@/lib/paths";
import { BrandMark } from "./BrandMark";
import { EditorialLink } from "./EditorialLink";

export function Navbar() {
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

  const handleDrawerLinkClick = (isInquiry?: boolean) => {
    setDrawerOpen(false);
    if (isInquiry) {
      window.dispatchEvent(new CustomEvent("open-counterparty-inquiry"));
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 h-20 border-b border-[#E5E7EB] bg-white md:bg-white/95 md:backdrop-blur-sm">
        <div className="mx-auto flex h-full max-w-site items-center justify-between px-6">
          <a
            href={withBase("/")}
            className="flex items-center gap-3 text-[#0B0D10] transition-opacity duration-[250ms] ease-out hover:opacity-85"
            aria-label={`${SITE_CONFIG.company.shortName} Home`}
          >
            <BrandMark tone="dark" className="h-8 w-8 shrink-0" />
            <span className="text-sm font-semibold tracking-[0.2em] text-[#0B0D10] uppercase sm:whitespace-nowrap">
              {SITE_CONFIG.company.name}
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 xl:flex 2xl:gap-8"
          >
            {SITE_CONFIG.navLinks.map((item) => (
              <a
                key={item.href}
                href={withBase(item.href)}
                className="group relative py-1 text-sm font-medium whitespace-nowrap text-[#4B5563] transition-colors duration-300 ease-out hover:text-[#111827]"
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#A8823A] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden xl:block">
              <EditorialLink
                href={SITE_CONFIG.cta.href}
                label={SITE_CONFIG.cta.navLabel}
                onClick={handleInquiryTrigger}
                tone="dark"
                className="pt-1 text-xs font-semibold tracking-[0.12em] whitespace-nowrap uppercase"
              />
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setLoginNoteOpen((open) => !open)}
                aria-expanded={loginNoteOpen}
                aria-controls="client-login-note"
                className="inline-flex h-10 items-center gap-2 whitespace-nowrap bg-[#0B1320] px-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors duration-[250ms] ease-out hover:bg-[#A8823A]"
              >
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sm:hidden">Login</span>
                <span className="hidden sm:inline">Client Login</span>
              </button>
              <p
                id="client-login-note"
                role="status"
                className={`absolute top-full right-0 mt-2 w-56 border border-[#E5E7EB] bg-white px-4 py-3 text-xs leading-relaxed text-[#4B5563] shadow-sm transition-opacity duration-[250ms] ease-out ${
                  loginNoteOpen ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                {loginNoteOpen ? "Client portal launching soon." : ""}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex h-10 items-center gap-2.5 border border-[#E5E7EB] px-3.5 text-xs font-semibold tracking-[0.16em] text-[#111827] uppercase transition-colors duration-[250ms] ease-out hover:border-[#A8823A]"
              aria-expanded={drawerOpen}
              aria-controls="institutional-nav-drawer"
              aria-label="Open full-screen navigation drawer"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Index</span>
            </button>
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
        className="nav-drawer fixed inset-0 z-[60] flex flex-col overflow-y-auto overscroll-contain bg-[#0B1320] text-white"
      >
            {/* Top drawer bar */}
            <div className="h-20 shrink-0 border-b border-white/12">
              <div className="mx-auto flex h-full max-w-site items-center justify-between px-6">
                <div className="flex items-center gap-3">
                  <BrandMark tone="light" className="h-8 w-8 shrink-0" />
                  <span className="text-sm font-semibold tracking-[0.2em] text-white uppercase">
                    {SITE_CONFIG.company.name}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex h-10 items-center gap-2 border border-white/15 px-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors duration-[250ms] ease-out hover:border-[#A8823A] hover:text-[#D4B46A]"
                  aria-label="Close full-screen navigation drawer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            {/* Numbered 01–05 navigation items */}
            <div className="mx-auto flex w-full max-w-site flex-1 flex-col justify-between px-6 py-12 md:py-16">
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
                        onClick={() => handleDrawerLinkClick(item.isInquiry)}
                        className={`relative flex items-center justify-between gap-6 py-6 pl-5 transition-opacity duration-[250ms] ease-out md:py-7 ${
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
                          <span className="tabular-data text-xs font-semibold tracking-[0.2em] text-[#D4B46A]">
                            {item.index}
                          </span>
                          <div>
                            <p className="font-[family-name:var(--font-heading)] text-2xl font-medium tracking-[-0.02em] text-white md:text-3xl">
                              {item.label}
                            </p>
                            <p className="mt-1 text-xs text-gray-400 md:text-sm">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`tabular-data text-xs tracking-[0.16em] text-[#D4B46A] uppercase transition-transform duration-300 ease-out ${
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

              <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/12 pt-6 text-xs text-gray-400 sm:flex-row sm:items-center">
                <p>{SITE_CONFIG.company.headquarters}</p>
                <a
                  href={`mailto:${SITE_CONFIG.company.deskEmail}`}
                  className="text-gray-300 transition-colors duration-[250ms] ease-out hover:text-[#D4B46A]"
                >
                  {SITE_CONFIG.company.deskEmail}
                </a>
              </div>
            </div>
      </div>
    </>
  );
}
