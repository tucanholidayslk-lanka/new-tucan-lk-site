"use client";

import { useState } from "react";
import { destinations } from "@/lib/destinations";
import { buildWhatsappUrl, LKR_BRACKETS } from "@/lib/siteConfig";

export default function TailorMadeQuoteClient() {
  const [destination, setDestination] = useState("Thailand (Bangkok & Pattaya)");
  const [departureDate, setDepartureDate] = useState("");
  const [nights, setNights] = useState("5 Nights");
  const [adults, setAdults] = useState("2");
  const [children, setChildren] = useState("0");
  const [budgetLkr, setBudgetLkr] = useState("LKR 250,000 – 400,000 pp");
  const [hotelRating, setHotelRating] = useState("4★ Central / Boutique");
  const [needVisa, setNeedVisa] = useState(true);
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone: whatsapp,
          email,
          destination: `Tailor-Made: ${destination} (${nights})`,
          travelMonth: departureDate,
          pax: `${adults} Adults, ${children} Children`,
          notes: `Budget: ${budgetLkr} | Hotel: ${hotelRating} | Visa Assistance: ${
            needVisa ? "Yes" : "No"
          } | ${notes}`,
          source: "Tailor-Made Trip Builder",
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setRefId(data.referenceId || "THLK-CUSTOM");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = buildWhatsappUrl(
    `Hi Tucan Holidays! Custom Trip Request:\n- Destination: ${destination}\n- Duration: ${nights}\n- Departure: ${
      departureDate || "Flexible"
    }\n- Pax: ${adults} Adults, ${children} Kids\n- Budget: ${budgetLkr}\n- Hotel: ${hotelRating}\n- Visa Assistance: ${
      needVisa ? "Yes" : "No"
    }`
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-8 bg-white rounded-3xl border border-gray-200 p-7 sm:p-10 shadow-sm">
        {refId ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-3xl font-black">
              ✓
            </div>
            <h2 className="text-2xl font-black text-toucan-charcoal">
              Your Tailor-Made LKR Proposal Is Underway!
            </h2>
            <p className="text-sm text-gray-600 max-w-md mx-auto">
              Reference <strong className="text-toucan-charcoal">{refId}</strong>. Our Colombo &amp; London destination designers will send flight options from CMB, hotel choices, and visa timeline within 24 hours.
            </p>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm"
            >
              Send Directly on WhatsApp Too →
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-toucan-charcoal">
                1. Trip Destination &amp; Dates (Departing CMB)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Destination *
                  </label>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  >
                    {destinations.map((d) => (
                      <option key={d.slug} value={d.shortName}>
                        {d.shortName}
                      </option>
                    ))}
                    <option value="Singapore + Malaysia Twin-Centre">
                      Singapore + Malaysia Twin-Centre
                    </option>
                    <option value="Dubai + Maldives Combo">Dubai + Maldives Combo</option>
                    <option value="Japan / China / Australia">Japan / China / Australia</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Approx. Departure Date
                  </label>
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Duration</label>
                  <select
                    value={nights}
                    onChange={(e) => setNights(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  >
                    <option>3 Nights / 4 Days</option>
                    <option>4 Nights / 5 Days</option>
                    <option>5 Nights / 6 Days</option>
                    <option>6 Nights / 7 Days</option>
                    <option>9+ Nights (Long-Haul)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100">
              <h2 className="text-xl font-extrabold text-toucan-charcoal">
                2. Travellers, Budget (LKR) &amp; Hotel Standard
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Adults</label>
                  <select
                    value={adults}
                    onChange={(e) => setAdults(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white"
                  >
                    {["1", "2", "3", "4", "5", "6", "8", "10+"].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Children (&lt;12)
                  </label>
                  <select
                    value={children}
                    onChange={(e) => setChildren(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white"
                  >
                    {["0", "1", "2", "3", "4+"].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Budget per Person (LKR)
                  </label>
                  <select
                    value={budgetLkr}
                    onChange={(e) => setBudgetLkr(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white"
                  >
                    {LKR_BRACKETS.filter((b) => b.id !== "all").map((b) => (
                      <option key={b.id} value={`${b.label} pp`}>
                        {b.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Hotel Star Rating
                  </label>
                  <select
                    value={hotelRating}
                    onChange={(e) => setHotelRating(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white"
                  >
                    <option>3★ Clean Value</option>
                    <option>4★ Central / Boutique</option>
                    <option>5★ Luxury / Overwater Villa</option>
                  </select>
                </div>
              </div>

              <label className="mt-4 inline-flex items-center gap-2.5 text-sm font-semibold text-toucan-charcoal cursor-pointer">
                <input
                  type="checkbox"
                  checked={needVisa}
                  onChange={(e) => setNeedVisa(e.target.checked)}
                  className="w-4 h-4 accent-toucan-green"
                />
                <span>Include Sri Lankan Passport Visa Assistance in my LKR quote</span>
              </label>
            </div>

            <div className="pt-4 border-t border-gray-100 space-y-4">
              <h2 className="text-xl font-extrabold text-toucan-charcoal">
                3. Your Contact Details
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name *"
                  className="px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
                />
                <input
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="WhatsApp (+94 77...) *"
                  className="px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
                />
              </div>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Mention preferred airline (SriLankan / Emirates / Singapore Airlines), honeymoon perks, halal/veg meals, or multi-city requests..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-4 px-6 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-sm transition-colors cursor-pointer"
              >
                {submitting ? "Generating Request..." : "Submit Tailor-Made Trip Request →"}
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm text-center"
              >
                Send via WhatsApp
              </a>
            </div>
          </form>
        )}
      </div>

      <aside className="lg:col-span-4 space-y-5">
        <div className="bg-toucan-charcoal text-white rounded-3xl p-7 space-y-4">
          <span className="text-xs font-black uppercase tracking-wider text-toucan-yellow">
            Why Customise with Tucan?
          </span>
          <h3 className="text-xl font-extrabold">Tailored Around CMB Flights &amp; LKR Budgets</h3>
          <ul className="space-y-2.5 text-xs sm:text-sm text-gray-200">
            <li>✓ Direct &amp; 1-stop fare comparison out of Colombo (CMB)</li>
            <li>✓ Split-stays (e.g., Ubud Villa + Beach, Beach + Water Villa)</li>
            <li>✓ Complete visa dossier planning before ticketing</li>
            <li>✓ Low LKR deposit locks your flights early</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
