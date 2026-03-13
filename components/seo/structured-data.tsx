import { faqItems, featureItems, pricingPlans } from "@/lib/constants";
import { getSiteUrl, siteConfig } from "@/lib/site";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      type="application/ld+json"
    />
  );
}

function parseOfferPrice(price: string) {
  const normalized = price.trim().toLowerCase();
  const numericValue = Number.parseFloat(normalized.replace(/[^0-9.]/g, ""));

  if (!Number.isFinite(numericValue)) {
    return undefined;
  }

  if (normalized.includes("k")) {
    return String(Math.round(numericValue * 1000));
  }

  return String(numericValue);
}

export function HomeStructuredData() {
  const siteUrl = getSiteUrl();
  const homeUrl = new URL("/", siteUrl).toString();
  const ogImageUrl = new URL("/opengraph-image", siteUrl).toString();

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: homeUrl,
    email: siteConfig.email,
    sameAs: siteConfig.sameAs,
    logo: new URL("/icon.svg", siteUrl).toString(),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: homeUrl,
    inLanguage: siteConfig.language,
    description: siteConfig.homeDescription,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };

  const webpageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: siteConfig.homeTitle,
    url: homeUrl,
    description: siteConfig.homeDescription,
    inLanguage: siteConfig.language,
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: homeUrl,
    },
    about: {
      "@type": "Thing",
      name: "Next.js multi-theme landing page starter",
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: ogImageUrl,
    },
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Next.js landing page starter",
    name: siteConfig.homeTitle,
    description: siteConfig.homeDescription,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: homeUrl,
    },
    areaServed: "Worldwide",
    url: homeUrl,
    offers: pricingPlans.map((plan) => ({
      "@type": "Offer",
      name: plan.name,
      price: parseOfferPrice(plan.price),
      priceCurrency: "USD",
      description: plan.description,
      availability: "https://schema.org/InStock",
      url: `${homeUrl}#pricing`,
    })),
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Starter features",
    itemListElement: featureItems.map((feature, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: feature.title,
      description: feature.description,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <JsonLd data={webpageSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={itemListSchema} />
      <JsonLd data={faqSchema} />
    </>
  );
}
