"use client";

import { useState } from "react";
import { buildWhatsappUrl, CONTACT_INFO } from "@/lib/siteConfig";

export default function ColomboContactClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] = useState("Outbound Package Booking");
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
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
          phone,
          email,
          destination: `Colombo Consultation: ${serviceType}`,
          travelMonth: preferredDate,
          notes: message,
          source: "Colombo Consultation Form",
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setRefId(data.referenceId || "THLK-DESK");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = buildWhatsappUrl(
    "Hi Tucan Holidays Colombo Desk! I'd like to book a consultation or request an LKR holiday quote."
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left: Colombo & London Details + Map */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white rounded-3xl border border-gray-200 p-7 space-y-5 shadow-xs">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-toucan-green">
              🇱🇰 Colombo Regional Desk
            </span>
            <h2 className="text-xl font-extrabold text-toucan-charcoal mt-1">
              Visit or Message Our Colombo Team
            </h2>
          </div>

          <div className="space-y-3 text-sm text-gray-700">
            <p>
              <strong className="text-toucan-charcoal block text-xs uppercase tracking-wider">
                Address
              </strong>
              {CONTACT_INFO.colomboAddress}
            </p>
            <p>
              <strong className="text-toucan-charcoal block text-xs uppercase tracking-wider">
                WhatsApp Priority Desk
              </strong>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-emerald-700 hover:underline"
              >
                {CONTACT_INFO.colomboWhatsappDisplay} ({CONTACT_INFO.colomboPhoneDisplay})
              </a>
            </p>
            <p>
              <strong className="text-toucan-charcoal block text-xs uppercase tracking-wider">
                Colombo Hotline
              </strong>
              {CONTACT_INFO.colomboPhoneDisplay}
            </p>
            <p>
              <strong className="text-toucan-charcoal block text-xs uppercase tracking-wider">
                Email
              </strong>
              {CONTACT_INFO.email}
            </p>
            <p>
              <strong className="text-toucan-charcoal block text-xs uppercase tracking-wider">
                Hours
              </strong>
              {CONTACT_INFO.hours}
            </p>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm text-center transition-colors"
          >
            Start WhatsApp Quick-Quote →
          </a>
        </div>

        {/* Google Map Embed (Colombo 03) */}
        <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs">
          <iframe
            title="Tucan Holidays Colombo Regional Desk Map"
            src="https://www.google.com/maps?q=Colombo%2003%20Galle%20Road%20Sri%20Lanka&output=embed"
            className="w-full h-64 border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>

      {/* Right: Consultation Booking Form */}
      <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200 p-7 sm:p-9 shadow-sm">
        <h2 className="text-2xl font-extrabold text-toucan-charcoal mb-2">
          Book a Colombo Office or Video Consultation
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          Discuss group departures, Schengen/UK visa checklists, or tailor-made LKR packages with our dual-jurisdiction consultants.
        </p>

        {refId ? (
          <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3 text-center">
            <p className="text-lg font-black text-emerald-900">Consultation Request Confirmed!</p>
            <p className="text-sm text-emerald-800">
              Reference: <strong>{refId}</strong>. Our Colombo desk will confirm your appointment slot via WhatsApp shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  WhatsApp / Phone *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="071 885 8822"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Consultation Topic
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                >
                  <option>Outbound Package Booking</option>
                  <option>Schengen / UK Visa File Assistance</option>
                  <option>Honeymoon / Maldives Resort Quote</option>
                  <option>Dambadiva Group Pilgrimage</option>
                  <option>Corporate MICE / Dealer Incentive</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Preferred Consultation Date / Time
              </label>
              <input
                type="text"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                placeholder="e.g. Saturday 11:00 AM at Colombo 03 or Zoom"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Destination &amp; Notes
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us your destinations, number of travellers, and budget in LKR..."
                className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-6 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-sm transition-colors cursor-pointer"
            >
              {submitting ? "Submitting..." : "Book Colombo Consultation →"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
