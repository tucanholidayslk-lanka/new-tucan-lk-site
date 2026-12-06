export interface VisaCountryInfo {
  id: string;
  country: string;
  flag: string;
  region: "Asia" | "Middle East" | "Indian Ocean" | "Eurasia" | "Europe & UK" | "Americas & Oceania";
  visaType: "Visa-Free / VoA" | "e-Visa / Online" | "Embassy / VFS Visa";
  badgeLabel: string;
  processingTime: string;
  processingDaysMin: number;
  processingDaysMax: number;
  stayDuration: string;
  maxStayDays: number;
  approxFeeLkr: string;
  tucanDeskFeeNote: string;
  mandatoryArrivalForm?: string;
  policyAlert2026?: string;
  documentsRequired: string[];
  tucanDeskNotes: string;
  destinationSlug?: string;
}

export interface TransitHubRule {
  id: string;
  code: string;
  city: string;
  country: string;
  flag: string;
  airportsLabel: string;
  zone: "asean" | "south-asia" | "gulf" | "east-asia" | "uk" | "schengen" | "eurasia";
  airsideSingleTicketRisk: "safe" | "conditional" | "trap";
  selfTransferRisk: "conditional" | "trap";
  transitVisaFeeLkr: string;
  airsideSummary: string;
  selfTransferWarning: string;
  exemptVisaHelps: boolean;
  exemptVisaNote?: string;
}

