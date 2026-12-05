import type { Metadata } from "next";
import HomeClient from "@/components/HomeClient";
import { getMergedDestinations, getMergedPackages } from "@/lib/adminStore";
import { getFaqSchema, getOrganizationSchema, getWebsiteSchema } from "@/lib/seo";
import { SITE_URL } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tucan Holidays Sri Lanka | Outbound Tour Packages from Colombo (CMB)",
  description:
    "Discover outbound holiday packages from Colombo (CMB) with all-inclusive LKR pricing, Sri Lankan passport visa assistance, and London & Colombo dual-jurisdiction service.",
  alternates: {
    canonical: SITE_URL,
  },
};

const homeFaqs = [
  {
    question: "Are all Tucan Holidays Sri Lanka packages quoted in LKR with CMB flights?",
    answer:
      "Yes! Every package lists transparent per-person starting prices in Sri Lankan Rupees (LKR) including return flights from Bandaranaike International Airport (CMB), hotels, transfers, and taxes.",
  },
  {
    question: "Does Tucan Holidays assist Sri Lankan passport holders with tourist visas?",
    answer:
      "Yes. Our Colombo visa desk handles UAE 30-day e-Visas, Singapore Form 14A e-Visas, Vietnam & Azerbaijan e-Visas, and complete VFS Global Schengen & UK visitor visa dossiers.",
  },
  {
    question: "What makes Tucan Holidays different from other Colombo travel agencies?",
    answer:
      "We combine accessible short-haul Asian escapes (Thailand, Malaysia, Maldives, Bali) with handcrafted multi-centre luxury & European itineraries—backed by our dual London HQ & Colombo operations.",
  },
];

export default async function HomePage() {
  const [initialPackages, initialDestinations] = await Promise.all([
    getMergedPackages(),
    getMergedDestinations(),
  ]);
  const orgSchema = getOrganizationSchema();
  const websiteSchema = getWebsiteSchema();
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
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <HomeClient
        initialPackages={initialPackages}
        initialDestinations={initialDestinations}
      />
    </>
  );
}
