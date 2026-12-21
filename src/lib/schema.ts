import {
  identity,
  identitySentence,
  canonicalUrl,
  cityPath,
  servicePath,
  site,
  type City,
  type Service,
} from "@/config/site";
import type { Faq } from "@/lib/editorial";

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://solarlists.com/#author",
    name: site.authorFormal,
    jobTitle: "Writer",
    homeLocation: {
      "@type": "Place",
      name: site.authorLocation,
    },
    url: canonicalUrl("/about/"),
    email: site.email,
    telephone: site.phoneTel,
  };
}

/** Homepage Organization (AIO 2026-12-11). Guide publisher, no address or ratings. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://solarlists.com/#organization",
    name: site.name,
    url: canonicalUrl("/"),
    email: site.email,
    description: identitySentence(),
    areaServed: identity.areaServed.map((name) => ({ "@type": "Place", name })),
    founder: { "@id": "https://solarlists.com/#author" },
    ...(identity.sameAs.length ? { sameAs: identity.sameAs } : {}),
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://solarlists.com/#website",
    name: site.name,
    url: canonicalUrl("/"),
    description: site.description,
    author: {
      "@id": "https://solarlists.com/#author",
    },
  };
}

export function faqPageSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/** City pages. No street address, public contact only. */
export function publisherLocalBusiness(city: City) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName,
    alternateName: site.name,
    description: `${site.name} publishes residential solar guides for ${city.name} and collects consult requests for ${site.operator}.`,
    url: canonicalUrl("/"),
    email: site.email,
    telephone: site.phoneTel,
    areaServed: {
      "@type": "City",
      name: city.name,
      containedInPlace: {
        "@type": "State",
        name: city.state,
      },
    },
    knowsAbout: ["Residential solar", "TPO solar", "Solar installation"],
  };
}

export function servicePageBreadcrumbs(city: City, service: Service) {
  return breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: `${city.name}, ${city.stateAbbr}`, path: cityPath(city) },
    { name: service.name, path: servicePath(city, service) },
  ]);
}

export function hubBreadcrumbs(city: City) {
  return breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: `${city.name}, ${city.stateAbbr}`, path: cityPath(city) },
  ]);
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}
