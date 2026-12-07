import type { Metadata } from "next";
import { Inter, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_CONFIG } from "@/config/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.company.shortName} | Institutional Physical Gold & Bullion Supply Chains`,
  description:
    "Structured physical doré and bullion supply chains engineered for transparency, verified assay, OECD-aligned governance, and institutional settlement.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${newsreader.variable}`}
    >
      <body className="min-h-screen bg-white text-[#111827] antialiased selection:bg-[#0B1320] selection:text-white">
        {children}
      </body>
    </html>
  );
}
