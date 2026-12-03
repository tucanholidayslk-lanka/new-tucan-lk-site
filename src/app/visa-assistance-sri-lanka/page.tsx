import type { Metadata } from "next";
import VisaAssistantClient from "@/components/VisaAssistantClient";
import { getFaqSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Sri Lankan Passport Visa Assistance | UAE, Singapore, Schengen, UK & Vietnam | Tucan Holidays",
  description:
    "Complete tourist visa processing from Colombo for Sri Lankan passport holders: Dubai 30-day e-Visa, Singapore Form 14A, Vietnam & Azerbaijan e-Visas, Schengen & UK VFS file preparation.",
  keywords: [
    "Dubai tourist visa from Sri Lanka price and requirements",
    "Singapore visa requirements for Sri Lankan passport",
    "Vietnam e-visa for Sri Lankan citizens",
    "Schengen visa assistance in Colombo Sri Lanka",
    "visa free countries for Sri Lankan passport",
  ],
  alternates: {
    canonical: `${SITE_URL}/visa-assistance-sri-lanka`,
  },
};

const visaFaqs = [
  {
    question: "Can Tucan Holidays assist with visas even if I only need hotel + visa + flights?",
    answer:
      "Yes! We provide complete visa file preparation—including verifiable flight itineraries, hotel bookings, travel medical insurance, cover letters, and online e-Visa submissions—bundled smoothly with your travel booking.",
  },
  {
    question: "Which countries give Sri Lankan passport holders Visa on Arrival or easy e-Visa?",
    answer:
      "Maldives offers a free 30-day Visa on Arrival, Nepal offers a free SAARC visit once per year, Bali (Indonesia) offers 30-day VoA/e-VOA, and Azerbaijan, Vietnam, India & UAE issue fast 3–5 day e-Visas.",
  },
];

export default function VisaAssistancePage() {
  const faqSchema = getFaqSchema(visaFaqs);

  return (
    <main className="min-h-screen bg-toucan-cream">
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <section className="bg-toucan-charcoal text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-4">
          <span className="inline-block text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-toucan-yellow text-toucan-charcoal">
            Colombo Visa &amp; Documentation Desk
          </span>
          <h1 className="text-3xl sm:text-5xl font-black max-w-4xl">
            Sri Lankan Passport Visa Assistance &amp; Entry Guide
          </h1>
          <p className="text-sm sm:text-lg text-gray-200 max-w-3xl leading-relaxed">
            Clear requirements, LKR fee transparency, processing timelines, and document checklists for UAE, Singapore, Schengen Europe, UK, Vietnam, Malaysia, Azerbaijan &amp; VoA islands.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <VisaAssistantClient />

        <section className="bg-white rounded-3xl border border-gray-200 p-7 sm:p-9 space-y-4">
          <h2 className="text-2xl font-black text-toucan-charcoal">
            Common Visa Questions from Colombo Travellers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visaFaqs.map((f, idx) => (
              <div key={idx} className="p-5 rounded-2xl bg-toucan-cream border border-gray-200/80 space-y-1.5">
                <h3 className="font-bold text-sm text-toucan-charcoal">{f.question}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
