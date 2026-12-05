import type { Metadata } from "next";
import Link from "next/link";
import {
  getMergedDepartures,
  getMergedDestinations,
  getMergedPackages,
} from "@/lib/adminStore";
import PackageCard from "@/components/PackageCard";
import { SITE_URL } from "@/lib/siteConfig";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Outbound Tours from Sri Lanka | All International Departures from CMB | Tucan Holidays",
  description:
    "Compare all outbound tour packages from Colombo (CMB) in LKR: Thailand, Malaysia, Singapore, Dubai with visa, Maldives, Bali, Vietnam, India, Azerbaijan & Europe.",
  alternates: {
    canonical: `${SITE_URL}/outbound-tours-from-sri-lanka`,
  },
};

export default async function OutboundToursHubPage() {
  const [destinations, fixedDepartureCalendar, packages] = await Promise.all([
    getMergedDestinations(),
    getMergedDepartures(),
    getMergedPackages(),
  ]);
  const tiers = [
    {
      key: "short-haul",
      title: "Tier 1: Short-Haul Budget & Shopping Hubs",
      subtitle: "Highest-volume 3.5-hour direct CMB escapes for families, first-time flyers & shoppers.",
    },
    {
      key: "visa-easy-luxury",
      title: "Tier 2: Visa-Easy & Quick Luxury / Honeymoon Escapes",
      subtitle: "Free Visa on Arrival or sponsored 30-day e-Visas for romantic breaks & stopovers.",
    },
    {
      key: "cultural-regional",
      title: "Tier 3: Cultural, Pilgrimage & Scenic Regional Tours",
      subtitle: "India Golden Triangle, Dambadiva Buddhist Circuits, Vietnam cruises & Himalayan vistas.",
    },
    {
      key: "long-haul-trending",
      title: "Tier 4: Trending Eurasian & Aspirational Long-Haul",
      subtitle: "Baku (3-day e-Visa), Istanbul & Cappadocia, plus London-backed Schengen & UK tours.",
    },
  ] as const;

  return (
    <main className="min-h-screen bg-toucan-cream">
      {/* Hero */}
      <section className="bg-toucan-charcoal text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-4">
          <nav className="flex items-center gap-2 text-xs text-gray-300">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <span className="text-toucan-yellow font-semibold">Outbound Tours from Sri Lanka</span>
          </nav>
          <span className="inline-block text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-toucan-yellow text-toucan-charcoal">
            Colombo (CMB) Pillar Hub
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight max-w-4xl">
            Outbound Tour Packages from Sri Lanka (2026 / 2027)
          </h1>
          <p className="text-sm sm:text-lg text-gray-200 max-w-3xl leading-relaxed">
            Explore every international destination departing Bandaranaike International Airport (CMB)—with all-inclusive LKR prices, Sri Lankan tour managers, and full visa assistance.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* 4 Destination Tiers */}
        {tiers.map((tier) => {
          const tierDests = destinations.filter((d) => d.tier === tier.key);
          return (
            <section key={tier.key} className="space-y-5">
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-toucan-charcoal">{tier.title}</h2>
                <p className="text-sm text-gray-600 mt-1">{tier.subtitle}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tierDests.map((dest) => (
                  <Link
                    key={dest.slug}
                    href={`/destinations/${dest.slug}`}
                    className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-xl transition-all group flex flex-col"
                  >
                    <div className="relative h-48 bg-gray-900">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={dest.heroImage}
                        alt={dest.shortName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <span className="absolute top-3 left-3 text-[11px] font-black px-3 py-1 rounded-full bg-toucan-yellow text-toucan-charcoal">
                        From {dest.startingPriceLkr}
                      </span>
                      <span className="absolute bottom-3 left-3 text-[11px] font-bold px-2.5 py-1 rounded-full bg-black/65 text-emerald-300 border border-white/15">
                        🛂 {dest.visaBadge}
                      </span>
                    </div>
                    <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-extrabold text-toucan-charcoal group-hover:text-toucan-green">
                          {dest.shortName} Tours from Sri Lanka
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">✈️ {dest.flightTimeFromCmb}</p>
                        <p className="text-xs sm:text-sm text-gray-600 mt-2 line-clamp-2">
                          {dest.seoDescription}
                        </p>
                      </div>
                      <span className="text-xs font-extrabold text-toucan-green pt-2 inline-block">
                        Explore {dest.shortName} Packages →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        {/* Fixed Departure Group Calendar */}
        <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-10 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-toucan-green">
                Escorted by Sri Lankan Tour Managers
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-toucan-charcoal mt-1">
                Upcoming Group Tour Departures (2026 / 2027)
              </h2>
            </div>
            <Link
              href="/collections/fixed-departure-group-tours"
              className="text-xs sm:text-sm font-extrabold text-toucan-green hover:underline"
            >
              View Group Tour Collection →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-gray-200 text-toucan-charcoal">
                  <th className="py-3 pr-4 font-extrabold">Season / Date</th>
                  <th className="py-3 pr-4 font-extrabold">Tour Package</th>
                  <th className="py-3 pr-4 font-extrabold">Duration</th>
                  <th className="py-3 pr-4 font-extrabold">All-In LKR</th>
                  <th className="py-3 pr-4 font-extrabold">Escort</th>
                  <th className="py-3 font-extrabold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {fixedDepartureCalendar.map((row, idx) => (
                  <tr key={idx} className="hover:bg-toucan-cream/60">
                    <td className="py-3.5 pr-4 font-bold text-toucan-charcoal whitespace-nowrap">
                      {row.departureDate}
                      <span className="block text-[11px] font-medium text-gray-500">{row.month}</span>
                    </td>
                    <td className="py-3.5 pr-4">
                      <Link
                        href={`/packages/${row.packageSlug}`}
                        className="font-bold text-toucan-green hover:underline"
                      >
                        {row.tourName}
                      </Link>
                    </td>
                    <td className="py-3.5 pr-4 whitespace-nowrap">{row.duration}</td>
                    <td className="py-3.5 pr-4 font-black text-toucan-charcoal whitespace-nowrap">
                      {row.priceLkr}
                    </td>
                    <td className="py-3.5 pr-4 text-gray-600">{row.tourLeader}</td>
                    <td className="py-3.5 whitespace-nowrap">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-toucan-yellow/25 text-toucan-charcoal">
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Featured Packages */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-toucan-charcoal">
            All Featured Packages from Colombo
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {packages.slice(0, 6).map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
