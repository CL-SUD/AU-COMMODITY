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

export type EnquiryType =
  | "General Enquiry"
  | "Supply & Origination"
  | "Off-Take & Trading"
  | "Logistics & Transit"
  | "Partnerships";

/**
 * Central brand and content configuration.
 * Replace the placeholder `company` fields to customize for your trading entity.
 */
export const SITE_CONFIG = {
  company: {
    name: "MERIDIAN RESOURCES",
    shortName: "Meridian Resources",
    legalName: "Meridian Resources Trading Pte. Ltd.",
    registrationPlaceholder: "Company Reg. No. [PLACEHOLDER-REG-0000]",
    leiPlaceholder: "LEI [PLACEHOLDER-LEI-000000000000]",
    deskEmail: "commercial@meridianresources.example",
    complianceEmail: "compliance@meridianresources.example",
    headquarters: "Singapore • Institutional Precious Metals Desk",
    copyrightYear: "2026",
  },
  navLinks: [
    { label: "What We Do", href: "/#what-we-do" },
    { label: "Locations", href: "/#locations" },
    { label: "Compliance", href: "/#compliance" },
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
      subtitle: "Global network across London, Rotterdam, Accra, Dubai, Singapore & Hong Kong",
      href: "/#locations",
    },
    {
      index: "03",
      label: "Compliance & Governance",
      subtitle: "OECD Annex II, AML/KYC & chain-of-custody controls",
      href: "/#compliance",
    },
    {
      index: "04",
      label: "Trade Flow",
      subtitle: "Origin-to-hub physical trade execution, step by step",
      href: "/trade-flow/",
    },
    {
      index: "05",
      label: "Contact Us",
      subtitle: "Reach out regarding supply, off-take, logistics, or general enquiries",
      href: "/#counterparty-inquiry",
      isInquiry: true,
    },
  ] satisfies DrawerLink[],
  cta: {
    navLabel: "Contact Us",
    href: "/#counterparty-inquiry",
  },
  hero: {
    eyebrow: "PHYSICAL COMMODITIES • ORIGINATION & TRADE",
    headline: "Source, Move, Trade.",
    subcopy: "Linking physical supply directly to regional hubs.",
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
        label: "LOGISTICS",
        imagePath: `${BASE_PATH}/images/hero-02-refining.jpg`,
        imageAlt:
          "Foundry molten gold pour during institutional refining",
      },
      {
        index: "03",
        label: "SETTLEMENT",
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
      value: "METALS & MINERALS",
      label: "Physical Origination & Supply",
    },
    {
      value: "OECD ANNEX II",
      label: "Statutory & Origin Compliance",
    },
    {
      value: "SG · HK · DXB",
      label: "Regional Offtake & Settlement",
    },
    {
      value: "T+0 / T+1",
      label: "Direct Outturn Settlement",
    },
  ] satisfies MetricItem[],
  whatWeDo: {
    eyebrow: "WHAT WE DO",
    headline: "Bringing precision and reliability to physical supply chains.",
    leadStatement:
      "Meridian Resources is a physical commodities origination and trading firm.",
    description:
      "We connect licensed producers of metals and minerals directly to regional hubs in Singapore, Hong Kong, and Dubai—managing export compliance, logistics, and direct settlement from origin.",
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
        title: "Inspection & Verification",
        description:
          "Pre-shipment sampling, weight verification, and specification certification prior to dispatch.",
        specTag: "INSPECTION & GRADING",
      },
      {
        index: "03",
        title: "Export & Settlement",
        description:
          "End-to-end customs clearance, transit into Asian and international hubs for settlement.",
        specTag: "LOGISTICS & SETTLEMENT",
      },
    ] satisfies PillarItem[],
  },
  locations: {
    eyebrow: "TRADE CORRIDORS",
    headline: "Structured corridors across key global resource hubs.",
    buttonLabel: "Find our office",
    office: {
      title: "SINGAPORE OFFICE (REGIONAL HQ)",
      address: "Marina Bay Financial Centre, Tower 1, Singapore",
      phone: "+65 6XXX XXXX",
      email: "operations@meridianresources.com",
    },
  },
  compliance: {
    eyebrow: "COMPLIANCE & RISK",
    headline: "Built for clean cross-border movement.",
    intro:
      "Statutory export clearance at source, secured custody in transit, and transparent spot settlement across regional hubs.",
    columns: [
      {
        title: "OECD Due Diligence & Origin",
        detail:
          "Full alignment with OECD mineral supply-chain standards and national export protocols—verifying licensed production, pre-shipment inspection, and statutory documentation prior to dispatch.",
      },
      {
        title: "KYC, AML & Sanctions",
        detail:
          "Rigorous counterparty onboarding across upstream suppliers and off-take desks, covering UBO verification, sanctions screening, and documented FX settlement.",
      },
      {
        title: "Secured Transport & Custody",
        detail:
          "End-to-end physical movement via accredited carriers and bonded freight corridors—maintaining unbroken chain-of-custody into key commercial hubs.",
      },
    ] satisfies ComplianceItem[],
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
    eyebrow: "GET IN TOUCH",
    headline: "Speak with us to find out more",
    ctaLabel: "Contact us",
    imagePath: `${BASE_PATH}/images/cta-harbor.jpg`,
    imageAlt: "Illuminated container shipping harbor and commercial skyline at dusk",
    enquiryTypes: [
      "General Enquiry",
      "Supply & Origination",
      "Off-Take & Trading",
      "Logistics & Transit",
      "Partnerships",
    ] satisfies EnquiryType[],
  },
  footer: {
    complianceNotice:
      "Institutional Notice: Physical bullion and doré transactions are conducted strictly with qualified, KYC-verified commercial counterparties in accordance with applicable export, customs, and anti-money laundering regulations. This website does not constitute retail investment advice or a public solicitation.",
  },
} as const;
