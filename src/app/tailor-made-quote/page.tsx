import type { Metadata } from "next";
import TailorMadeQuoteClient from "@/components/TailorMadeQuoteClient";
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
      <section className="bg-toucan-charcoal text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-wider text-toucan-yellow">
            Bespoke Trip Builder • Colombo (CMB)
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">
            Request a Tailor-Made LKR Holiday Quote
          </h1>
          <p className="text-sm sm:text-lg text-gray-200 max-w-2xl">
            Tell us your destination, travel dates, pax, and target LKR budget—our Colombo &amp; London specialists will craft a complete flight + hotel + visa proposal within 24 hours.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <TailorMadeQuoteClient />
      </div>
    </main>
  );
}
