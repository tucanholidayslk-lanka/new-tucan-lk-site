"use client";

import { useState, useEffect } from "react";
import PackageCard from "@/components/PackageCard";
import { packages as defaultPackages, type PackageDetail } from "@/lib/packages";
import { destinations as defaultDestinations, type DestinationHub } from "@/lib/destinations";
import { LKR_BRACKETS, type LkrBracket } from "@/lib/siteConfig";

export default function PackagesIndexPage() {
  const [livePackages, setLivePackages] = useState<PackageDetail[]>(defaultPackages);
  const [liveDestinations, setLiveDestinations] = useState<DestinationHub[]>(defaultDestinations);
  const [bracket, setBracket] = useState<LkrBracket["id"]>("all");
  const [destSlug, setDestSlug] = useState<string>("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/api/packages", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d?.packages)) setLivePackages(d.packages);
      })
      .catch(() => {});

    fetch("/api/destinations", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d?.destinations)) setLiveDestinations(d.destinations);
      })
      .catch(() => {});
  }, []);

  const filtered = livePackages.filter((p) => {
    const matchBracket = bracket === "all" || p.lkrBracket === bracket;
    const matchDest = destSlug === "all" || p.destinationSlug === destSlug;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.destinationName.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q);
    return matchBracket && matchDest && matchQ;
  });

  return (
    <main className="min-h-screen bg-toucan-cream">
      <section className="bg-toucan-charcoal text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-wider text-toucan-yellow">
            Transparent All-In LKR Departures
          </span>
          <h1 className="text-3xl sm:text-4xl font-black">
            All Outbound Holiday Packages from Colombo (CMB)
          </h1>
          <p className="text-sm sm:text-base text-gray-200 max-w-2xl">
            Filter by LKR budget bracket, destination, or travel style—every package includes return flights, vetted stays, and Sri Lankan visa support.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="bg-white p-5 rounded-3xl border border-gray-200 shadow-xs space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Thailand, Maldives, Dubai, Baku, Dambadiva..."
              className="px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
            />
            <select
              value={destSlug}
              onChange={(e) => setDestSlug(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
            >
              <option value="all">All Destinations (10 Hubs)</option>
              {liveDestinations.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.shortName}
                </option>
              ))}
            </select>
            <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-toucan-cream text-xs font-bold text-toucan-charcoal">
              <span>Showing Packages:</span>
              <span className="text-toucan-green font-black text-sm">{filtered.length}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {LKR_BRACKETS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBracket(b.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  bracket === b.id
                    ? "bg-toucan-charcoal text-white"
                    : "bg-toucan-cream text-toucan-charcoal hover:bg-gray-200"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((pkg) => (
            <PackageCard key={pkg.slug} pkg={pkg} />
          ))}
        </div>
      </div>
    </main>
  );
}
