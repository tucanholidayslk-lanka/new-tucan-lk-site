"use client";

import { useState } from "react";
import PackageCard from "@/components/PackageCard";
import PageHero from "@/components/PageHero";
import type { PackageDetail } from "@/lib/packages";
import type { DestinationHub } from "@/lib/destinations";
import { LKR_BRACKETS, type LkrBracket } from "@/lib/siteConfig";

interface PackagesIndexClientProps {
  initialPackages: PackageDetail[];
  initialDestinations: DestinationHub[];
}

export default function PackagesIndexClient({
  initialPackages,
  initialDestinations,
}: PackagesIndexClientProps) {
  const [bracket, setBracket] = useState<LkrBracket["id"]>("all");
  const [destSlug, setDestSlug] = useState<string>("all");
  const [search, setSearch] = useState("");

  const filtered = initialPackages.filter((p) => {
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
      <PageHero
        image="/images/hero/thailand.webp"
        eyebrow="Handcrafted Holiday Deals • Flights, Hotels & Visa Support"
        title="Find Your Perfect Getaway from Colombo"
        subtitle="Filter all-inclusive LKR holiday packages by destination or budget—and lock in your seats with a low deposit."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Packages" }]}
        primaryCta={{ label: "Tailor-Made Trip Quote →", href: "/tailor-made-quote" }}
      />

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
              {initialDestinations.map((d) => (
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
