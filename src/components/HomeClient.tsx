"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import TrustBar from "@/components/TrustBar";
import PackageCard from "@/components/PackageCard";
import QuickEnquiryModal from "@/components/QuickEnquiryModal";
import { destinations as defaultDestinations, type DestinationHub, type DestinationTier } from "@/lib/destinations";
import { packages as defaultPackages, type PackageDetail } from "@/lib/packages";
import { collections } from "@/lib/collections";
import { guides } from "@/lib/guides";
import { LKR_BRACKETS, type LkrBracket } from "@/lib/siteConfig";

const TIER_TABS: { id: "all" | DestinationTier; label: string }[] = [
  { id: "all", label: "All 10 Hubs" },
  { id: "short-haul", label: "Short-Haul & Shopping" },
  { id: "visa-easy-luxury", label: "Visa-Easy & Honeymoon" },
  { id: "cultural-regional", label: "Cultural & Pilgrimage" },
  { id: "long-haul-trending", label: "Trending & Europe/UK" },
];

export default function HomeClient() {
  const [livePackages, setLivePackages] = useState<PackageDetail[]>(defaultPackages);
  const [liveDestinations, setLiveDestinations] = useState<DestinationHub[]>(defaultDestinations);
  const [selectedBracket, setSelectedBracket] = useState<LkrBracket["id"]>("all");
  const [selectedTier, setSelectedTier] = useState<"all" | DestinationTier>("all");
  const [searchText, setSearchText] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalDest, setModalDest] = useState("Thailand");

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

  const filteredPackages = livePackages.filter((pkg) => {
    const matchesBracket = selectedBracket === "all" || pkg.lkrBracket === selectedBracket;
    const q = searchText.trim().toLowerCase();
    const matchesQuery =
      !q ||
      pkg.name.toLowerCase().includes(q) ||
      pkg.destinationName.toLowerCase().includes(q) ||
      pkg.tagline.toLowerCase().includes(q);
    return matchesBracket && matchesQuery;
  });

  const filteredDestinations =
    selectedTier === "all"
      ? liveDestinations
      : liveDestinations.filter((d) => d.tier === selectedTier);

  return (
    <>
      <main className="min-h-screen bg-toucan-cream">
        {/* Hero Section */}
        <section className="relative bg-toucan-charcoal text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1600&auto=format&fit=crop"
              alt="Tucan Holidays Outbound Escapes from Colombo"
              className="w-full h-full object-cover object-center opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-toucan-charcoal via-toucan-charcoal/90 to-toucan-charcoal/70" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-bold text-toucan-yellow">
                <span>🇱🇰 Colombo Operations</span>
                <span className="text-white/40">•</span>
                <span>🇬🇧 London HQ Global Contracts</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-black tracking-tight leading-[1.1]">
                Outbound Holidays from{" "}
                <span className="text-toucan-yellow">Colombo (CMB)</span> — Built in Transparent LKR
              </h1>

              <p className="text-sm sm:text-lg text-gray-200 max-w-2xl leading-relaxed">
                From 3.5-hour Thailand &amp; Malaysia family escapes to Visa-on-Arrival Maldives &amp; Bali honeymoons and London-backed Europe tours—with dedicated Sri Lankan passport visa assistance.
              </p>

              {/* Quick Search & Budget Pills */}
              <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-2xl text-toucan-charcoal space-y-3">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Search Bangkok, Malaysia, Dubai, Maldives, Baku, Dambadiva..."
                    className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  />
                  <a
                    href="#lkr-packages"
                    className="px-6 py-3 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-sm text-center transition-colors whitespace-nowrap"
                  >
                    Find LKR Deals →
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="font-bold text-gray-500 mr-1">Popular:</span>
                  {[
                    { label: "Thailand from LKR 239k", href: "/destinations/thailand-tours-from-sri-lanka" },
                    { label: "Malaysia from LKR 185k", href: "/destinations/malaysia-tours-from-sri-lanka" },
                    { label: "Maldives from LKR 139k", href: "/destinations/maldives-holidays-from-sri-lanka" },
                    { label: "Dubai + Visa LKR 295k", href: "/destinations/dubai-uae-tours-from-sri-lanka" },
                    { label: "Baku e-Visa LKR 365k", href: "/destinations/azerbaijan-turkey-tours-from-sri-lanka" },
                  ].map((pill) => (
                    <Link
                      key={pill.href}
                      href={pill.href}
                      className="px-2.5 py-1 rounded-lg bg-toucan-cream hover:bg-toucan-yellow/25 font-bold text-toucan-charcoal transition-colors"
                    >
                      {pill.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Dual-Jurisdiction Advantage Card */}
            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-toucan-yellow">
                    Tucan Holidays Advantage
                  </span>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                    2026 / 2027 Open
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                  Why Book Outbound from Sri Lanka with Tucan?
                </h2>
                <ul className="space-y-3 text-xs sm:text-sm text-gray-200">
                  <li className="flex items-start gap-2.5">
                    <span className="text-toucan-yellow font-black">✓</span>
                    <span>
                      <strong className="text-white">London &amp; Colombo Dual Expertise:</strong> Global hotel &amp; resort buying power paired with local Colombo support.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-toucan-yellow font-black">✓</span>
                    <span>
                      <strong className="text-white">Zero Visa Guesswork:</strong> End-to-end UAE, Singapore, Vietnam, Azerbaijan &amp; VFS Schengen/UK visa preparation.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="text-toucan-yellow font-black">✓</span>
                    <span>
                      <strong className="text-white">The 5 Cs Standard:</strong> Every itinerary curated for Culture, Cuisine, Community, Content &amp; Customisation.
                    </span>
                  </li>
                </ul>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <Link
                    href="/tailor-made-quote"
                    className="py-3 px-4 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-xs text-center transition-colors"
                  >
                    Build Custom Trip
                  </Link>
                  <Link
                    href="/visa-assistance-sri-lanka"
                    className="py-3 px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs text-center border border-white/20 transition-colors"
                  >
                    Visa Guide (LK)
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <TrustBar />

        {/* LKR Bracket Package Explorer */}
        <section id="lkr-packages" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-toucan-green">
                Transparent Sri Lankan Rupee Pricing
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-toucan-charcoal mt-1">
                Trending Outbound Packages from Colombo
              </h2>
              <p className="text-sm text-gray-600 mt-1.5">
                Filter by your LKR per-person budget—including return CMB flights, hotels &amp; core tours.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {LKR_BRACKETS.map((bracket) => (
                <button
                  key={bracket.id}
                  type="button"
                  onClick={() => setSelectedBracket(bracket.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                    selectedBracket === bracket.id
                      ? "bg-toucan-charcoal text-white shadow-sm"
                      : "bg-white border border-gray-200 text-toucan-charcoal hover:border-toucan-green/40"
                  }`}
                >
                  {bracket.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPackages.slice(0, 9).map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>

          <div className="text-center pt-2">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-toucan-charcoal hover:bg-toucan-charcoal/90 text-white font-extrabold text-sm transition-colors"
            >
              <span>Explore All {livePackages.length} Outbound Packages</span>
              <span>→</span>
            </Link>
          </div>
        </section>

        {/* Destination Tiers Grid (10 Hubs) */}
        <section className="bg-white py-14 border-y border-gray-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-toucan-green">
                  Colombo (CMB) Flight Times &amp; Visa Rules
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-toucan-charcoal mt-1">
                  Explore Destinations by Travel Tier
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {TIER_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedTier(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      selectedTier === tab.id
                        ? "bg-toucan-yellow text-toucan-charcoal font-black"
                        : "bg-toucan-cream text-toucan-charcoal hover:bg-gray-200/70"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {filteredDestinations.map((dest) => (
                <Link
                  key={dest.slug}
                  href={`/destinations/${dest.slug}`}
                  className="group relative h-72 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all bg-gray-900"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={dest.heroImage}
                    alt={dest.shortName}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute top-3 left-3 right-3 flex justify-between items-start gap-1">
                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-toucan-yellow text-toucan-charcoal">
                      {dest.startingPriceLkr}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300 block">
                      {dest.visaBadge}
                    </span>
                    <h3 className="text-lg font-black leading-tight">{dest.shortName}</h3>
                    <p className="text-[11px] text-gray-200 line-clamp-1">
                      ✈️ {dest.flightTimeFromCmb}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Travel Styles & Collections */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-toucan-green">
                Curated for Every Sri Lankan Traveller
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-toucan-charcoal mt-1">
                Browse by Travel Style
              </h2>
            </div>
            <Link
              href="/outbound-tours-from-sri-lanka"
              className="text-sm font-extrabold text-toucan-green hover:underline"
            >
              View Group Departure Calendar →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {collections.map((col) => (
              <Link
                key={col.slug}
                href={`/collections/${col.slug}`}
                className="group bg-white rounded-3xl border border-gray-200 p-6 hover:border-toucan-yellow hover:shadow-lg transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <span className="inline-block text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-toucan-cream text-toucan-charcoal border border-gray-200">
                    {col.badge}
                  </span>
                  <h3 className="text-lg font-extrabold text-toucan-charcoal group-hover:text-toucan-green leading-snug">
                    {col.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">{col.tagline}</p>
                </div>
                <span className="text-xs font-extrabold text-toucan-green group-hover:underline">
                  Explore Collection →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Visa Assistance Spotlight */}
        <section className="bg-toucan-charcoal text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-black uppercase tracking-wider text-toucan-yellow">
                Sri Lankan Passport Visa Desk
              </span>
              <h2 className="text-2xl sm:text-4xl font-black leading-tight">
                Visa Anxiety Solved — From Free VoA to VFS Schengen &amp; UK Dossiers
              </h2>
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed max-w-2xl">
                Whether you&apos;re flying to the Maldives (free 30-day VoA), requesting a 30-day Dubai e-Visa, applying for Singapore Form 14A, or preparing a Schengen/UK visitor file in Colombo—our specialists verify every document.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/visa-assistance-sri-lanka"
                  className="px-6 py-3.5 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-sm transition-colors"
                >
                  Open Visa Requirements Guide →
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setModalDest("Visa Assistance & Holiday Quote");
                    setModalOpen(true);
                  }}
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 cursor-pointer transition-colors"
                >
                  Speak to Visa Advisor
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 text-xs">
              {[
                { country: "🇲🇻 Maldives", rule: "Free 30-Day VoA", time: "75m from CMB" },
                { country: "🇦🇪 Dubai & UAE", rule: "30-Day e-Visa", time: "3–4 working days" },
                { country: "🇦🇿 Baku Azerbaijan", rule: "ASAN e-Visa", time: "3 working days" },
                { country: "🇸🇬 Singapore", rule: "Authorized e-Visa", time: "3–5 working days" },
                { country: "🇻🇳 Vietnam", rule: "90-Day e-Visa", time: "3–5 working days" },
                { country: "🇪🇺 Schengen & UK", rule: "Full VFS File Desk", time: "Colombo + London" },
              ].map((item) => (
                <div
                  key={item.country}
                  className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-1"
                >
                  <p className="font-extrabold text-sm text-white">{item.country}</p>
                  <p className="text-toucan-yellow font-bold">{item.rule}</p>
                  <p className="text-gray-300">{item.time}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEO Guides & Resource Hub */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-toucan-green">
                Sri Lankan Outbound Travel Guides
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-toucan-charcoal mt-1">
                Plan Smarter in LKR
              </h2>
            </div>
            <Link href="/guides" className="text-sm font-extrabold text-toucan-green hover:underline">
              Read All Travel Guides →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guides.slice(0, 3).map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col group"
              >
                <div className="h-44 bg-gray-900 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={guide.heroImage}
                    alt={guide.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-3">
                  <div className="space-y-2">
                    <span className="text-[11px] font-black uppercase tracking-wider text-toucan-green">
                      {guide.category} • {guide.readTime}
                    </span>
                    <h3 className="font-extrabold text-toucan-charcoal group-hover:text-toucan-green leading-snug">
                      {guide.title}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2">{guide.excerpt}</p>
                  </div>
                  <span className="text-xs font-bold text-toucan-charcoal group-hover:underline">
                    Read Guide →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <QuickEnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultDestination={modalDest}
      />
    </>
  );
}
