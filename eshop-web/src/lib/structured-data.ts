import { maintenance, packages } from "@/config/pricing";
import { siteConfig } from "@/config/site";
import { faq } from "@/data/faq";
import type { Industry } from "@/data/industries";

const orgId = `${siteConfig.url}/#organization`;

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": orgId,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/icon.svg`,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneHref,
    taxID: siteConfig.contact.ico,
    areaServed: { "@type": "Country", name: "Česká republika" },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phoneHref,
      availableLanguage: ["cs"],
    },
    sameAs: Object.values(siteConfig.social).filter(Boolean),
  };
}

export function websiteLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    inLanguage: "cs-CZ",
    publisher: { "@id": orgId },
  };
}

export function serviceLd(industry?: Industry) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: industry ? `Tvorba e-shopu – ${industry.name}` : "Tvorba e-shopů na míru",
    serviceType: "Tvorba e-shopu",
    description: industry ? industry.seoDescription : siteConfig.description,
    provider: { "@id": orgId },
    areaServed: { "@type": "Country", name: "Česká republika" },
    url: industry ? `${siteConfig.url}/obory/${industry.slug}` : siteConfig.url,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Balíčky",
      itemListElement: [
        ...packages.map((p) => ({
          "@type": "Offer",
          name: p.name,
          description: p.tagline,
          priceSpecification: { "@type": "PriceSpecification", minPrice: p.priceFrom, priceCurrency: "CZK" },
        })),
        {
          "@type": "Offer",
          name: maintenance.name,
          description: maintenance.tagline,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            minPrice: maintenance.priceFrom,
            priceCurrency: "CZK",
            unitText: "měsíc",
          },
        },
      ],
    },
  };
}

export function faqLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${siteConfig.url}${it.path}`,
    })),
  };
}
