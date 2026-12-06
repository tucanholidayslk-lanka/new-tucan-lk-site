"use client";

import { useState } from "react";
import { buildWhatsappUrl, CONTACT_INFO } from "@/lib/siteConfig";

interface QuickEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultDestination?: string;
  defaultPackageName?: string;
  defaultPriceLkr?: string;
}

export default function QuickEnquiryModal({
  isOpen,
  onClose,
  defaultDestination = "Thailand",
  defaultPackageName,
  defaultPriceLkr,
}: QuickEnquiryModalProps) {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [travelMonth, setTravelMonth] = useState("April 2027 (Avurudu)");
  const [pax, setPax] = useState("2 Adults");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const subjectLabel = defaultPackageName || `${defaultDestination} Holiday from Colombo`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone: whatsapp,
          email,
          destination: subjectLabel,
          travelMonth,
          pax,
          notes,
          source: "Quick Quote Modal",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit enquiry.");
      } else {
        setSubmittedRef(data.referenceId || "THLK-CONFIRMED");
      }
    } catch {
      setError("Network error while sending request. You can also WhatsApp our Colombo desk directly.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = buildWhatsappUrl(
    `Hi Tucan Holidays Colombo! I'd like an LKR quote for: ${subjectLabel}${
      defaultPriceLkr ? ` (${defaultPriceLkr})` : ""
    }. Travellers: ${pax}, Preferred Month: ${travelMonth}.`
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="relative w-full max-w-lg max-h-[90dvh] flex flex-col bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">
        <div className="bg-toucan-charcoal text-white px-6 py-5 flex items-start justify-between gap-4 shrink-0">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-toucan-yellow">
              Colombo &amp; London Concierge Desk
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold leading-snug mt-0.5">
              Request All-Inclusive LKR Quote
            </h3>
            <p className="text-xs text-gray-300 mt-1 line-clamp-1">
              {subjectLabel} {defaultPriceLkr ? `• From ${defaultPriceLkr}` : ""}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {submittedRef ? (
            <div className="text-center py-4 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-2xl font-black">
                ✓
              </div>
              <h4 className="text-xl font-extrabold text-toucan-charcoal">
                Quote Request Received!
              </h4>
              <p className="text-sm text-gray-600">
                Reference <strong className="text-toucan-charcoal">{submittedRef}</strong>. Our Colombo outbound specialist will message you on WhatsApp or email with flight options from CMB and visa steps.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm text-center transition-colors"
                >
                  Chat Now on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedRef(null);
                    onClose();
                  }}
                  className="flex-1 py-3 px-4 rounded-xl bg-gray-100 hover:bg-gray-200 text-toucan-charcoal font-bold text-sm cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Kasun Perera"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    WhatsApp / Mobile *
                  </label>
                  <input
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="071 885 8822"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Travellers
                  </label>
                  <select
                    value={pax}
                    onChange={(e) => setPax(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  >
                    <option>2 Adults (Couple)</option>
                    <option>2 Adults + 1 Child</option>
                    <option>2 Adults + 2 Children</option>
                    <option>4+ Family Group</option>
                    <option>10+ Corporate / Group</option>
                    <option>Solo Traveller</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Preferred Travel Month
                </label>
                <input
                  type="text"
                  value={travelMonth}
                  onChange={(e) => setTravelMonth(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Special Requests (Visa, Hotel Star, Halal/Veg Meals)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share preferred CMB flight dates, hotel category, or visa needs..."
                  className="w-full px-3.5 py-2 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3 px-5 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-extrabold text-sm transition-colors shadow-sm cursor-pointer disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Get Instant LKR Quote"}
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm text-center transition-colors"
                >
                  WhatsApp ({CONTACT_INFO.colomboWhatsappDisplay})
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
