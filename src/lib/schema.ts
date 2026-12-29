import { site, siteUrl } from "@/config/site";
import type { FaqItem } from "@/types";

/** Sem aggregateRating de propósito: o Google não aceita avaliações próprias em LocalBusiness. */
export function dentistSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: site.displayName,
    telephone: site.phone.e164,
    ...(siteUrl && { url: siteUrl, "@id": `${siteUrl}/#clinica` }),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.state,
      postalCode: site.address.zip,
      addressCountry: "BR",
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.google.profileUrl,
    sameAs: Object.values(site.social),
    ...(site.hours && { openingHours: site.hours.map((h) => h.schema) }),
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.question,
      acceptedAnswer: { "@type": "Answer", text: i.answer },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  if (!siteUrl) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, n) => ({
      "@type": "ListItem",
      position: n + 1,
      name: i.name,
      item: `${siteUrl}${i.path}`,
    })),
  };
}
