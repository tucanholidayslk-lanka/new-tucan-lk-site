"use client";

import { useState } from "react";
import {
  evaluateVisaAndTransitCheck,
  transitHubs,
  visaCountries,
} from "@/lib/visaData";
import { buildWhatsappUrl, CONTACT_INFO } from "@/lib/siteConfig";
import { triggerVisaFormPrefill } from "@/components/VisaApplicationForm";

interface PresetScenario {
  label: string;
  destinationId: string;
  transitHubIds: string[];
  ticketType: "single-pnr" | "self-transfer";
  holdsExemptVisa: boolean;
}

const PRESET_SCENARIOS: PresetScenario[] = [
  {
    label: "🇹🇭 Thailand Direct (Sep 2026 Rule)",
    destinationId: "thailand",
    transitHubIds: [],
    ticketType: "single-pnr",
    holdsExemptVisa: false,
  },
  {
    label: "⚠️ Bali via KL AirAsia Self-Transfer",
    destinationId: "bali-indonesia",
    transitHubIds: ["kul"],
    ticketType: "self-transfer",
    holdsExemptVisa: false,
  },
  {
    label: "⚠️ Vietnam via Bangkok LCC Trap",
    destinationId: "vietnam",
    transitHubIds: ["bkk"],
    ticketType: "self-transfer",
    holdsExemptVisa: false,
  },
  {
    label: "⚠️ Japan via Hong Kong (HKG) Trap",
    destinationId: "japan",
    transitHubIds: ["hkg"],
    ticketType: "single-pnr",
    holdsExemptVisa: false,
  },
  {
    label: "🟢 UK via Doha (Single Ticket)",
    destinationId: "uk",
    transitHubIds: ["doh"],
    ticketType: "single-pnr",
    holdsExemptVisa: false,
  },
];

