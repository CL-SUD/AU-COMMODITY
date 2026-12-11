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

export interface HeroStage {
  index: string;
  label: string;
  imagePath: string;
  imageAlt: string;
}

export interface DrawerLink {
  index: string;
  label: string;
  subtitle: string;
  href: string;
  isInquiry?: boolean;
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
    { label: "Locations", href: "/#locations" },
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
      label: "Locations",
      subtitle: "Global network across Accra, Dubai, Singapore & Hong Kong",
      href: "/#locations",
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
    headline: "Source, Refine, Settle.",
    subcopy: "Connecting global producers directly to regional hubs.",
    ctaLabel: "Explore our operations",
    ctaHref: "#what-we-do",
    stages: [
      {
        index: "01",
        label: "ORIGIN",
        imagePath: `${BASE_PATH}/images/hero-01-origin.jpg`,
        imageAlt:
          "Underground Liebherr mining rig operating at responsible gold origin",
      },
      {
        index: "02",
        label: "REFINING",
        imagePath: `${BASE_PATH}/images/hero-02-refining.jpg`,
        imageAlt:
          "Foundry molten gold pour during institutional refining",
      },
      {
        index: "03",
        label: "VAULT",
        imagePath: `${BASE_PATH}/images/hero-03-vault.jpg`,
        imageAlt:
          "Stacked Meridian 999.9 cast gold bullion bars in vault custody",
      },
    ] satisfies HeroStage[],
  },
  updatesStrip: {
    label: "UPDATES & MARKET INSIGHTS",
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
    headline: "Realizing value through global cooperation in physical gold.",
    thesis:
      "Realizing value begins at the source—powered by transparent trade corridors and direct regional settlement.",
    paragraphs: [
      "We source and evaluate physical gold directly from licensed upstream producers, managing end-to-end export documentation, verification, and logistics straight from the source.",
      "Consignments move directly into accredited refining and regional settlement across Hong Kong, Singapore, and Dubai—cutting out middleman friction so producers realize full value faster.",
    ],
    pillarsEyebrow: "SUPPLY CHAIN & SETTLEMENT",
    pillars: [
      {
        index: "01",
        title: "Direct Origin Sourcing",
        description:
          "Licensed aggregation partnerships, documented provenance prior to export.",
        specTag: "ORIGIN PROVENANCE",
      },
      {
        index: "02",
        title: "Non-Destructive Assay & Refining",
        description:
          "Independent pre-shipment equipment verification and final fire-assay settlement at accredited refineries.",
        specTag: "FIRE ASSAY 999.9",
      },
      {
        index: "03",
        title: "Export & Settlement Logistics",
        description:
          "End-to-end customs clearance, transit into Asian and international hubs for settlement.",
        specTag: "INSURED CUSTODY",
      },
    ] satisfies PillarItem[],
  },
  locations: {
    eyebrow: "LOCATIONS",
    headline: "We operate across a global network",
    buttonLabel: "Find our office",
    office: {
      title: "SINGAPORE OFFICE (REGIONAL HQ)",
      address: "Marina Bay Financial Centre, Tower 1, Singapore",
      phone: "+65 6XXX XXXX",
      email: "operations@meridianbullion.com",
    },
  },
  compliance: {
    eyebrow: "COMPLIANCE & RISK",
    headline: "Built for clean cross-border movement.",
    intro:
      "Statutory export clearance at source, secured custody in transit, and transparent spot settlement across regional hubs.",
    columns: [
      {
        title: "GoldBod & OECD Annex II",
        detail:
          "Full alignment with Ghana Gold Board export protocols and OECD due diligence—verifying licensed sourcing, local assay clearance, and export documentation before departure.",
      },
      {
        title: "KYC, AML & Sanctions",
        detail:
          "Rigorous onboarding across upstream suppliers and regional desks, covering UBO ownership, PEP/sanctions screening, and documented FX repatriation.",
      },
      {
        title: "Secured Transport & Custody",
        detail:
          "End-to-end secured transport via accredited armored carriers and bonded air-freight corridors—maintaining unbroken vault-to-vault custody into Singapore, Hong Kong, and Dubai.",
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
