const fallbackSiteUrl = "http://localhost:3000";

export const siteConfig = {
  name: "Brutal Design",
  title: "Brutal Design | Package-first neobrutal Next.js starter",
  description:
    "A production-ready Next.js starter for neobrutal landing pages with self-hosted fonts, Tailwind tokens, Motion, Radix primitives, and validated forms.",
  ogImageAlt: "Brutal Design neobrutal Next.js starter preview",
  repoUrl: "https://github.com/Suraj1812/BrutalDesign",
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
