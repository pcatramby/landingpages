import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { Analytics } from "@/components/tracking/Analytics";
import { ConsentBanner } from "@/components/tracking/ConsentBanner";
import { isPreview, site } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const interTight = Inter_Tight({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-inter-tight", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Mosaico | Martech & Growth Systems", template: "%s | Mosaico" },
  description: "Tecnologia que transforma crescimento em sistema.",
  // Preview nunca é indexado. Em produção (NEXT_PUBLIC_SITE_MODE=production) cada página decide.
  robots: isPreview ? { index: false, follow: false } : undefined,
  openGraph: { siteName: "Mosaico", locale: "pt_BR", type: "website" },
};
export const viewport: Viewport = { themeColor: "#0A0A0A", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${interTight.variable}`}>
      <body>
        <Analytics />
        {children}
        <ConsentBanner />
      </body>
    </html>
  );
}
