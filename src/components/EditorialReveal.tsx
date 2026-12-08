"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/*
 * Scroll reveals without an animation library. One shared
 * IntersectionObserver flags elements with `data-revealed` as they enter the
 * viewport, and CSS in globals.css (`.reveal`, `.reveal-group`) runs the fade
 * and rise on the compositor. Reduced-motion users and no-JS visitors see
 * the content straight away.
 */

let observer: IntersectionObserver | null = null;

function observe(el: Element) {
  if (typeof IntersectionObserver === "undefined") {
    el.setAttribute("data-revealed", "");
    return () => {};
  }
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.setAttribute("data-revealed", "");
          observer?.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15 },
  );
  observer.observe(el);
  return () => observer?.unobserve(el);
}

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (ref.current) return observe(ref.current);
  }, []);
  return ref;
}

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds before this block starts to fade in. */
  delay?: number;
}

export function EditorialReveal({
  children,
  className = "",
  delay = 0,
}: EditorialRevealProps) {
  const ref = useReveal<HTMLDivElement>();
  const style: CSSProperties | undefined = delay
    ? { transitionDelay: `${delay}s` }
    : undefined;

  return (
    <div ref={ref} className={`reveal ${className}`} style={style}>
      {children}
    </div>
  );
}

interface EditorialStaggerGridProps {
  children: ReactNode;
  className?: string;
}

/** Reveals its `EditorialStaggerItem` children one after another. */
export function EditorialStaggerGrid({
  children,
  className = "",
}: EditorialStaggerGridProps) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal-group ${className}`}>
      {children}
    </div>
  );
}

interface EditorialStaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function EditorialStaggerItem({
  children,
  className = "",
}: EditorialStaggerItemProps) {
  return <div className={`reveal-item ${className}`}>{children}</div>;
}
