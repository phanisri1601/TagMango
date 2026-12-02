import type { Metadata } from "next";
import { Inter, Be_Vietnam_Pro, Poppins, Cormorant_Garamond, Jost, Allura } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/site/facts";
import CookieConsent from "@/components/CookieConsent";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const vietnam = Be_Vietnam_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-vietnam",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

// certificate typefaces (Brand Book: Cormorant for headlines, Jost Light for body, Allura for one word)
const certSerif = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-cert-serif", display: "swap" });
const certSans = Jost({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-cert-sans", display: "swap" });
const certScript = Allura({ subsets: ["latin"], weight: "400", variable: "--font-cert-script", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | ${SITE.title}`, template: `%s | ${SITE.name}` },
  description: `Leadership coaching for senior professionals at a career plateau. ${SITE.years} years of experience. ${SITE.programme}: a six-week cohort, by application.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${vietnam.variable} ${poppins.variable} ${certSerif.variable} ${certSans.variable} ${certScript.variable}`}>
      <body>{children}<CookieConsent /></body>
    </html>
  );
}
