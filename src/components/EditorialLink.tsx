import { ArrowRight } from "lucide-react";
import { withBase } from "@/lib/paths";

interface EditorialLinkProps {
  href: string;
  label: string;
  dataI18n?: string;
  onClick?: () => void;
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Primary editorial link featuring a 1px burnished gold (#A8823A) bottom hairline
 * that draws left-to-right over 300ms ease-out while the arrow shifts 4px right.
 */
export function EditorialLink({
  href,
  label,
  dataI18n,
  onClick,
  tone = "dark",
  className = "",
}: EditorialLinkProps) {
  const textColor =
    tone === "light"
      ? "text-white hover:text-[#D4B46A]"
      : "text-[#111827] hover:text-[#A8823A]";
  const baseBorder =
    tone === "light" ? "bg-white/25" : "bg-[#E5E7EB]";

  return (
    <a
      href={withBase(href)}
      onClick={onClick}
      className={`group relative inline-flex items-center gap-3 pb-2 text-sm font-medium tracking-[0.04em] transition-colors duration-300 ease-out ${textColor} ${className}`}
    >
      <span data-i18n={dataI18n}>{label}</span>
      <ArrowRight
        className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
        aria-hidden="true"
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px ${baseBorder}`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-[#A8823A] transition-transform duration-300 ease-out group-hover:scale-x-100"
      />
    </a>
  );
}
