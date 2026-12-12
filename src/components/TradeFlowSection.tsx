"use client";

import { SITE_CONFIG } from "@/config/site";
import { TROY_OUNCES_PER_KG, useGoldSpot } from "@/lib/spot";
import { EditorialReveal } from "./EditorialReveal";

const INK = "#111827";
const MUTED = "#4B5563";
const RULE = "#D1D5DB";
const NAVY = "#0B1320";
const GOLD_LINE = "#A8823A";
const GOLD_FILL = "#D4B46A";

function millions(usd: number) {
  return `US$${(usd / 1_000_000).toFixed(2)}m`;
}

export function TradeFlowSection() {
  const { tradeFlow } = SITE_CONFIG;
  const { value: gold, failed } = useGoldSpot();

  const ounces = tradeFlow.volumeKg * TROY_OUNCES_PER_KG;
  const spotValue = gold ? millions(gold.perOunce * ounces) : null;

  const stats = [
    { label: "Volume", value: `${tradeFlow.volumeKg} kg` },
    { label: "Troy ounces", value: ounces.toFixed(1) },
    {
      label: "Value at spot",
      value: spotValue ? `≈ ${spotValue}` : failed ? "Unavailable" : "…",
      live: true,
    },
  ];

  return (
    <section
      id="trade-flow"
      className="border-b border-[#E5E7EB] bg-[#F5F6F8] py-20 md:py-28"
    >
      <div className="mx-auto max-w-site px-6">
        <EditorialReveal>
          <p className="font-mono text-xs font-medium tracking-[0.16em] text-[#A8823A] uppercase tabular-nums">
            {tradeFlow.eyebrow}
          </p>
          <h1 className="mt-4 font-[family-name:var(--font-heading)] text-3xl leading-[1.15] font-medium tracking-[-0.025em] text-[#111827] md:text-5xl">
            {tradeFlow.headlineLead}{" "}
            <span className="font-normal text-[#4B5563]">
              {tradeFlow.headlineAccent}
            </span>
          </h1>
        </EditorialReveal>

        {/* Key figures */}
        <EditorialReveal delay={0.05}>
          <dl className="mt-10 grid grid-cols-2 border border-[#D1D5DB] md:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`border-[#D1D5DB] bg-white px-5 py-5 md:px-6 ${
                  i % 2 === 0 ? "border-r" : ""
                } ${i < 2 ? "border-b md:border-b-0" : ""} md:border-r`}
              >
                <dt className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.16em] text-[#4B5563] uppercase tabular-nums">
                  {stat.label}
                  {stat.live && gold ? (
                    <span
                      aria-label="live"
                      className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                    />
                  ) : null}
                </dt>
                <dd className="mt-2 font-[family-name:var(--font-heading)] text-xl font-medium tracking-[-0.025em] whitespace-nowrap text-[#111827] tabular-nums sm:text-2xl md:text-3xl">
                  {stat.value}
                </dd>
              </div>
            ))}
            <div className="bg-[#0B1320] px-5 py-5 md:px-6">
              <dt className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#D4B46A] uppercase tabular-nums">
                Settlement
              </dt>
              <dd className="mt-2 font-[family-name:var(--font-heading)] text-xl font-medium tracking-[-0.025em] text-white sm:text-2xl md:text-3xl">
                {tradeFlow.settlement}
              </dd>
            </div>
          </dl>
        </EditorialReveal>

        {/* Flow diagram */}
        <EditorialReveal delay={0.1}>
          <div className="mt-14 overflow-x-auto">
            <FlowDiagram spotValue={spotValue} />
          </div>
          <p className="mt-2 text-[11px] tracking-[0.08em] text-[#4B5563] md:hidden">
            Scroll sideways to see the full flow →
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-3 text-sm text-[#4B5563]">
            <li className="flex items-center gap-3">
              <svg width="44" height="4" aria-hidden="true">
                <line x1="0" y1="2" x2="44" y2="2" stroke={MUTED} strokeWidth="1.5" strokeDasharray="5 4" />
              </svg>
              Paper / title
            </li>
            <li className="flex items-center gap-3">
              <svg width="44" height="4" aria-hidden="true">
                <line x1="0" y1="2" x2="44" y2="2" stroke={GOLD_LINE} strokeWidth="3" />
              </svg>
              Physical gold
            </li>
            <li className="flex items-center gap-3">
              <svg width="44" height="4" aria-hidden="true">
                <line x1="0" y1="2" x2="44" y2="2" stroke={INK} strokeWidth="2" />
              </svg>
              USDT funds
            </li>
          </ul>
        </EditorialReveal>

        {/* Step detail */}
        <EditorialReveal delay={0.05}>
          <h3 className="mt-16 font-mono text-xs font-medium tracking-[0.16em] text-[#111827] uppercase tabular-nums">
            Step detail
          </h3>

          <div className="mt-4 border-b border-[#E5E7EB]">
            <div className="hidden grid-cols-12 gap-6 bg-[#0B1320] px-5 py-3 font-mono text-[11px] font-medium tracking-[0.16em] text-white uppercase tabular-nums md:grid">
              <span className="col-span-1">#</span>
              <span className="col-span-3">Step</span>
              <span className="col-span-3">Parties</span>
              <span className="col-span-5">Documents and checks</span>
            </div>

            <ol className="divide-y divide-[#E5E7EB] border-t border-[#E5E7EB] md:border-t-0">
              {tradeFlow.steps.map((s) => (
                <li
                  key={s.index}
                  className="grid grid-cols-[2rem_1fr] gap-x-4 gap-y-1 bg-white px-5 py-5 md:grid-cols-12 md:gap-6"
                >
                  <span className="row-span-3 font-mono text-xs font-medium tracking-[0.16em] text-[#111827] uppercase tabular-nums md:col-span-1 md:row-span-1">
                    {s.index}
                  </span>
                  <span
                    className={`font-medium md:col-span-3 ${
                      s.physical ? "text-[#A8823A]" : "text-[#111827]"
                    }`}
                  >
                    {s.step}
                  </span>
                  <span className="text-sm text-[#4B5563] md:col-span-3 md:text-base md:text-[#111827]">
                    {s.parties}
                  </span>
                  <span className="text-sm leading-[1.6] text-[#4B5563] md:col-span-5 md:text-[15px]">
                    {s.documents}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <p className="mt-6 font-mono text-[11px] font-normal tracking-[0.16em] text-[#4B5563] uppercase tabular-nums">
            {SITE_CONFIG.company.shortName} · {tradeFlow.footnote}
          </p>
        </EditorialReveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Diagram                                                             */
/* ------------------------------------------------------------------ */

const BOX_W = 258;
const BOX_H = 138;

interface PartyProps {
  x: number;
  y: number;
  label: string;
  name: string;
  sub: string;
  tone?: "light" | "dark" | "strong";
}

function Party({ x, y, label, name, sub, tone = "light" }: PartyProps) {
  const dark = tone === "dark";
  const cx = x + BOX_W / 2;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={BOX_W}
        height={BOX_H}
        fill={dark ? NAVY : "#FFFFFF"}
        stroke={dark ? NAVY : tone === "strong" ? INK : RULE}
        strokeWidth={tone === "strong" ? 1.5 : 1}
      />
      <text
        x={cx}
        y={y + 40}
        textAnchor="middle"
        fontSize="13"
        fontWeight="600"
        letterSpacing="2.6"
        fill={dark ? GOLD_FILL : MUTED}
      >
        {label.toUpperCase()}
      </text>
      <text
        x={cx}
        y={y + 80}
        textAnchor="middle"
        fontSize="26"
        fontWeight="500"
        fill={dark ? "#FFFFFF" : INK}
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {name}
      </text>
      <text
        x={cx}
        y={y + 110}
        textAnchor="middle"
        fontSize="15"
        fill={dark ? "#9CA3AF" : MUTED}
      >
        {sub}
      </text>
    </g>
  );
}

function Badge({ x, y, n, gold = false }: { x: number; y: number; n: number; gold?: boolean }) {
  return (
    <g>
      <circle cx={x} cy={y} r="16" fill={gold ? GOLD_FILL : INK} stroke="#F5F6F8" strokeWidth="3" />
      <text
        x={x}
        y={y + 5}
        textAnchor="middle"
        fontSize="14"
        fontWeight="700"
        fill={gold ? INK : "#FFFFFF"}
      >
        {n}
      </text>
    </g>
  );
}

/** A small gold-bar tag reading "10kg". */
function BarTag({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <polygon
        points={`${x - 36},${y - 16} ${x + 36},${y - 16} ${x + 44},${y + 16} ${x - 44},${y + 16}`}
        fill={GOLD_FILL}
      />
      <text x={x} y={y + 6} textAnchor="middle" fontSize="15" fontWeight="700" fill={INK}>
        10kg
      </text>
    </g>
  );
}

function FlowDiagram({ spotValue }: { spotValue: string | null }) {
  // Grid: three columns on top, two at the bottom, as in the deal sheet.
  const left = 70;
  const mid = 457;
  const right = 843;
  const top = 40;
  const bottom = 388;

  return (
    <svg
      viewBox="0 0 1170 540"
      role="img"
      aria-labelledby="trade-flow-title trade-flow-desc"
      className="h-auto w-full min-w-[720px]"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <title id="trade-flow-title">Gold trade flow, from gold sourcing countries to Hong Kong</title>
      <desc id="trade-flow-desc">
        Meridian orders through a buyer of record, which orders from a supplier in a
        gold sourcing country. The supplier prepares 10kg of bullion and passes title to the
        buyer of record. A verification agent checks the gold on site, Meridian
        pays the supplier in USDT, the agent hand-carries the gold from the origin country to a
        Hong Kong buyer, and the Hong Kong buyer pays the proceeds to Meridian.
      </desc>

      <defs>
        {[
          ["arrow-paper", MUTED],
          ["arrow-gold", GOLD_LINE],
          ["arrow-funds", INK],
        ].map(([id, color]) => (
          <marker
            key={id}
            id={id}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="10"
            markerHeight="10"
            markerUnits="userSpaceOnUse"
            orient="auto-start-reverse"
          >
            <path d="M1,1 L9,5 L1,9" fill="none" stroke={color} strokeWidth="1.6" />
          </marker>
        ))}
      </defs>

      {/* Paper / title flows (dashed) */}
      <g stroke={MUTED} strokeWidth="1.5" strokeDasharray="5 4" fill="none">
        <line x1={right} y1={88} x2={mid + BOX_W + 2} y2={88} markerEnd="url(#arrow-paper)" />
        <line x1={mid} y1={88} x2={left + BOX_W + 2} y2={88} markerEnd="url(#arrow-paper)" />
        <line x1={left + BOX_W} y1={130} x2={mid - 2} y2={130} markerEnd="url(#arrow-paper)" />
      </g>

      {/* USDT funds (solid ink) */}
      <g stroke={INK} strokeWidth="2" fill="none">
        <polyline
          points={`895,${top + BOX_H} 895,325 306,325 306,${top + BOX_H + 4}`}
          markerEnd="url(#arrow-funds)"
        />
        <line x1={1050} y1={bottom} x2={1050} y2={top + BOX_H + 4} markerEnd="url(#arrow-funds)" />
      </g>

      {/* Physical gold */}
      <line
        x1={259}
        y1={bottom}
        x2={259}
        y2={top + BOX_H + 4}
        stroke={GOLD_LINE}
        strokeWidth="2"
        strokeDasharray="5 4"
        markerEnd="url(#arrow-gold)"
      />
      <line
        x1={left + BOX_W}
        y1={456}
        x2={right - 4}
        y2={456}
        stroke={GOLD_LINE}
        strokeWidth="3"
        markerEnd="url(#arrow-gold)"
      />

      {/* Parties */}
      <Party x={left} y={top} label="Supplier" name="Licensed supplier" sub="Gold sourcing country" />
      <Party x={mid} y={top} label="Buyer on paper" name="Buyer of record" sub="Supplier affiliated" />
      <Party x={right} y={top} label="End buyer · Funder" name="Meridian" sub="Singapore" tone="dark" />
      <Party x={left} y={bottom} label="On site · Origin" name="Verification agent" sub="Verifies, escorts" tone="strong" />
      <Party x={right} y={bottom} label="Liquidator" name="HK buyer" sub="Hong Kong" />

      {/* Annotations */}
      <text x={603} y={358} textAnchor="middle" fontSize="15" fill={MUTED}>
        {spotValue ? `≈ ${spotValue} less discount` : "Spot value less discount"}
      </text>
      <text x={735} y={494} textAnchor="middle" fontSize="15" fill={MUTED}>
        Origin → Hong Kong
      </text>

      {/* Step badges, drawn last so they sit on top of the lines */}
      <Badge x={780} y={57} n={1} />
      <Badge x={392} y={57} n={2} />
      <BarTag x={145} y={233} />
      <Badge x={217} y={233} n={3} gold />
      <Badge x={392} y={161} n={4} />
      <Badge x={104} y={350} n={5} />
      <Badge x={234} y={295} n={6} gold />
      <Badge x={603} y={325} n={7} />
      <Badge x={482} y={456} n={8} gold />
      <BarTag x={599} y={456} />
      <Badge x={1077} y={281} n={9} />
    </svg>
  );
}
