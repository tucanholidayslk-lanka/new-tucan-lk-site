import Link from "next/link";
import Image from "next/image";
import { destinations } from "@/lib/destinations";
import { collections } from "@/lib/collections";
import { guides } from "@/lib/guides";
import { buildWhatsappUrl, CONTACT_INFO } from "@/lib/siteConfig";

export default function Footer() {
  const whatsappHref = buildWhatsappUrl(
    "Hi Tucan Holidays Colombo! I'd like to enquire about an outbound holiday package."
  );

  return (
    <footer className="bg-toucan-charcoal text-gray-300 pt-16 pb-28 lg:pb-12 border-t-4 border-toucan-yellow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Trust Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 pb-12 border-b border-white/10">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-toucan-yellow/20 border border-toucan-yellow flex items-center justify-center shrink-0 text-toucan-yellow font-black text-lg">
              LKR
            </div>
            <div>
              <h4 className="text-white font-bold text-base">All-Inclusive LKR Pricing</h4>
              <p className="text-sm text-gray-300 mt-1 leading-relaxed">
                Clear Sri Lankan Rupee rates covering CMB flights, hotels, transfers &amp; taxes.
              </p>
            </div>
          </div>

          <Link href="/visa-assistance-sri-lanka" className="flex items-start gap-4 group">
            <div className="w-12 h-12 rounded-xl bg-toucan-yellow/20 border border-toucan-yellow flex items-center justify-center shrink-0 text-toucan-yellow font-black text-lg group-hover:scale-105 transition-transform">
              ✓
            </div>
            <div>
              <h4 className="text-white font-bold text-base group-hover:text-toucan-yellow transition-colors">
                Sri Lankan Visa Specialists
              </h4>
              <p className="text-sm text-gray-300 mt-1 leading-relaxed">
                End-to-end e-Visa &amp; VFS Schengen/UK documentation built for Sri Lankan passports.
              </p>
            </div>
          </Link>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-toucan-yellow/20 border border-toucan-yellow flex items-center justify-center shrink-0 text-toucan-yellow font-bold text-base">
              24/7
            </div>
            <div>
              <h4 className="text-white font-bold text-base">London &amp; Colombo Dual Desk</h4>
              <p className="text-sm text-gray-300 mt-1 leading-relaxed">
                Local Colombo ground consultations backed by our UK-registered London HQ network.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-toucan-yellow/20 border border-toucan-yellow flex items-center justify-center shrink-0 text-toucan-yellow font-bold text-lg">
              ★
            </div>
            <div>
              <h4 className="text-white font-bold text-base">4.9/5 Rated Service</h4>
              <p className="text-sm text-gray-300 mt-1 leading-relaxed">
                Trusted by Sri Lankan families, honeymooners, pilgrims &amp; corporate groups.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 py-12 border-b border-white/10">
          {/* Brand & Offices */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block group">
              <div className="bg-white px-3.5 py-2 rounded-2xl inline-block shadow-sm transition-transform group-hover:scale-105">
                <Image
                  src="/images/logo.png"
                  alt="Tucan Holidays Sri Lanka"
                  width={180}
                  height={60}
                  className="h-9 sm:h-11 w-auto object-contain"
                />
              </div>
            </Link>
            <p className="text-sm text-gray-300 leading-relaxed max-w-sm">
              Bridging accessible short-haul Asian escapes from Colombo (CMB) with handcrafted multi-centre luxury &amp; UK/Europe journeys—backed by our London &amp; Colombo dual-jurisdiction expertise.
            </p>
            <div className="text-xs text-gray-300 space-y-1.5">
              <p>
                <strong className="text-white">Colombo Desk:</strong> {CONTACT_INFO.colomboAddress}
              </p>
              <p>
                <strong className="text-white">London HQ:</strong> {CONTACT_INFO.londonAddress}
              </p>
              <p>
                <strong className="text-white">WhatsApp / Call:</strong> {CONTACT_INFO.colomboWhatsappDisplay} • {CONTACT_INFO.colomboPhoneDisplay}
              </p>
              <p>
                <strong className="text-white">Email:</strong> {CONTACT_INFO.email}
              </p>
            </div>

            <div className="pt-1 flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
              >
                WhatsApp Colombo Desk
              </a>
              <Link
                href="/tailor-made-quote"
                className="px-4 py-2 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-extrabold text-xs transition-colors"
              >
                Tailor-Made Quote
              </Link>
            </div>
          </div>

          {/* Destinations */}
          <div>
            <h5 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-toucan-yellow pl-2">
              Destinations (CMB)
            </h5>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/outbound-tours-from-sri-lanka" className="text-toucan-yellow font-semibold hover:underline">
                  All Outbound Tours
                </Link>
              </li>
              {destinations.map((dest) => (
                <li key={dest.slug}>
                  <Link href={`/destinations/${dest.slug}`} className="hover:text-white transition-colors">
                    {dest.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h5 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-toucan-yellow pl-2">
              Travel Styles
            </h5>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/packages" className="text-toucan-yellow font-semibold hover:underline">
                  All LKR Packages
                </Link>
              </li>
              {collections.map((col) => (
                <li key={col.slug}>
                  <Link href={`/collections/${col.slug}`} className="hover:text-white transition-colors">
                    {col.badge}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visa & Guides */}
          <div>
            <h5 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-toucan-yellow pl-2">
              Visa &amp; Resources
            </h5>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/visa-assistance-sri-lanka" className="text-toucan-yellow font-semibold hover:underline">
                  Sri Lankan Visa Assistance
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-white transition-colors">
                  About Tucan Holidays
                </Link>
              </li>
              <li>
                <Link href="/contact-colombo" className="hover:text-white transition-colors">
                  Contact Colombo Office
                </Link>
              </li>
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="hover:text-white transition-colors line-clamp-1">
                    {g.category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-gray-400">
          <p>
            © {new Date().getFullYear()} Tucan Holidays (Sri Lanka &amp; United Kingdom). All rights reserved.
          </p>
          <p>
            All LKR package prices are subject to CMB seat &amp; currency availability at confirmation.
          </p>
        </div>
      </div>
    </footer>
  );
}
