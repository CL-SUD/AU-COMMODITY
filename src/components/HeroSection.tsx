import Image from "next/image";
import { SITE_CONFIG } from "@/config/site";
import { EditorialLink } from "./EditorialLink";
import { EditorialReveal } from "./EditorialReveal";
import { GoldPriceTicker } from "./GoldPriceTicker";

export function HeroSection() {
  const { hero } = SITE_CONFIG;

  return (
    <section
      aria-label="Institutional Overview"
      className="relative flex min-h-[80vh] w-full items-center overflow-hidden bg-[#0B1320]"
    >
      {/* Full-bleed vault & bullion background image */}
      <Image
        src={hero.imagePath}
        alt={hero.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center md:object-right"
      />

      {/* Directional institutional navy-slate lighting scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(11,19,32,0.97) 0%, rgba(11,19,32,0.9) 42%, rgba(11,19,32,0.58) 75%, rgba(11,19,32,0.38) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B1320]/80 via-transparent to-[#0B1320]/35"
      />

      {/* Subtle architectural hairline frame accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/12"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-site grid-cols-[minmax(0,1fr)] items-center gap-12 px-6 py-24 md:py-28 lg:grid-cols-[minmax(0,1fr)_auto]">
        {/* Not wrapped in a reveal: the headline is the largest paint on
            phones and must show without waiting for JavaScript. */}
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-[#D4B46A] uppercase">
            {hero.eyebrow}
          </p>

          <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-heading)] text-4xl leading-[1.1] font-medium tracking-[-0.02em] text-white md:text-6xl">
            {hero.headline}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
            {hero.subcopy}
          </p>

          <div className="mt-10">
            <EditorialLink
              href={hero.ctaHref}
              label={hero.ctaLabel}
              tone="light"
            />
          </div>
        </div>

        <EditorialReveal delay={0.15} className="min-w-0 lg:justify-self-end">
          <GoldPriceTicker />
        </EditorialReveal>
      </div>
    </section>
  );
}
