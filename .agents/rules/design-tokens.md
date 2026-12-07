---
trigger: always_on
---

# DESIGN TOKENS & INSTITUTIONAL COMMODITY RULES
- **Aesthetic & Tone:** Institutional physical commodity and bullion trading house (inspired by Trafigura). Authoritative, understated, transparent, and compliance-first. Zero retail hype or gimmicky animations.
- **Color Palette:**
  - Primary Canvas: `#FFFFFF` (Crisp White) and `#F5F6F8` (Cool Alabaster) alternating sections.
  - Deep Anchor / Footer / Hero Scrim: `#0B1320` (Deep Institutional Navy-Slate).
  - Primary Ink: `#111827` (Charcoal Slate).
  - Secondary Ink: `#4B5563` (Muted Steel Gray).
  - Accent Gold: `#A8823A` (Muted Burnished Bullion Gold — used sparingly for eyebrows, hairlines, and primary CTAs).
  - Dividers: `1px solid #E5E7EB` (or `rgba(255,255,255,0.12)` on dark navy bands).
- **Typography:**
  - Headings: Clean, authoritative sans-serif (`Plus Jakarta Sans` or `Inter`, tight tracking `-0.02em`, medium/semibold weight) paired with occasional restrained editorial serif (`Newsreader` or `Lora`) for key thesis statements.
  - Data & Specs: `Inter` with `tabular-nums` for weights, fineness (`999.9`), corridors, and dates.
- **Motion Discipline:** No scroll-jacking, no 3D canvas scrubbers, no parallax gimmicks. Use only subtle `250ms ease-out` hover underlines, border shifts, and gentle viewport fade-ins.
- **Code Quality:** Next.js App Router, TypeScript, Tailwind CSS. Strict zero TypeScript or ESLint errors (`npm run build` must pass).
