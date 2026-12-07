import { ComplianceSection } from "@/components/ComplianceSection";
import { CorridorsSection } from "@/components/CorridorsSection";
import { CounterpartyInquirySection } from "@/components/CounterpartyInquirySection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { OperationalSnapshot } from "@/components/OperationalSnapshot";
import { SourcingAssaySection } from "@/components/SourcingAssaySection";
import { TradeFlowSection } from "@/components/TradeFlowSection";
import { UpdatesInsightsStrip } from "@/components/UpdatesInsightsStrip";
import { WhatWeDoSection } from "@/components/WhatWeDoSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111827]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <UpdatesInsightsStrip />
        <OperationalSnapshot />
        <WhatWeDoSection />
        <SourcingAssaySection />
        <ComplianceSection />
        <CorridorsSection />
        <TradeFlowSection />
        <CounterpartyInquirySection />
      </main>
      <Footer />
    </div>
  );
}