function formatFutureDate(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function TransitVisaChecker() {
  const [destinationId, setDestinationId] = useState("thailand");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [transitHubIds, setTransitHubIds] = useState<string[]>([]);
  const [ticketType, setTicketType] = useState<"single-pnr" | "self-transfer">("single-pnr");
  const [holdsExemptVisa, setHoldsExemptVisa] = useState(false);

  const toggleTransitHub = (hubId: string) => {
    setTransitHubIds((prev) =>
      prev.includes(hubId) ? prev.filter((id) => id !== hubId) : [...prev, hubId]
    );
  };

  const applyPreset = (preset: PresetScenario) => {
    setDestinationId(preset.destinationId);
    setTransitHubIds(preset.transitHubIds);
    setTicketType(preset.ticketType);
    setHoldsExemptVisa(preset.holdsExemptVisa);
  };

  const result = evaluateVisaAndTransitCheck({
    destinationId,
    departureDate,
    returnDate,
    transitHubIds,
    ticketType,
    holdsExemptVisa,
  });

  const routeSummaryLabel =
    transitHubIds.length === 0
      ? `CMB → ${result.destination.country} (Direct)`
      : `CMB → ${result.hubEvaluations.map((h) => h.hub.code).join(" → ")} → ${result.destination.country}`;

  const sendRouteToVisaForm = (serviceType: string) => {
    triggerVisaFormPrefill({
      countryId: destinationId,
      serviceType,
      transitRoute: `${routeSummaryLabel} (${
        ticketType === "self-transfer" ? "Separate / LCC Tickets" : "Single Through-Ticket"
      })`,
      departureDate: departureDate || undefined,
    });
  };

  const whatsappCheckHref = buildWhatsappUrl(
    `Hi Tucan Holidays Colombo Visa Desk! Please verify my Sri Lankan passport route: ${routeSummaryLabel}. Travel dates: ${
      departureDate || "Flexible"
    }${returnDate ? ` to ${returnDate}` : ""} (${
      ticketType === "self-transfer" ? "Separate / LCC Tickets" : "Single Through-Ticket"
    }).`
  );

  return (
    <>
      <section
        id="transit-trap-checker"
        aria-labelledby="transit-checker-heading"
        className="bg-white rounded-3xl border-2 border-toucan-charcoal/10 shadow-lg overflow-hidden scroll-mt-24"
      >
        {/* Top Header Banner */}
        <div className="bg-toucan-charcoal text-white px-6 sm:px-8 py-6 sm:py-7 border-b-4 border-toucan-yellow">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-toucan-yellow/15 border border-toucan-yellow/40 text-[11px] font-black uppercase tracking-wider text-toucan-yellow">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live 2026 / 2027 BIA Check-In &amp; Embassy Rules</span>
              </div>
              <h2
                id="transit-checker-heading"
                className="text-2xl sm:text-3xl font-black tracking-tight text-white"
              >
                Sri Lankan Passport &amp; Transit-Visa Trap Checker
              </h2>
              <p className="text-xs sm:text-sm text-gray-300 max-w-3xl leading-relaxed">
                Enter your destination, travel dates, and layover airports to get an instant breakdown of{" "}
                <strong className="text-white">2026 visa rules</strong> (including Thailand&apos;s Sep 15, 2026 visa-free removal),{" "}
                <strong className="text-white">Colombo processing times</strong>,{" "}
                <strong className="text-white">exact LKR fees</strong>, and{" "}
                <strong className="text-toucan-yellow">BIA boarding-denial traps</strong>.
              </p>
            </div>

            <div className="shrink-0 bg-white/10 border border-white/15 rounded-2xl px-4 py-3 text-xs space-y-0.5">
              <span className="text-gray-300 block font-semibold">Passport Selected</span>
              <span className="font-black text-sm text-white block">🇱🇰 Sri Lanka (Ordinary)</span>
              <span className="text-toucan-yellow font-bold block">Departing BIA Colombo (CMB)</span>
            </div>
          </div>

          {/* Quick Scenario Test Chips */}
          <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mr-1">
              Test Common Routes:
            </span>
            {PRESET_SCENARIOS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => applyPreset(preset)}
                className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-toucan-yellow hover:text-toucan-charcoal text-white text-xs font-bold border border-white/15 transition-colors cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Interactive Controls + Instant Report */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Input Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* 1. Destination & Dates */}
            <div className="lg:col-span-5 space-y-4 bg-toucan-cream/70 p-5 rounded-2xl border border-gray-200/80">
              <div>
                <label
                  htmlFor="checker-destination"
                  className="block text-xs font-extrabold uppercase tracking-wider text-toucan-charcoal mb-1.5"
                >
                  1. Final Destination Country
                </label>
                <select
                  id="checker-destination"
                  value={destinationId}
                  onChange={(e) => setDestinationId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-sm font-bold text-toucan-charcoal focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                >
                  {visaCountries.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.flag} {c.country} — {c.visaType}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-toucan-charcoal">
                    Travel Dates (Optional Deadline Check)
                  </span>
                  <div className="flex items-center gap-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => {
                        setDepartureDate(formatFutureDate(3));
                        setReturnDate(formatFutureDate(8));
                      }}
                      className="text-amber-700 hover:underline font-bold cursor-pointer"
                    >
                      Test Urgent (+3d)
                    </button>
                    <span className="text-gray-300">•</span>
                    <button
                      type="button"
                      onClick={() => {
                        setDepartureDate(formatFutureDate(21));
                        setReturnDate(formatFutureDate(26));
                      }}
                      className="text-toucan-green hover:underline font-bold cursor-pointer"
                    >
                      +3 Weeks
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="checker-dep-date"
                      className="block text-xs font-bold text-gray-700 mb-1"
                    >
                      CMB Departure Date
                    </label>
                    <input
                      id="checker-dep-date"
                      type="date"
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-semibold text-toucan-charcoal focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="checker-ret-date"
                      className="block text-xs font-bold text-gray-700 mb-1"
                    >
                      Return Date
                    </label>
                    <input
                      id="checker-ret-date"
                      type="date"
                      value={returnDate}
                      min={departureDate || undefined}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-semibold text-toucan-charcoal focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                    />
                  </div>
                </div>
              </div>

              {/* Ticket Structure Toggle */}
              <div className="space-y-2 pt-1">
                <span className="block text-xs font-extrabold uppercase tracking-wider text-toucan-charcoal">
                  2. Flight Ticket Type (Crucial at BIA!)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTicketType("single-pnr")}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      ticketType === "single-pnr"
                        ? "bg-toucan-charcoal text-white border-toucan-charcoal shadow-xs"
                        : "bg-white text-toucan-charcoal border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <span className="block text-xs font-extrabold">Single Through-Ticket</span>
                    <span
                      className={`block text-[11px] mt-0.5 ${
                        ticketType === "single-pnr" ? "text-gray-300" : "text-gray-500"
                      }`}
                    >
                      1 PNR • Bags checked to final city
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTicketType("self-transfer")}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      ticketType === "self-transfer"
                        ? "bg-amber-600 text-white border-amber-600 shadow-xs"
                        : "bg-white text-toucan-charcoal border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <span className="block text-xs font-extrabold">Separate / LCC Tickets</span>
                    <span
                      className={`block text-[11px] mt-0.5 ${
                        ticketType === "self-transfer" ? "text-amber-100" : "text-gray-500"
                      }`}
                    >
                      Self-transfer (AirAsia, Scoot, IndiGo)
                    </span>
                  </button>
                </div>
              </div>

              <label className="flex items-start gap-2.5 pt-1 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={holdsExemptVisa}
                  onChange={(e) => setHoldsExemptVisa(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-toucan-charcoal rounded cursor-pointer"
                />
                <span className="text-xs text-gray-700 leading-snug">
                  I currently hold a valid <strong>USA, UK, Schengen, Canada, Australia, or Japan</strong> visa (unlocks certain transit exemptions).
                </span>
              </label>
            </div>

            {/* 3. Transit / Layover Airport Selector */}
            <div className="lg:col-span-7 bg-toucan-cream/70 p-5 rounded-2xl border border-gray-200/80 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-toucan-charcoal">
                    3. Select Transit / Layover Airports (Select None for Direct Flight)
                  </span>
                  <button
                    type="button"
                    onClick={() => setTransitHubIds([])}
                    className={`px-3 py-1 rounded-full text-xs font-extrabold transition-colors cursor-pointer ${
                      transitHubIds.length === 0
                        ? "bg-emerald-700 text-white"
                        : "bg-white text-toucan-charcoal border border-gray-300 hover:bg-gray-100"
                    }`}
                  >
                    ✈️ Direct Flight from CMB (No Layover)
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {transitHubs.map((hub) => {
                    const selected = transitHubIds.includes(hub.id);
                    return (
                      <button
                        key={hub.id}
                        type="button"
                        onClick={() => toggleTransitHub(hub.id)}
                        className={`p-3 rounded-xl border text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                          selected
                            ? "bg-toucan-charcoal text-white border-toucan-charcoal shadow-sm ring-2 ring-toucan-yellow/60"
                            : "bg-white text-toucan-charcoal border-gray-200 hover:border-toucan-charcoal/40"
                        }`}
                      >
                        <div className="min-w-0">
                          <span className="text-xs font-extrabold block truncate">
                            {hub.flag} {hub.code} — {hub.city}
                          </span>
                          <span
                            className={`text-[11px] block truncate ${
                              selected ? "text-gray-300" : "text-gray-500"
                            }`}
                          >
                            {hub.country}
                          </span>
                        </div>
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                            selected
                              ? "bg-toucan-yellow text-toucan-charcoal"
                              : "bg-gray-100 text-gray-400"
                          }`}
                        >
                          {selected ? "✓" : "+"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="text-xs text-gray-600 bg-white px-4 py-2.5 rounded-xl border border-gray-200 flex flex-wrap items-center justify-between gap-2">
                <span>
                  <strong className="text-toucan-charcoal">Active Route:</strong> {routeSummaryLabel}
                </span>
                {result.tripLengthDays !== null && (
                  <span className="font-bold text-toucan-green">
                    Trip Duration: {result.tripLengthDays} Day(s)
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Instant Diagnostic Breakdown */}
          <div className="space-y-5 pt-2">
            {/* Overall BIA Boarding Risk Banner */}
            <div
              className={`p-5 rounded-2xl border-2 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                result.overallRisk === "danger"
                  ? "bg-red-50 border-red-300 text-red-950"
                  : result.overallRisk === "caution"
                  ? "bg-amber-50 border-amber-300 text-amber-950"
                  : "bg-emerald-50 border-emerald-300 text-emerald-950"
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-lg">
                    {result.overallRisk === "danger"
                      ? "🚨"
                      : result.overallRisk === "caution"
                      ? "⚠️"
                      : "✅"}
                  </span>
                  <span className="text-xs sm:text-sm font-black uppercase tracking-wider">
                    {result.overallBadge}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium leading-relaxed">
                  {result.overallSummary}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  sendRouteToVisaForm("BIA Transit-Visa & Safe Flight Route Audit")
                }
                className="shrink-0 px-5 py-3 rounded-xl bg-toucan-charcoal hover:bg-toucan-charcoal/90 text-white font-extrabold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                Verify My Route with Visa Desk ↓
              </button>
            </div>

            {/* Special 2026 Policy Alert (if destination has one, e.g. Thailand Sep 15, 2026) */}
            {result.destination.policyAlert2026 && result.overallRisk !== "caution" && (
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 text-xs sm:text-sm font-semibold leading-relaxed">
                📢 {result.destination.policyAlert2026}
              </div>
            )}

            {/* 4 Key Breakdown Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-toucan-cream/60 border border-gray-200 space-y-1">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 block">
                  Destination Visa Type
                </span>
                <p className="text-base font-black text-toucan-charcoal">
                  {result.destination.flag} {result.destination.visaType}
                </p>
                <p className="text-xs font-bold text-toucan-green">
                  {result.destination.badgeLabel}
                </p>
              </div>

              <div
                className={`p-4 rounded-2xl border space-y-1 ${
                  result.timelineStatus === "urgent"
                    ? "bg-red-50 border-red-200"
                    : result.timelineStatus === "tight"
                    ? "bg-amber-50 border-amber-200"
                    : "bg-toucan-cream/60 border-gray-200"
                }`}
              >
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 block">
                  Colombo Processing Time
                </span>
                <p className="text-base font-black text-toucan-charcoal">
                  {result.destination.processingTime}
                </p>
                <p
                  className={`text-xs font-semibold leading-snug ${
                    result.timelineStatus === "urgent"
                      ? "text-red-700 font-bold"
                      : result.timelineStatus === "tight"
                      ? "text-amber-800 font-bold"
                      : "text-gray-600"
                  }`}
                >
                  {result.timelineMessage}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-toucan-cream/60 border border-gray-200 space-y-1">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 block">
                  Official Visa Fee (LKR)
                </span>
                <p className="text-base font-black text-toucan-charcoal">
                  {result.destination.approxFeeLkr}
                </p>
                <p className="text-xs text-gray-600 leading-snug">
                  {result.destination.tucanDeskFeeNote}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-toucan-cream/60 border border-gray-200 space-y-1">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-gray-500 block">
                  Max Stay &amp; Arrival Card
                </span>
                <p className="text-base font-black text-toucan-charcoal">
                  {result.destination.stayDuration}
                </p>
                <p className="text-xs text-gray-600 leading-snug">
                  {result.destination.mandatoryArrivalForm || "Standard passport inspection on arrival"}
                </p>
              </div>
            </div>

            {result.stayDurationWarning && (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs sm:text-sm font-bold text-red-800">
                ⏳ Stay Limit Warning: {result.stayDurationWarning}
              </div>
            )}

            {/* Transit Airport Audit Cards */}
            <div className="space-y-3">
              <h3 className="text-sm font-black uppercase tracking-wider text-toucan-charcoal">
                Transit-Airport &amp; BIA Check-In Audit ({transitHubIds.length === 0 ? "Direct Flight" : `${transitHubIds.length} Layover Hub(s)`})
              </h3>

              {result.hubEvaluations.length === 0 ? (
                <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs sm:text-sm text-emerald-950 flex items-center justify-between gap-4">
                  <span>
                    <strong>✈️ Direct Flight Selected:</strong> Flying non-stop from Colombo (CMB) avoids all third-country transit visas and budget self-transfer baggage traps.
                  </span>
                  <span className="text-xs font-black px-3 py-1 rounded-full bg-emerald-200/70 text-emerald-900 shrink-0">
                    LKR 0 Transit Cost
                  </span>
                </div>
              ) : (
                <div className="space-y-3">
                  {result.hubEvaluations.map((ev) => (
                    <div
                      key={ev.hub.id}
                      className={`p-5 rounded-2xl border flex flex-col md:flex-row md:items-start justify-between gap-4 ${
                        ev.severity === "danger"
                          ? "bg-red-50 border-red-300"
                          : ev.severity === "warning"
                          ? "bg-amber-50 border-amber-300"
                          : "bg-emerald-50/80 border-emerald-200"
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span>
                            {ev.severity === "danger"
                              ? "🛑"
                              : ev.severity === "warning"
                              ? "⚠️"
                              : "✅"}
                          </span>
                          <h4 className="font-extrabold text-sm sm:text-base text-toucan-charcoal">
                            {ev.headline}
                          </h4>
                        </div>
                        <p className="text-xs sm:text-sm text-gray-800 leading-relaxed">
                          {ev.detail}
                        </p>
                      </div>

                      <div className="shrink-0 bg-white/90 border border-gray-200 rounded-xl px-3.5 py-2 text-xs">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-500">
                          Transit Visa Cost
                        </span>
                        <strong className="text-toucan-charcoal">{ev.feeNote}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {result.doubleSchengenWarning && (
                <p className="text-xs text-gray-600 bg-gray-50 p-3 rounded-xl border border-gray-200">
                  ℹ️ {result.doubleSchengenWarning}
                </p>
              )}
            </div>

            {/* Bottom Action Bar */}
            <div className="pt-4 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-gray-500 max-w-xl">
                Airline check-in counters at BIA enforce IATA Timatic rules strictly. When you book with{" "}
                <strong className="text-toucan-charcoal">Tucan Holidays Sri Lanka</strong>, our Colombo 03 desk guarantees safe through-ticketing and files every required destination &amp; transit visa.
              </p>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    sendRouteToVisaForm("Visa + Flights + Hotel Package (All-In LKR)")
                  }
                  className="px-5 py-3 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-xs sm:text-sm transition-colors shadow-sm cursor-pointer"
                >
                  Open Visa Filing Form ↓
                </button>
                <a
                  href={whatsappCheckHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition-colors"
                >
                  WhatsApp Desk ({CONTACT_INFO.colomboWhatsappDisplay})
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
