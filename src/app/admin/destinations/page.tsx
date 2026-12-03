"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { DestinationHub } from "@/lib/destinations";

export default function AdminDestinationsListPage() {
  const [destinations, setDestinations] = useState<DestinationHub[]>([]);
  const [overriddenSlugs, setOverriddenSlugs] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/destinations", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) {
          setDestinations(d.destinations || []);
          setOverriddenSlugs(d.overriddenSlugs || []);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-toucan-charcoal">
          Destination Hub Pages &amp; Images ({destinations.length})
        </h1>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          Upload hero banners, replace highlight gallery images, or update CMB flight &amp; Sri Lankan visa summaries for any destination page.
        </p>
      </div>

      {loading ? (
        <div className="py-16 text-center text-sm font-bold text-gray-400">
          Loading destination hubs...
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => {
            const isEdited = overriddenSlugs.includes(dest.slug);
            return (
              <div
                key={dest.slug}
                className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 bg-gray-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={dest.heroImage}
                      alt={dest.shortName}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-toucan-yellow text-toucan-charcoal">
                        From {dest.startingPriceLkr}
                      </span>
                      {isEdited && (
                        <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-blue-600 text-white">
                          Edited
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-toucan-green">
                      {dest.tierLabel}
                    </span>
                    <h2 className="text-lg font-extrabold text-toucan-charcoal">
                      {dest.shortName}
                    </h2>
                    <p className="text-xs text-gray-500">✈️ {dest.flightTimeFromCmb}</p>
                    <p className="text-xs text-emerald-700 font-semibold">🛂 {dest.visaBadge}</p>
                  </div>
                </div>

                <div className="p-4 border-t border-gray-100 flex items-center gap-2">
                  <Link
                    href={`/admin/destinations/${dest.slug}`}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-toucan-charcoal hover:bg-black text-white font-bold text-xs text-center transition-colors"
                  >
                    🖼️ Upload Images &amp; Edit
                  </Link>
                  <Link
                    href={`/destinations/${dest.slug}`}
                    target="_blank"
                    className="py-2.5 px-3.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-toucan-charcoal font-bold text-xs"
                    title="View Public Hub"
                  >
                    ↗
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
