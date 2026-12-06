"use client";

import { useState } from "react";
import Link from "next/link";
import { visaCountries, type VisaCountryInfo } from "@/lib/visaData";
import QuickEnquiryModal from "@/components/QuickEnquiryModal";

export default function VisaAssistantClient() {
  const [filterType, setFilterType] = useState<"all" | VisaCountryInfo["visaType"]>("all");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("Dubai & UAE Visa");

  const filtered = visaCountries.filter((v) => {
    const matchType = filterType === "all" || v.visaType === filterType;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      v.country.toLowerCase().includes(q) ||
      v.badgeLabel.toLowerCase().includes(q) ||
      v.region.toLowerCase().includes(q);
    return matchType && matchQ;
  });

  return (
    <>
      <div className="space-y-8">
        {/* Filter Bar */}
        <div className="bg-white p-5 rounded-3xl border border-gray-200 shadow-xs flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter country (UAE, Singapore, Schengen, UK, Vietnam, Maldives...)"
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
          />
          <div className="flex flex-wrap gap-2">
            {(["all", "Visa-Free / VoA", "e-Visa / Online", "Embassy / VFS Visa"] as const).map(
              (type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFilterType(type)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer ${
                    filterType === type
                      ? "bg-toucan-charcoal text-white"
                      : "bg-toucan-cream text-toucan-charcoal hover:bg-gray-200"
                  }`}
                >
                  {type === "all" ? "All Countries" : type}
                </button>
              )
            )}
          </div>
        </div>

        {/* Visa Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-xs flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{item.flag}</span>
                    <div>
                      <h2 className="text-xl font-extrabold text-toucan-charcoal">
                        {item.country}
                      </h2>
                      <span className="text-xs text-gray-500 font-semibold">{item.region}</span>
                    </div>
                  </div>
                  <span className="text-[11px] font-black px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-right">
                    {item.badgeLabel}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs bg-toucan-cream p-3.5 rounded-2xl border border-gray-200/70">
                  <div>
                    <span className="text-gray-500 block font-semibold">Processing</span>
                    <strong className="text-toucan-charcoal">{item.processingTime}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block font-semibold">Stay</span>
                    <strong className="text-toucan-charcoal">{item.stayDuration}</strong>
                  </div>
                  <div>
                    <span className="text-gray-500 block font-semibold">Est. Fee</span>
                    <strong className="text-toucan-charcoal">{item.approxFeeLkr}</strong>
                  </div>
                </div>

                {item.policyAlert2026 && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 font-semibold leading-snug">
                    ⚠️ {item.policyAlert2026}
                  </div>
                )}

                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-500 mb-2">
                    Documents Required (Sri Lankan Passport)
                  </h3>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-gray-700">
                    {item.documentsRequired.map((doc, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-toucan-green font-bold">✓</span>
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="text-xs text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <strong className="text-toucan-charcoal">Tucan Desk Note:</strong>{" "}
                  {item.tucanDeskNotes}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCountry(`${item.country} Visa Assistance`);
                    setModalOpen(true);
                  }}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-extrabold text-xs cursor-pointer transition-colors"
                >
                  Apply / Request Checklist →
                </button>
                {item.destinationSlug && (
                  <Link
                    href={`/destinations/${item.destinationSlug}`}
                    className="py-2.5 px-4 rounded-xl border border-gray-300 hover:bg-toucan-cream text-toucan-charcoal font-bold text-xs text-center transition-colors"
                  >
                    View Packages
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <QuickEnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultDestination={selectedCountry}
      />
    </>
  );
}
