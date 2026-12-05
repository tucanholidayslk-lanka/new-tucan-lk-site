import type { Metadata } from "next";
import ColomboContactClient from "@/components/ColomboContactClient";
import PageHero from "@/components/PageHero";
import { buildWhatsappUrl, CONTACT_INFO, SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Contact Tucan Holidays Colombo | WhatsApp & Visa Consultation Desk",
  description:
    "Connect with Tucan Holidays Colombo Regional Desk for outbound tour quotes in LKR, WhatsApp concierge support, and Sri Lankan passport visa consultations.",
  alternates: {
    canonical: `${SITE_URL}/contact-colombo`,
  },
};

export default function ContactColomboPage() {
  const whatsappHref = buildWhatsappUrl(
    "Hi Tucan Holidays Colombo! I'd like help planning my next holiday."
  );

  return (
    <main className="min-h-screen bg-toucan-cream">
      <PageHero
        image="/images/hero/singapore.webp"
        eyebrow={`Colombo 03 Concierge • WhatsApp ${CONTACT_INFO.colomboWhatsappDisplay}`}
        title="Ready to Plan Your Next Escape?"
        subtitle="Chat with our Colombo travel specialists on WhatsApp, book an in-person visit, or request an all-in LKR holiday quote."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Colombo" }]}
        primaryCta={{
          label: `Chat on WhatsApp (${CONTACT_INFO.colomboWhatsappDisplay})`,
          href: whatsappHref,
          external: true,
        }}
        secondaryCta={{ label: "Browse Holiday Packages", href: "/packages" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <ColomboContactClient />
      </div>
    </main>
  );
}
