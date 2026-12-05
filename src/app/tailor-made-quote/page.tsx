import type { Metadata } from "next";
import TailorMadeQuoteClient from "@/components/TailorMadeQuoteClient";
import PageHero from "@/components/PageHero";
import { SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Tailor-Made Holiday Quote in LKR | Trip Builder from Colombo | Tucan Holidays",
  description:
    "Build your custom international holiday from Colombo (CMB). Choose destination, travel dates, pax, LKR budget, hotel star rating & visa assistance.",
  alternates: {
    canonical: `${SITE_URL}/tailor-made-quote`,
  },
};

export default function TailorMadeQuotePage() {
  return (
    <main className="min-h-screen bg-toucan-cream">
      <PageHero
        image="/images/hero/bali.webp"
        eyebrow="Bespoke Holiday Designer • Colombo & London"
        title="Let's Design Your Dream Holiday"
        subtitle="Share your dates, dream destinations, and LKR budget—we'll craft a personalised flight, hotel & visa itinerary within 24 hours."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Plan My Trip" }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <TailorMadeQuoteClient />
      </div>
    </main>
  );
}
