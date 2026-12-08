import { withBase } from "@/lib/paths";
import { SITE_CONFIG } from "@/config/site";
import { BrandMark } from "./BrandMark";

export function Footer() {
  const { company, navLinks, footer } = SITE_CONFIG;

  return (
    <footer className="bg-[#0B1320] text-white">
      <div className="mx-auto max-w-site px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-white/12 pb-14 md:grid-cols-12">
          {/* Brand & corporate registration */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark tone="light" className="h-7 w-7 shrink-0" />
              <span className="text-sm font-semibold tracking-[0.2em] text-white uppercase">
                {company.name}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-gray-300">
              {company.legalName}
            </p>
            <div className="tabular-data mt-3 space-y-1 text-xs text-gray-400">
              <p>{company.registrationPlaceholder}</p>
              <p>{company.leiPlaceholder}</p>
              <p>{company.headquarters}</p>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#D4B46A] uppercase">
              Operations
            </p>
            <ul className="mt-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={withBase(link.href)}
                    className="text-sm text-gray-300 transition-colors duration-[250ms] ease-out hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={withBase("/#counterparty-inquiry")}
                  className="text-sm text-gray-300 transition-colors duration-[250ms] ease-out hover:text-white"
                >
                  Counterparty Inquiry
                </a>
              </li>
            </ul>
          </div>

          {/* Desks & Governance */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#D4B46A] uppercase">
              Commercial &amp; Compliance Desks
            </p>
            <div className="mt-4 space-y-4 text-sm text-gray-300">
              <div>
                <p className="text-xs tracking-[0.1em] text-gray-400 uppercase">
                  Commercial &amp; Treasury
                </p>
                <a
                  href={`mailto:${company.deskEmail}`}
                  className="mt-1 inline-block max-w-full break-all text-white transition-colors duration-[250ms] ease-out hover:text-[#D4B46A]"
                >
                  {company.deskEmail}
                </a>
              </div>
              <div>
                <p className="text-xs tracking-[0.1em] text-gray-400 uppercase">
                  KYC / OECD Due Diligence
                </p>
                <a
                  href={`mailto:${company.complianceEmail}`}
                  className="mt-1 inline-block max-w-full break-all text-white transition-colors duration-[250ms] ease-out hover:text-[#D4B46A]"
                >
                  {company.complianceEmail}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Compliance Notice & Copyright */}
        <div className="mt-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <p className="max-w-4xl text-xs leading-relaxed text-gray-400">
            {footer.complianceNotice}
          </p>
          <p className="tabular-data shrink-0 text-xs text-gray-400">
            &copy; {company.copyrightYear} {company.legalName.replace(/\.$/, "")}
            . All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
