import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";

import "./globals.css";

import { siteConfig } from "@/lib/site-config";
import { siteUrl } from "@/lib/site-url";

// Fonts are bundled in the repo so builds never depend on downloading them.
const sans = localFont({
  src: "./fonts/BricolageGrotesque-latin.woff2",
  variable: "--font-sans",
  weight: "400 800",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/JetBrainsMono-latin.woff2",
  variable: "--font-mono",
  weight: "400 500",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.name} | AI Researcher and Product Builder`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.links.linkedin }],
  keywords: [
    "Tathagata Saha",
    "AI agents",
    "AI coding agents",
    "code review",
    "human and AI interaction",
    "Citefind",
    "Frontier Outpost",
    "applied AI",
  ],
  openGraph: {
    type: "website",
    title: `${siteConfig.name} | AI Researcher and Product Builder`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | AI Researcher and Product Builder`,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#EEF1F4",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${sans.variable} ${mono.variable} min-h-screen bg-ground font-sans text-[18px] leading-[1.55] text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
