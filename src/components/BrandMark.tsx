import { useId } from "react";

interface BrandMarkProps {
  tone?: "dark" | "light";
  className?: string;
}

export function BrandMark({
  tone = "dark",
  className = "h-8 w-8",
}: BrandMarkProps) {
  const clipId = useId();
  const frameStroke = tone === "dark" ? "#0B0D10" : "#FFFFFF";
  const goldAccent = "#9E7B3B";

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="4" y="4" width="28" height="21.5" />
        </clipPath>
      </defs>
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        stroke={frameStroke}
        strokeWidth="2.5"
      />
      <g clipPath={`url(#${clipId})`}>
        <path
          d="M6.8 27L14.2 10.6L21.6 27"
          stroke={frameStroke}
          strokeWidth="2.3"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
        <path
          d="M14.4 27L21.8 10.6L29.2 27"
          stroke={frameStroke}
          strokeWidth="2.3"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
      </g>
      <rect x="12.2" y="20.4" width="11.6" height="2.6" fill={goldAccent} />
    </svg>
  );
}
