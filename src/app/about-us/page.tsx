import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About Tucan Holidays | London & Colombo Outbound Travel Specialists",
  description:
    "Learn about Tucan Holidays—combining UK-registered London HQ supplier buying power with dedicated Colombo outbound operations, visa assistance, and The 5 Cs standard.",
  alternates: {
    canonical: `${SITE_URL}/about-us`,
  },
};

export default function AboutUsPage() {
  return (
    <main className="min-h-screen bg-toucan-cream">
      <section className="bg-toucan-charcoal text-white py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-4">
          <span className="text-xs font-black uppercase tracking-wider text-toucan-yellow">
            Dual-Jurisdiction Travel Experts
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Bridging Short-Haul Value &amp; Handcrafted Global Luxury
          </h1>
          <p className="text-sm sm:text-lg text-gray-200 leading-relaxed max-w-3xl">
            Tucan Holidays operates seamlessly across London, United Kingdom and Colombo, Sri Lanka—bringing UK-grade service standards, direct global resort contracts, and transparent LKR outbound packages to Sri Lankan travellers.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl border border-gray-200 p-7 space-y-3">
            <span className="text-xs font-black uppercase tracking-wider text-toucan-green">
              🇱🇰 Colombo Regional Operations
            </span>
            <h2 className="text-xl font-extrabold text-toucan-charcoal">
              Sri Lanka Outbound &amp; Visa Desk
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Our Colombo desk specialises in CMB departures, transparent Sri Lankan Rupee (LKR) group and private quotes, Sinhala/Tamil/English tour managers, and meticulous visa file preparation for UAE, Singapore, Vietnam, Azerbaijan, Schengen &amp; UK.
            </p>
          </div>
          <div className="bg-white rounded-3xl border border-gray-200 p-7 space-y-3">
            <span className="text-xs font-black uppercase tracking-wider text-toucan-green">
              🇬🇧 London Headquarters
            </span>
            <h2 className="text-xl font-extrabold text-toucan-charcoal">
              Global Supplier Network &amp; VFR Support
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Our UK-registered team manages wholesale hotel contracts across Maldives, Dubai, Europe &amp; UK—giving Sri Lankan families Visiting Friends &amp; Relatives (VFR) and luxury travellers unmatched on-the-ground concierge support.
            </p>
          </div>
        </div>

        {/* The 5 Cs */}
        <section className="bg-white rounded-3xl border border-gray-200 p-8 space-y-6">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-toucan-green">
              Our Signature Design Standard
            </span>
            <h2 className="text-2xl font-black text-toucan-charcoal mt-1">
              The 5 Cs Behind Every Tucan Holidays Itinerary
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-xs">
            {[
              { icon: "🏛️", name: "Culture", text: "Authentic temples, heritage districts, and local storytelling beyond tourist traps." },
              { icon: "🍜", name: "Cuisine", text: "Vetted halal, vegetarian, and local culinary highlights on every route." },
              { icon: "🤝", name: "Community", text: "Supporting ethical local guides, island operators, and Sri Lankan tour leaders." },
              { icon: "📸", name: "Content", text: "Scenic viewpoints and iconic photo moments built into realistic daily pacing." },
              { icon: "✨", name: "Customisation", text: "Flexible flight dates, hotel star upgrades, and VFR extensions in LKR." },
            ].map((c) => (
              <div key={c.name} className="p-4 rounded-2xl bg-toucan-cream border border-gray-200/70 space-y-1.5">
                <span className="text-2xl block">{c.icon}</span>
                <h3 className="font-extrabold text-sm text-toucan-charcoal">{c.name}</h3>
                <p className="text-gray-600 leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Reviews */}
        <section className="space-y-5">
          <h2 className="text-2xl font-black text-toucan-charcoal">
            Verified Sri Lankan Traveller Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                name: "Dilshan & Nadeesha F.",
                trip: "Maldives All-Inclusive Honeymoon",
                quote:
                  "Zero hidden taxes—our CMB flight, speedboat, and honeymoon villa cake were all sorted in LKR within 24 hours.",
              },
              {
                name: "Rizwan M. & Family",
                trip: "Singapore & Malaysia 7-Day Twin-Centre",
                quote:
                  "Our Singapore e-Visas came through in 4 days and our 6-year-old loved Universal Studios and Genting cable car.",
              },
              {
                name: "Anoma & Family",
                trip: "London & Swiss Alps Grand Tour",
                quote:
                  "Having Tucan's team in both Colombo for our VFS visa pack and London when we landed gave us total peace of mind.",
              },
            ].map((r) => (
              <div key={r.name} className="bg-white rounded-3xl border border-gray-200 p-6 space-y-3">
                <div className="text-toucan-yellow text-sm">★★★★★</div>
                <p className="text-sm text-gray-700 leading-relaxed">&ldquo;{r.quote}&rdquo;</p>
                <div className="pt-2 border-t border-gray-100">
                  <p className="text-xs font-extrabold text-toucan-charcoal">{r.name}</p>
                  <p className="text-[11px] text-gray-500">{r.trip}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="bg-toucan-charcoal text-white rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-black">Ready to Plan Your Next Departure from Colombo?</h3>
            <p className="text-sm text-gray-300 mt-1">
              Visit our Colombo desk or request a custom LKR quote online.
            </p>
          </div>
          <div className="flex gap-3 shrink-0">
            <Link
              href="/tailor-made-quote"
              className="px-5 py-3 rounded-xl bg-toucan-yellow text-toucan-charcoal font-black text-sm"
            >
              Build Quote
            </Link>
            <Link
              href="/contact-colombo"
              className="px-5 py-3 rounded-xl bg-white/15 text-white font-bold text-sm border border-white/20"
            >
              Contact Colombo
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
