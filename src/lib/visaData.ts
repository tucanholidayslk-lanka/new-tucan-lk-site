export interface VisaCountryInfo {
  id: string;
  country: string;
  flag: string;
  region: "Asia" | "Middle East" | "Indian Ocean" | "Eurasia" | "Europe & UK";
  visaType: "Visa-Free / VoA" | "e-Visa / Online" | "Embassy / VFS Visa";
  badgeLabel: string;
  processingTime: string;
  stayDuration: string;
  approxFeeLkr: string;
  documentsRequired: string[];
  tucanDeskNotes: string;
  destinationSlug?: string;
}

export const visaCountries: VisaCountryInfo[] = [
  {
    id: "maldives",
    country: "Maldives",
    flag: "🇲🇻",
    region: "Indian Ocean",
    visaType: "Visa-Free / VoA",
    badgeLabel: "Free 30-Day Visa on Arrival",
    processingTime: "Instant on arrival at Malé (MLE)",
    stayDuration: "Up to 30 days",
    approxFeeLkr: "Free (LKR 0)",
    documentsRequired: [
      "Sri Lankan passport valid for at least 1 month beyond departure",
      "Confirmed return flight ticket & hotel/resort voucher",
      "Free IMUGA Traveller Declaration submitted online within 96 hours before arrival",
    ],
    tucanDeskNotes:
      "Fastest international getaway from Colombo (75 mins). Our team generates your resort voucher & IMUGA checklist automatically.",
    destinationSlug: "maldives-holidays-from-sri-lanka",
  },
  {
    id: "bali-indonesia",
    country: "Indonesia (Bali)",
    flag: "🇮🇩",
    region: "Asia",
    visaType: "Visa-Free / VoA",
    badgeLabel: "30-Day Visa on Arrival / e-VOA",
    processingTime: "Instant at DPS Airport (or 24 hrs via e-VOA)",
    stayDuration: "30 days (extendable once)",
    approxFeeLkr: "~LKR 10,500 (IDR 500,000)",
    documentsRequired: [
      "Passport valid for 6+ months from arrival",
      "Confirmed return air ticket & accommodation booking",
      "Bali Provincial Tourism Levy (IDR 150,000) & Customs e-CD",
    ],
    tucanDeskNotes:
      "We pre-issue your e-VOA and Bali customs QR code before you fly from CMB so you breeze past airport queues.",
    destinationSlug: "bali-indonesia-tours-from-sri-lanka",
  },
  {
    id: "dubai-uae",
    country: "Dubai & UAE",
    flag: "🇦🇪",
    region: "Middle East",
    visaType: "e-Visa / Online",
    badgeLabel: "30-Day / 60-Day Sponsored e-Visa",
    processingTime: "3 – 4 working days",
    stayDuration: "30 days or 60 days single/multi-entry",
    approxFeeLkr: "~LKR 28,500 – 34,000 (Included in Dubai packages)",
    documentsRequired: [
      "Clear colour scan of passport bio page (6+ months validity)",
      "White-background digital passport photograph",
      "Confirmed return flight & hotel reservation (arranged by Tucan Holidays)",
    ],
    tucanDeskNotes:
      "Zero embassy visit required. Tucan Holidays sponsors your UAE tourist visa directly as part of your Dubai package.",
    destinationSlug: "dubai-uae-tours-from-sri-lanka",
  },
  {
    id: "singapore",
    country: "Singapore",
    flag: "🇸🇬",
    region: "Asia",
    visaType: "e-Visa / Online",
    badgeLabel: "Authorized e-Visa (Form 14A)",
    processingTime: "3 – 5 working days",
    stayDuration: "Up to 30 days per entry",
    approxFeeLkr: "~LKR 14,500 – 19,500",
    documentsRequired: [
      "Passport valid for 6+ months + completed Form 14A",
      "Recent matte/digital passport photo (35x45mm white background)",
      "3-month personal bank statement & employment/business letter",
      "Confirmed return air tickets & hotel reservation",
    ],
    tucanDeskNotes:
      "We coordinate Form 14A, authorized submission, and twin-centre Malaysia-Singapore paperwork cleanly.",
    destinationSlug: "singapore-tours-from-sri-lanka",
  },
  {
    id: "vietnam",
    country: "Vietnam",
    flag: "🇻🇳",
    region: "Asia",
    visaType: "e-Visa / Online",
    badgeLabel: "Official 90-Day e-Visa",
    processingTime: "3 – 5 working days",
    stayDuration: "Up to 90 days (single or multiple entry)",
    approxFeeLkr: "~LKR 12,000 – 15,000 (incl. service fee)",
    documentsRequired: [
      "Passport valid for 6+ months bio-page scan",
      "Portrait digital photo (no glasses, white background)",
      "Entry & exit airport details + hotel address in Vietnam",
    ],
    tucanDeskNotes:
      "100% online approval PDF emailed before departure—ideal for Hanoi, Ha Long Bay & Da Nang packages.",
    destinationSlug: "vietnam-tours-from-sri-lanka",
  },
  {
    id: "azerbaijan",
    country: "Azerbaijan (Baku)",
    flag: "🇦🇿",
    region: "Eurasia",
    visaType: "e-Visa / Online",
    badgeLabel: "Fast ASAN e-Visa (3 Days)",
    processingTime: "3 working days (Standard) / 3 hrs (Urgent)",
    stayDuration: "Up to 30 days",
    approxFeeLkr: "~LKR 10,500 – 13,500",
    documentsRequired: [
      "Passport valid at least 3 months beyond visa expiry",
      "Clear passport bio-page scan",
      "Confirmed Baku hotel address (provided in your tour voucher)",
    ],
    tucanDeskNotes:
      "One of the easiest 'European-vibe' destinations for Sri Lankan passport holders—zero bank statements or embassy interviews needed.",
    destinationSlug: "azerbaijan-turkey-tours-from-sri-lanka",
  },
  {
    id: "thailand",
    country: "Thailand",
    flag: "🇹🇭",
    region: "Asia",
    visaType: "e-Visa / Online",
    badgeLabel: "Tourist Visa / ETA Facilitation",
    processingTime: "3 – 5 working days",
    stayDuration: "Up to 60 days",
    approxFeeLkr: "Varies by current bilateral ETA/e-Visa policy",
    documentsRequired: [
      "Passport valid 6+ months with 2 blank pages",
      "Confirmed return CMB–BKK flight & hotel voucher",
      "Bank statement (minimum balance proof) if applicable under latest DTV/e-Visa rules",
    ],
    tucanDeskNotes:
      "Our Colombo desk stays updated daily on Thailand's ETA/visa-exemption updates for Sri Lankan passports and files all paperwork.",
    destinationSlug: "thailand-tours-from-sri-lanka",
  },
  {
    id: "malaysia",
    country: "Malaysia",
    flag: "🇲🇾",
    region: "Asia",
    visaType: "e-Visa / Online",
    badgeLabel: "MDAC & e-Visa Support",
    processingTime: "2 – 4 working days",
    stayDuration: "Up to 30 days",
    approxFeeLkr: "~LKR 9,500 – 14,500 (if e-Visa applies)",
    documentsRequired: [
      "Passport valid 6+ months",
      "Malaysia Digital Arrival Card (MDAC) completed within 3 days prior to arrival",
      "Confirmed return tickets, hotel booking & sufficient funds proof",
    ],
    tucanDeskNotes:
      "We verify current entry status for your passport category and submit your MDAC & e-Visa together with your KL/Genting package.",
    destinationSlug: "malaysia-tours-from-sri-lanka",
  },
  {
    id: "india",
    country: "India",
    flag: "🇮🇳",
    region: "Asia",
    visaType: "e-Visa / Online",
    badgeLabel: "Indian e-Tourist Visa",
    processingTime: "48 – 72 hours",
    stayDuration: "30 days / 1 year multiple-entry options",
    approxFeeLkr: "~LKR 9,000 – 13,500",
    documentsRequired: [
      "Passport valid 6+ months bio-page scan",
      "Square digital photo (white background)",
      "Hotel details & parent/spouse details for online form",
    ],
    tucanDeskNotes:
      "Handled smoothly for Golden Triangle, Kashmir, shopping trips, and senior Dambadiva pilgrimage groups.",
    destinationSlug: "india-tours-from-sri-lanka",
  },
  {
    id: "schengen-europe",
    country: "Europe (Schengen)",
    flag: "🇪🇺",
    region: "Europe & UK",
    visaType: "Embassy / VFS Visa",
    badgeLabel: "VFS Colombo Sticker Visa Assistance",
    processingTime: "15 – 30 calendar days post-biometrics",
    stayDuration: "Up to 90 days in 180-day window",
    approxFeeLkr: "~LKR 34,000 (EUR 90) + VFS service fee",
    documentsRequired: [
      "Passport valid 3+ months past return + previous travel history",
      "6-month stamped bank statements, tax/BRC or employment leave letter",
      "Verifiable day-by-day itinerary, flight reservation & Schengen-compliant hotel vouchers",
      "EUR 30,000 Schengen travel medical insurance",
    ],
    tucanDeskNotes:
      "We build your complete VFS Global Colombo submission pack—including verified hotel bookings, day-by-day route plans, cover letter, and travel insurance.",
    destinationSlug: "europe-uk-tours-from-sri-lanka",
  },
  {
    id: "uk",
    country: "United Kingdom",
    flag: "🇬🇧",
    region: "Europe & UK",
    visaType: "Embassy / VFS Visa",
    badgeLabel: "UK Standard Visitor Visa Desk",
    processingTime: "15 working days (5-day priority option)",
    stayDuration: "6 months multiple entry",
    approxFeeLkr: "~LKR 48,000 (GBP 115) + VFS fee",
    documentsRequired: [
      "Online GOV.UK application & VFS Colombo biometric appointment",
      "6-month bank statements, salary slips / business registration & property ties",
      "Detailed travel itinerary, hotel bookings & UK VFR host invitation (if visiting family)",
    ],
    tucanDeskNotes:
      "Backed by our London HQ! Ideal for holidaymakers and parents visiting students/family in the UK.",
    destinationSlug: "europe-uk-tours-from-sri-lanka",
  },
  {
    id: "nepal-cambodia",
    country: "Nepal & Cambodia",
    flag: "🇳🇵",
    region: "Asia",
    visaType: "Visa-Free / VoA",
    badgeLabel: "SAARC Gratis / Visa on Arrival",
    processingTime: "Instant on arrival (Kathmandu / Siem Reap)",
    stayDuration: "Up to 30 days",
    approxFeeLkr: "Nepal: Free (1st visit/yr SAARC) • Cambodia: USD 30 (~LKR 9,500)",
    documentsRequired: [
      "Passport valid 6+ months + 2 passport photos",
      "Confirmed return flights & hotel booking",
      "Online e-Arrival / e-Visa option available for faster queues",
    ],
    tucanDeskNotes:
      "SAARC citizens receive one free Nepal tourist visa per calendar year—making Kathmandu & Pokhara ultra-budget-friendly!",
  },
];
