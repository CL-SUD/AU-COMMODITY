"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { EnquiryType, SITE_CONFIG } from "@/config/site";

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

/**
 * Global Contact Us modal overlay triggered by the header "CONTACT US ->" button,
 * the navigation drawer enquiry link, and the bottom "Contact us ->" banner CTA.
 */
export function ContactUsModal() {
  const { inquiry, company } = SITE_CONFIG;
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<FormState>(INITIAL_FORM_STATE);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const fullNameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setTimeout(() => {
        fullNameInputRef.current?.focus({ preventScroll: true });
      }, 100);
    };

    window.addEventListener("open-counterparty-inquiry", handleOpen);
    return () =>
      window.removeEventListener("open-counterparty-inquiry", handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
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

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B1320]/75 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={handleClose}
    >
      <div
        id="commercial-desk-form"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-none border border-[#E5E7EB] bg-white p-6 shadow-2xl sm:p-8 md:p-10"
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close contact form"
          className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center border border-[#E5E7EB] text-[#4B5563] transition-colors duration-200 hover:border-[#111827] hover:text-[#111827]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {submittedRef ? (
          <div className="flex flex-col items-start gap-4 py-4 pr-8">
            <div className="flex items-center gap-3 text-[#111827]">
              <CheckCircle2
                className="h-5 w-5 text-[#A8823A]"
                aria-hidden="true"
              />
              <h3
                id="contact-modal-title"
                className="font-[family-name:var(--font-heading)] text-xl font-medium tracking-[-0.025em]"
              >
                Enquiry Received
              </h3>
            </div>
            <p className="max-w-2xl text-sm leading-[1.6] font-normal text-[#4B5563]">
              Thank you,{" "}
              <span className="font-medium text-[#111827]">
                {form.fullName}
              </span>
              {form.companyName.trim() ? ` (${form.companyName.trim()})` : ""}. Your{" "}
              <span className="font-medium text-[#111827]">
                {form.enquiryType}
              </span>{" "}
              message has been routed to our desk. Reference:{" "}
              <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#111827] uppercase tabular-nums">
                {submittedRef}
              </span>
              .
            </p>
            <p className="text-xs leading-[1.6] text-[#4B5563]">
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
              className="mt-2 border border-[#E5E7EB] px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#111827] uppercase transition-colors duration-[250ms] ease-out hover:border-[#A8823A]"
            >
              Send Another Enquiry
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-8 border-b border-[#E5E7EB] pr-12 pb-6">
              <h3
                id="contact-modal-title"
                className="font-[family-name:var(--font-heading)] text-lg font-medium tracking-[-0.025em] text-[#111827]"
              >
                Contact Us
              </h3>
              <p className="mt-1 text-sm leading-[1.6] font-normal text-[#4B5563]">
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
                  className="block text-xs font-medium tracking-[0.14em] text-[#111827] uppercase"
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
                  className="block text-xs font-medium tracking-[0.14em] text-[#111827] uppercase"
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
                  className="block text-xs font-medium tracking-[0.14em] text-[#111827] uppercase"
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
                  className="block text-xs font-medium tracking-[0.14em] text-[#111827] uppercase"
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
                  className="block text-xs font-medium tracking-[0.14em] text-[#111827] uppercase"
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
              <p className="text-xs leading-[1.6] font-normal text-[#4B5563]">
                Our team typically responds within two business days.
              </p>
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 items-center justify-center rounded-none bg-[#0B1320] px-7 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors duration-[250ms] ease-out hover:bg-[#A8823A]"
              >
                SEND ENQUIRY
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
