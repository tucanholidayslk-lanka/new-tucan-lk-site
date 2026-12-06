import type { Metadata } from "next";
import TransitVisaChecker from "@/components/TransitVisaChecker";
import VisaAssistantClient from "@/components/VisaAssistantClient";
import VisaApplicationForm from "@/components/VisaApplicationForm";
import PageHero from "@/components/PageHero";
import { getFaqSchema, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "Sri Lankan Passport & Transit-Visa Trap Checker (2026/2027) | Colombo Visa Desk | Tucan Holidays",
  description:
    "Interactive 2026 Sri Lankan passport visa & BIA transit-visa trap checker: Thailand e-Visa (post-Sep 15, 2026 rule), Dubai, Singapore, Malaysia, Schengen & UK LKR fees, processing times, and layover warnings.",
  keywords: [
    "Sri Lankan passport visa checker",
    "Thailand visa for Sri Lankan passport 2026",
    "transit visa for Sri Lankan passport",
    "Dubai tourist visa from Sri Lanka price and requirements",
    "Singapore visa requirements for Sri Lankan passport",
    "Schengen visa assistance in Colombo Sri Lanka",
  ],
  alternates: {
    canonical: `${SITE_URL}/visa-assistance-sri-lanka`,
  },
};

const visaFaqs = [
  {
    question: "Is Thailand still visa-free for Sri Lankan passport holders after September 15, 2026?",
    answer:
      "No. Effective September 15, 2026, Sri Lanka was removed from Thailand's 30-day visa-free exemption list. Sri Lankan citizens must obtain an online Thai Tourist e-Visa via thaievisa.go.th (LKR 12,000 official Colombo embassy fee, 3–7 working days) plus the TDAC arrival card before boarding at BIA.",
  },
  {
    question: "Why do Sri Lankan travellers get denied boarding at BIA on budget connecting flights?",
    answer:
      "Most budget connections (e.g., AirAsia via KLIA2, Scoot via Singapore, IndiGo via India, or Thai AirAsia via Bangkok) are sold as separate self-transfer tickets where you must clear immigration to collect and re-check luggage—triggering a mandatory transit/entry visa for the layover country. Furthermore, Hong Kong (HKG), the UK (LHR/LGW), and Schengen hubs require transit visas even when staying airside unless strict exemptions apply.",
  },
  {
    question: "Can Tucan Holidays assist with visas even if I need flights + hotel + transit clearance?",
    answer:
      "Yes! Our Colombo 03 desk checks IATA Timatic transit rules before ticketing, books safe single-PNR connections, and files your destination and transit visas end-to-end.",
  },
  {
    question: "Which countries still give Sri Lankan passport holders Visa on Arrival or fast e-Visa?",
    answer:
      "Maldives offers a free 30-day Visa on Arrival, Nepal offers one free SAARC tourist visa per calendar year, Bali (Indonesia) offers a 30-day VoA/e-VOA (~LKR 10,500), and Azerbaijan, Vietnam, India, Malaysia, Thailand, Singapore & UAE offer online e-Visas in 2–7 working days.",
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

      <PageHero
        image="/images/hero/dubai.webp"
        eyebrow="Live 2026 Rules • Sri Lankan Passport & BIA Transit Desk"
        title="Passport Visa & Transit-Trap Checker"
        subtitle="Check real-time 2026 visa rules (including Thailand's Sep 15, 2026 update), exact LKR fees, Colombo turnaround times, and layover traps before you book flights."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Visa & Transit Checker" }]}
        primaryCta={{ label: "Check My Route ↓", href: "#transit-trap-checker" }}
        secondaryCta={{ label: "Submit Visa Application ↓", href: "#visa-application-form" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* Flagship Interactive Checker */}
        <TransitVisaChecker />

        {/* Country-by-Country Directory */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-toucan-green">
              Colombo 03 Filing Directory
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-toucan-charcoal mt-1">
              Country-by-Country Sri Lankan Visa Checklists
            </h2>
          </div>
          <VisaAssistantClient />
        </section>

        {/* Dedicated Visa Assessment & Filing Form */}
        <VisaApplicationForm />

        <section className="bg-white rounded-3xl border border-gray-200 p-7 sm:p-9 space-y-4">
          <h2 className="text-2xl font-black text-toucan-charcoal">
            Common Visa &amp; BIA Transit Questions from Colombo Travellers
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
