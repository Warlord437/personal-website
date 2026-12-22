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

const pageTitle = `${siteConfig.name}, ${siteConfig.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pageTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.links.linkedin }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title: pageTitle,
    description: siteConfig.description,
    siteName: siteConfig.name,
    locale: "en_US",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: siteConfig.description,
  },
};

// Structured data so search engines can connect this page to the same
// person on GitHub, LinkedIn, Substack and PyPI.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  url: siteUrl,
  jobTitle: "Independent AI researcher",
  description: siteConfig.description,
  email: siteConfig.links.email,
  knowsAbout: [
    "Agentic AI",
    "Human AI interaction",
    "AI coding agents",
    "Code review",
    "Retrieval with citations",
  ],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Thunderbird School of Global Management, Arizona State University" },
    { "@type": "CollegeOrUniversity", name: "Vellore Institute of Technology" },
  ],
  affiliation: { "@type": "CollegeOrUniversity", name: "University of Calcutta" },
  sameAs: [
    siteConfig.links.github,
    siteConfig.links.linkedin,
    siteConfig.links.substack,
    "https://pypi.org/project/citefind/",
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
