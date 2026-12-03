import type { Metadata } from "next";
import Link from "next/link";
import { guides } from "@/lib/guides";
import { SITE_URL } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Sri Lanka Outbound Travel Guides, Visa Tips & LKR Comparisons | Tucan Holidays",
  description:
    "Read expert Sri Lankan outbound travel guides: visa-free & VoA countries, budget trips in LKR, Thailand vs Malaysia for families, honeymoon spots & April Avurudu deals.",
  alternates: {
    canonical: `${SITE_URL}/guides`,
  },
};

export default function GuidesIndexPage() {
  return (
    <main className="min-h-screen bg-toucan-cream">
      <section className="bg-toucan-charcoal text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-wider text-toucan-yellow">
            Tucan Holidays Resource Hub
          </span>
          <h1 className="text-3xl sm:text-5xl font-black">
            Sri Lanka Outbound Travel &amp; Visa Guides
          </h1>
          <p className="text-sm sm:text-lg text-gray-200 max-w-2xl">
            Honest LKR budget breakdowns, passport visa rules, and family comparisons written specifically for Colombo (CMB) departures.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {guides.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col group"
            >
              <div className="h-48 bg-gray-900 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={g.heroImage}
                  alt={g.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-toucan-green">
                    {g.category} • {g.readTime}
                  </span>
                  <h2 className="text-lg font-extrabold text-toucan-charcoal group-hover:text-toucan-green leading-snug">
                    {g.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-600 line-clamp-3">{g.excerpt}</p>
                </div>
                <span className="text-xs font-extrabold text-toucan-green group-hover:underline">
                  Read Full Guide →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
