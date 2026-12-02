import type { Metadata } from "next";
import "./fonts.css";
import "./globals.css";
import { SITE } from "@/lib/site/facts";
import CookieConsent from "@/components/CookieConsent";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | ${SITE.title}`, template: `%s | ${SITE.name}` },
  description: `Leadership coaching for senior professionals at a career plateau. ${SITE.years} years of experience. ${SITE.programme}: a six-week cohort, by application.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}<CookieConsent /></body>
    </html>
  );
}
