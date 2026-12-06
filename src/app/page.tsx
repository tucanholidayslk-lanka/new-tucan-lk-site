import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { getMergedDestinations, getMergedPackages } from "@/lib/adminStore";
import {
  getFaqSchema,
  getHomeWebPageSchema,
  getOrganizationSchema,
  getWebsiteSchema,
} from "@/lib/seo";
import { SITE_URL } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title:
    "Tucan Holidays Sri Lanka | Official Site – Outbound Tours & Holidays from Colombo",
  description:
    "Tucan Holidays Sri Lanka (Colombo & London) — official website for all-inclusive outbound tour packages in LKR departing Colombo (CMB). Book Thailand, Malaysia, Singapore, Dubai, Maldives, Bali, Vietnam & Europe holidays with full Sri Lankan passport visa assistance.",
  applicationName: "Tucan Holidays Sri Lanka",
  authors: [{ name: "Tucan Holidays Sri Lanka", url: SITE_URL }],
  creator: "Tucan Holidays",
  publisher: "Tucan Holidays Sri Lanka",
  keywords: [
    "Tucan Holidays",
    "Tucan Holidays Sri Lanka",
    "Tucan Holidays Colombo",
    "Tucan Holidays LK",
    "tucanholidays.lk",
    "Toucan Holidays Sri Lanka",
    "outbound tour packages from Sri Lanka",
    "international holiday packages from Colombo",
    "travel agency Colombo 03",
  ],
  alternates: {
    canonical: SITE_URL,
    languages: {
      "en-LK": SITE_URL,
      "x-default": SITE_URL,
    },
  },
  openGraph: {
    title:
      "Tucan Holidays Sri Lanka | Official Site – Outbound Tours & Holidays from Colombo",
    description:
      "Official website of Tucan Holidays Sri Lanka. Transparent all-inclusive LKR holiday packages from Colombo (CMB), Sri Lankan passport visa desk, and London & Colombo concierge support.",
    url: SITE_URL,
    siteName: "Tucan Holidays Sri Lanka",
    locale: "en_LK",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/hero/maldives.webp`,
        width: 1200,
        height: 630,
        alt: "Tucan Holidays Sri Lanka – Official Outbound Tour Operator in Colombo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Tucan Holidays Sri Lanka | Official Site – Outbound Tours & Holidays from Colombo",
    description:
      "Book all-inclusive LKR outbound holidays from Colombo (CMB) with Tucan Holidays Sri Lanka — backed by our Colombo & London teams.",
    images: [`${SITE_URL}/images/hero/maldives.webp`],
  },
};

const homeFaqs = [
  {
    question: "Who is Tucan Holidays Sri Lanka and where is your Colombo office?",
    answer:
      "Tucan Holidays Sri Lanka (tucanholidays.lk) is an outbound tour operator based at Level 4, Galle Road Regional Desk, Colombo 03, operating alongside our UK-registered London Client Management HQ to craft international holidays for Sri Lankan travellers.",
  },
  {
    question: "Are all Tucan Holidays Sri Lanka packages quoted in LKR with CMB flights?",
    answer:
      "Yes! Every Tucan Holidays package lists transparent per-person starting prices in Sri Lankan Rupees (LKR) including return flights from Bandaranaike International Airport (CMB), vetted hotels, airport transfers, and taxes.",
  },
  {
    question: "Does Tucan Holidays assist Sri Lankan passport holders with tourist visas?",
    answer:
      "Yes. Our Colombo visa desk handles UAE 30-day e-Visas, Singapore Form 14A e-Visas, Vietnam & Azerbaijan e-Visas, and complete VFS Global Schengen & UK visitor visa dossiers.",
  },
  {
    question: "How can I contact Tucan Holidays Colombo for a custom holiday quote?",
    answer:
      "You can message or call our Colombo outbound desk directly on WhatsApp at 071 885 8822 (+94 71 885 8822), email colombo@tucanholidays.lk, or submit a tailor-made trip request online for a 24-hour LKR proposal.",
  },
];

export default async function HomePage() {
  const [initialPackages, initialDestinations] = await Promise.all([
    getMergedPackages(),
    getMergedDestinations(),
  ]);
  const orgSchema = getOrganizationSchema();
  const websiteSchema = getWebsiteSchema();
  const webPageSchema = getHomeWebPageSchema();
  const faqSchema = getFaqSchema(homeFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <HomeClient
        initialPackages={initialPackages}
        initialDestinations={initialDestinations}
        brandFaqs={homeFaqs}
      />
    </>
  );
}
