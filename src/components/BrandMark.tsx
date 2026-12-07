interface BrandMarkProps {
  tone?: "dark" | "light";
  className?: string;
}

export function BrandMark({ tone = "dark", className = "h-7 w-7" }: BrandMarkProps) {
  const frameStroke = tone === "dark" ? "#111827" : "#FFFFFF";
  const accentFill = tone === "dark" ? "#A8823A" : "#D4B46A";

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="28"
        height="28"
        stroke={frameStroke}
        strokeWidth="1.5"
      />
      <path
        d="M9 22L16 9L23 22"
        stroke={frameStroke}
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <rect x="11.5" y="18.5" width="9" height="2" fill={accentFill} />
    </svg>
  );
}
