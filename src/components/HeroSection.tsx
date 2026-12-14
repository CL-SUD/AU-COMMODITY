"use client";

import Image from "next/image";
import { useEffect, useState, useSyncExternalStore } from "react";
import { SITE_CONFIG } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations";
import { EditorialLink } from "./EditorialLink";
import { EditorialReveal } from "./EditorialReveal";
import { GoldPriceTicker } from "./GoldPriceTicker";

const STAGE_DURATION_MS = 7000;

interface SlideshowState {
  activeIndex: number;
  prevIndex: number | null;
  epochs: [number, number, number];
  hasTransitioned: boolean;
}

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HeroSection() {
  const { t } = useLanguage();
  const { hero } = SITE_CONFIG;
  const stages = hero.stages;

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );

  const [slideState, setSlideState] = useState<SlideshowState>({
    activeIndex: 0,
    prevIndex: null,
    epochs: [0, 0, 0],
    hasTransitioned: false,
  });

  const displayActiveIndex = prefersReducedMotion ? 0 : slideState.activeIndex;
  const displayPrevIndex = prefersReducedMotion ? null : slideState.prevIndex;

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = window.setTimeout(() => {
      setSlideState((prev) => {
        const nextIndex = (prev.activeIndex + 1) % stages.length;
        const nextEpochs: [number, number, number] = [...prev.epochs] as [
          number,
          number,
          number,
        ];
        nextEpochs[nextIndex] += 1;
        return {
          activeIndex: nextIndex,
          prevIndex: prev.activeIndex,
          epochs: nextEpochs,
          hasTransitioned: true,
        };
      });
    }, STAGE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [
    slideState.activeIndex,
    slideState.epochs,
    prefersReducedMotion,
    stages.length,
  ]);

  const handleSelectStage = (targetIndex: number) => {
    if (prefersReducedMotion || targetIndex === slideState.activeIndex) return;
    setSlideState((prev) => {
      const nextEpochs: [number, number, number] = [...prev.epochs] as [
        number,
        number,
        number,
      ];
      nextEpochs[targetIndex] += 1;
      return {
        activeIndex: targetIndex,
        prevIndex: prev.activeIndex,
        epochs: nextEpochs,
        hasTransitioned: true,
      };
    });
  };

  return (
    <section
      aria-label="Institutional Overview"
      className="relative flex min-h-[80vh] w-full items-center overflow-hidden bg-[#050505]"
    >
      {/* 3-stage stacked corridor lifecycle background layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {stages.map((stage, idx) => {
          const isActive = idx === displayActiveIndex;
          const isPrev = idx === displayPrevIndex;
          const isVisible = isActive || isPrev;

          return (
            <div
              key={stage.index}
              className={`absolute inset-0 overflow-hidden ${
                isActive && slideState.hasTransitioned && !prefersReducedMotion
                  ? "hero-fade-in"
                  : ""
              }`}
              style={{
                zIndex: isActive ? 2 : isPrev ? 1 : 0,
                opacity: isVisible ? 1 : 0,
              }}
            >
              <div
                className={`relative h-full w-full ${
                  isVisible && !prefersReducedMotion ? "hero-ken-burns" : ""
                }`}
              >
                <Image
                  src={stage.imagePath}
                  alt={stage.imageAlt}
                  fill
                  priority={idx === 0}
                  loading="eager"
                  sizes="100vw"
                  className="object-cover object-[right_center]"
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Directional #050505 contrast overlay + bottom vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[3]"
        style={{
          background:
            "linear-gradient(90deg, #050505 0%, rgba(5, 5, 5, 0.88) 42%, rgba(5, 5, 5, 0.35) 75%, rgba(5, 5, 5, 0.2) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4]"
        style={{
          background:
            "linear-gradient(180deg, rgba(5, 5, 5, 0.28) 0%, rgba(5, 5, 5, 0) 28%, rgba(5, 5, 5, 0) 68%, #050505 100%)",
        }}
      />

      {/* Subtle architectural hairline frame accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-px bg-white/12"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-site grid-cols-[minmax(0,1fr)] items-center gap-12 px-6 py-24 md:py-28 lg:grid-cols-[minmax(0,1fr)_auto]">
        {/* Not wrapped in a reveal: the headline is the largest paint on
            phones and must show without waiting for JavaScript. */}
        <div>
          <p
            data-i18n="hero.eyebrow"
            className="font-mono text-xs font-medium tracking-[0.16em] text-[#D4B46A] uppercase tabular-nums"
          >
            {t("hero.eyebrow")}
          </p>

          <h1
            data-i18n="hero.headline"
            className="mt-5 max-w-3xl font-[family-name:var(--font-heading)] text-4xl leading-[1.1] font-medium tracking-[-0.025em] text-white md:text-6xl"
          >
            {t("hero.headline")}
          </h1>

          <p
            data-i18n="hero.subcopy"
            className="mt-6 max-w-2xl text-lg leading-[1.6] font-normal text-gray-300"
          >
            {t("hero.subcopy")}
          </p>

          <div className="mt-10">
            <EditorialLink
              href={hero.ctaHref}
              label={t("hero.cta")}
              dataI18n="hero.cta"
              tone="light"
            />
          </div>

          {/* Minimal corridor lifecycle stage progress indicator */}
          <div
            role="group"
            aria-label="Corridor lifecycle stage"
            className="mt-10 flex flex-wrap items-center gap-6 sm:gap-8"
          >
            {stages.map((stage, idx) => {
              const isActive = idx === displayActiveIndex;

              return (
                <button
                  key={stage.index}
                  type="button"
                  onClick={() => handleSelectStage(idx)}
                  aria-pressed={isActive}
                  className="group relative pb-2.5 text-left font-mono text-[11px] font-medium tracking-[0.16em] uppercase tabular-nums transition-colors duration-[250ms] ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B46A] sm:text-xs"
                >
                  <span className="flex items-center gap-2 font-mono tabular-nums">
                    <span
                      className={
                        isActive
                          ? "font-medium text-[#D4B46A]"
                          : "font-normal text-gray-500 transition-colors duration-[250ms] ease-out group-hover:text-gray-300"
                      }
                    >
                      {stage.index}
                    </span>
                    <span
                      data-i18n={`hero.stage.${stage.index}`}
                      className={
                        isActive
                          ? "font-medium text-white"
                          : "font-medium text-gray-400 transition-colors duration-[250ms] ease-out group-hover:text-white"
                      }
                    >
                      {t(`hero.stage.${stage.index}` as TranslationKey)}
                    </span>
                  </span>

                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-px bg-white/15"
                  />
                  {isActive && (
                    <span
                      key={`progress-${stage.index}-${slideState.epochs[idx]}`}
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-px bg-[#D4B46A] ${
                        prefersReducedMotion ? "" : "hero-stage-progress"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <EditorialReveal delay={0.15} className="min-w-0 lg:justify-self-end">
          <GoldPriceTicker />
        </EditorialReveal>
      </div>
    </section>
  );
}
