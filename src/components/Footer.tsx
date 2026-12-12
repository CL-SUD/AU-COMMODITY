"use client";

import { ArrowUp, Check, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { withBase } from "@/lib/paths";
import { BrandMark } from "./BrandMark";

export function Footer() {
  const { company, navLinks } = SITE_CONFIG;

  const openContactModal = () => {
    window.dispatchEvent(new CustomEvent("open-counterparty-inquiry"));
  };

  const handleSectionJump = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    const target = document.getElementById(sectionId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0B1320] text-white">
      <div className="mx-auto max-w-site px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-white/12 pb-14 md:grid-cols-12">
          {/* Brand & corporate registration */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark tone="light" className="h-8 w-8 shrink-0" />
              <span className="text-sm font-medium tracking-[0.2em] text-white uppercase">
                {company.name}
              </span>
            </div>

            <p className="mt-5 text-sm leading-[1.6] font-normal text-gray-300">
              {company.legalName}
            </p>
            <div className="mt-3 space-y-1 font-mono text-[11px] font-normal tracking-[0.16em] text-gray-400 uppercase tabular-nums">
              <p>{company.registrationPlaceholder}</p>
              <p>{company.leiPlaceholder}</p>
              <p>{company.headquarters}</p>
            </div>
          </div>

          {/* Operations Navigation */}
          <div className="md:col-span-3">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#D4B46A] uppercase tabular-nums">
              Operations
            </p>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={withBase(link.href)}
                    className="text-sm font-normal text-gray-300 transition-colors duration-[250ms] ease-out hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={openContactModal}
                  aria-haspopup="dialog"
                  className="text-sm font-medium text-gray-300 transition-colors duration-[250ms] ease-out hover:text-white"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Desks & Governance */}
          <div className="md:col-span-4">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#D4B46A] uppercase tabular-nums">
              Commercial &amp; Compliance Desks
            </p>
            <div className="mt-4 space-y-4 text-sm text-gray-300">
              <div>
                <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-gray-400 uppercase tabular-nums">
                  Commercial &amp; Treasury
                </p>
                <a
                  href={`mailto:${company.deskEmail}`}
                  className="mt-1 inline-block max-w-full font-normal break-all text-white transition-colors duration-[250ms] ease-out hover:text-[#D4B46A]"
                >
                  {company.deskEmail}
                </a>
              </div>
              <div>
                <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-gray-400 uppercase tabular-nums">
                  KYC / OECD Due Diligence
                </p>
                <a
                  href={`mailto:${company.complianceEmail}`}
                  className="mt-1 inline-block max-w-full font-normal break-all text-white transition-colors duration-[250ms] ease-out hover:text-[#D4B46A]"
                >
                  {company.complianceEmail}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Quick-Action Utility Strip & Copyright */}
        <div className="mt-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <nav
            aria-label="Footer Quick Actions"
            className="flex flex-wrap items-center gap-7 text-sm text-gray-200"
          >
            <button
              type="button"
              onClick={openContactModal}
              aria-haspopup="dialog"
              className="inline-flex items-center gap-2 transition-colors duration-[250ms] ease-out hover:text-white"
            >
              <Mail
                className="h-3.5 w-3.5 text-[#C5A059]"
                aria-hidden="true"
              />
              <span>Contact Us</span>
            </button>

            <a
              href={withBase("/#locations")}
              onClick={(e) => handleSectionJump(e, "locations")}
              className="inline-flex items-center gap-2 transition-colors duration-[250ms] ease-out hover:text-white"
            >
              <MapPin
                className="h-3.5 w-3.5 text-[#C5A059]"
                aria-hidden="true"
              />
              <span>Locations</span>
            </a>

            <a
              href={withBase("/#compliance")}
              onClick={(e) => handleSectionJump(e, "compliance")}
              className="inline-flex items-center gap-2 transition-colors duration-[250ms] ease-out hover:text-white"
            >
              <Check
                className="h-3.5 w-3.5 text-[#C5A059]"
                aria-hidden="true"
              />
              <span>Compliance</span>
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 transition-colors duration-[250ms] ease-out hover:text-white"
            >
              <ArrowUp
                className="h-3.5 w-3.5 text-[#C5A059]"
                aria-hidden="true"
              />
              <span>Back to Top</span>
            </button>
          </nav>

          <p className="shrink-0 font-mono text-[11px] font-normal tracking-[0.16em] text-gray-400 uppercase tabular-nums">
            &copy; {company.copyrightYear} {company.legalName.replace(/\.$/, "")}
            . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
