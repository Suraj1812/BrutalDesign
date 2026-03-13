const fallbackSiteUrl = "http://localhost:3000";

export const siteConfig = {
  name: "Brutal Design",
  shortName: "Brutal",
  locale: "en_US",
  language: "en",
  category: "technology",
  title: "Brutal Design | Next.js landing page starter for bold design systems",
  homeTitle:
    "Brutal Design | Next.js landing page starter for neobrutalism, glassmorphism, and neumorphism",
  description:
    "A production-ready Next.js landing page starter for neobrutalism, glassmorphism, and neumorphism with self-hosted fonts, Tailwind tokens, Motion, Radix primitives, validated forms, and strong SEO defaults.",
  homeDescription:
    "Launch a fast Next.js marketing site with neobrutal, glassmorphism, or neumorphism themes, self-hosted fonts, accessible UI primitives, validated forms, and SEO-ready metadata out of the box.",
  ogImageAlt: "Brutal Design neobrutal Next.js starter preview",
  repoUrl: "https://github.com/Suraj1812/BrutalDesign",
  email: "hello@brutaldesign.studio",
  sameAs: ["https://github.com/Suraj1812/BrutalDesign"],
  keywords: [
    "Next.js landing page starter",
    "Next.js marketing template",
    "neobrutalism website",
    "glassmorphism website",
    "neumorphism website",
    "Tailwind CSS starter",
    "Radix UI starter",
    "Motion for React starter",
    "SEO ready Next.js template",
    "responsive landing page template",
  ],
};

export function getSiteUrl() {
  const envUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.VERCEL_PROJECT_PRODUCTION_URL ??
    process.env.VERCEL_URL;

  if (!envUrl) {
    return new URL(fallbackSiteUrl);
  }

  const normalizedUrl = envUrl.startsWith("http") ? envUrl : `https://${envUrl}`;

  return new URL(normalizedUrl);
}
