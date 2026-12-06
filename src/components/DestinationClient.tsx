"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { DestinationHub } from "@/lib/destinations";
import type { PackageDetail } from "@/lib/packages";
import PackageCard from "@/components/PackageCard";
import QuickEnquiryModal from "@/components/QuickEnquiryModal";
import { LKR_BRACKETS, type LkrBracket } from "@/lib/siteConfig";

interface DestinationClientProps {
  destination: DestinationHub;
  packages: PackageDetail[];
}

export default function DestinationClient({
  destination,
  packages,
}: DestinationClientProps) {
  const [selectedBracket, setSelectedBracket] = useState<LkrBracket["id"]>("all");
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleGlobalEnquire = (e: Event) => {
      e.preventDefault();
      setModalOpen(true);
    };
    window.addEventListener("tucan:open-enquiry", handleGlobalEnquire);
    return () => window.removeEventListener("tucan:open-enquiry", handleGlobalEnquire);
  }, []);

  const filteredPackages =
    selectedBracket === "all"
      ? packages
      : packages.filter((p) => p.lkrBracket === selectedBracket);

  return (
    <>
      {/* Clean, Unobstructed Scenic Destination Hero */}
      <section className="relative h-[420px] sm:h-[480px] lg:h-[520px] bg-toucan-charcoal text-white overflow-hidden flex flex-col justify-end">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={destination.heroImage}
            alt={destination.title}
            className="w-full h-full object-cover object-center animate-hero-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/15" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <nav className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-xs font-medium text-white shadow-sm">
              <Link href="/" className="hover:text-toucan-yellow transition-colors">
                Home
              </Link>
              <span className="text-white/50">/</span>
              <Link href="/outbound-tours-from-sri-lanka" className="hover:text-toucan-yellow transition-colors">
                Destinations
              </Link>
              <span className="text-white/50">/</span>
              <span className="text-toucan-yellow font-bold">{destination.shortName}</span>
            </nav>

            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-toucan-charcoal/85 backdrop-blur-md border border-toucan-yellow/50 text-xs font-bold tracking-wide text-toucan-yellow shadow-sm">
              ✈️ {destination.flightTimeFromCmb} • {destination.visaBadge}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight max-w-3xl leading-[1.08] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
            {destination.shortName} Holidays from Colombo
          </h1>
          <p className="text-sm sm:text-lg text-white/95 max-w-2xl font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
            {destination.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="px-6 py-3 rounded-full bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-extrabold text-xs sm:text-sm transition-colors shadow-lg cursor-pointer"
            >
              Book {destination.shortName} Holiday →
            </button>
            <span className="px-4 py-2.5 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-xs sm:text-sm text-white font-semibold shadow-sm">
              Packages from{" "}
              <strong className="text-toucan-yellow font-black">
                {destination.startingPriceLkr}
              </strong>{" "}
              pp
            </span>
          </div>
        </div>
      </section>

      {/* CMB Logistics & Sri Lankan Passport Visa Strip */}
      <section className="bg-white border-b border-gray-200 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-5">
          <div className="p-4 rounded-2xl bg-toucan-cream border border-gray-200/80">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 block">
              Flight Time from CMB
            </span>
            <p className="text-sm font-bold text-toucan-charcoal mt-1">
              {destination.flightTimeFromCmb}
            </p>
            <p className="text-xs text-gray-600 mt-1">{destination.airlinesFromCmb.join(" • ")}</p>
          </div>
          <div className="p-4 rounded-2xl bg-toucan-cream border border-gray-200/80 md:col-span-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 block">
              Sri Lankan Passport Visa Summary
            </span>
            <p className="text-xs sm:text-sm text-gray-700 mt-1 leading-relaxed">
              {destination.visaSummaryForSriLankans}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-toucan-cream border border-gray-200/80">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 block">
              Best Time &amp; Currency
            </span>
            <p className="text-xs sm:text-sm font-bold text-toucan-charcoal mt-1">
              {destination.bestTimeToVisit}
            </p>
            <p className="text-xs text-gray-600 mt-1">Local currency: {destination.currency}</p>
          </div>
        </div>
      </section>

      {/* Packages & LKR Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-toucan-green">
              Departing Colombo (CMB)
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-toucan-charcoal mt-1">
              {destination.shortName} Tour Packages in LKR
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {LKR_BRACKETS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setSelectedBracket(b.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                  selectedBracket === b.id
                    ? "bg-toucan-charcoal text-white"
                    : "bg-white border border-gray-200 text-toucan-charcoal hover:bg-toucan-cream"
                }`}
              >
                {b.shortLabel}
              </button>
            ))}
          </div>
        </div>

        {filteredPackages.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPackages.map((pkg) => (
              <PackageCard key={pkg.slug} pkg={pkg} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-gray-200 p-8 text-center space-y-3">
            <p className="text-base font-bold text-toucan-charcoal">
              No pre-built {destination.shortName} packages match that specific LKR bracket—but we can tailor one!
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={() => setSelectedBracket("all")}
                className="px-4 py-2 rounded-xl bg-gray-100 text-xs font-bold text-toucan-charcoal cursor-pointer"
              >
                Show All {destination.shortName} Deals
              </button>
              <Link
                href="/tailor-made-quote"
                className="px-4 py-2 rounded-xl bg-toucan-yellow text-xs font-extrabold text-toucan-charcoal"
              >
                Customise in LKR →
              </Link>
            </div>
          </div>
        )}

        {/* Why Visit + The 5 Cs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
          <div className="bg-white rounded-3xl border border-gray-200 p-7 space-y-4">
            <h2 className="text-xl font-extrabold text-toucan-charcoal">
              Why Sri Lankans Love {destination.shortName}
            </h2>
            <ul className="space-y-2.5 text-sm text-gray-700">
              {destination.whyVisit.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-toucan-green font-black">✓</span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 flex flex-wrap gap-2">
              {destination.popularCities.map((city) => (
                <span
                  key={city}
                  className="text-xs font-bold px-3 py-1 rounded-full bg-toucan-cream text-toucan-charcoal border border-gray-200"
                >
                  📍 {city}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-gray-200 p-7 space-y-4">
            <h2 className="text-xl font-extrabold text-toucan-charcoal">
              Tucan Holidays 5 Cs for {destination.shortName}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-toucan-cream/70">
                <strong className="block mb-1">🏛️ Culture</strong>
                <p className="text-gray-700">{destination.fiveCs.culture}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-toucan-cream/70">
                <strong className="block mb-1">🍜 Cuisine</strong>
                <p className="text-gray-700">{destination.fiveCs.cuisine}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-toucan-cream/70">
                <strong className="block mb-1">🤝 Community</strong>
                <p className="text-gray-700">{destination.fiveCs.community}</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-toucan-cream/70">
                <strong className="block mb-1">📸 Content</strong>
                <p className="text-gray-700">{destination.fiveCs.content}</p>
              </div>
              <div className="sm:col-span-2 p-3.5 rounded-2xl bg-toucan-cream/70">
                <strong className="block mb-1">✨ Customisation</strong>
                <p className="text-gray-700">{destination.fiveCs.customisation}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Highlights Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {destination.highlightsGallery.map((h, idx) => (
            <div key={idx} className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs">
              <div className="relative h-48 bg-gray-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={h.image}
                  alt={h.title}
                  className="w-full h-full object-cover object-center"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-toucan-yellow text-toucan-charcoal">
                  {h.tag}
                </span>
              </div>
              <div className="p-5 space-y-1.5">
                <h3 className="font-extrabold text-toucan-charcoal">{h.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{h.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Destination FAQs */}
        {destination.faqs.length > 0 && (
          <div className="bg-white rounded-3xl border border-gray-200 p-7 sm:p-9 space-y-4">
            <h2 className="text-xl font-extrabold text-toucan-charcoal">
              {destination.shortName} Travel &amp; Visa FAQs from Sri Lanka
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {destination.faqs.map((f, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-toucan-cream/60 border border-gray-200/80 space-y-1.5">
                  <h3 className="font-bold text-sm text-toucan-charcoal">{f.question}</h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <QuickEnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultDestination={destination.shortName}
        defaultPriceLkr={destination.startingPriceLkr}
      />
    </>
  );
}
