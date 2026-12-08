import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { TradeFlowSection } from "@/components/TradeFlowSection";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: `Gold Trade Flow | ${SITE_CONFIG.company.shortName}`,
  description:
    "How a 10kg physical gold trade moves from a gold sourcing country to Hong Kong, funded and settled by Meridian.",
};

export default function TradeFlowPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111827]">
      <Navbar />
      <main className="flex-1">
        <TradeFlowSection />
      </main>
      <Footer />
    </div>
  );
}
