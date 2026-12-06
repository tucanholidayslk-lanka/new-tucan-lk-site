"use client";

import { useEffect, useRef, useState } from "react";
import { visaCountries } from "@/lib/visaData";
import { buildWhatsappUrl, CONTACT_INFO } from "@/lib/siteConfig";

export interface VisaFormPrefillDetail {
  countryId?: string;
  countryLabel?: string;
  serviceType?: string;
  transitRoute?: string;
  departureDate?: string;
}

const SERVICE_TYPES = [
  "Visa + Flights + Hotel Package (All-In LKR)",
  "Standalone Tourist / e-Visa Filing Only",
  "VFS Schengen / UK / Australia Full Dossier",
  "BIA Transit-Visa & Safe Flight Route Audit",
] as const;

const EMPLOYMENT_PROFILES = [
  "Salaried Employee (Private / Govt)",
  "Business Owner / Company Director (BRC)",
  "Sponsored by Spouse / Parent / Overseas Host",
  "Freelancer / Remote Worker / Retired / Student",
] as const;

const TRAVEL_HISTORIES = [
  "First International Trip (Fresh Passport)",
  "Travelled to Asia / Middle East Previously",
  "Hold or Previously Held UK / Schengen / US / AU Visa",
] as const;

export function triggerVisaFormPrefill(detail: VisaFormPrefillDetail) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<VisaFormPrefillDetail>("tucan:prefill-visa-form", { detail }));
}

