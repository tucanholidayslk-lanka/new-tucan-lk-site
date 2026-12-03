import { COMPANY_NAME, CONTACT_INFO, SITE_URL } from "./siteConfig";

export { SITE_URL, COMPANY_NAME };

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: COMPANY_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo.png`,
    description:
      "Outbound tour operator from Colombo (CMB), Sri Lanka with London & Colombo dual-jurisdiction expertise. All-inclusive LKR holiday packages, Sri Lankan passport visa assistance, escorted group tours, and luxury tailor-made escapes.",
    email: CONTACT_INFO.email,
    telephone: CONTACT_INFO.colomboPhoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Level 4, Galle Road Regional Desk, Colombo 03",
      addressLocality: "Colombo",
      addressCountry: "LK",
    },
    areaServed: ["LK", "GB"],
    sameAs: [CONTACT_INFO.facebookUrl, CONTACT_INFO.instagramUrl],
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${COMPANY_NAME} Sri Lanka`,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/packages?q={search_term_string}`,
      "query-input": "required name=search_term_string",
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
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: pkg.name,
    description: pkg.overview,
    image: pkg.heroImage,
    url: `${SITE_URL}/packages/${pkg.slug}`,
    touristType: "Sri Lankan Outbound Travellers",
    provider: {
      "@type": "TravelAgency",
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
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/packages/${pkg.slug}`,
      priceCurrency: "LKR",
      price: pkg.numericPriceLkr.toString(),
      priceValidUntil: "2027-12-31",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "TravelAgency",
        name: COMPANY_NAME,
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: pkg.rating.toString(),
      reviewCount: pkg.reviewsCount.toString(),
      bestRating: "5",
      worstRating: "1",
    },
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
    image: article.heroImage,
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