export const visaCountries: VisaCountryInfo[] = [
  {
    id: "thailand",
    country: "Thailand",
    flag: "🇹🇭",
    region: "Asia",
    visaType: "e-Visa / Online",
    badgeLabel: "Mandatory Thai e-Visa (Post-Sep 2026)",
    processingTime: "3 – 7 working days (Online thaievisa.go.th)",
    processingDaysMin: 3,
    processingDaysMax: 7,
    stayDuration: "Up to 60 days (Single Entry)",
    maxStayDays: 60,
    approxFeeLkr: "LKR 12,000 (Single Entry) • LKR 9,600 (Transit)",
    tucanDeskFeeNote: "Official Royal Thai Embassy Colombo LKR portal fee; full filing included in Tucan packages",
    mandatoryArrivalForm: "Thailand Digital Arrival Card (TDAC) within 72 hours before arrival",
    policyAlert2026:
      "Policy Change Alert (Effective Sep 15, 2026): Thailand removed Sri Lanka from its visa-free list. Sri Lankan passport holders MUST obtain an approved online Thai e-Visa (thaievisa.go.th) prior to BIA check-in—do not rely on outdated 'visa-free' blogs!",
    documentsRequired: [
      "Sri Lankan passport valid 6+ months with 2 blank pages (colour bio-page scan)",
      "White-background digital photo taken within last 6 months",
      "Confirmed return CMB–BKK/HKT flight ticket & paid hotel confirmation",
      "3-month personal bank statement showing sufficient travel funds",
    ],
    tucanDeskNotes:
      "No physical walk-in passport submission at Colombo 07 embassy—100% digital via thaievisa.go.th. Our Colombo desk prepares and submits your entire Thai e-Visa + TDAC arrival card.",
    destinationSlug: "thailand-tours-from-sri-lanka",
  },
  {
    id: "maldives",
    country: "Maldives",
    flag: "🇲🇻",
    region: "Indian Ocean",
    visaType: "Visa-Free / VoA",
    badgeLabel: "Free 30-Day Visa on Arrival",
    processingTime: "Instant on arrival at Malé (MLE)",
    processingDaysMin: 0,
    processingDaysMax: 0,
    stayDuration: "Up to 30 days (90 days under SAARC bilateral check)",
    maxStayDays: 30,
    approxFeeLkr: "Free (LKR 0)",
    tucanDeskFeeNote: "Zero visa fee; complimentary IMUGA QR preparation",
    mandatoryArrivalForm: "Free IMUGA Traveller Declaration within 96 hours prior to arrival",
    documentsRequired: [
      "Machine-readable Sri Lankan passport valid at least 1 month beyond departure",
      "Confirmed return air ticket & registered resort/guesthouse voucher",
      "Completed IMUGA Traveller Declaration QR code",
    ],
    tucanDeskNotes:
      "Fastest international getaway from Colombo (75 mins). Our team generates your resort voucher & IMUGA checklist automatically.",
    destinationSlug: "maldives-holidays-from-sri-lanka",
  },
  {
    id: "malaysia",
    country: "Malaysia",
    flag: "🇲🇾",
    region: "Asia",
    visaType: "e-Visa / Online",
    badgeLabel: "Malaysia e-Visa + MDAC",
    processingTime: "2 – 5 working days (Online MYVisa)",
    processingDaysMin: 2,
    processingDaysMax: 5,
    stayDuration: "Up to 30 days per entry",
    maxStayDays: 30,
    approxFeeLkr: "~LKR 11,500 – 15,500 (MYR 105 + portal processing)",
    tucanDeskFeeNote: "Submitted online via official MYVisa portal + MDAC filing",
    mandatoryArrivalForm: "Malaysia Digital Arrival Card (MDAC) within 3 days before arrival",
    documentsRequired: [
      "Passport valid 6+ months (bio-page scan) + studio digital photo",
      "Confirmed return flight tickets & Malaysia hotel booking",
      "Recent 3-month bank statement & employment/business proof",
      "Completed Malaysia Digital Arrival Card (MDAC)",
    ],
    tucanDeskNotes:
      "Beware budget KLIA ↔ KLIA2 self-transfers without a Malaysian e-Visa! We bundle your MYVisa & MDAC seamlessly with KL/Genting packages.",
    destinationSlug: "malaysia-tours-from-sri-lanka",
  },
  {
    id: "singapore",
    country: "Singapore",
    flag: "🇸🇬",
    region: "Asia",
    visaType: "e-Visa / Online",
    badgeLabel: "Authorized ICA e-Visa (Form 14A)",
    processingTime: "3 – 5 working days",
    processingDaysMin: 3,
    processingDaysMax: 5,
    stayDuration: "Up to 30 days per entry",
    maxStayDays: 30,
    approxFeeLkr: "~LKR 14,500 – 19,500 (SGD 30 ICA fee + authorized agent fee)",
    tucanDeskFeeNote: "Submitted through authorized Singapore visa channel in Colombo",
    mandatoryArrivalForm: "SG Arrival Card (SGAC) online within 3 days prior to arrival",
    documentsRequired: [
      "Passport valid for 6+ months + signed Form 14A",
      "Recent matte/digital passport photo (35x45mm white background)",
      "3-month personal bank statement & employment/BRC letter",
      "Confirmed return air tickets & Singapore hotel voucher",
    ],
    tucanDeskNotes:
      "We coordinate Form 14A, SG Arrival Card, and twin-centre Singapore + Malaysia paperwork cleanly.",
    destinationSlug: "singapore-tours-from-sri-lanka",
  },
  {
    id: "dubai-uae",
    country: "Dubai & UAE",
    flag: "🇦🇪",
    region: "Middle East",
    visaType: "e-Visa / Online",
    badgeLabel: "30-Day / 60-Day Sponsored e-Visa",
    processingTime: "3 – 4 working days",
    processingDaysMin: 3,
    processingDaysMax: 4,
    stayDuration: "30 days or 60 days",
    maxStayDays: 30,
    approxFeeLkr: "LKR 28,500 (30-Day Single) • LKR 52,000 (60-Day)",
    tucanDeskFeeNote: "Included in all Tucan Holidays Dubai tour packages",
    policyAlert2026:
      "UAE Immigration Strictly Enforces Return Ticket + Hotel/Host Proof + AED 3,000 (~LKR 245,000) funds check at DXB/SHJ—travelling on bare standalone visas without matching hotel vouchers risks airport questioning.",
    documentsRequired: [
      "Clear colour scan of passport bio page (6+ months validity)",
      "White-background digital passport photograph",
      "Confirmed return CMB–DXB flight & hotel voucher (arranged by Tucan Holidays)",
    ],
    tucanDeskNotes:
      "Zero embassy visit required. Tucan Holidays sponsors your UAE tourist visa directly with matching hotel & transfer vouchers.",
    destinationSlug: "dubai-uae-tours-from-sri-lanka",
  },
  {
    id: "bali-indonesia",
    country: "Indonesia (Bali)",
    flag: "🇮🇩",
    region: "Asia",
    visaType: "Visa-Free / VoA",
    badgeLabel: "30-Day Visa on Arrival / Molina e-VOA",
    processingTime: "Instant at Bali DPS (or 24–48 hrs online e-VOA)",
    processingDaysMin: 0,
    processingDaysMax: 2,
    stayDuration: "30 days (extendable once for 30 days)",
    maxStayDays: 30,
    approxFeeLkr: "~LKR 10,500 (IDR 500,000 VoA) + ~LKR 3,100 Bali Levy",
    tucanDeskFeeNote: "Payable at Denpasar airport counter or pre-issued online by Tucan",
    mandatoryArrivalForm: "All Indonesia Arrival / Customs e-CD QR + Love Bali IDR 150,000 Levy",
    documentsRequired: [
      "Sri Lankan passport valid for 6+ months from arrival date",
      "Confirmed return air ticket & Bali accommodation voucher",
      "Indonesia e-CD Customs QR & Bali Tourism Levy receipt",
    ],
    tucanDeskNotes:
      "Watch your transit hub! Direct SriLankan Airlines or single-PNR Malaysia Airlines/Singapore Airlines flights avoid transit-visa traps; budget AirAsia/Scoot separate tickets do NOT.",
    destinationSlug: "bali-indonesia-tours-from-sri-lanka",
  },
  {
    id: "vietnam",
    country: "Vietnam",
    flag: "🇻🇳",
    region: "Asia",
    visaType: "e-Visa / Online",
    badgeLabel: "Official 90-Day e-Visa",
    processingTime: "3 – 5 working days",
    processingDaysMin: 3,
    processingDaysMax: 5,
    stayDuration: "Up to 90 days",
    maxStayDays: 90,
    approxFeeLkr: "LKR 7,800 (USD 25 Single) • LKR 15,500 (USD 50 Multiple)",
    tucanDeskFeeNote: "Official Vietnam Immigration portal fee (+ LKR 3,500 optional desk filing)",
    documentsRequired: [
      "Passport valid for 6+ months bio-page scan",
      "Portrait digital photo (no glasses, white background)",
      "Exact entry & exit airport port + first hotel address in Vietnam",
    ],
    tucanDeskNotes:
      "100% online approval PDF emailed before departure—watch out for separate-ticket Kuala Lumpur or Bangkok layovers on the way to Hanoi/Da Nang!",
    destinationSlug: "vietnam-tours-from-sri-lanka",
  },
  {
    id: "azerbaijan",
    country: "Azerbaijan (Baku)",
    flag: "🇦🇿",
    region: "Eurasia",
    visaType: "e-Visa / Online",
    badgeLabel: "Fast ASAN e-Visa (3 Days)",
    processingTime: "3 working days (Standard) / 3–5 hrs (Urgent)",
    processingDaysMin: 1,
    processingDaysMax: 3,
    stayDuration: "Up to 30 days",
    maxStayDays: 30,
    approxFeeLkr: "~LKR 9,500 (USD 25–30 Standard) • ~LKR 22,000 (Urgent)",
    tucanDeskFeeNote: "Official ASAN Visa fee; included in Baku group & private packages",
    documentsRequired: [
      "Passport valid at least 3 months beyond visa expiry",
      "Clear passport bio-page scan",
      "Confirmed Baku hotel address (provided in your tour voucher)",
    ],
    tucanDeskNotes:
      "Usually routed via Sharjah (Air Arabia) or Dubai (Flydubai)—ensure single-PNR through-ticketing so you don't need a separate UAE transit visa!",
    destinationSlug: "azerbaijan-turkey-tours-from-sri-lanka",
  },
  {
    id: "india",
    country: "India",
    flag: "🇮🇳",
    region: "Asia",
    visaType: "e-Visa / Online",
    badgeLabel: "Indian e-Tourist Visa",
    processingTime: "2 – 4 working days",
    processingDaysMin: 2,
    processingDaysMax: 4,
    stayDuration: "30 days Double Entry / 1 Year Multiple Entry",
    maxStayDays: 30,
    approxFeeLkr: "~LKR 3,200 – 8,000 (USD 10–25 SAARC/Seasonal e-TV rate)",
    tucanDeskFeeNote: "Concessional Indian e-Tourist Visa rate for Sri Lankan nationals",
    documentsRequired: [
      "Passport valid 6+ months bio-page scan with 2 blank pages",
      "Square 2x2 inch digital photo (white background)",
      "Indian hotel/reference details & parent/spouse details",
    ],
    tucanDeskNotes:
      "Fast online approval for Chennai shopping, Delhi/Agra Golden Triangle, Kashmir, and senior Dambadiva pilgrimages.",
    destinationSlug: "india-tours-from-sri-lanka",
  },
  {
    id: "japan",
    country: "Japan",
    flag: "🇯🇵",
    region: "Asia",
    visaType: "Embassy / VFS Visa",
    badgeLabel: "VFS Colombo Sticker Visa",
    processingTime: "6 – 10 working days via VFS Colombo",
    processingDaysMin: 6,
    processingDaysMax: 10,
    stayDuration: "15, 30, or 90 days",
    maxStayDays: 30,
    approxFeeLkr: "~LKR 6,800 Embassy Fee + ~LKR 5,500 VFS Colombo Service Fee",
    tucanDeskFeeNote: "Full Schedule of Stay (Taizai Yoteihyo) & cover letter prepared by Tucan",
    policyAlert2026:
      "Transit Trap Warning for Japan Flights: Avoid booking CMB → Hong Kong (HKG) → Tokyo unless flying Cathay Pacific (<12h) WITH an existing US/UK/Schengen/AU visa—otherwise Hong Kong requires a 4-week transit visa!",
    documentsRequired: [
      "Valid Sri Lankan passport + 45x35mm white-background matte photo",
      "Detailed daily Schedule of Stay (Japanese embassy format)",
      "6-month personal bank statements, tax/salary slips & employment letter",
      "Flight reservation & hotel confirmations",
    ],
    tucanDeskNotes:
      "Direct SriLankan Airlines CMB–NRT (Narita) or single-PNR Singapore/KL connections are the safest visa-free transit routes to Japan.",
  },
  {
    id: "turkey",
    country: "Turkey (Türkiye)",
    flag: "🇹🇷",
    region: "Eurasia",
    visaType: "Embassy / VFS Visa",
    badgeLabel: "Turkish Sticker Visa (or Conditional e-Visa)",
    processingTime: "10 – 15 working days (Instant e-Visa ONLY with US/UK/Schengen/IE visa)",
    processingDaysMin: 10,
    processingDaysMax: 15,
    stayDuration: "Up to 30 days",
    maxStayDays: 30,
    approxFeeLkr: "~LKR 19,500 (Conditional e-Visa USD 60) or ~LKR 58,000+ Sticker Visa",
    tucanDeskFeeNote: "Conditional e-Visa instant check if you hold a valid US/UK/Schengen/Ireland visa",
    documentsRequired: [
      "Passport valid 6+ months + biometric 50x60mm photos",
      "Valid US/UK/Schengen/Ireland visa (for instant online e-Visa) OR full bank/employment file for Colombo sticker submission",
      "Return flights, Istanbul/Cappadocia hotel vouchers & travel insurance",
    ],
    tucanDeskNotes:
      "Hold a valid Schengen, UK, or US visa? You skip the embassy completely and qualify for an instant 30-day Turkish e-Visa!",
    destinationSlug: "azerbaijan-turkey-tours-from-sri-lanka",
  },
  {
    id: "schengen-europe",
    country: "Europe (Schengen Zone)",
    flag: "🇪🇺",
    region: "Europe & UK",
    visaType: "Embassy / VFS Visa",
    badgeLabel: "VFS Colombo Type-C Sticker Visa",
    processingTime: "15 – 30 calendar days post-biometrics",
    processingDaysMin: 15,
    processingDaysMax: 30,
    stayDuration: "Up to 90 days in 180-day window",
    maxStayDays: 90,
    approxFeeLkr: "~LKR 34,500 (EUR 90) + ~LKR 9,800 VFS Service Fee",
    tucanDeskFeeNote: "Complete VFS Colombo dossier, EUR 30,000 insurance & itinerary by Tucan",
    documentsRequired: [
      "Passport valid 3+ months past return + previous visa copies",
      "6-month stamped bank statements, tax returns/BRC or employment leave letter",
      "Verifiable day-by-day itinerary, flight reservation & Schengen hotel vouchers",
      "Mandatory EUR 30,000 Schengen travel medical insurance",
    ],
    tucanDeskNotes:
      "Apply at the VFS Colombo desk of the Schengen country where you spend the most nights. Book appointments 6–8 weeks ahead during April/August peaks!",
    destinationSlug: "europe-uk-tours-from-sri-lanka",
  },
  {
    id: "uk",
    country: "United Kingdom",
    flag: "🇬🇧",
    region: "Europe & UK",
    visaType: "Embassy / VFS Visa",
    badgeLabel: "UK Standard Visitor Visa (VFS Colombo)",
    processingTime: "15 working days (5-day Priority option available)",
    processingDaysMin: 15,
    processingDaysMax: 21,
    stayDuration: "Up to 6 months multiple entry",
    maxStayDays: 180,
    approxFeeLkr: "~LKR 52,000 (GBP 127) + VFS Optional Services",
    tucanDeskFeeNote: "Supported jointly by our Colombo 03 & London HQ teams",
    documentsRequired: [
      "Online GOV.UK application & VFS Colombo biometric appointment",
      "6-month bank statements, salary slips / BRC, EPF/ETF & Sri Lankan property ties",
      "Detailed UK travel plan, hotel bookings or UK family/student sponsor letter",
    ],
    tucanDeskNotes:
      "Avoid transiting via Schengen airports (Frankfurt/Paris/Amsterdam) to London unless you hold an exempt visa—fly direct SriLankan CMB–LHR or via Dubai/Doha/Abu Dhabi!",
    destinationSlug: "europe-uk-tours-from-sri-lanka",
  },
  {
    id: "australia",
    country: "Australia",
    flag: "🇦🇺",
    region: "Americas & Oceania",
    visaType: "e-Visa / Online",
    badgeLabel: "Subclass 600 Online Visitor Visa (ImmiAccount)",
    processingTime: "14 – 28 calendar days (+ Colombo Biometrics)",
    processingDaysMin: 14,
    processingDaysMax: 28,
    stayDuration: "Up to 3 months per visit",
    maxStayDays: 90,
    approxFeeLkr: "~LKR 41,500 (AUD 195) + ~LKR 7,500 VFS Biometrics",
    tucanDeskFeeNote: "Digital ImmiAccount lodgement + VFS Colombo biometrics booking",
    documentsRequired: [
      "Full passport scan (all stamped pages) + national ID/family composition form",
      "6-month bank statements, FD/asset proof & employer/business ties to Sri Lanka",
      "Australian itinerary or VFR invitation from family in Melbourne/Sydney",
    ],
    tucanDeskNotes:
      "Once granted, your Australian visa ALSO unlocks 96-hour Visa-Free Transit (VFTF) in Singapore on the way to/from Melbourne or Sydney!",
  },
  {
    id: "nepal-cambodia",
    country: "Nepal & Cambodia",
    flag: "🇳🇵",
    region: "Asia",
    visaType: "Visa-Free / VoA",
    badgeLabel: "SAARC Gratis (Nepal) / VoA (Cambodia)",
    processingTime: "Instant on arrival (or 3-day Cambodia e-Visa)",
    processingDaysMin: 0,
    processingDaysMax: 3,
    stayDuration: "Up to 30 days",
    maxStayDays: 30,
    approxFeeLkr: "Nepal: Free (1st SAARC visit/yr) • Cambodia: ~LKR 9,500 (USD 30)",
    tucanDeskFeeNote: "Zero embassy visit; watch transit rules if routing via India or Bangkok",
    documentsRequired: [
      "Passport valid 6+ months + 2 passport-size photos",
      "Confirmed return flights & Kathmandu / Siem Reap hotel voucher",
      "Cambodia e-Arrival card (within 7 days) or Nepal online arrival slip",
    ],
    tucanDeskNotes:
      "Caution when flying CMB → Bangkok → Siem Reap/Kathmandu on separate tickets: post-Sep 15, 2026 you will need a Thai Transit e-Visa (LKR 9,600) if clearing Bangkok immigration!",
  },
];

