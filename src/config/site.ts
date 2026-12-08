// Set by next.config.ts; non-empty only on a GitHub Pages project site.
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export interface TradeFlowStep {
  index: number;
  step: string;
  parties: string;
  documents: string;
  /** Steps where the physical gold moves or is handled; highlighted in gold. */
  physical?: boolean;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface DrawerLink {
  index: string;
  label: string;
  subtitle: string;
  href: string;
  isInquiry?: boolean;
}

export interface MarketBriefItem {
  date: string;
  category: string;
  title: string;
  href: string;
}

export interface MetricItem {
  value: string;
  label: string;
  kind: "fineness" | "percentage" | "text";
}

export interface PillarItem {
  index: string;
  title: string;
  description: string;
  specTag: string;
}

export interface ComplianceItem {
  title: string;
  summary: string;
  detail: string;
}

export interface OperationalNode {
  desk: string;
  corridor: string;
  role: string;
  cadence: string;
}

export type CounterpartyRole =
  | "Producer"
  | "Refinery"
  | "Institutional Buyer";

/**
 * Central brand and content configuration.
 * Replace the placeholder `company` fields to customize for your trading entity.
 */
export const SITE_CONFIG = {
  company: {
    name: "MERIDIAN BULLION",
    shortName: "Meridian Bullion",
    legalName: "Meridian Bullion Trading Pte. Ltd.",
    registrationPlaceholder: "Company Reg. No. [PLACEHOLDER-REG-0000]",
    leiPlaceholder: "LEI [PLACEHOLDER-LEI-000000000000]",
    deskEmail: "commercial@meridianbullion.example",
    complianceEmail: "compliance@meridianbullion.example",
    headquarters: "Singapore • Institutional Precious Metals Desk",
    copyrightYear: "2026",
  },
  navLinks: [
    { label: "What We Do", href: "/#what-we-do" },
    { label: "Supply Chain & Assay", href: "/#sourcing-assay" },
    { label: "Compliance", href: "/#compliance" },
    { label: "Corridors", href: "/#corridors" },
    { label: "Trade Flow", href: "/trade-flow/" },
  ] satisfies NavLink[],
  drawerLinks: [
    {
      index: "01",
      label: "What We Do",
      subtitle: "Direct origin aggregation & physical supply chains",
      href: "/#what-we-do",
    },
    {
      index: "02",
      label: "Sourcing & Assay",
      subtitle: "Pre-shipment XRF verification & 999.9 fire-assay outturn",
      href: "/#sourcing-assay",
    },
    {
      index: "03",
      label: "Compliance & Governance",
      subtitle: "OECD Annex II, AML/KYC & specie risk controls",
      href: "/#compliance",
    },
    {
      index: "04",
      label: "Global Corridors",
      subtitle: "West African export gateways to Asian refining hubs",
      href: "/#corridors",
    },
    {
      index: "05",
      label: "Trade Flow",
      subtitle: "Sourcing countries to Hong Kong, step by step",
      href: "/trade-flow/",
    },
    {
      index: "06",
      label: "Counterparty Inquiry",
      subtitle: "Institutional onboarding & commercial desk allocation",
      href: "/#counterparty-inquiry",
      isInquiry: true,
    },
  ] satisfies DrawerLink[],
  cta: {
    navLabel: "Counterparty Inquiry",
    href: "/#counterparty-inquiry",
  },
  hero: {
    eyebrow: "PHYSICAL PRECIOUS METALS • SOURCING & EXPORT",
    headline: "Connecting responsible gold origin with global refining hubs.",
    subcopy:
      "Structured physical doré and bullion supply chains engineered for transparency, verified assay, and institutional settlement.",
    ctaLabel: "Explore our operations",
    ctaHref: "#what-we-do",
    imagePath: `${BASE_PATH}/images/hero-bullion.jpg`,
    imageAlt:
      "Institutional cast and minted fine gold bullion bars in low-key vault custody",
  },
  updatesStrip: {
    label: "UPDATES & MARKET INSIGHTS",
    items: [
      {
        date: "04 DEC 2026",
        category: "TECHNICAL PROTOCOL",
        title: "Assay & Refining Standards",
        href: "#sourcing-assay",
      },
      {
        date: "26 NOV 2026",
        category: "OPERATIONAL BRIEF",
        title: "Corridor Logistics Update",
        href: "#corridors",
      },
      {
        date: "14 NOV 2026",
        category: "GOVERNANCE NOTE",
        title: "Compliance Framework",
        href: "#compliance",
      },
    ] satisfies MarketBriefItem[],
  },
  metrics: [
    {
      value: "999.9 / 24K",
      label: "Refined Bullion Fineness",
      kind: "fineness",
    },
    {
      value: "100%",
      label: "Assay & Chain-of-Custody Verified",
      kind: "percentage",
    },
    {
      value: "DOOR-TO-REFINERY",
      label: "Insured Air-Cargo Logistics",
      kind: "text",
    },
    {
      value: "T+0 / T+1",
      label: "Institutional Settlement Execution",
      kind: "text",
    },
  ] satisfies MetricItem[],
  whatWeDo: {
    eyebrow: "WHAT WE DO",
    headline:
      "Bringing resilience and discipline to physical gold supply chains.",
    thesis:
      "Physical liquidity begins with verifiable provenance, disciplined export governance, and seamless refinery execution.",
    paragraphs: [
      "We operate structured physical precious metals corridors connecting licensed upstream producers and regional aggregators directly with accredited refining centers. Every consignment is governed by standardized export documentation, independent pre-shipment verification, and end-to-end vault-to-refinery custody.",
      "By integrating origin due diligence, insured armored air-freight logistics, and institutional treasury settlement under one commercial framework, we eliminate intermediary opacity and ensure predictable, audit-ready delivery for institutional counterparties.",
    ],
    pillarsEyebrow: "SUPPLY CHAIN & ASSAY",
    pillars: [
      {
        index: "01",
        title: "Direct Origin Sourcing",
        description:
          "Licensed aggregation partnerships, mine-site due diligence, and documented provenance prior to export.",
        specTag: "ORIGIN PROVENANCE",
      },
      {
        index: "02",
        title: "Non-Destructive Assay & Refining",
        description:
          "Independent pre-shipment XRF/ultrasonic verification and final fire-assay settlement at accredited refineries.",
        specTag: "FIRE ASSAY 999.9",
      },
      {
        index: "03",
        title: "Export & Vault Logistics",
        description:
          "End-to-end customs clearance, armored transit, and insured air-freight corridors into Asian and international hubs.",
        specTag: "INSURED CUSTODY",
      },
    ] satisfies PillarItem[],
  },
  sourcingAssay: {
    eyebrow: "SOURCING & ASSAY ARCHITECTURE",
    statement:
      "Every consignment undergoes dual-stage non-destructive verification at origin before independent fire-assay reconciliation at destination.",
    detail:
      "Pre-shipment XRF spectroscopy, ultrasonic thickness screening, and serialized tamper-evident vault sealing establish an unbroken evidentiary chain between licensed export gateways and accredited refining counterparties.",
    specs: [
      { label: "PRE-SHIPMENT PROTOCOL", value: "XRF + Ultrasonic" },
      { label: "REFINERY SETTLEMENT", value: "Fire Assay (999.9)" },
    ],
    // Uses bullion detail crop by default; replace with a dedicated assay photo when desired.
    imagePath: `${BASE_PATH}/images/hero-bullion.jpg`,
    imageAlt:
      "Precision gold doré and bullion verification station inside an institutional assay room",
  },
  compliance: {
    eyebrow: "GOVERNANCE & RISK MANAGEMENT",
    headline:
      "Uncompromising AML, KYC, and OECD Due Diligence standards.",
    intro:
      "Compliance is embedded into every stage of physical intake, export clearance, and financial settlement—never treated as a post-trade formality.",
    columns: [
      {
        title: "OECD Annex II Alignment",
        summary: "Conflict-free sourcing verification and origin audit trails",
        detail:
          "Five-step risk-based due diligence aligned with the OECD Due Diligence Guidance for Responsible Supply Chains of Minerals, covering mine-of-origin documentation and continuous chain-of-custody logs.",
      },
      {
        title: "Counterparty KYC / AML",
        summary:
          "Strict onboarding, beneficial ownership screening, and sanctions compliance",
        detail:
          "Mandatory enhanced due diligence (EDD) across all producers, exporters, and institutional buyers, including UBO verification, PEP/sanctions screening, and valid export license authentication.",
      },
      {
        title: "Physical & Price Risk Controls",
        summary: "Insured transit custody and disciplined spot-hedging execution",
        detail:
          "Comprehensive all-risk specie insurance from vault sealing through refinery outturn, paired with disciplined market-risk hedging to protect transaction margins across transit windows.",
      },
    ] satisfies ComplianceItem[],
  },
  corridors: {
    eyebrow: "GLOBAL CORRIDORS & HUBS",
    headline:
      "Strategic trade corridors bridging production and liquidity.",
    description:
      "Our operational footprint links primary West African export gateways with Asian financial, vaulting, and refining centers—maintaining dedicated local oversight at origin and institutional execution at destination.",
    thesisNote:
      "Synchronized physical custody and treasury settlement across producer gateways and refining hubs.",
    nodes: [
      {
        desk: "Export & Aggregation Operations",
        corridor: "West African Export Gateways",
        role: "Licensed producer aggregation, statutory export permitting, pre-shipment XRF inspection, customs sealing, and armored airside handover.",
        cadence: "ORIGIN DESK",
      },
      {
        desk: "Refining & Assay Settlement",
        corridor: "Accredited Refining Hubs",
        role: "Witnessed vault intake, melt & fire-assay reconciliation, impurity deductions, and conversion into 999.9 investment-grade bullion bars.",
        cadence: "ASSAY & OUTTURN",
      },
      {
        desk: "Commercial & Treasury Desk",
        corridor: "Asian Financial & Liquidity Centers",
        role: "Counterparty onboarding, structured offtake contracting, spot hedging, trade finance coordination, and T+0 / T+1 institutional settlement.",
        cadence: "T+0 / T+1 DESK",
      },
    ] satisfies OperationalNode[],
  },
  tradeFlow: {
    eyebrow: "GOLD TRADE FLOW · 10KG ILLUSTRATIVE",
    headlineLead: "From gold sourcing countries to Hong Kong,",
    headlineAccent: "funded by Meridian.",
    volumeKg: 10,
    settlement: "USDT",
    footnote: "Illustrative structure · Not an offer",
    steps: [
      {
        index: 1,
        step: "Purchase order and proof of funds",
        parties: "Meridian → Buyer of record",
        documents:
          "PO for 10kg, purity, price basis and delivery point. USDT wallet proof of funds. Meridian KYC pack.",
      },
      {
        index: 2,
        step: "Back-to-back order",
        parties: "Buyer of record → Supplier",
        documents:
          "Sale and purchase agreement between the buyer of record and the supplier, matching Meridian's PO terms.",
      },
      {
        index: 3,
        step: "Bullion prepared",
        parties: "Supplier, sourcing country",
        documents:
          "Bars cast and numbered. Assay certificate (weight, fineness). Certificate of origin.",
        physical: true,
      },
      {
        index: 4,
        step: "Title on paper",
        parties: "Supplier → Buyer of record",
        documents:
          "Commercial invoice and bill of sale to the buyer of record, with onward title to Meridian.",
      },
      {
        index: 5,
        step: "Agent on standby",
        parties: "Verification agent, at origin",
        documents:
          "Access to vault or refinery agreed in advance. Chain-of-custody log opens.",
      },
      {
        index: 6,
        step: "On-site verification",
        parties: "Verification agent at supplier",
        documents:
          "Witnessed weighing and independent assay. Bars sealed. Origin-country export permit sighted.",
        physical: true,
      },
      {
        index: 7,
        step: "Payment",
        parties: "Meridian → Supplier",
        documents:
          "USDT at spot less agreed discount, released only after step 6 sign-off.",
      },
      {
        index: 8,
        step: "Hand-carry export",
        parties: "Verification agent, origin → HK",
        documents:
          "Origin-country export customs declaration. Insured transit. Hong Kong arrival declaration.",
        physical: true,
      },
      {
        index: 9,
        step: "Liquidation and proceeds",
        parties: "HK buyer → Meridian",
        documents:
          "Buyer re-assays, pays spot less dealer spread. Proceeds to Meridian in USDT or USD.",
      },
    ] satisfies TradeFlowStep[],
  },
  inquiry: {
    eyebrow: "INSTITUTIONAL COUNTERPARTY DESK",
    headline:
      "Our team works directly with licensed producers, refineries, and institutional buyers.",
    ctaLabel: "Contact Commercial Desk",
    roles: [
      "Producer",
      "Refinery",
      "Institutional Buyer",
    ] satisfies CounterpartyRole[],
  },
  footer: {
    complianceNotice:
      "Institutional Notice: Physical bullion and doré transactions are conducted strictly with qualified, KYC-verified commercial counterparties in accordance with applicable export, customs, and anti-money laundering regulations. This website does not constitute retail investment advice or a public solicitation.",
  },
} as const;
