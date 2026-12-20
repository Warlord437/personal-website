import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, Sora } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

import { AmbientBackground } from "@/components/layout/ambient-background";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { siteConfig } from "@/lib/site-config";
import { siteUrl } from "@/lib/site-url";

const sans = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const display = Sora({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
  themeColor: "#070b16",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className="bg-background text-foreground">
      <body
        className={`${sans.variable} ${display.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        <SmoothScrollProvider>
          <AmbientBackground />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