export const transitHubs: TransitHubRule[] = [
  {
    id: "kul",
    code: "KUL",
    city: "Kuala Lumpur",
    country: "Malaysia",
    flag: "🇲🇾",
    airportsLabel: "KUL – Kuala Lumpur (KLIA T1 / KLIA2)",
    zone: "asean",
    airsideSingleTicketRisk: "safe",
    selfTransferRisk: "trap",
    transitVisaFeeLkr: "~LKR 11,500 – 15,500 (Malaysian e-Visa + MDAC)",
    airsideSummary:
      "SAFE on a single through-ticket (e.g., Malaysia Airlines / SriLankan interline) staying strictly airside within the same terminal with bags checked through.",
    selfTransferWarning:
      "BIA BOARDING-DENIAL TRAP: Separate AirAsia / Batik Air tickets or switching between KLIA Terminal 1 and KLIA2 requires clearing Malaysian Immigration to collect/re-check bags. Without a pre-approved Malaysian e-Visa + MDAC, AirAsia/airline staff at BIA will deny boarding!",
    exemptVisaHelps: false,
  },
  {
    id: "sin",
    code: "SIN",
    city: "Singapore",
    country: "Singapore",
    flag: "🇸🇬",
    airportsLabel: "SIN – Singapore Changi (T1–T4)",
    zone: "asean",
    airsideSingleTicketRisk: "safe",
    selfTransferRisk: "trap",
    transitVisaFeeLkr: "~LKR 14,500 – 19,500 (Singapore Form 14A e-Visa)",
    airsideSummary:
      "SAFE on a single full-service ticket (Singapore Airlines / SriLankan) where bags are checked through and you stay inside Changi's sterile airside transit zone (T1/T2/T3 Skytrain).",
    selfTransferWarning:
      "BUDGET LCC SELF-TRANSFER TRAP: Separate tickets on Scoot, Jetstar, or AirAsia (or Terminal 4 connections requiring baggage reclaim) force you through Singapore ICA Immigration—requiring a pre-approved Singapore Form 14A e-Visa!",
    exemptVisaHelps: true,
    exemptVisaNote:
      "96-Hour VFTF Exemption: Because you indicated holding a valid US, UK, Schengen, Australia, Canada, NZ, or Japan visa (valid ≥1 month) with an onward flight within 96 hours, you may qualify for Singapore's 96-Hour Visa-Free Transit Facility (subject to ICA officer discretion).",
  },
  {
    id: "bkk",
    code: "BKK / DMK",
    city: "Bangkok",
    country: "Thailand",
    flag: "🇹🇭",
    airportsLabel: "BKK / DMK – Bangkok (Suvarnabhumi / Don Mueang)",
    zone: "asean",
    airsideSingleTicketRisk: "conditional",
    selfTransferRisk: "trap",
    transitVisaFeeLkr: "LKR 9,600 (Thai Transit e-Visa) or LKR 12,000 (Tourist e-Visa)",
    airsideSummary:
      "CONDITIONAL: Single-PNR full-service airside transit at Suvarnabhumi (BKK) under 12 hours with bags checked to final destination does not cross Thai immigration. Verify carrier interline agreement!",
    selfTransferWarning:
      "CRITICAL POST-SEP 15, 2026 TRAP: Thailand removed Sri Lanka from its visa-free list on Sep 15, 2026! Self-transferring on Thai AirAsia, Nok Air, VietJet, or switching between Suvarnabhumi (BKK) and Don Mueang (DMK) requires entering Thailand—you WILL be denied boarding at BIA without a Thai e-Visa (thaievisa.go.th)!",
    exemptVisaHelps: false,
  },
  {
    id: "dxb",
    code: "DXB / AUH / SHJ",
    city: "Dubai / Abu Dhabi / Sharjah",
    country: "UAE",
    flag: "🇦🇪",
    airportsLabel: "DXB / AUH / SHJ – Dubai, Abu Dhabi or Sharjah",
    zone: "gulf",
    airsideSingleTicketRisk: "safe",
    selfTransferRisk: "trap",
    transitVisaFeeLkr: "~LKR 7,500 – 16,500 (48h/96h UAE Transit Visa) or LKR 28,500 (30-Day e-Visa)",
    airsideSummary:
      "SAFE on a single Emirates, Etihad, or single-PNR Flydubai/Air Arabia ticket with airside connection under 24 hours and through-checked baggage.",
    selfTransferWarning:
      "UAE SELF-TRANSFER / TERMINAL TRAP: Separate tickets (e.g., SriLankan to DXB Terminal 1/3 + Wizz Air / Flydubai from DXB Terminal 2 or Sharjah SHJ) require clearing UAE Immigration—you must pre-arrange a 48h/96h UAE Transit Visa or 30-day e-Visa before leaving Colombo!",
    exemptVisaHelps: false,
  },
  {
    id: "doh",
    code: "DOH / MCT / BAH",
    city: "Doha / Muscat / Bahrain",
    country: "Qatar / Oman / Bahrain",
    flag: "🇶🇦",
    airportsLabel: "DOH / MCT / BAH – Doha, Muscat or Bahrain",
    zone: "gulf",
    airsideSingleTicketRisk: "safe",
    selfTransferRisk: "conditional",
    transitVisaFeeLkr: "Free Airside (<24h Single PNR) • ~LKR 9,000+ if exiting landside",
    airsideSummary:
      "SAFE & RECOMMENDED: Single-ticket Qatar Airways (DOH), Oman Air (MCT), or Gulf Air (BAH) connections under 24 hours stay smoothly inside the international transit concourse with zero transit visa needed—ideal for UK, Europe & US flights!",
    selfTransferWarning:
      "SEPARATE TICKET WARNING: If booked on two unrelated tickets without baggage interline at Doha, Muscat, or Bahrain, check-in staff at BIA may refuse boarding unless you hold destination/transit entry clearance.",
    exemptVisaHelps: false,
  },
  {
    id: "ind",
    code: "BOM / DEL / MAA",
    city: "Mumbai / Delhi / Chennai",
    country: "India",
    flag: "🇮🇳",
    airportsLabel: "BOM / DEL / MAA / BLR – India Hubs",
    zone: "south-asia",
    airsideSingleTicketRisk: "conditional",
    selfTransferRisk: "trap",
    transitVisaFeeLkr: "~LKR 3,200 – 8,000 (Indian e-Tourist / Transit Visa)",
    airsideSummary:
      "CONDITIONAL (<24h Same-Terminal Single PNR): Air India or SriLankan single-ticket airside transfers within the same international terminal (<24 hours) do not require a transit visa.",
    selfTransferWarning:
      "INDIAN LCC & TERMINAL TRAP: Separate IndiGo / Air India Express tickets, layovers over 24 hours, or switching between separated domestic/international terminals at Mumbai (T1↔T2) or Delhi (T1/T2↔T3) require clearing Indian Immigration—apply for an inexpensive Indian e-Visa (~LKR 3,200–8,000) 4 days prior!",
    exemptVisaHelps: false,
  },
  {
    id: "hkg",
    code: "HKG",
    city: "Hong Kong",
    country: "Hong Kong SAR",
    flag: "🇭🇰",
    airportsLabel: "HKG – Hong Kong International",
    zone: "east-asia",
    airsideSingleTicketRisk: "trap",
    selfTransferRisk: "trap",
    transitVisaFeeLkr: "~LKR 9,500 – 14,000 (HK ImmD Form ID 1003A • ~3–4 Weeks!)",
    airsideSummary:
      "SEVERE BIA BOARDING TRAP: Under Hong Kong ImmD rules, Sri Lankan passport holders REQUIRE a pre-approved Hong Kong Transit Visa EVEN FOR DIRECT AIRSIDE TRANSIT without leaving the gate area (unless meeting the strict Cathay Pacific exemption)!",
    selfTransferWarning:
      "MANDATORY HK TRANSIT VISA: Separate tickets or non-Cathay connections through Hong Kong require a pre-approved Hong Kong Transit Visa (takes up to 3–4 weeks). Do NOT book HKG layovers to Japan/Korea/Canada without checking this rule!",
    exemptVisaHelps: true,
    exemptVisaNote:
      "Cathay Pacific TWOV Exception: Since you hold a valid US/UK/Schengen/AU/CA/JP visa, you ONLY avoid the HK transit visa if BOTH arriving and departing flights are operated by Cathay Pacific (CX) on a single ticket with transit under 12 hours!",
  },
  {
    id: "lhr",
    code: "LHR / LGW",
    city: "London",
    country: "United Kingdom",
    flag: "🇬🇧",
    airportsLabel: "LHR / LGW – London Heathrow or Gatwick",
    zone: "uk",
    airsideSingleTicketRisk: "trap",
    selfTransferRisk: "trap",
    transitVisaFeeLkr: "~LKR 16,500 (GBP 39 Airside DATV) • ~LKR 29,000 (GBP 69 Landside Transit)",
    airsideSummary:
      "SEVERE TRAP — UK DIRECT AIRSIDE TRANSIT VISA (DATV): Sri Lankan citizens MUST hold a UK DATV just to change planes airside at Heathrow/Gatwick (e.g., CMB → LHR → USA/Canada/Caribbean) unless holding a qualifying exempt visa!",
    selfTransferWarning:
      "AIRPORT CHANGE / SELF-TRANSFER TRAP: Switching between London Heathrow (LHR) and Gatwick/Stansted, or collecting bags on separate tickets, requires passing UK Border Force with a full UK Visitor in Transit Visa (~LKR 29,000, 3 weeks via VFS Colombo)!",
    exemptVisaHelps: true,
    exemptVisaNote:
      "UK Transit Exemption Check: Holding a valid USA, Canada, Australia, or New Zealand visa (or EEA common-format residence permit) generally exempts Sri Lankan passports from a UK Airside DATV (note: a regular tourist Schengen C-visa alone does NOT exempt you in the UK!).",
  },
  {
    id: "schengen",
    code: "FRA / CDG / AMS",
    city: "Frankfurt / Paris / Amsterdam",
    country: "Schengen Area",
    flag: "🇪🇺",
    airportsLabel: "FRA / CDG / AMS / MUC – Schengen Hubs",
    zone: "schengen",
    airsideSingleTicketRisk: "trap",
    selfTransferRisk: "trap",
    transitVisaFeeLkr: "~LKR 34,500 (EUR 90 Schengen ATV / Type-C) + VFS Fee",
    airsideSummary:
      "SEVERE TRAP — SCHENGEN AIRPORT TRANSIT VISA (ATV): Sri Lanka is on EU Annex IV—transiting even a SINGLE Schengen airport airside (e.g., CMB → Frankfurt → London or Toronto) requires a pre-approved Schengen ATV unless you hold an exempt visa!",
    selfTransferWarning:
      "DOUBLE-STOP & SELF-TRANSFER TRAP: Separate tickets OR touching TWO Schengen airports (e.g., CMB → Paris → Amsterdam → New York, or Frankfurt → Munich) means crossing into the domestic Schengen zone—requiring a FULL Type-C Schengen Sticker Visa!",
    exemptVisaHelps: true,
    exemptVisaNote:
      "Schengen ATV Exemption: Holding a valid visa or residence permit from a Schengen/EU state, USA, Canada, or Japan (or UK transit ONLY when valid EU/US/CA/JP visa is held—note: a UK Visitor Visa alone does NOT exempt Schengen ATV!).",
  },
  {
    id: "ist",
    code: "IST / SAW",
    city: "Istanbul",
    country: "Turkey",
    flag: "🇹🇷",
    airportsLabel: "IST / SAW – Istanbul Airport or Sabiha Gökçen",
    zone: "eurasia",
    airsideSingleTicketRisk: "safe",
    selfTransferRisk: "trap",
    transitVisaFeeLkr: "~LKR 19,500 (Conditional e-Visa) or ~LKR 58,000 (Sticker Visa)",
    airsideSummary:
      "SAFE on a single Turkish Airlines ticket staying inside Istanbul Airport (IST) international transit zone (<24h) with bags checked through to Europe/UK/Americas.",
    selfTransferWarning:
      "ISTANBUL AIRPORT SWITCH TRAP: Switching between Istanbul Airport (IST) and Sabiha Gökçen (SAW) (common on Pegasus + Turkish combos) or self-transferring requires entering Turkey—requiring a Turkish e-Visa (ONLY if you hold a valid US/UK/Schengen/Ireland visa) or a sticker visa!",
    exemptVisaHelps: true,
    exemptVisaNote:
      "Because you hold a valid US, UK, or Schengen visa, you can obtain an instant online Turkish e-Visa (~USD 60 / ~LKR 19,500) in 5 minutes if your layover exits the airport!",
  },
  {
    id: "chn",
    code: "CAN / PVG / PEK",
    city: "Guangzhou / Shanghai / Beijing",
    country: "China",
    flag: "🇨🇳",
    airportsLabel: "CAN / PVG / PEK / KMG – Mainland China Hubs",
    zone: "east-asia",
    airsideSingleTicketRisk: "conditional",
    selfTransferRisk: "trap",
    transitVisaFeeLkr: "Free 24h Single-Stop TWOV (Strict!) • ~LKR 14,500 Chinese G-Transit Visa",
    airsideSummary:
      "CONDITIONAL 24-HOUR TWOV: Single-ticket connections under 24 hours through ONE Mainland China airport (e.g., China Southern via Guangzhou CAN or China Eastern via Shanghai PVG) generally qualify for 24-hour Transit Without Visa—verify single-stop routing!",
    selfTransferWarning:
      "MULTI-STOP CHINA TRAP: Itineraries with TWO stops inside Mainland China (e.g., CMB → Kunming → Guangzhou → Tokyo) or separate tickets exceeding 24 hours often require a Chinese G-Transit Visa from the Chinese Embassy in Colombo 07 before departure!",
    exemptVisaHelps: false,
  },
];

