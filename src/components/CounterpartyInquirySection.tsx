"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { EnquiryType, SITE_CONFIG } from "@/config/site";
import { EditorialReveal } from "./EditorialReveal";

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  enquiryType: EnquiryType;
  message: string;
}

const INITIAL_FORM_STATE: FormState = {
  fullName: "",
  companyName: "",
  email: "",
  enquiryType: "General Enquiry",
  message: "",
};

export function CounterpartyInquirySection() {
  const { inquiry, company } = SITE_CONFIG;
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [form, setForm] = useState<FormState>(INITIAL_FORM_STATE);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const fullNameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleOpen = () => {
      setIsFormOpen(true);
      setTimeout(() => {
        fullNameInputRef.current?.focus({ preventScroll: true });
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
          fullNameInputRef.current?.focus({ preventScroll: true });
        }, 120);
      }
      return next;
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please complete all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setError("Please provide a valid email address.");
      return;
    }

    const refCode = `ENQ-${new Date().getFullYear()}-${String(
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
      className="border-b border-[#E5E7EB] bg-[#F8F9FA] py-16 md:py-20"
    >
      <div className="mx-auto max-w-site px-6">
        <EditorialReveal>
          <div className="relative mx-auto flex min-h-[340px] max-w-7xl items-stretch justify-end overflow-hidden rounded-2xl bg-[#0B0D10] md:min-h-[380px]">
            {/* Dusk harbor photograph */}
            <Image
              src={inquiry.imagePath}
              alt={inquiry.imageAlt}
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-left md:object-center"
            />

            {/* Left-to-right dark slate contrast gradient */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(11, 13, 16, 0.25) 0%, rgba(11, 13, 16, 0.80) 52%, rgba(11, 13, 16, 0.92) 100%)",
              }}
            />
            {/* Mobile bottom legibility scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0D10]/75 via-[#0B0D10]/20 to-transparent md:hidden"
            />

            {/* Right-aligned content & CTA block matching sample vertical alignment */}
            <div className="relative z-10 flex w-full max-w-md flex-col justify-between px-8 pt-14 pb-10 text-left sm:px-10 md:px-12 md:pt-20 md:pb-12">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
                  {inquiry.eyebrow}
                </p>
                <h2 className="mt-3 font-[family-name:var(--font-heading)] text-2xl leading-tight font-medium tracking-[-0.02em] text-white md:text-3xl">
                  {inquiry.headline}
                </h2>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={toggleForm}
                  aria-expanded={isFormOpen}
                  aria-controls="commercial-desk-form"
                  className="group inline-flex items-center gap-2.5 rounded-md bg-white px-6 py-3 text-sm font-medium text-[#0B0D10] transition-colors duration-200 ease-out hover:bg-gray-100"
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
          </div>
        </EditorialReveal>

        {isFormOpen && (
          <div
            id="commercial-desk-form"
            className="mx-auto mt-10 max-w-7xl rounded-none border border-[#E5E7EB] bg-white p-8 md:p-10"
          >
            {submittedRef ? (
              <div className="flex flex-col items-start gap-4 py-4">
                <div className="flex items-center gap-3 text-[#111827]">
                  <CheckCircle2
                    className="h-5 w-5 text-[#A8823A]"
                    aria-hidden="true"
                  />
                  <h3 className="font-[family-name:var(--font-heading)] text-xl font-semibold tracking-[-0.02em]">
                    Enquiry Received
                  </h3>
                </div>
                <p className="max-w-2xl text-sm leading-relaxed text-[#4B5563]">
                  Thank you,{" "}
                  <span className="font-semibold text-[#111827]">
                    {form.fullName}
                  </span>
                  {form.companyName.trim() ? ` (${form.companyName.trim()})` : ""}. Your{" "}
                  <span className="font-medium text-[#111827]">
                    {form.enquiryType}
                  </span>{" "}
                  message has been routed to our desk. Reference:{" "}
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
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-8 border-b border-[#E5E7EB] pb-6">
                  <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold tracking-[-0.02em] text-[#111827]">
                    Contact Us
                  </h3>
                  <p className="mt-1 text-sm text-[#4B5563]">
                    Let&apos;s get in touch
                  </p>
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
                      htmlFor="full-name"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#111827] uppercase"
                    >
                      FULL NAME *
                    </label>
                    <input
                      ref={fullNameInputRef}
                      id="full-name"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          fullName: e.target.value,
                        }))
                      }
                      placeholder="Your name"
                      className="mt-2 h-11 w-full rounded-none border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#4B5563]/60 focus:border-[#0B1320] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="company-name"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#111827] uppercase"
                    >
                      COMPANY / ORGANIZATION
                    </label>
                    <input
                      id="company-name"
                      name="companyName"
                      type="text"
                      value={form.companyName}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          companyName: e.target.value,
                        }))
                      }
                      placeholder="Company or organization name"
                      className="mt-2 h-11 w-full rounded-none border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#4B5563]/60 focus:border-[#0B1320] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email-address"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#111827] uppercase"
                    >
                      EMAIL ADDRESS *
                    </label>
                    <input
                      id="email-address"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      placeholder="name@company.com"
                      className="mt-2 h-11 w-full rounded-none border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#4B5563]/60 focus:border-[#0B1320] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-type"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#111827] uppercase"
                    >
                      ENQUIRY TYPE *
                    </label>
                    <select
                      id="enquiry-type"
                      name="enquiryType"
                      value={form.enquiryType}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          enquiryType: e.target.value as EnquiryType,
                        }))
                      }
                      className="mt-2 h-11 w-full rounded-none border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] focus:border-[#0B1320] focus:outline-none"
                    >
                      {inquiry.enquiryTypes.map((typeOption) => (
                        <option key={typeOption} value={typeOption}>
                          {typeOption}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold tracking-[0.14em] text-[#111827] uppercase"
                    >
                      MESSAGE *
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          message: e.target.value,
                        }))
                      }
                      placeholder="Tell us briefly how we can help—including relevant commodities, volumes, or corridors if applicable."
                      className="mt-2 w-full rounded-none border border-[#E5E7EB] bg-white p-3.5 text-sm text-[#111827] placeholder:text-[#4B5563]/60 focus:border-[#0B1320] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#E5E7EB] pt-6 sm:flex-row sm:items-center">
                  <p className="text-xs text-[#4B5563]">
                    Our team typically responds within two business days.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex h-11 shrink-0 items-center justify-center rounded-none bg-[#0B1320] px-7 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors duration-[250ms] ease-out hover:bg-[#A8823A]"
                  >
                    SEND ENQUIRY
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
