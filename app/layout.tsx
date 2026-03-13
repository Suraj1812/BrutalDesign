import type { ReactNode } from "react";
import type { Metadata } from "next";
import localFont from "next/font/local";

import { ThemeProvider, ThemeScript } from "@/components/theme/theme-provider";
import { siteConfig, getSiteUrl } from "@/lib/site";

import "./globals.css";

const spaceGrotesk = localFont({
  src: [
    {
      path: "./fonts/space-grotesk-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/space-grotesk-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/space-grotesk-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-display",
});

const ibmPlexMono = localFont({
  src: [
    {
      path: "./fonts/ibm-plex-mono-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-mono-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/ibm-plex-mono-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-mono",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: siteConfig.name,
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Next.js starter",
    "neobrutal design",
    "Tailwind CSS",
    "Radix UI",
    "Motion for React",
    "landing page template",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: siteConfig.ogImageAlt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/twitter-image"],
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
      data-theme="neo"
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeScript />
        <ThemeProvider>
        <a
          className="theme-chip font-display sr-only fixed left-4 top-4 z-50 bg-brand-yellow px-4 py-2 text-xs uppercase tracking-[0.18em] text-foreground focus:not-sr-only"
          href="#main-content"
        >
          Skip to content
        </a>
        {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
