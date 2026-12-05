"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { destinations } from "@/lib/destinations";
import { collections } from "@/lib/collections";
import { buildWhatsappUrl, CONTACT_INFO } from "@/lib/siteConfig";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [destinationsOpen, setDestinationsOpen] = useState(false);
  const [stylesOpen, setStylesOpen] = useState(false);

  const whatsappHref = buildWhatsappUrl(
    "Hi Tucan Holidays Colombo! I would like assistance planning an outbound holiday from Sri Lanka."
  );

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100">
      {/* Slim, Minimal Top Utility Strip */}
      <div className="bg-toucan-charcoal text-white text-xs py-1.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-4">
          <span className="text-gray-200 font-medium truncate">
            Departures from Colombo (CMB) <span className="hidden sm:inline text-white/40 mx-1.5">•</span>
            <span className="hidden sm:inline text-gray-300">London &amp; Colombo Concierge</span>
          </span>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1 text-toucan-yellow font-semibold">
              <span>★ 4.9/5</span>
            </span>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-semibold hover:text-toucan-yellow transition-colors flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
              <span>WhatsApp: {CONTACT_INFO.colomboWhatsappDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Spacious, Uncluttered Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-20 gap-6">
          <Link href="/" className="flex items-center group shrink-0">
            <Image
              src="/images/logo.png"
              alt="Tucan Holidays Sri Lanka"
              width={184}
              height={60}
              priority
              className="h-9 sm:h-10 w-auto object-contain transition-transform group-hover:scale-[1.02]"
            />
          </Link>

          {/* Clean 5-Item Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-9">
            {/* 1. Destinations */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setDestinationsOpen(!destinationsOpen);
                  setStylesOpen(false);
                }}
                onMouseEnter={() => {
                  setDestinationsOpen(true);
                  setStylesOpen(false);
                }}
                className="flex items-center gap-1.5 text-sm font-semibold text-toucan-charcoal hover:text-toucan-green py-2 cursor-pointer transition-colors"
              >
                <span>Destinations</span>
                <svg
                  className={`w-3.5 h-3.5 text-gray-400 transition-transform ${
                    destinationsOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {destinationsOpen && (
                <div
                  onMouseLeave={() => setDestinationsOpen(false)}
                  className="absolute left-0 mt-1 w-[440px] bg-white rounded-2xl shadow-xl border border-gray-100 p-3 z-50"
                >
                  <div className="grid grid-cols-2 gap-1">
                    {destinations.map((dest) => (
                      <Link
                        key={dest.slug}
                        href={`/destinations/${dest.slug}`}
                        onClick={() => setDestinationsOpen(false)}
                        className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-toucan-cream transition-colors text-sm"
                      >
                        <span className="font-semibold text-toucan-charcoal">{dest.shortName}</span>
                        <span className="text-xs text-gray-500">{dest.startingPriceLkr}</span>
                      </Link>
                    ))}
                  </div>
                  <div className="mt-2 pt-2 border-t border-gray-100">
                    <Link
                      href="/outbound-tours-from-sri-lanka"
                      onClick={() => setDestinationsOpen(false)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl bg-toucan-cream hover:bg-[#ede8dc] text-xs font-bold text-toucan-charcoal transition-colors"
                    >
                      <span>View All Outbound Departures</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 2. Packages */}
            <Link
              href="/packages"
              className="text-sm font-semibold text-toucan-charcoal hover:text-toucan-green py-2 transition-colors"
            >
              Packages
            </Link>

            {/* 3. Holiday Styles */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setStylesOpen(!stylesOpen);
                  setDestinationsOpen(false);
                }}
                onMouseEnter={() => {
                  setStylesOpen(true);
                  setDestinationsOpen(false);
                }}
                className="flex items-center gap-1.5 text-sm font-semibold text-toucan-charcoal hover:text-toucan-green py-2 cursor-pointer transition-colors"
              >
                <span>Holiday Styles</span>
                <svg
                  className={`w-3.5 h-3.5 text-gray-400 transition-transform ${
                    stylesOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {stylesOpen && (
                <div
                  onMouseLeave={() => setStylesOpen(false)}
                  className="absolute left-0 mt-1 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 p-2 z-50"
                >
                  {collections.map((col) => (
                    <Link
                      key={col.slug}
                      href={`/collections/${col.slug}`}
                      onClick={() => setStylesOpen(false)}
                      className="block px-3.5 py-2.5 rounded-xl hover:bg-toucan-cream text-sm font-semibold text-toucan-charcoal transition-colors"
                    >
                      {col.badge}
                    </Link>
                  ))}
                  <div className="mt-1 pt-1 border-t border-gray-100 flex items-center justify-between px-3.5 py-2 text-xs font-semibold text-gray-500">
                    <Link
                      href="/guides"
                      onClick={() => setStylesOpen(false)}
                      className="hover:text-toucan-charcoal"
                    >
                      Travel Guides
                    </Link>
                    <Link
                      href="/about-us"
                      onClick={() => setStylesOpen(false)}
                      className="hover:text-toucan-charcoal"
                    >
                      About Tucan
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Visa Info */}
            <Link
              href="/visa-assistance-sri-lanka"
              className="text-sm font-semibold text-toucan-charcoal hover:text-toucan-green py-2 transition-colors"
            >
              Visa Info
            </Link>

            {/* 5. Contact */}
            <Link
              href="/contact-colombo"
              className="text-sm font-semibold text-toucan-charcoal hover:text-toucan-green py-2 transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Clean CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/tailor-made-quote"
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-bold text-sm transition-colors shadow-xs"
            >
              <span>Plan My Trip</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-xl border border-gray-200 text-toucan-charcoal hover:bg-gray-50 cursor-pointer"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 py-5 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/packages"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-xl bg-toucan-cream text-sm font-semibold text-toucan-charcoal"
            >
              Tour Packages
            </Link>
            <Link
              href="/outbound-tours-from-sri-lanka"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-xl bg-toucan-cream text-sm font-semibold text-toucan-charcoal"
            >
              All Outbound
            </Link>
            <Link
              href="/visa-assistance-sri-lanka"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-xl bg-toucan-cream text-sm font-semibold text-toucan-charcoal"
            >
              Visa Info
            </Link>
            <Link
              href="/guides"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-xl bg-toucan-cream text-sm font-semibold text-toucan-charcoal"
            >
              Travel Guides
            </Link>
            <Link
              href="/about-us"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-xl bg-toucan-cream text-sm font-semibold text-toucan-charcoal"
            >
              About Us
            </Link>
            <Link
              href="/contact-colombo"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-2.5 rounded-xl bg-toucan-cream text-sm font-semibold text-toucan-charcoal"
            >
              Contact Desk
            </Link>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
              Destinations
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {destinations.map((d) => (
                <Link
                  key={d.slug}
                  href={`/destinations/${d.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-semibold text-toucan-charcoal py-2 px-3 rounded-lg border border-gray-100 hover:bg-toucan-cream"
                >
                  {d.shortName}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/tailor-made-quote"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full py-3 rounded-full bg-toucan-yellow text-center font-bold text-sm text-toucan-charcoal"
          >
            Plan My Trip
          </Link>
        </div>
      )}
    </header>
  );
}
