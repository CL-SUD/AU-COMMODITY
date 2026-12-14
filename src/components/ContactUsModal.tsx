"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { EnquiryType, SITE_CONFIG } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations";

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  enquiryType: EnquiryType;
  message: string;
}

const ENQUIRY_TYPE_KEY: Record<EnquiryType, TranslationKey> = {
  "General Enquiry": "modal.type.general",
  "Supply & Origination": "modal.type.supply",
  "Off-Take & Trading": "modal.type.offtake",
  "Logistics & Transit": "modal.type.logistics",
  Partnerships: "modal.type.partnerships",
};

const INITIAL_FORM_STATE: FormState = {
  fullName: "",
  companyName: "",
  email: "",
  enquiryType: "General Enquiry",
  message: "",
};

/**
 * Global Contact Us modal overlay triggered by the header,
 * navigation drawer, and bottom "Contact us ->" banner CTA.
 */
export function ContactUsModal() {
  const { t } = useLanguage();
  const { inquiry, company } = SITE_CONFIG;
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState<FormState>(INITIAL_FORM_STATE);
  const [errorKey, setErrorKey] = useState<TranslationKey | null>(null);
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
    setErrorKey(null);

    if (!form.fullName.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorKey("modal.errRequired");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setErrorKey("modal.errEmail");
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
    setErrorKey(null);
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
          aria-label={t("modal.closeAria")}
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
                data-i18n="modal.receivedTitle"
                className="font-[family-name:var(--font-heading)] text-xl font-medium tracking-[-0.025em]"
              >
                {t("modal.receivedTitle")}
              </h3>
            </div>
            <p className="max-w-2xl text-sm leading-[1.6] font-normal text-[#4B5563]">
              {t("modal.receivedThankYou")}{" "}
              <span className="font-medium text-[#111827]">
                {form.fullName}
              </span>
              {form.companyName.trim() ? ` (${form.companyName.trim()})` : ""}.{" "}
              {t("modal.receivedYour")}{" "}
              <span className="font-medium text-[#111827]">
                {t(ENQUIRY_TYPE_KEY[form.enquiryType])}
              </span>{" "}
              {t("modal.receivedRouted")}{" "}
              <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#111827] uppercase tabular-nums">
                {submittedRef}
              </span>
              .
            </p>
            <p className="text-xs leading-[1.6] text-[#4B5563]">
              {t("modal.directDesk")}{" "}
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
              data-i18n="modal.sendAnother"
              className="mt-2 border border-[#E5E7EB] px-4 py-2 text-xs font-medium tracking-[0.12em] text-[#111827] uppercase transition-colors duration-[250ms] ease-out hover:border-[#A8823A]"
            >
              {t("modal.sendAnother")}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-8 border-b border-[#E5E7EB] pr-12 pb-6">
              <h3
                id="contact-modal-title"
                data-i18n="modal.title"
                className="font-[family-name:var(--font-heading)] text-lg font-medium tracking-[-0.025em] text-[#111827]"
              >
                {t("modal.title")}
              </h3>
              <p
                data-i18n="modal.subtitle"
                className="mt-1 text-sm leading-[1.6] font-normal text-[#4B5563]"
              >
                {t("modal.subtitle")}
              </p>
            </div>

            {errorKey && (
              <div
                role="alert"
                data-i18n={errorKey}
                className="mb-6 border-l-2 border-[#A8823A] bg-[#F5F6F8] px-4 py-3 text-sm text-[#111827]"
              >
                {t(errorKey)}
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label
                  htmlFor="full-name"
                  data-i18n="modal.fullNameLabel"
                  className="block text-xs font-medium tracking-[0.14em] text-[#111827] uppercase"
                >
                  {t("modal.fullNameLabel")}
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
                  data-i18n-placeholder="modal.fullNamePlaceholder"
                  placeholder={t("modal.fullNamePlaceholder")}
                  className="mt-2 h-11 w-full rounded-none border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#4B5563]/60 focus:border-[#0B1320] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="company-name"
                  data-i18n="modal.companyLabel"
                  className="block text-xs font-medium tracking-[0.14em] text-[#111827] uppercase"
                >
                  {t("modal.companyLabel")}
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
                  data-i18n-placeholder="modal.companyPlaceholder"
                  placeholder={t("modal.companyPlaceholder")}
                  className="mt-2 h-11 w-full rounded-none border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#4B5563]/60 focus:border-[#0B1320] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="email-address"
                  data-i18n="modal.emailLabel"
                  className="block text-xs font-medium tracking-[0.14em] text-[#111827] uppercase"
                >
                  {t("modal.emailLabel")}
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
                  data-i18n-placeholder="modal.emailPlaceholder"
                  placeholder={t("modal.emailPlaceholder")}
                  className="mt-2 h-11 w-full rounded-none border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#4B5563]/60 focus:border-[#0B1320] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="enquiry-type"
                  data-i18n="modal.enquiryTypeLabel"
                  className="block text-xs font-medium tracking-[0.14em] text-[#111827] uppercase"
                >
                  {t("modal.enquiryTypeLabel")}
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
                    <option
                      key={typeOption}
                      value={typeOption}
                      data-i18n={ENQUIRY_TYPE_KEY[typeOption]}
                    >
                      {t(ENQUIRY_TYPE_KEY[typeOption])}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label
                  htmlFor="enquiry-message"
                  data-i18n="modal.messageLabel"
                  className="block text-xs font-medium tracking-[0.14em] text-[#111827] uppercase"
                >
                  {t("modal.messageLabel")}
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
                  data-i18n-placeholder="modal.messagePlaceholder"
                  placeholder={t("modal.messagePlaceholder")}
                  className="mt-2 w-full rounded-none border border-[#E5E7EB] bg-white p-3.5 text-sm text-[#111827] placeholder:text-[#4B5563]/60 focus:border-[#0B1320] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#E5E7EB] pt-6 sm:flex-row sm:items-center">
              <p
                data-i18n="modal.responseNote"
                className="text-xs leading-[1.6] font-normal text-[#4B5563]"
              >
                {t("modal.responseNote")}
              </p>
              <button
                type="submit"
                data-i18n="modal.submit"
                className="inline-flex h-11 shrink-0 items-center justify-center rounded-none bg-[#0B1320] px-7 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors duration-[250ms] ease-out hover:bg-[#A8823A]"
              >
                {t("modal.submit")}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
