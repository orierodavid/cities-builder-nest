import type { Metadata } from "next";
import "./globals.css";
import LegalConsentGate from "@/components/LegalConsentGate";
import CookieConsentBanner from "@/components/CookieConsentBanner";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://cities-builder-nest.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  verification: {
    google: "__RzZ8tvpjar62F6vNE40pyQeRTOWl99kavU5zu_aPs",
  },
  title: {
    default: "CB Nest | Smart Estate & Community Management",
    template: "%s | CB Nest",
  },
  description:
    "CB Nest is building smarter, safer communities, one step at a time, with connected tools for residents, security teams and estate managers.",
  applicationName: "CB Nest",
  openGraph: {
    type: "website",
    url: siteUrl,
    locale: "en_NG",
    siteName: "CB Nest",
    title: "CB Nest | Smart Estate & Community Management",
    description:
      "Building smarter, safer communities, one step at a time.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CB Nest — Smarter Estate Living" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CB Nest | Smart Estate & Community Management",
    description:
      "A connected platform for smarter estate living and management.",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LegalConsentGate>{children}</LegalConsentGate>
        <CookieConsentBanner />
      </body>
    </html>
  );
}
