import type { Metadata } from "next";
import ColomboContactClient from "@/components/ColomboContactClient";
import { SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact Tucan Holidays Colombo | WhatsApp & Visa Consultation Desk",
  description:
    "Connect with Tucan Holidays Colombo Regional Desk for outbound tour quotes in LKR, WhatsApp concierge support, and Sri Lankan passport visa consultations.",
  alternates: {
    canonical: `${SITE_URL}/contact-colombo`,
  },
};

export default function ContactColomboPage() {
  return (
    <main className="min-h-screen bg-toucan-cream">
      <section className="bg-toucan-charcoal text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-wider text-toucan-yellow">
            Colombo 03 • Dual London HQ Backing
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">Contact Tucan Holidays Colombo</h1>
          <p className="text-sm sm:text-lg text-gray-200 max-w-2xl">
            Speak directly with our Sri Lanka outbound advisors on WhatsApp, book an in-person visit, or arrange a video consultation with our London &amp; Colombo teams.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ColomboContactClient />
      </div>
    </main>
  );
}
