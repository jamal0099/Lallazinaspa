import { toPlainText } from "@portabletext/react";
import { dayName } from "@/lib/format";
import { absoluteUrl, SITE_URL } from "@/lib/site";
import type { Article, Faq, RichText, SiteSettings, Treatment } from "@/types/content";

/** Descriptions of the business and its pages for search engines (schema.org). */

const SPA_ID = `${SITE_URL}/#spa`;

export const plainText = (text: RichText) =>
  toPlainText(text.filter((block) => block._type === "block") as Parameters<typeof toPlainText>[0]);

export function spaData(settings: SiteSettings) {
  const { instagram, facebook } = settings.social;
  return {
    "@context": "https://schema.org",
    "@type": "DaySpa",
    "@id": SPA_ID,
    name: settings.legalName,
    description: settings.seo.description,
    url: absoluteUrl("/"),
    image: settings.seo.image ? absoluteUrl(settings.seo.image.src) : undefined,
    telephone: settings.phones[0].tel,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address.join(", "),
      addressLocality: "Abu Dhabi",
      addressCountry: "AE",
    },
    ...(settings.location && {
      geo: { "@type": "GeoCoordinates", latitude: settings.location.lat, longitude: settings.location.lng },
    }),
    hasMap: settings.mapsUrl,
    openingHoursSpecification: settings.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map(dayName),
      opens: h.opens,
      closes: h.closes,
    })),
    currenciesAccepted: "AED",
    paymentAccepted: settings.payment,
    sameAs: [instagram, facebook].filter(Boolean),
  };
}

export type Crumb = { label: string; href: string };

export function breadcrumbData(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      item: absoluteUrl(crumb.href),
    })),
  };
}

export function treatmentData(treatment: Treatment) {
  const priced = treatment.options.filter((o) => o.price != null);
  const url = absoluteUrl(`/${treatment.slug}/`);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: treatment.name,
    description: treatment.summary,
    serviceType: treatment.category.name,
    url,
    image: treatment.image ? absoluteUrl(treatment.image.src) : undefined,
    provider: { "@id": SPA_ID },
    areaServed: { "@type": "City", name: "Abu Dhabi" },
    offers: priced.map((o) => ({
      "@type": "Offer",
      url,
      name: o.minutes ? `${treatment.name}, ${o.minutes} minutes` : treatment.name,
      price: o.price,
      priceCurrency: "AED",
      priceSpecification: {
        "@type": "PriceSpecification",
        price: o.price,
        priceCurrency: "AED",
        valueAddedTaxIncluded: false,
      },
    })),
  };
}

export function faqData(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: plainText(f.answer) },
    })),
  };
}

export function articleData(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedOn,
    url: absoluteUrl(`/${article.slug}/`),
    image: article.image ? absoluteUrl(article.image.src) : undefined,
    author: { "@id": SPA_ID },
    publisher: { "@id": SPA_ID },
  };
}
