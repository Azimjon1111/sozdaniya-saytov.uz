import { SITE } from "@/content/site";

const ORG_ID = `${SITE.url}/#organization`;
const SITE_ID = `${SITE.url}/#website`;

export function organizationSchema() {
  return {
    "@type": "ProfessionalService",
    "@id": ORG_ID,
    name: SITE.name,
    alternateName: SITE.brand,
    url: SITE.url,
    description:
      "Создание сайтов в Узбекистане под ключ: лендинги, корпоративные сайты, интернет-магазины и CRM-системы. Разработка на React и Next.js с SEO-подготовкой.",
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: "от 4 000 000 UZS",
    currenciesAccepted: "UZS",
    paymentAccepted: "Перечисление, Payme, Click, наличные",
    foundingDate: SITE.founded,
    parentOrganization: { "@type": "Organization", name: SITE.brand, url: SITE.parentUrl },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postal,
      addressCountry: SITE.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.map,
    areaServed: [
      { "@type": "Country", name: "Узбекистан" },
      { "@type": "City", name: "Ташкент" },
      { "@type": "City", name: "Самарканд" },
      { "@type": "City", name: "Бухара" },
      { "@type": "City", name: "Наманган" },
      { "@type": "City", name: "Андижан" },
      { "@type": "City", name: "Фергана" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...SITE.hours.days],
        opens: SITE.hours.opens,
        closes: SITE.hours.closes,
      },
    ],
    sameAs: SITE.social.map((s) => s.href),
    knowsAbout: [
      "создание сайтов",
      "разработка сайтов",
      "landing page",
      "корпоративный сайт",
      "интернет-магазин",
      "SEO",
      "React",
      "Next.js",
    ],
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: SITE.url,
    name: SITE.name,
    inLanguage: "ru-UZ",
    publisher: { "@id": ORG_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${SITE.url}/blog?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.url}`,
    })),
  };
}

export function faqSchema(faq: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(input: {
  name: string;
  description: string;
  url: string;
  priceFrom?: number;
}) {
  return {
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: `${SITE.url}${input.url}`,
    serviceType: "Разработка сайтов",
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Узбекистан" },
    offers: {
      "@type": "Offer",
      priceCurrency: SITE.currency,
      price: input.priceFrom ?? SITE.priceFrom,
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: input.priceFrom ?? SITE.priceFrom,
        priceCurrency: SITE.currency,
      },
      availability: "https://schema.org/InStock",
    },
  };
}

export function articleSchema(input: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  keywords: string[];
}) {
  return {
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    inLanguage: "ru-UZ",
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE.url}${input.url}` },
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    keywords: input.keywords.join(", "),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

/** Собирает несколько схем в один @graph — один тег на страницу. */
export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
