"use client";

import { useState } from "react";
import Link from "next/link";
import TourismHero from "@/components/TourismHero";
import TrustBar from "@/components/TrustBar";
import PackageCard from "@/components/PackageCard";
import QuickEnquiryModal from "@/components/QuickEnquiryModal";
import { destinations as defaultDestinations, type DestinationHub, type DestinationTier } from "@/lib/destinations";
import { packages as defaultPackages, type PackageDetail } from "@/lib/packages";
import { collections } from "@/lib/collections";
import { guides } from "@/lib/guides";
import { CONTACT_INFO, LKR_BRACKETS, type LkrBracket } from "@/lib/siteConfig";

const TIER_TABS: { id: "all" | DestinationTier; label: string }[] = [
  { id: "all", label: "All 10 Hubs" },
  { id: "short-haul", label: "Short-Haul & Shopping" },
  { id: "visa-easy-luxury", label: "Visa-Easy & Honeymoon" },
  { id: "cultural-regional", label: "Cultural & Pilgrimage" },
  { id: "long-haul-trending", label: "Trending & Europe/UK" },
];

interface HomeClientProps {
  initialPackages?: PackageDetail[];
  initialDestinations?: DestinationHub[];
  brandFaqs?: { question: string; answer: string }[];
}

export default function HomeClient({
  initialPackages = defaultPackages,
  initialDestinations = defaultDestinations,
  brandFaqs = [],
}: HomeClientProps) {
  const [livePackages] = useState<PackageDetail[]>(initialPackages);
  const [liveDestinations] = useState<DestinationHub[]>(initialDestinations);
  const [selectedBracket, setSelectedBracket] = useState<LkrBracket["id"]>("all");
  const [selectedTier, setSelectedTier] = useState<"all" | DestinationTier>("all");
  const [searchText, setSearchText] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalDest, setModalDest] = useState("Thailand");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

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
        <TourismHero
          destinations={liveDestinations}
          searchText={searchText}
          onSearchTextChange={setSearchText}
          selectedBracket={selectedBracket}
          onBracketChange={setSelectedBracket}
          onOpenQuickQuote={(destName) => {
            setModalDest(destName);
            setModalOpen(true);
          }}
        />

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

        {/* Visa & BIA Transit-Trap Checker Spotlight */}
        <section className="bg-toucan-charcoal text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-toucan-yellow">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Interactive 2026 Tool • Sri Lankan Passport Desk</span>
              </span>
              <h2 className="text-2xl sm:text-4xl font-black leading-tight">
                Live Sri Lankan Passport &amp; BIA Transit-Visa Trap Checker
              </h2>
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed max-w-2xl">
                Don&apos;t rely on outdated &ldquo;visa-free&rdquo; lists—for example, Thailand removed Sri Lanka from its 30-day visa-free list on September 15, 2026, and budget self-transfer layovers in KL, Bangkok, Hong Kong, or London routinely get travellers denied boarding at BIA. Test your destination, dates, and transit hubs in seconds.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/visa-assistance-sri-lanka#transit-trap-checker"
                  className="px-6 py-3.5 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-sm transition-colors shadow-lg"
                >
                  Launch Transit-Visa Trap Checker →
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setModalDest("Visa & Transit Route Verification");
                    setModalOpen(true);
                  }}
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 cursor-pointer transition-colors"
                >
                  Speak to Colombo Visa Advisor
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 text-xs">
              {[
                { country: "🇹🇭 Thailand (Updated!)", rule: "e-Visa Required (LKR 12,000)", time: "Post-Sep 15, 2026 Rule" },
                { country: "🇲🇻 Maldives", rule: "Free 30-Day VoA", time: "75m direct from CMB" },
                { country: "🇦🇪 Dubai & UAE", rule: "Sponsored e-Visa", time: "LKR 28,500 • 3–4 days" },
                { country: "🇸🇬 Singapore", rule: "Form 14A e-Visa", time: "Watch LCC self-transfers!" },
                { country: "🇭🇰🇬🇧 HKG / London", rule: "Airside Transit Trap!", time: "Check DATV / HK rules" },
                { country: "🇪🇺 Schengen & UK", rule: "Full VFS File Desk", time: "Colombo + London HQ" },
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

        {/* Brand Authority, Official Sitelink Hub & Frequently Asked Questions */}
        <section
          aria-labelledby="about-tucan-holidays-heading"
          className="bg-white border-t border-gray-200/80 py-14"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Official Brand Overview & Sitelink Anchors */}
            <div className="lg:col-span-7 space-y-5">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-toucan-green">
                  Official Website • Colombo &amp; London
                </span>
                <h2
                  id="about-tucan-holidays-heading"
                  className="text-2xl sm:text-3xl font-black text-toucan-charcoal mt-1 leading-tight"
                >
                  Tucan Holidays Sri Lanka — Outbound Tours &amp; Bespoke Holidays from Colombo
                </h2>
              </div>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                <strong>Tucan Holidays Sri Lanka</strong> (<span className="font-semibold text-toucan-charcoal">tucanholidays.lk</span>) is Colombo&apos;s dedicated outbound travel specialist, combining local Sri Lankan concierge care in <strong>Colombo 03</strong> with the global contracting power of our UK-registered <strong>London Client Management HQ</strong>. From quick direct flights out of Bandaranaike International Airport (CMB) to the Maldives, Thailand, Malaysia, Singapore, Bali, and Dubai, to escorted European &amp; UK itineraries, every holiday is quoted transparently in Sri Lankan Rupees (LKR).
              </p>

              <p className="text-sm text-gray-600 leading-relaxed">
                Whether you are planning an Avurudu or December family holiday, a private pool-villa honeymoon, or a corporate incentive tour, the <strong>Tucan Holidays Colombo</strong> team handles return flights, vetted 4★ &amp; 5★ stays, private transfers, and end-to-end Sri Lankan passport visa preparation—reachable directly on WhatsApp at{" "}
                <strong className="text-toucan-charcoal">{CONTACT_INFO.colomboWhatsappDisplay}</strong>.
              </p>

              {/* Clean Sitelink Navigation Pills for Crawlers & Users */}
              <nav aria-label="Tucan Holidays Sri Lanka Quick Links" className="pt-2 flex flex-wrap gap-2.5">
                {[
                  { label: "All Holiday Packages", href: "/packages" },
                  { label: "Group Tours from Colombo", href: "/outbound-tours-from-sri-lanka" },
                  { label: "Sri Lankan Visa Desk", href: "/visa-assistance-sri-lanka" },
                  { label: "Tailor-Made Quote", href: "/tailor-made-quote" },
                  { label: "About Tucan Holidays", href: "/about-us" },
                  { label: "Colombo 03 Office", href: "/contact-colombo" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="px-3.5 py-2 rounded-full bg-toucan-cream hover:bg-toucan-yellow hover:text-toucan-charcoal text-xs font-bold text-toucan-charcoal border border-gray-200 transition-colors"
                  >
                    {link.label} →
                  </Link>
                ))}
              </nav>
            </div>

            {/* Right Column: Synchronized Brand FAQs */}
            {brandFaqs.length > 0 && (
              <div className="lg:col-span-5 bg-toucan-cream/60 rounded-3xl border border-gray-200 p-6 sm:p-7 space-y-4">
                <h3 className="text-lg sm:text-xl font-extrabold text-toucan-charcoal">
                  Tucan Holidays — Frequently Asked Questions
                </h3>
                <div className="space-y-2.5">
                  {brandFaqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div
                        key={idx}
                        className="bg-white rounded-2xl border border-gray-200/90 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 text-xs sm:text-sm font-bold text-toucan-charcoal hover:bg-toucan-cream/40 cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <span className="text-toucan-green text-base shrink-0">
                            {isOpen ? "−" : "+"}
                          </span>
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 pt-2.5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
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
