import Link from "next/link";
import type { PackageDetail } from "@/lib/packages";

interface PackageCardProps {
  pkg: PackageDetail;
}

export default function PackageCard({ pkg }: PackageCardProps) {
  return (
    <article className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-toucan-green/30 transition-all duration-300 flex flex-col h-full group">
      <Link href={`/packages/${pkg.slug}`} className="relative h-56 overflow-hidden block bg-gray-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pkg.heroImage}
          alt={pkg.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
          <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-toucan-yellow text-toucan-charcoal shadow-sm">
            {pkg.duration}
          </span>
          {pkg.isNewYearSpecial && (
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-toucan-charcoal/90 text-white border border-white/20">
              Avurudu / Dec Pick
            </span>
          )}
        </div>
        <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
          <span className="text-xs font-bold bg-black/55 backdrop-blur-xs px-2.5 py-1 rounded-full border border-white/20">
            🛂 {pkg.visaBadge}
          </span>
          <span className="text-xs font-bold text-toucan-yellow">
            ★ {pkg.rating.toFixed(1)} ({pkg.reviewsCount})
          </span>
        </div>
      </Link>

      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-toucan-green/80 uppercase tracking-wider">
            <span>{pkg.destinationName}</span>
            <span className="text-gray-500 normal-case font-medium">{pkg.hotelCategory}</span>
          </div>
          <Link href={`/packages/${pkg.slug}`} className="block">
            <h3 className="text-lg font-extrabold text-toucan-charcoal group-hover:text-toucan-green leading-snug">
              {pkg.name}
            </h3>
          </Link>
          <p className="text-xs sm:text-sm text-gray-600 line-clamp-2 leading-relaxed">
            {pkg.tagline}
          </p>
          <div className="text-xs text-gray-600 bg-toucan-cream/80 px-3 py-2 rounded-xl border border-gray-200/70">
            ✈️ {pkg.cmbFlightSummary}
          </div>
        </div>

        <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-gray-500 font-bold block">
              All-In Starting Price
            </span>
            <span className="text-xl font-black text-toucan-charcoal">{pkg.startingPriceLkr}</span>
            <span className="text-[11px] text-gray-500 block">
              pp twin share • Deposit {pkg.depositLkr}
            </span>
          </div>
          <Link
            href={`/packages/${pkg.slug}`}
            className="px-4 py-2.5 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-extrabold text-xs sm:text-sm transition-colors shadow-xs whitespace-nowrap"
          >
            View Itinerary →
          </Link>
        </div>
      </div>
    </article>
  );
}
