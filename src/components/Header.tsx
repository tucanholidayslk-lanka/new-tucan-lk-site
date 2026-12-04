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
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      {/* Top Sri Lanka & UK Dual-Jurisdiction Trust Banner */}
      <div className="bg-toucan-charcoal text-white text-xs py-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="text-gray-200 font-semibold">
              Departures from Colombo (CMB)
            </span>
            <span className="hidden md:inline text-gray-400">•</span>
            <span className="hidden md:inline text-gray-200">
              London &amp; Colombo Dual-Jurisdiction Expertise
            </span>
            <span className="hidden lg:inline text-gray-400">•</span>
            <span className="hidden lg:inline text-toucan-yellow font-semibold">
              Transparent All-In LKR Pricing &amp; Visa Desk
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1 text-toucan-yellow">
              <span>★★★★★</span>
              <span className="text-white font-semibold ml-1">4.9/5</span>
              <span className="text-gray-300 hidden sm:inline">(Sri Lanka &amp; UK)</span>
            </div>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-bold hover:text-toucan-yellow transition-colors flex items-center gap-1.5 text-xs"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
              <span>WhatsApp: {CONTACT_INFO.colomboWhatsappDisplay}</span>
            </a>
            <div className="hidden sm:flex items-center gap-2.5 border-l border-white/20 pl-3">
              <a
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tucan Holidays Facebook"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Tucan Holidays Instagram"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fillRule="evenodd"
                    d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.49-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 lg:h-18 gap-4">
          <Link href="/" className="flex items-center group py-1.5 shrink-0">
            <Image
              src="/images/logo.png"
              alt="Tucan Holidays Sri Lanka"
              width={190}
              height={62}
              priority
              className="h-9 sm:h-10 md:h-11 w-auto object-contain transition-transform group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-3 xl:space-x-5">
            {/* Destinations Dropdown */}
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
                className="flex items-center gap-1 text-sm font-bold text-toucan-charcoal hover:text-toucan-green hover:underline underline-offset-4 py-2 whitespace-nowrap cursor-pointer"
              >
                <span>Destinations</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform ${destinationsOpen ? "rotate-180" : ""}`}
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
                  className="absolute left-0 mt-1 w-[480px] bg-white rounded-2xl shadow-2xl border border-gray-200 py-3 z-50"
                >
                  <div className="px-4 py-2 border-b border-gray-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-600">
                    <span>Outbound Destinations from CMB</span>
                    <span className="text-toucan-green normal-case">10 Popular Hubs</span>
                  </div>
                  <Link
                    href="/outbound-tours-from-sri-lanka"
                    onClick={() => setDestinationsOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 text-sm font-extrabold text-toucan-charcoal bg-toucan-cream hover:bg-[#ede8dc] transition-colors border-b border-gray-100"
                  >
                    <span>Explore All Outbound Tours from Sri Lanka</span>
                    <span>→</span>
                  </Link>
                  <div className="grid grid-cols-2 gap-1 p-2">
                    {destinations.map((dest) => (
                      <Link
                        key={dest.slug}
                        href={`/destinations/${dest.slug}`}
                        onClick={() => setDestinationsOpen(false)}
                        className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-toucan-cream transition-colors text-xs sm:text-sm"
                      >
                        <span className="font-bold text-toucan-charcoal">{dest.shortName}</span>
                        <span className="text-[11px] font-semibold text-toucan-green">
                          {dest.startingPriceLkr}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/packages"
              className="text-sm font-bold text-toucan-charcoal hover:text-toucan-green hover:underline underline-offset-4 py-2 whitespace-nowrap"
            >
              Tour Packages
            </Link>

            {/* Travel Styles Dropdown */}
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
                className="flex items-center gap-1 text-sm font-bold text-toucan-charcoal hover:text-toucan-green hover:underline underline-offset-4 py-2 whitespace-nowrap cursor-pointer"
              >
                <span>Travel Styles</span>
                <svg
                  className={`w-3.5 h-3.5 transition-transform ${stylesOpen ? "rotate-180" : ""}`}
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
                  className="absolute left-0 mt-1 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 p-2 z-50"
                >
                  {collections.map((col) => (
                    <Link
                      key={col.slug}
                      href={`/collections/${col.slug}`}
                      onClick={() => setStylesOpen(false)}
                      className="block px-3.5 py-2.5 rounded-xl hover:bg-toucan-cream transition-colors"
                    >
                      <span className="block text-sm font-bold text-toucan-charcoal">
                        {col.badge}
                      </span>
                      <span className="block text-[11px] text-gray-500 line-clamp-1">
                        {col.tagline}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/visa-assistance-sri-lanka"
              className="text-sm font-bold text-toucan-charcoal hover:text-toucan-green hover:underline underline-offset-4 py-2 whitespace-nowrap"
            >
              Visa Desk
            </Link>

            <Link
              href="/guides"
              className="text-sm font-bold text-toucan-charcoal hover:text-toucan-green hover:underline underline-offset-4 py-2 whitespace-nowrap"
            >
              Travel Guides
            </Link>

            <Link
              href="/about-us"
              className="text-sm font-bold text-toucan-charcoal hover:text-toucan-green hover:underline underline-offset-4 py-2 whitespace-nowrap"
            >
              About Us
            </Link>

            <Link
              href="/contact-colombo"
              className="text-sm font-bold text-toucan-charcoal hover:text-toucan-green hover:underline underline-offset-4 py-2 whitespace-nowrap"
            >
              Colombo Office
            </Link>
          </nav>

          {/* Desktop CTA & Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/tailor-made-quote"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-extrabold text-xs sm:text-sm transition-colors shadow-xs whitespace-nowrap"
            >
              <span>Tailor-Made Quote</span>
              <span>→</span>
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
              href="/outbound-tours-from-sri-lanka"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl bg-toucan-cream text-sm font-bold text-toucan-charcoal"
            >
              All Outbound Tours
            </Link>
            <Link
              href="/packages"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl bg-toucan-cream text-sm font-bold text-toucan-charcoal"
            >
              LKR Packages
            </Link>
            <Link
              href="/visa-assistance-sri-lanka"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl bg-toucan-cream text-sm font-bold text-toucan-charcoal"
            >
              Visa Assistance
            </Link>
            <Link
              href="/guides"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl bg-toucan-cream text-sm font-bold text-toucan-charcoal"
            >
              Travel Guides
            </Link>
            <Link
              href="/about-us"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl bg-toucan-cream text-sm font-bold text-toucan-charcoal"
            >
              About Us
            </Link>
            <Link
              href="/contact-colombo"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl bg-toucan-cream text-sm font-bold text-toucan-charcoal"
            >
              Colombo Desk
            </Link>
          </div>

          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-gray-500 mb-2">
              Top Destinations
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {destinations.map((d) => (
                <Link
                  key={d.slug}
                  href={`/destinations/${d.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-bold text-toucan-charcoal py-1.5 px-2.5 rounded-lg border border-gray-100 hover:bg-toucan-cream"
                >
                  {d.shortName}
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/tailor-made-quote"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full py-3 rounded-xl bg-toucan-yellow text-center font-extrabold text-sm text-toucan-charcoal"
          >
            Build Tailor-Made LKR Quote →
          </Link>
        </div>
      )}
    </header>
  );
}
