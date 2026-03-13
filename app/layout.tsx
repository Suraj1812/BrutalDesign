import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { ThemeProvider, ThemeScript } from "@/components/theme/theme-provider";
import { siteConfig, getSiteUrl } from "@/lib/site";
import { defaultTheme, getThemeIconHref, getThemeOption } from "@/lib/themes";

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
const defaultThemeMeta = getThemeOption(defaultTheme).meta;
const defaultThemeIconHref = getThemeIconHref(defaultTheme);

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: defaultThemeMeta.applicationName,
  title: {
    default: siteConfig.homeTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.homeDescription,
  keywords: siteConfig.keywords,
  category: siteConfig.category,
  classification: "Design system starter and marketing website template",
  referrer: "origin-when-cross-origin",
  creator: siteConfig.name,
  publisher: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteUrl.toString() }],
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title: siteConfig.homeTitle,
    description: siteConfig.homeDescription,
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
    title: siteConfig.homeTitle,
    description: siteConfig.homeDescription,
    images: [
      {
        url: "/opengraph-image",
        alt: siteConfig.ogImageAlt,
      },
    ],
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    yandex: process.env.YANDEX_VERIFICATION,
    yahoo: process.env.YAHOO_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION
      ? {
          "msvalidate.01": process.env.BING_SITE_VERIFICATION,
        }
      : undefined,
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    title: defaultThemeMeta.applicationName,
    capable: true,
    statusBarStyle: "default",
  },
  icons: {
    icon: [{ url: defaultThemeIconHref, type: "image/svg+xml" }],
    apple: [{ url: defaultThemeIconHref, type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: defaultThemeMeta.themeColor,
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
