import {
  BUSINESS,
  SCHEMA_HOURS,
  SITE_URL,
} from "@/lib/business";
import { FAQS } from "@/lib/services";

// NailSalon schema, rendered on every page from the root layout.
export function nailSalonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "NailSalon",
    "@id": `${SITE_URL}/#salon`,
    name: BUSINESS.name,
    url: SITE_URL,
    telephone: BUSINESS.phoneE164,
    priceRange: BUSINESS.priceRange,
    image: `${SITE_URL}/images/hero.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.street,
      addressLocality: BUSINESS.city,
      addressRegion: BUSINESS.state,
      postalCode: BUSINESS.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.geo.lat,
      longitude: BUSINESS.geo.lng,
    },
    openingHoursSpecification: SCHEMA_HOURS.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...h.dayOfWeek],
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: [BUSINESS.instagramUrl, BUSINESS.facebookUrl],
    areaServed: [
      "Saint James NY",
      "Smithtown NY",
      "Stony Brook NY",
      "Nesconset NY",
    ],
  };
}

export function faqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