export interface TransitCheckInput {
  destinationId: string;
  departureDate: string;
  returnDate: string;
  transitHubIds: string[];
  ticketType: "single-pnr" | "self-transfer";
  holdsExemptVisa: boolean;
}

export interface HubEvaluation {
  hub: TransitHubRule;
  severity: "safe" | "warning" | "danger";
  headline: string;
  detail: string;
  feeNote: string;
}

export interface TransitCheckResult {
  destination: VisaCountryInfo;
  overallRisk: "clear" | "caution" | "danger";
  overallBadge: string;
  overallSummary: string;
  daysUntilDeparture: number | null;
  tripLengthDays: number | null;
  timelineStatus: "safe" | "tight" | "urgent" | "neutral";
  timelineMessage: string;
  stayDurationWarning: string | null;
  hubEvaluations: HubEvaluation[];
  doubleSchengenWarning: string | null;
}

export function evaluateVisaAndTransitCheck(input: TransitCheckInput): TransitCheckResult {
  const destination =
    visaCountries.find((c) => c.id === input.destinationId) || visaCountries[0];

  // Calculate days until departure & trip length
  let daysUntilDeparture: number | null = null;
  let tripLengthDays: number | null = null;
  if (input.departureDate) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dep = new Date(`${input.departureDate}T00:00:00`);
    if (!Number.isNaN(dep.getTime())) {
      daysUntilDeparture = Math.round((dep.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    }
    if (input.returnDate) {
      const ret = new Date(`${input.returnDate}T00:00:00`);
      if (!Number.isNaN(dep.getTime()) && !Number.isNaN(ret.getTime()) && ret >= dep) {
        tripLengthDays =
          Math.round((ret.getTime() - dep.getTime()) / (1000 * 60 * 60 * 24)) + 1;
      }
    }
  }

  let timelineStatus: TransitCheckResult["timelineStatus"] = "neutral";
  let timelineMessage = `Standard Colombo turnaround: ${destination.processingTime}.`;

  if (daysUntilDeparture !== null) {
    // Convert working days max roughly to calendar buffer (+30%)
    const calendarMin = Math.ceil(destination.processingDaysMin * 1.3);
    const calendarSafe = Math.ceil(destination.processingDaysMax * 1.4) + 2;

    if (daysUntilDeparture < 0) {
      timelineStatus = "urgent";
      timelineMessage = "Selected departure date is in the past—pick an upcoming CMB flight date.";
    } else if (destination.processingDaysMax === 0) {
      timelineStatus = "safe";
      timelineMessage = `Departing in ${daysUntilDeparture} day(s): Instant Visa on Arrival—just submit your mandatory online arrival declaration before flying!`;
    } else if (daysUntilDeparture < calendarMin) {
      timelineStatus = "urgent";
      timelineMessage = `URGENT CUTOFF: Only ${daysUntilDeparture} day(s) until CMB departure, while ${destination.country} normally needs ${destination.processingTime} in Colombo! Contact our Visa Desk immediately before paying for non-refundable flights.`;
    } else if (daysUntilDeparture < calendarSafe) {
      timelineStatus = "tight";
      timelineMessage = `TIGHT WINDOW: ${daysUntilDeparture} day(s) until departure (${destination.processingTime}). Submit complete documents today to avoid last-minute airline check-in delays.`;
    } else {
      timelineStatus = "safe";
      timelineMessage = `COMFORTABLE TIMELINE: ${daysUntilDeparture} days until departure—plenty of buffer for ${destination.country}'s ${destination.processingTime}.`;
    }
  }

  const stayDurationWarning =
    tripLengthDays !== null && tripLengthDays > destination.maxStayDays
      ? `Your selected dates span ${tripLengthDays} days, which exceeds the standard ${destination.maxStayDays}-day stay limit on a standard ${destination.country} tourist entry!`
      : null;

  const selectedHubs = input.transitHubIds
    .map((id) => transitHubs.find((h) => h.id === id))
    .filter((h): h is TransitHubRule => Boolean(h));

  // Detect Schengen Destination + Schengen Transit or Multi-Schengen Transit
  let doubleSchengenWarning: string | null = null;
  if (
    selectedHubs.some((h) => h.id === "schengen") &&
    destination.id === "schengen-europe"
  ) {
    doubleSchengenWarning =
      "Note: Since your final destination is inside the Schengen Zone, you will clear Schengen passport control at your FIRST European port of entry using your main Type-C Schengen Visa (no separate ATV needed).";
  }

  const hubEvaluations: HubEvaluation[] = selectedHubs.map((hub) => {
    // If transiting the exact same country as destination (e.g. BKK transit to Thailand, DXB to UAE, KUL to Malaysia)
    if (
      (hub.id === "bkk" && destination.id === "thailand") ||
      (hub.id === "kul" && destination.id === "malaysia") ||
      (hub.id === "sin" && destination.id === "singapore") ||
      (hub.id === "dxb" && destination.id === "dubai-uae") ||
      (hub.id === "ind" && destination.id === "india") ||
      (hub.id === "lhr" && destination.id === "uk") ||
      (hub.id === "ist" && destination.id === "turkey")
    ) {
      return {
        hub,
        severity: "safe",
        headline: `${hub.code} (${hub.city}) — Covered by Your Main ${destination.country} Entry Visa`,
        detail: `Because ${hub.country} is also your final destination, your main ${destination.badgeLabel} covers entry and domestic transfers here.`,
        feeNote: "No extra transit fee beyond destination visa",
      };
    }

    if (hub.id === "schengen" && destination.id === "schengen-europe") {
      return {
        hub,
        severity: "safe",
        headline: `${hub.code} — First Port of Entry into Schengen Zone`,
        detail:
          "Covered by your main Schengen Type-C Visitor Visa—ensure your VFS application lists this port as first entry while applying to your main-stay country.",
        feeNote: "Covered by Schengen Type-C Visa",
      };
    }

    if (input.ticketType === "self-transfer") {
      if (hub.exemptVisaHelps && input.holdsExemptVisa) {
        return {
          hub,
          severity: hub.id === "hkg" || hub.id === "lhr" ? "danger" : "warning",
          headline: `${hub.code} (${hub.city}) — Self-Transfer Check With Exempt Visa`,
          detail: `${hub.selfTransferWarning} ${hub.exemptVisaNote ?? ""}`,
          feeNote: hub.transitVisaFeeLkr,
        };
      }
      return {
        hub,
        severity: hub.selfTransferRisk === "trap" ? "danger" : "warning",
        headline: `${hub.code} (${hub.city}) — ${
          hub.selfTransferRisk === "trap"
            ? "HIGH BIA BOARDING-DENIAL TRAP (Self-Transfer!)"
            : "Conditional Self-Transfer Warning"
        }`,
        detail: hub.selfTransferWarning,
        feeNote: hub.transitVisaFeeLkr,
      };
    }

    // Single Through-Ticket (single-pnr)
    if (hub.airsideSingleTicketRisk === "trap") {
      if (hub.exemptVisaHelps && input.holdsExemptVisa) {
        return {
          hub,
          severity: "warning",
          headline: `${hub.code} (${hub.city}) — Exempt Visa Conditional Clearance`,
          detail: `${hub.exemptVisaNote ?? hub.airsideSummary}`,
          feeNote: "Verify exact visa exemption category before ticketing",
        };
      }
      return {
        hub,
        severity: "danger",
        headline: `${hub.code} (${hub.city}) — MANDATORY AIRSIDE TRANSIT VISA TRAP!`,
        detail: hub.airsideSummary,
        feeNote: hub.transitVisaFeeLkr,
      };
    }

    if (hub.airsideSingleTicketRisk === "conditional") {
      return {
        hub,
        severity: "warning",
        headline: `${hub.code} (${hub.city}) — Conditional Single-PNR Airside Rule`,
        detail: hub.airsideSummary,
        feeNote: hub.transitVisaFeeLkr,
      };
    }

    return {
      hub,
      severity: "safe",
      headline: `${hub.code} (${hub.city}) — Visa-Free Airside Transit (Single PNR)`,
      detail: hub.airsideSummary,
      feeNote: "LKR 0 (No Transit Visa Required on Single Ticket)",
    };
  });

  const hasDangerHub = hubEvaluations.some((h) => h.severity === "danger");
  const hasWarningHub = hubEvaluations.some((h) => h.severity === "warning");

  let overallRisk: TransitCheckResult["overallRisk"] = "clear";
  let overallBadge = "CLEAR ROUTE • NO TRANSIT TRAP DETECTED";
  let overallSummary =
    selectedHubs.length === 0
      ? `Direct flight from Colombo (CMB) to ${destination.country} eliminates all third-country transit-visa traps! Just complete your ${destination.badgeLabel}.`
      : `Your single-ticket layover route looks safe for Sri Lankan passport holders once your ${destination.country} entry requirements are ready.`;

  if (hasDangerHub || timelineStatus === "urgent") {
    overallRisk = "danger";
    overallBadge = hasDangerHub
      ? "BIA BOARDING-DENIAL TRAP DETECTED!"
      : "URGENT VISA PROCESSING DEADLINE!";
    overallSummary = hasDangerHub
      ? "Warning: One or more of your selected transit hubs or ticket types can trigger immediate denied boarding at Bandaranaike International Airport (BIA) without an additional transit/entry visa!"
      : timelineMessage;
  } else if (hasWarningHub || timelineStatus === "tight" || stayDurationWarning || destination.policyAlert2026) {
    overallRisk = "caution";
    overallBadge = "ACTION REQUIRED • VERIFY VISA & TRANSIT CONDITIONS";
    overallSummary =
      destination.policyAlert2026 ||
      "Review the conditional airside/processing checkpoints below carefully before locking non-refundable tickets.";
  }

  return {
    destination,
    overallRisk,
    overallBadge,
    overallSummary,
    daysUntilDeparture,
    tripLengthDays,
    timelineStatus,
    timelineMessage,
    stayDurationWarning,
    hubEvaluations,
    doubleSchengenWarning,
  };
}