export default function VisaApplicationForm() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [highlighted, setHighlighted] = useState(false);

  const [serviceType, setServiceType] = useState<string>(SERVICE_TYPES[0]);
  const [selectedCountry, setSelectedCountry] = useState<string>("Thailand");
  const [transitRoute, setTransitRoute] = useState<string>("Direct Flight from CMB (or Advice Needed)");
  const [departureDate, setDepartureDate] = useState<string>("");
  const [applicants, setApplicants] = useState<string>("2 Passports (Couple)");
  const [employmentProfile, setEmploymentProfile] = useState<string>(EMPLOYMENT_PROFILES[0]);
  const [travelHistory, setTravelHistory] = useState<string>(TRAVEL_HISTORIES[1]);
  const [passportValidity, setPassportValidity] = useState<string>("Valid 6+ Months Beyond Return");
  const [name, setName] = useState<string>("");
  const [whatsapp, setWhatsapp] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const scrollToFormWithFlash = () => {
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      setHighlighted(true);
      window.setTimeout(() => setHighlighted(false), 1800);
    };

    const handleVisaPrefill = (e: Event) => {
      const custom = e as CustomEvent<VisaFormPrefillDetail>;
      const detail = custom.detail || {};

      if (detail.countryId) {
        const matched = visaCountries.find((c) => c.id === detail.countryId);
        if (matched) setSelectedCountry(matched.country);
      } else if (detail.countryLabel) {
        setSelectedCountry(detail.countryLabel);
      }

      if (detail.serviceType) setServiceType(detail.serviceType);
      if (detail.transitRoute) setTransitRoute(detail.transitRoute);
      if (detail.departureDate) setDepartureDate(detail.departureDate);

      setSubmittedRef(null);
      scrollToFormWithFlash();
    };

    // Intercept the mobile floating "Enquire Now" button on /visa-assistance-sri-lanka
    const handleGlobalMobileEnquire = (e: Event) => {
      e.preventDefault();
      scrollToFormWithFlash();
    };

    window.addEventListener("tucan:prefill-visa-form", handleVisaPrefill);
    window.addEventListener("tucan:open-enquiry", handleGlobalMobileEnquire);
    return () => {
      window.removeEventListener("tucan:prefill-visa-form", handleVisaPrefill);
      window.removeEventListener("tucan:open-enquiry", handleGlobalMobileEnquire);
    };
  }, []);

  const matchedVisaInfo = visaCountries.find(
    (c) => c.country.toLowerCase() === selectedCountry.toLowerCase()
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const structuredNotes = [
      `Service Needed: ${serviceType}`,
      `Transit / Route: ${transitRoute || "Not specified"}`,
      `Applicant Profile: ${employmentProfile}`,
      `Travel History: ${travelHistory}`,
      `Passport Validity: ${passportValidity}`,
      notes.trim() ? `Case Notes: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join(" | ");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone: whatsapp,
          email,
          destination: `Visa Desk: ${selectedCountry} (${serviceType})`,
          travelMonth: departureDate || "Flexible Dates",
          pax: applicants,
          notes: structuredNotes,
          source: "Colombo Visa Desk Form",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit visa request. Please check your details.");
      } else {
        setSubmittedRef(data.referenceId || "THLK-VISA");
      }
    } catch {
      setError(
        "Network error while submitting. You can also send your visa assessment directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDirectHref = buildWhatsappUrl(
    `Hi Tucan Holidays Colombo Visa Desk!\n` +
      `Visa Assessment Request:\n` +
      `• Country: ${selectedCountry}\n` +
      `• Service: ${serviceType}\n` +
      `• Route/Transit: ${transitRoute}\n` +
      `• Departure: ${departureDate || "Flexible"}\n` +
      `• Applicants: ${applicants}\n` +
      `• Profile: ${employmentProfile} (${travelHistory})`
  );

  return (
    <section
      ref={sectionRef}
      id="visa-application-form"
      aria-labelledby="visa-form-heading"
      className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
    >
      {/* Left 8 Columns: Dedicated Sri Lankan Visa & Transit Assistance Form */}
      <div
        className={`lg:col-span-8 bg-white rounded-3xl border-2 p-6 sm:p-10 shadow-sm transition-all duration-500 ${
          highlighted
            ? "border-toucan-yellow ring-4 ring-toucan-yellow/35 shadow-xl"
            : "border-gray-200"
        }`}
      >
        <div className="border-b border-gray-100 pb-6 mb-6 space-y-2">
          <span className="inline-block text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full bg-toucan-green/10 text-toucan-green">
            Colombo 03 Visa &amp; Timatic Filing Desk
          </span>
          <h2
            id="visa-form-heading"
            className="text-2xl sm:text-3xl font-black text-toucan-charcoal tracking-tight"
          >
            Sri Lankan Visa Checklist &amp; Filing Request Form
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Dedicated visa eligibility &amp; document review form for Sri Lankan passport holders—covering online e-Visas (Thailand, UAE, Singapore, Malaysia, Vietnam, Baku), VFS Schengen/UK dossiers, and transit-visa route checks.
          </p>
        </div>

        {submittedRef ? (
          <div className="text-center py-8 space-y-5">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-3xl font-black">
              ✓
            </div>
            <div className="space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-emerald-700">
                Visa Case Logged • Ref {submittedRef}
              </span>
              <h3 className="text-2xl font-black text-toucan-charcoal">
                Your {selectedCountry} Visa Assessment Is With Our Colombo Desk!
              </h3>
              <p className="text-sm text-gray-600 max-w-lg mx-auto leading-relaxed">
                A dedicated Tucan Holidays visa specialist in Colombo 03 will review your{" "}
                <strong className="text-toucan-charcoal">{selectedCountry}</strong> profile and send your personalised document checklist, exact LKR fee breakdown, and timeline via WhatsApp/email.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <a
                href={whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition-colors"
              >
                Fast-Track on WhatsApp ({CONTACT_INFO.colomboWhatsappDisplay}) →
              </a>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="px-6 py-3.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-toucan-charcoal font-bold text-sm cursor-pointer transition-colors"
              >
                Submit Another Visa Request
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-7">
            {error && (
              <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs sm:text-sm font-semibold text-red-700">
                {error}
              </div>
            )}

            {/* Step 1: Service Type */}
            <div className="space-y-3">
              <label className="block text-sm font-extrabold text-toucan-charcoal">
                1. What Visa Service Do You Need?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SERVICE_TYPES.map((type) => {
                  const active = serviceType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setServiceType(type)}
                      className={`p-3.5 rounded-2xl border text-left text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        active
                          ? "bg-toucan-charcoal text-white border-toucan-charcoal shadow-xs ring-2 ring-toucan-yellow/50"
                          : "bg-toucan-cream/60 text-toucan-charcoal border-gray-200 hover:bg-toucan-cream"
                      }`}
                    >
                      <span>{type}</span>
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] shrink-0 ${
                          active
                            ? "bg-toucan-yellow text-toucan-charcoal font-black"
                            : "border border-gray-400"
                        }`}
                      >
                        {active ? "✓" : ""}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Destination, Transit Route, Departure & Passports */}
            <div className="space-y-4 pt-2 border-t border-gray-100">
              <h3 className="text-sm font-extrabold text-toucan-charcoal">
                2. Destination Country, Transit Hubs &amp; Travel Dates
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="visa-country-select" className="block text-xs font-bold text-gray-700 mb-1">
                    Destination Country *
                  </label>
                  <select
                    id="visa-country-select"
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-semibold text-toucan-charcoal focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  >
                    {visaCountries.map((c) => (
                      <option key={c.id} value={c.country}>
                        {c.flag} {c.country} ({c.badgeLabel})
                      </option>
                    ))}
                    <option value="USA / Canada Visitor Visa">🇺🇸🇨🇦 USA / Canada Visitor Visa</option>
                    <option value="Other Country (Specify Below)">🌍 Other Country (Specify in Notes)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="visa-applicants" className="block text-xs font-bold text-gray-700 mb-1">
                    Number of Passports / Applicants
                  </label>
                  <select
                    id="visa-applicants"
                    value={applicants}
                    onChange={(e) => setApplicants(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-semibold text-toucan-charcoal focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  >
                    <option>1 Passport (Solo Applicant)</option>
                    <option>2 Passports (Couple)</option>
                    <option>3 – 4 Passports (Family)</option>
                    <option>5 – 9 Passports (Extended Family)</option>
                    <option>10+ Passports (Corporate / Group)</option>
                  </select>
                </div>
              </div>

              {matchedVisaInfo && (
                <div className="p-3.5 rounded-2xl bg-toucan-cream border border-gray-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span>
                    <strong className="text-toucan-charcoal">
                      {matchedVisaInfo.flag} {matchedVisaInfo.country} Desk Snapshot:
                    </strong>{" "}
                    {matchedVisaInfo.processingTime}
                  </span>
                  <span className="font-black text-toucan-green">{matchedVisaInfo.approxFeeLkr}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="visa-dep-date" className="block text-xs font-bold text-gray-700 mb-1">
                    Planned CMB Departure Date
                  </label>
                  <input
                    id="visa-dep-date"
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 bg-white text-sm font-semibold text-toucan-charcoal focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  />
                </div>

                <div>
                  <label htmlFor="visa-transit-route" className="block text-xs font-bold text-gray-700 mb-1">
                    Planned Transit / Layover Airport(s)
                  </label>
                  <input
                    id="visa-transit-route"
                    type="text"
                    value={transitRoute}
                    onChange={(e) => setTransitRoute(e.target.value)}
                    placeholder="e.g. Direct CMB–BKK, or Via KL / Dubai / Doha"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  />
                </div>
              </div>
            </div>

            {/* Step 3: Sri Lankan Passport & Financial Profile */}
            <div className="space-y-4 pt-2 border-t border-gray-100">
              <h3 className="text-sm font-extrabold text-toucan-charcoal">
                3. Applicant Passport &amp; Occupation Profile (For Accurate Document Checklist)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="visa-occupation" className="block text-xs font-bold text-gray-700 mb-1">
                    Occupation / Sponsorship
                  </label>
                  <select
                    id="visa-occupation"
                    value={employmentProfile}
                    onChange={(e) => setEmploymentProfile(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white text-xs sm:text-sm font-medium text-toucan-charcoal focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  >
                    {EMPLOYMENT_PROFILES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="visa-history" className="block text-xs font-bold text-gray-700 mb-1">
                    Previous Travel History
                  </label>
                  <select
                    id="visa-history"
                    value={travelHistory}
                    onChange={(e) => setTravelHistory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white text-xs sm:text-sm font-medium text-toucan-charcoal focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  >
                    {TRAVEL_HISTORIES.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="visa-validity" className="block text-xs font-bold text-gray-700 mb-1">
                    Passport Validity
                  </label>
                  <select
                    id="visa-validity"
                    value={passportValidity}
                    onChange={(e) => setPassportValidity(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 bg-white text-xs sm:text-sm font-medium text-toucan-charcoal focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  >
                    <option>Valid 6+ Months Beyond Return</option>
                    <option>Expiring in Under 6 Months</option>
                    <option>Awaiting New Passport Renewal</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Step 4: Contact Details & Specific Case Notes */}
            <div className="space-y-4 pt-2 border-t border-gray-100">
              <h3 className="text-sm font-extrabold text-toucan-charcoal">
                4. Your Contact Details (To Receive Personalized Visa Checklist)
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label htmlFor="visa-name" className="block text-xs font-bold text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    id="visa-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Nimal Perera"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  />
                </div>

                <div>
                  <label htmlFor="visa-whatsapp" className="block text-xs font-bold text-gray-700 mb-1">
                    WhatsApp / Mobile *
                  </label>
                  <input
                    id="visa-whatsapp"
                    type="tel"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="071 885 8822"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  />
                </div>

                <div>
                  <label htmlFor="visa-email" className="block text-xs font-bold text-gray-700 mb-1">
                    Email (For PDF Checklist)
                  </label>
                  <input
                    id="visa-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="visa-notes" className="block text-xs font-bold text-gray-700 mb-1">
                  Visa Case Notes (Prior Refusals, UK/EU Family Sponsor, Urgent Travel Cutoff, etc.)
                </label>
                <textarea
                  id="visa-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional: Mention if you have already booked flights, have a family invitation letter, or had a past visa refusal you want us to address properly..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-4 px-6 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-sm transition-colors shadow-md cursor-pointer disabled:opacity-60"
              >
                {submitting
                  ? "Submitting to Colombo Visa Desk..."
                  : `Submit ${selectedCountry} Visa Assessment →`}
              </button>
              <a
                href={whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm text-center transition-colors"
              >
                WhatsApp Visa Desk
              </a>
            </div>
          </form>
        )}
      </div>

      {/* Right 4 Columns: Colombo Visa Desk Assurance Sidebar */}
      <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
        <div className="bg-toucan-charcoal text-white rounded-3xl p-6 sm:p-7 border border-toucan-yellow/30 shadow-md space-y-5">
          <div>
            <span className="text-[11px] font-black uppercase tracking-wider text-toucan-yellow">
              Why File Through Tucan Holidays
            </span>
            <h3 className="text-xl font-black mt-1">
              Colombo 03 &amp; London Visa Assurance
            </h3>
          </div>

          <ul className="space-y-3.5 text-xs sm:text-sm text-gray-200">
            <li className="flex items-start gap-2.5">
              <span className="text-toucan-yellow font-black mt-0.5">✓</span>
              <span>
                <strong className="text-white">Pre-Submission Audit:</strong> Every bank statement, BRC/leave letter, and photo specification is checked before paying embassy fees.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-toucan-yellow font-black mt-0.5">✓</span>
              <span>
                <strong className="text-white">IATA Timatic Transit Check:</strong> Zero surprise denied-boarding incidents on LCC or multi-stop routes out of BIA.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-toucan-yellow font-black mt-0.5">✓</span>
              <span>
                <strong className="text-white">Verifiable Vouchers &amp; Insurance:</strong> Embassy-compliant flight holds, hotel confirmations, and EUR 30,000 Schengen cover.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-toucan-yellow font-black mt-0.5">✓</span>
              <span>
                <strong className="text-white">Prior Refusal Re-Filing:</strong> Clear cover-letter rebuttals addressing previous Schengen, UK, or Singapore refusal clauses.
              </span>
            </li>
          </ul>

          <div className="p-4 rounded-2xl bg-white/10 border border-white/15 text-xs space-y-1">
            <span className="text-toucan-yellow font-extrabold uppercase tracking-wider block">
              Direct Colombo Visa Hotline
            </span>
            <p className="text-base font-black text-white">{CONTACT_INFO.colomboPhoneDisplay}</p>
            <p className="text-gray-300">{CONTACT_INFO.colomboAddress}</p>
          </div>
        </div>
      </aside>
    </section>
  );
}
