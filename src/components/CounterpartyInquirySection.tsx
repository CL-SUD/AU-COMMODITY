"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { CounterpartyRole, SITE_CONFIG } from "@/config/site";
import { EditorialReveal } from "./EditorialReveal";

interface FormState {
  entityName: string;
  role: CounterpartyRole;
  jurisdiction: string;
  corporateEmail: string;
  inquiryScope: string;
}

const INITIAL_FORM_STATE: FormState = {
  entityName: "",
  role: "Producer",
  jurisdiction: "",
  corporateEmail: "",
  inquiryScope: "",
};

export function CounterpartyInquirySection() {
  const { inquiry, company } = SITE_CONFIG;
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [form, setForm] = useState<FormState>(INITIAL_FORM_STATE);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const entityInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleOpen = () => {
      setIsFormOpen(true);
      setTimeout(() => {
        entityInputRef.current?.focus({ preventScroll: true });
      }, 260);
    };

    window.addEventListener("open-counterparty-inquiry", handleOpen);
    return () =>
      window.removeEventListener("open-counterparty-inquiry", handleOpen);
  }, []);

  const toggleForm = () => {
    setIsFormOpen((prev) => {
      const next = !prev;
      if (next) {
        setTimeout(() => {
          entityInputRef.current?.focus({ preventScroll: true });
        }, 120);
      }
      return next;
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (
      !form.entityName.trim() ||
      !form.jurisdiction.trim() ||
      !form.corporateEmail.trim() ||
      !form.inquiryScope.trim()
    ) {
      setError("Please complete all required institutional onboarding fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.corporateEmail.trim())) {
      setError("Please provide a valid corporate email address.");
      return;
    }

    const refCode = `INQ-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 9000)
    )}`;
    setSubmittedRef(refCode);
  };

  const handleReset = () => {
    setForm(INITIAL_FORM_STATE);
    setSubmittedRef(null);
    setError(null);
  };

  return (
    <section
      id="counterparty-inquiry"
      className="border-b border-[#E5E7EB] bg-[#F5F6F8] py-20 md:py-24"
    >
      <div className="mx-auto max-w-site px-6">
        <EditorialReveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#A8823A] uppercase">
                {inquiry.eyebrow}
              </p>
              <h2 className="mt-4 font-[family-name:var(--font-heading)] text-2xl leading-[1.25] font-semibold tracking-[-0.02em] text-[#111827] md:text-4xl">
                {inquiry.headline}
              </h2>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={toggleForm}
                aria-expanded={isFormOpen}
                aria-controls="commercial-desk-form"
                className="group inline-flex h-12 items-center gap-3 rounded-sm bg-[#0B1320] px-7 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors duration-300 ease-out hover:bg-[#A8823A]"
              >
                <span>{inquiry.ctaLabel}</span>
                {isFormOpen ? (
                  <ChevronDown
                    className="h-4 w-4 rotate-180 transition-transform duration-300 ease-out"
                    aria-hidden="true"
                  />
                ) : (
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>
          </div>
        </EditorialReveal>

        {isFormOpen && (
          <div
            id="commercial-desk-form"
            className="mt-12 rounded-none border border-[#E5E7EB] bg-white p-8 md:p-10"
          >
            {submittedRef ? (
              <div className="flex flex-col items-start gap-4 py-4">
                <div className="flex items-center gap-3 text-[#111827]">
                  <CheckCircle2
                    className="h-5 w-5 text-[#A8823A]"
                    aria-hidden="true"
                  />
                  <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold tracking-[-0.02em]">
                    Counterparty Inquiry Logged
                  </h3>
                </div>
                <p className="max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                  Your preliminary institutional dossier for{" "}
                  <span className="font-semibold text-[#111827]">
                    {form.entityName}
                  </span>{" "}
                  ({form.role} — {form.jurisdiction}) has been formatted for our
                  Commercial &amp; Compliance Desk. Reference:{" "}
                  <span className="tabular-data font-semibold text-[#111827]">
                    {submittedRef}
                  </span>
                  .
                </p>
                <p className="text-xs text-[#4B5563]">
                  Direct desk correspondence:{" "}
                  <a
                    href={`mailto:${company.deskEmail}`}
                    className="font-medium text-[#111827] underline decoration-[#A8823A] underline-offset-4"
                  >
                    {company.deskEmail}
                  </a>
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-2 border border-[#E5E7EB] px-4 py-2 text-xs font-semibold tracking-[0.12em] text-[#111827] uppercase transition-colors duration-[250ms] ease-out hover:border-[#A8823A]"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-8 flex flex-col justify-between gap-2 border-b border-[#E5E7EB] pb-6 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold tracking-[-0.02em] text-[#111827]">
                      Institutional Counterparty Onboarding &amp; Desk Inquiry
                    </h3>
                    <p className="mt-1 text-sm text-[#4B5563]">
                      Preliminary details for KYC screening and commercial desk
                      allocation.
                    </p>
                  </div>
                  <span className="tabular-data text-[11px] font-medium tracking-[0.16em] text-[#4B5563] uppercase">
                    B2B / INSTITUTIONAL ONLY
                  </span>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="mb-6 border-l-2 border-[#A8823A] bg-[#F5F6F8] px-4 py-3 text-sm text-[#111827]"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="entity-name"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#111827] uppercase"
                    >
                      Entity Name *
                    </label>
                    <input
                      ref={entityInputRef}
                      id="entity-name"
                      name="entityName"
                      type="text"
                      required
                      value={form.entityName}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          entityName: e.target.value,
                        }))
                      }
                      placeholder="Registered corporate or mining entity"
                      className="mt-2 h-11 w-full rounded-none border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#4B5563]/60 focus:border-[#0B1320] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="counterparty-role"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#111827] uppercase"
                    >
                      Counterparty Role *
                    </label>
                    <select
                      id="counterparty-role"
                      name="role"
                      value={form.role}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          role: e.target.value as CounterpartyRole,
                        }))
                      }
                      className="mt-2 h-11 w-full rounded-none border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] focus:border-[#0B1320] focus:outline-none"
                    >
                      {inquiry.roles.map((roleOption) => (
                        <option key={roleOption} value={roleOption}>
                          {roleOption}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="jurisdiction"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#111827] uppercase"
                    >
                      Jurisdiction *
                    </label>
                    <input
                      id="jurisdiction"
                      name="jurisdiction"
                      type="text"
                      required
                      value={form.jurisdiction}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          jurisdiction: e.target.value,
                        }))
                      }
                      placeholder="Country of incorporation / export license"
                      className="mt-2 h-11 w-full rounded-none border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#4B5563]/60 focus:border-[#0B1320] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="corporate-email"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#111827] uppercase"
                    >
                      Corporate Email *
                    </label>
                    <input
                      id="corporate-email"
                      name="corporateEmail"
                      type="email"
                      required
                      value={form.corporateEmail}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          corporateEmail: e.target.value,
                        }))
                      }
                      placeholder="name@institution.com"
                      className="mt-2 h-11 w-full rounded-none border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#4B5563]/60 focus:border-[#0B1320] focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="inquiry-scope"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#111827] uppercase"
                    >
                      Inquiry Scope *
                    </label>
                    <textarea
                      id="inquiry-scope"
                      name="inquiryScope"
                      rows={4}
                      required
                      value={form.inquiryScope}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          inquiryScope: e.target.value,
                        }))
                      }
                      placeholder="Specify estimated monthly volume (kg), material form (doré / refined 999.9 bullion), origin/destination corridor, and settlement preference."
                      className="mt-2 w-full rounded-none border border-[#E5E7EB] bg-white p-3.5 text-sm text-[#111827] placeholder:text-[#4B5563]/60 focus:border-[#0B1320] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#E5E7EB] pt-6 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#4B5563]">
                    All counterparties are subject to mandatory OECD Annex II
                    and AML/KYC verification prior to commercial execution.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex h-11 shrink-0 items-center justify-center rounded-none bg-[#0B1320] px-7 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors duration-[250ms] ease-out hover:bg-[#A8823A]"
                  >
                    Submit Counterparty Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
