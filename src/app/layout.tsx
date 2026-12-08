import type { Metadata } from "next";
import { Inter, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_CONFIG } from "@/config/site";
import { withBase } from "@/lib/paths";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Inter, Plus Jakarta Sans and Newsreader are variable fonts: leaving out
// `weight` loads one file per style that covers every weight.
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

// Only used for a few lines below the fold, so it isn't preloaded.
const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  preload: false,
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.company.shortName} | Institutional Physical Gold & Bullion Supply Chains`,
  description:
    "Structured physical doré and bullion supply chains engineered for transparency, verified assay, OECD-aligned governance, and institutional settlement.",
  // Declared here, not as src/app file conventions, so every page links them
  // with the GitHub Pages base path. Regenerate with `npm run favicons`.
  icons: {
    icon: [
      { url: withBase("/favicon.ico"), sizes: "48x48" },
      { url: withBase("/icon.svg"), type: "image/svg+xml" },
    ],
    apple: withBase("/apple-icon.png"),
  },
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
        {/* Without JavaScript, show scroll-reveal content straight away. */}
        <noscript>
          <style>{`.reveal,.reveal-item{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
