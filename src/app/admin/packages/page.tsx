"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { PackageDetail } from "@/lib/packages";

export default function AdminPackagesListPage() {
  const [packages, setPackages] = useState<PackageDetail[]>([]);
  const [customSlugs, setCustomSlugs] = useState<string[]>([]);
  const [overriddenSlugs, setOverriddenSlugs] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/packages", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) {
          setPackages(d.packages || []);
          setCustomSlugs(d.customSlugs || []);
          setOverriddenSlugs(d.overriddenSlugs || []);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = packages.filter((p) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.destinationName.toLowerCase().includes(q) ||
      p.slug.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-toucan-charcoal">
            Manage Tour Packages ({packages.length})
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Edit LKR pricing, day-by-day itineraries, The 5 Cs, or upload hero and gallery photos.
          </p>
        </div>
        <Link
          href="/admin/packages/new"
          className="px-5 py-3 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-xs sm:text-sm text-center shadow-xs"
        >
          + Create New Package
        </Link>
      </div>

      <div className="bg-white p-4 rounded-3xl border border-gray-200 shadow-xs">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search package name, destination, or slug..."
          className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
        />
      </div>

      {loading ? (
        <div className="py-16 text-center text-sm font-bold text-gray-400">
          Loading tour packages...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((pkg) => {
            const isCustom = customSlugs.includes(pkg.slug);
            const isEdited = overriddenSlugs.includes(pkg.slug);
            return (
              <div
                key={pkg.slug}
                className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-44 bg-gray-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pkg.heroImage}
                      alt={pkg.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex gap-1.5">
                      <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-toucan-yellow text-toucan-charcoal">
                        {pkg.startingPriceLkr}
                      </span>
                      {isCustom && (
                        <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-emerald-600 text-white">
                          Custom
                        </span>
                      )}
                      {!isCustom && isEdited && (
                        <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-blue-600 text-white">
                          Edited
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-5 space-y-1.5">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-toucan-green">
                      {pkg.destinationName} • {pkg.duration}
                    </span>
                    <h2 className="font-extrabold text-base text-toucan-charcoal leading-snug">
                      {pkg.name}
                    </h2>
                    <p className="text-xs text-gray-500 line-clamp-2">{pkg.tagline}</p>
                    <p className="text-[11px] text-gray-400 pt-1">
                      Gallery Photos: {pkg.galleryImages.length} • Days: {pkg.itinerary.length}
                    </p>
                  </div>
                </div>

                <div className="p-4 border-t border-gray-100 flex items-center gap-2">
                  <Link
                    href={`/admin/packages/${pkg.slug}`}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-toucan-charcoal hover:bg-black text-white font-bold text-xs text-center transition-colors"
                  >
                    ✏️ Edit &amp; Upload Photos
                  </Link>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    target="_blank"
                    className="py-2.5 px-3.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-toucan-charcoal font-bold text-xs"
                    title="Open Public Page"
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
