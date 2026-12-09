import { BRAND_TAGLINE, COMPANY_NAME, CONTACT_INFO, SITE_URL } from "./siteConfig";

export { SITE_URL, COMPANY_NAME };

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["TravelAgency", "Organization"],
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY_NAME,
    legalName: `${COMPANY_NAME} Sri Lanka`,
    alternateName: [
      "Tucan Holidays Sri Lanka",
      "Tucan Holidays Colombo",
      "Tucan Holidays LK",
      "Toucan Holidays Sri Lanka",
      "tucanholidays.lk",
    ],
    slogan: BRAND_TAGLINE,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: `${SITE_URL}/images/logo.png`,
      contentUrl: `${SITE_URL}/images/logo.png`,
      caption: `${COMPANY_NAME} Sri Lanka`,
    },
    image: `${SITE_URL}/images/hero/maldives.webp`,
    description:
      "Tucan Holidays Sri Lanka is Colombo's outbound tour operator backed by London & Colombo dual-jurisdiction expertise—offering transparent all-inclusive LKR holiday packages from Colombo (CMB), Sri Lankan passport visa assistance, escorted group tours, and tailor-made luxury escapes.",
    email: CONTACT_INFO.email,
    telephone: CONTACT_INFO.colomboPhoneDisplay,
    priceRange: "LKR 125,000 - LKR 850,000",
    currenciesAccepted: "LKR",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Level 4, Galle Road Regional Desk, Colombo 03",
      addressLocality: "Colombo",
      addressRegion: "Western Province",
      postalCode: "00300",
      addressCountry: "LK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 6.9061,
      longitude: 79.851,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: CONTACT_INFO.colomboPhoneDisplay,
        contactType: "customer service",
        email: CONTACT_INFO.email,
        areaServed: ["LK", "GB"],
        availableLanguage: ["English", "Sinhala", "Tamil"],
      },
    ],
    areaServed: [
      { "@type": "Country", name: "Sri Lanka" },
      { "@type": "Country", name: "United Kingdom" },
    ],
    knowsAbout: [
      "Outbound tour packages from Sri Lanka",
      "All-inclusive LKR holiday packages from Colombo (CMB)",
      "Sri Lankan passport tourist visa assistance",
      "Escorted group tours and luxury honeymoons",
    ],
    sameAs: [CONTACT_INFO.facebookUrl, CONTACT_INFO.instagramUrl],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: `${COMPANY_NAME} Sri Lanka`,
    alternateName: [
      COMPANY_NAME,
      "Tucan Holidays LK",
      "Tucan Holidays Colombo",
      "tucanholidays.lk",
    ],
    url: SITE_URL,
    inLanguage: "en-LK",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/packages?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function getHomeWebPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: "Tucan Holidays Sri Lanka | Official Site – Outbound Tours & Holidays from Colombo",
    description:
      "Official website of Tucan Holidays Sri Lanka. Book all-inclusive outbound holiday packages in LKR departing Colombo (CMB) with Sri Lankan passport visa assistance and London & Colombo support.",
    inLanguage: "en-LK",
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    about: {
      "@id": `${SITE_URL}/#organization`,
    },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/hero/maldives.webp`,
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; item: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      item: entry.item.startsWith("http") ? entry.item : `${SITE_URL}${entry.item}`,
    })),
  };
}

export function getFaqSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs || faqs.length === 0) return null;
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

function toAbsoluteUrl(urlOrPath: string): string {
  if (!urlOrPath) return `${SITE_URL}/images/hero/maldives.webp`;
  if (urlOrPath.startsWith("http://") || urlOrPath.startsWith("https://")) {
    return urlOrPath;
  }
  return `${SITE_URL}${urlOrPath.startsWith("/") ? "" : "/"}${urlOrPath}`;
}

export function getTouristTripSchema(pkg: {
  name: string;
  slug: string;
  overview: string;
  heroImage: string;
  numericPriceLkr: number;
  destinationName: string;
  duration: string;
  rating: number;
  reviewsCount: number;
  itinerary: { day: number | string; title: string; description: string }[];
}) {
  const pageUrl = `${SITE_URL}/packages/${pkg.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    "@id": `${pageUrl}#trip`,
    name: pkg.name,
    description: pkg.overview,
    image: toAbsoluteUrl(pkg.heroImage),
    url: pageUrl,
    touristType: "Sri Lankan Outbound Travellers",
    provider: {
      "@type": "TravelAgency",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY_NAME,
      url: SITE_URL,
    },
    itinerary: {
      "@type": "ItemList",
      numberOfItems: pkg.itinerary.length,
      itemListElement: pkg.itinerary.map((stop, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: `Day ${stop.day}: ${stop.title}`,
        description: stop.description,
      })),
    },
  };
}

export function getTourProductSchema(pkg: {
  name: string;
  slug: string;
  overview: string;
  heroImage: string;
  numericPriceLkr: number;
  rating: number;
  reviewsCount: number;
}) {
  const pageUrl = `${SITE_URL}/packages/${pkg.slug}`;
  const hasValidRating = pkg.rating > 0 && pkg.reviewsCount > 0;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${pageUrl}#product`,
    name: pkg.name,
    description: pkg.overview,
    image: [toAbsoluteUrl(pkg.heroImage)],
    sku: pkg.slug,
    url: pageUrl,
    brand: {
      "@type": "Brand",
      name: COMPANY_NAME,
    },
    offers: {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: "LKR",
      price: pkg.numericPriceLkr.toString(),
      priceValidUntil: "2027-12-31",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: COMPANY_NAME,
      },
    },
    ...(hasValidRating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: Number(pkg.rating).toFixed(1),
            reviewCount: Math.max(1, Math.round(pkg.reviewsCount)).toString(),
            bestRating: "5",
            worstRating: "1",
          },
        }
      : {}),
  };
}

export function getArticleSchema(article: {
  title: string;
  slug: string;
  excerpt: string;
  heroImage: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: toAbsoluteUrl(article.heroImage),
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: COMPANY_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/logo.png`,
      },
    },
    mainEntityOfPage: `${SITE_URL}/guides/${article.slug}`,
  };
}
