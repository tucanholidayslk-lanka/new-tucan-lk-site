"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { PackageDetail } from "@/lib/packages";
import QuickEnquiryModal from "@/components/QuickEnquiryModal";
import { buildWhatsappUrl } from "@/lib/siteConfig";

interface PackageDetailClientProps {
  pkg: PackageDetail;
}

function formatDayBadge(dayValue: number | string) {
  const raw = String(dayValue).trim();
  const cleaned = raw.replace(/^days?\s*/i, "").replace(/-/g, "–").trim();
  const isRange = cleaned.includes("–") || cleaned.includes("-") || /\bto\b/i.test(cleaned);
  return {
    label: isRange ? "DAYS" : "DAY",
    value: cleaned || raw,
  };
}

export default function PackageDetailClient({ pkg }: PackageDetailClientProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [openDay, setOpenDay] = useState<number | string>(pkg.itinerary[0]?.day ?? "all");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const handleGlobalEnquire = (e: Event) => {
      e.preventDefault();
      setModalOpen(true);
    };
    window.addEventListener("tucan:open-enquiry", handleGlobalEnquire);
    return () => window.removeEventListener("tucan:open-enquiry", handleGlobalEnquire);
  }, []);

  const whatsappHref = buildWhatsappUrl(
    `Hi Tucan Holidays Colombo! I'm interested in "${pkg.name}" (from ${pkg.startingPriceLkr}). Please share available CMB departure dates.`
  );

  return (
    <>
      {/* Clean, Immersive Holiday Package Hero + Desktop Quote Box */}
      <section className="relative min-h-[420px] sm:min-h-[460px] lg:min-h-[560px] bg-toucan-charcoal text-white overflow-hidden flex items-end lg:items-center py-10 sm:py-12 lg:py-14">
        <div className="absolute inset-0 z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={pkg.heroImage}
            alt={pkg.name}
            className="w-full h-full object-cover object-center animate-hero-zoom"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Hero Column: Package Identity & Highlights */}
          <div className="lg:col-span-7 space-y-3.5">
            <div className="flex flex-wrap items-center gap-2">
              <nav
                aria-label="Breadcrumb"
                className="inline-flex flex-wrap items-center gap-2 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-xs font-medium text-white shadow-sm"
              >
                <Link href="/" className="hover:text-toucan-yellow transition-colors">
                  Home
                </Link>
                <span className="text-white/50">/</span>
                <Link
                  href={`/destinations/${pkg.destinationSlug}`}
                  className="hover:text-toucan-yellow transition-colors"
                >
                  {pkg.destinationName}
                </Link>
                <span className="text-white/50">/</span>
                <span className="text-toucan-yellow font-bold truncate max-w-[200px] sm:max-w-xs">
                  {pkg.name}
                </span>
              </nav>

              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-toucan-charcoal/85 backdrop-blur-md border border-toucan-yellow/50 text-xs font-bold tracking-wide text-toucan-yellow shadow-sm">
                {pkg.duration} • {pkg.hotelCategory} • {pkg.visaBadge}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-[1.08] drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
              {pkg.name}
            </h1>

            <p className="text-sm sm:text-lg text-white/95 max-w-2xl leading-snug font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)]">
              {pkg.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <span className="inline-flex items-center px-3.5 py-2 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-xs font-semibold text-white">
                ✈️ {pkg.cmbFlightSummary}
              </span>
              <span className="inline-flex items-center px-3.5 py-2 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-xs font-semibold text-white">
                ★ {pkg.rating.toFixed(1)}/5 ({pkg.reviewsCount} Reviews)
              </span>
            </div>

            {/* Mobile / Tablet Quick Price & CTA Strip inside Hero (Desktop shows full Quote Card on right) */}
            <div className="flex flex-wrap items-center gap-3 pt-2 lg:hidden">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="px-6 py-3 rounded-full bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-extrabold text-xs sm:text-sm transition-colors shadow-lg cursor-pointer"
              >
                Quote from {pkg.startingPriceLkr} →
              </button>
              <span className="inline-flex items-center px-3.5 py-2.5 rounded-full bg-black/55 backdrop-blur-md border border-white/20 text-xs font-semibold text-white">
                Deposit {pkg.depositLkr}
              </span>
            </div>
          </div>

          {/* Right Hero Column (Desktop): All-Inclusive Colombo Departure Quote Card */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="bg-white text-toucan-charcoal p-6 xl:p-7 rounded-3xl border-2 border-toucan-yellow shadow-2xl space-y-4">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-toucan-green">
                  All-Inclusive Colombo Departure
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-black text-toucan-charcoal">
                    {pkg.startingPriceLkr}
                  </span>
                  <span className="text-xs text-gray-500 font-semibold">
                    {pkg.secondaryPriceTier ? "pp (Value Tier)" : "per person (twin)"}
                  </span>
                </div>
                {pkg.secondaryPriceTier && (
                  <p className="text-xs font-bold text-toucan-green mt-1">
                    ✈️ {pkg.secondaryPriceTier}
                  </p>
                )}
                <p className="text-xs text-gray-600 mt-1">
                  Lock your seat with a low deposit of{" "}
                  <strong className="text-toucan-charcoal">{pkg.depositLkr}</strong>
                  {pkg.depositNote ? ` (${pkg.depositNote})` : ""}
                </p>
              </div>

              <div className="space-y-2 text-xs bg-toucan-cream p-3.5 rounded-2xl border border-gray-200/80">
                <div className="flex justify-between gap-2">
                  <span className="text-gray-500 font-semibold">Duration:</span>
                  <span className="font-bold text-toucan-charcoal">{pkg.duration}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-gray-500 font-semibold">Board Basis:</span>
                  <span className="font-bold text-toucan-charcoal text-right">{pkg.boardBasis}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-gray-500 font-semibold">Visa Support:</span>
                  <span className="font-bold text-emerald-700 text-right">{pkg.visaBadge}</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="w-full py-3.5 px-5 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-sm transition-colors shadow-sm cursor-pointer"
                >
                  Request Instant LKR Quote →
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm text-center transition-colors"
                >
                  WhatsApp Colombo Desk
                </a>
                <Link
                  href="/tailor-made-quote"
                  className="block w-full py-2.5 px-5 rounded-xl border border-toucan-charcoal/20 hover:bg-toucan-cream text-toucan-charcoal font-bold text-xs text-center transition-colors"
                >
                  Customise Dates, Hotels or Pax
                </Link>
              </div>

              <div className="pt-3 border-t border-gray-100 text-[11px] text-gray-500 space-y-1">
                {pkg.trustBadges && pkg.trustBadges.length > 0 ? (
                  pkg.trustBadges.map((badge, idx) => <p key={idx}>✓ {badge}</p>)
                ) : (
                  <>
                    <p>✓ Backed by London &amp; Colombo Dual-Jurisdiction Team</p>
                    <p>✓ Complete Sri Lankan Passport Visa File Assistance</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile / Tablet Key Package Summary Strip */}
      <section className="lg:hidden bg-white border-b border-gray-200 px-4 sm:px-6 py-4">
        <div className="max-w-7xl mx-auto grid grid-cols-3 gap-2 text-center">
          <div className="p-2.5 rounded-2xl bg-toucan-cream border border-gray-200/80">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">
              From (Twin)
            </span>
            <span className="block text-xs sm:text-sm font-black text-toucan-charcoal mt-0.5">
              {pkg.startingPriceLkr}
            </span>
          </div>
          <div className="p-2.5 rounded-2xl bg-toucan-cream border border-gray-200/80">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">
              Board Basis
            </span>
            <span className="block text-xs sm:text-sm font-bold text-toucan-charcoal mt-0.5 truncate">
              {pkg.boardBasis}
            </span>
          </div>
          <div className="p-2.5 rounded-2xl bg-toucan-cream border border-gray-200/80">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-emerald-700">
              Visa Desk
            </span>
            <span className="block text-xs sm:text-sm font-bold text-emerald-800 mt-0.5 truncate">
              Included
            </span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        {/* Bento Photo Gallery */}
        {pkg.galleryImages.length > 0 && (
          <section className="mb-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6">
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-toucan-green px-3 py-1 rounded-full bg-toucan-green/10 inline-block mb-2">
                  Visual Itinerary Highlights
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-toucan-charcoal tracking-tight">
                  Experience {pkg.destinationName} Through the Lens
                </h2>
              </div>
              <p className="mt-2 sm:mt-0 text-xs sm:text-sm text-gray-500 font-medium">
                Curated sights &amp; stays departing Colombo (CMB)
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2 md:row-span-2 relative h-72 md:h-[450px] rounded-3xl overflow-hidden group shadow-md bg-gray-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={pkg.galleryImages[0].url}
                  alt={pkg.galleryImages[0].caption}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                {pkg.galleryImages[0].location && (
                  <span className="absolute top-4 left-4 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full bg-toucan-yellow text-toucan-charcoal shadow-md">
                    📍 {pkg.galleryImages[0].location}
                  </span>
                )}
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <span className="text-[11px] text-toucan-yellow font-bold uppercase tracking-wider block">
                    Signature Highlight
                  </span>
                  <p className="text-base sm:text-lg font-bold leading-snug">
                    {pkg.galleryImages[0].caption}
                  </p>
                  {pkg.galleryImages[0].description && (
                    <p className="text-xs text-white/85 leading-relaxed line-clamp-2">
                      {pkg.galleryImages[0].description}
                    </p>
                  )}
                </div>
              </div>

              {pkg.galleryImages.slice(1, 5).map((img, idx) => (
                <div
                  key={idx}
                  className="relative h-52 md:h-[217px] rounded-3xl overflow-hidden group shadow-md bg-gray-900"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.url}
                    alt={img.caption}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  {img.location && (
                    <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-black/50 backdrop-blur-xs text-white border border-white/20">
                      📍 {img.location}
                    </span>
                  )}
                  <div className="absolute bottom-3 left-3 right-3 text-white space-y-0.5">
                    <p className="text-xs font-bold leading-tight line-clamp-2">{img.caption}</p>
                    {img.description && (
                      <p className="text-[11px] text-white/80 leading-snug line-clamp-2">
                        {img.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="space-y-10">
          {/* Main Itinerary Content */}
          <div className="space-y-10">
            {/* Overview & The 5 Cs */}
            <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
              <h2 className="text-2xl font-extrabold text-toucan-charcoal">Itinerary Overview</h2>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{pkg.overview}</p>

              <ul className="space-y-2 pt-2">
                {pkg.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <span className="text-toucan-green font-black mt-0.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-6 border-t border-gray-100">
                <h3 className="text-base font-extrabold text-toucan-charcoal mb-4 flex items-center gap-2">
                  <span className="text-toucan-yellow">★</span> The 5 Cs of This Itinerary
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-toucan-cream/70 border border-gray-200/70">
                    <strong className="text-toucan-charcoal block mb-1">🏛️ Culture:</strong>
                    <span className="text-gray-700">{pkg.fiveCs.culture}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-toucan-cream/70 border border-gray-200/70">
                    <strong className="text-toucan-charcoal block mb-1">🍜 Cuisine:</strong>
                    <span className="text-gray-700">{pkg.fiveCs.cuisine}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-toucan-cream/70 border border-gray-200/70">
                    <strong className="text-toucan-charcoal block mb-1">🤝 Community:</strong>
                    <span className="text-gray-700">{pkg.fiveCs.community}</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-toucan-cream/70 border border-gray-200/70">
                    <strong className="text-toucan-charcoal block mb-1">📸 Content:</strong>
                    <span className="text-gray-700">{pkg.fiveCs.content}</span>
                  </div>
                  <div className="sm:col-span-2 p-4 rounded-2xl bg-toucan-cream/70 border border-gray-200/70">
                    <strong className="text-toucan-charcoal block mb-1">✨ Customisation:</strong>
                    <span className="text-gray-700">{pkg.fiveCs.customisation}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Day-by-Day Expandable Itinerary */}
            <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-toucan-charcoal">
                    Day-by-Day Itinerary
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Expand each day for excursions, hotels, and meal plans
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenDay(openDay === "all" ? pkg.itinerary[0]?.day ?? 1 : "all")}
                  className="text-xs font-bold text-toucan-green hover:underline cursor-pointer shrink-0"
                >
                  {openDay === "all" ? "Collapse All" : "Expand All"}
                </button>
              </div>

              <div className="space-y-3.5 pt-2">
                {pkg.itinerary.map((dayItem, idx) => {
                  const isDayOpen = openDay === "all" || openDay === dayItem.day;
                  const badge = formatDayBadge(dayItem.day);
                  return (
                    <div
                      key={idx}
                      className={`border rounded-2xl overflow-hidden transition-all duration-200 ${
                        isDayOpen
                          ? "border-toucan-yellow/70 bg-white shadow-sm ring-1 ring-toucan-yellow/30"
                          : "border-gray-200 bg-gray-50/60 hover:bg-white hover:border-gray-300"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenDay(isDayOpen ? -1 : dayItem.day)}
                        className="w-full p-4 sm:p-5 flex items-center justify-between text-left group cursor-pointer"
                      >
                        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0 flex-1">
                          <div className="w-14 sm:w-16 h-12 rounded-xl bg-gradient-to-br from-toucan-yellow/35 via-toucan-yellow/20 to-toucan-yellow/10 border border-toucan-yellow/80 flex flex-col items-center justify-center shrink-0 text-center">
                            <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-wider text-toucan-charcoal/75 leading-none">
                              {badge.label}
                            </span>
                            <span className="text-xs sm:text-sm font-black text-toucan-charcoal leading-tight mt-0.5">
                              {badge.value}
                            </span>
                          </div>

                          <div className="min-w-0 flex-1 pr-2">
                            <span className="block text-base sm:text-lg font-bold text-toucan-charcoal leading-snug group-hover:text-toucan-green">
                              {dayItem.title}
                            </span>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs sm:text-sm text-gray-600 font-medium">
                              <span>📍 {dayItem.location}</span>
                              <span className="text-gray-300 hidden sm:inline">•</span>
                              <span>🍽️ {dayItem.mealsIncluded}</span>
                            </div>
                          </div>
                        </div>

                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ml-2 transition-all ${
                            isDayOpen
                              ? "bg-toucan-yellow text-toucan-charcoal"
                              : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                          }`}
                        >
                          <svg
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isDayOpen ? "rotate-180" : ""
                            }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.5}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </button>

                      {isDayOpen && (
                        <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3 text-xs sm:text-sm text-gray-700 leading-relaxed border-t border-gray-100 bg-white space-y-3.5">
                          <p>{dayItem.description}</p>
                          <div className="p-3.5 rounded-xl bg-toucan-cream/70 border border-gray-200/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-gray-700">
                            <span>
                              🏨 <strong className="text-toucan-charcoal">Accommodation:</strong>{" "}
                              {dayItem.hotel}
                            </span>
                            <span className="text-toucan-green font-bold">✓ Tucan Vetted Stay</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm">
                <h3 className="text-lg font-extrabold text-toucan-charcoal mb-4 flex items-center gap-2">
                  <span className="text-toucan-green font-bold">✓</span> What&apos;s Included
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-gray-700">
                  {pkg.inclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-toucan-green font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm">
                <h3 className="text-lg font-extrabold text-toucan-charcoal mb-4 flex items-center gap-2">
                  <span className="text-gray-400 font-bold">✗</span> What&apos;s Not Included
                </h3>
                <ul className="space-y-2.5 text-xs sm:text-sm text-gray-600">
                  {pkg.exclusions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-gray-400 font-bold">✗</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* FAQs Accordion */}
            {pkg.faqs.length > 0 && (
              <div className="bg-white p-7 sm:p-10 rounded-3xl border border-gray-200 shadow-sm space-y-5">
                <h2 className="text-2xl font-extrabold text-toucan-charcoal">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {pkg.faqs.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={idx} className="border border-gray-200 rounded-2xl overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          className="w-full p-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-toucan-charcoal hover:bg-toucan-cream/60 cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <span className="text-toucan-green text-lg">{isOpen ? "−" : "+"}</span>
                        </button>
                        {isOpen && (
                          <div className="px-4 pb-4 text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Bottom Desktop Conversion Banner */}
            <div className="bg-toucan-charcoal text-white p-7 sm:p-9 rounded-3xl border border-toucan-yellow/40 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-toucan-yellow">
                  Colombo &amp; London Concierge Desk
                </span>
                <h3 className="text-xl sm:text-2xl font-black">
                  Ready to plan {pkg.name}?
                </h3>
                <p className="text-xs sm:text-sm text-white/80">
                  From <strong className="text-toucan-yellow">{pkg.startingPriceLkr}</strong> pp • Lock in with {pkg.depositLkr} deposit &amp; full visa support.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="px-6 py-3.5 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-sm transition-colors shadow-sm cursor-pointer"
                >
                  Request Instant LKR Quote →
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm text-center transition-colors"
                >
                  WhatsApp Colombo Desk
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <QuickEnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultDestination={pkg.destinationName}
        defaultPackageName={pkg.name}
        defaultPriceLkr={pkg.startingPriceLkr}
      />
    </>
  );
}
