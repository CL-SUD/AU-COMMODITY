import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans, Noto_Sans_SC } from "next/font/google";
import { LanguageProvider } from "@/i18n/LanguageContext";
import { SITE_CONFIG } from "@/config/site";
import { withBase } from "@/lib/paths";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-archivo",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const notoSansSc = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500"],
  preload: false,
  variable: "--font-noto-sc",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.company.shortName} | AU supply and settlement chains`,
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
      className={`${archivo.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} ${notoSansSc.variable}`}
    >
      <body className="min-h-screen bg-white text-[#111827] antialiased selection:bg-[#0B1320] selection:text-white">
        {/* Without JavaScript, show scroll-reveal content straight away. */}
        <noscript>
          <style>{`.reveal,.reveal-item{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
