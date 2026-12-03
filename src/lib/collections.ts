import type { TravelStyleSlug } from "./packages";

export interface FixedDepartureRow {
  month: string;
  departureDate: string;
  tourName: string;
  packageSlug: string;
  duration: string;
  priceLkr: string;
  tourLeader: string;
  status: "Available" | "Filling Fast" | "Last 4 Seats";
}

export interface CollectionPageData {
  slug: TravelStyleSlug;
  title: string;
  metaTitle: string;
  badge: string;
  tagline: string;
  description: string;
  heroImage: string;
  keyBenefits: { icon: string; title: string; detail: string }[];
  faqs: { question: string; answer: string }[];
}

export const fixedDepartureCalendar: FixedDepartureRow[] = [
  {
    month: "December 2026",
    departureDate: "19 Dec 2026",
    tourName: "Bangkok & Pattaya 5-Day Shopping & Family Escape",
    packageSlug: "bangkok-pattaya-5-day-shopping-escape",
    duration: "5D / 4N",
    priceLkr: "LKR 249,000",
    tourLeader: "Sri Lankan Tour Manager",
    status: "Filling Fast",
  },
  {
    month: "December 2026",
    departureDate: "22 Dec 2026",
    tourName: "Singapore & Malaysia 7-Day Twin-Centre Explorer",
    packageSlug: "singapore-malaysia-7-day-twin-centre",
    duration: "7D / 6N",
    priceLkr: "LKR 359,000",
    tourLeader: "Sri Lankan Tour Manager",
    status: "Last 4 Seats",
  },
  {
    month: "February 2027",
    departureDate: "12 Feb 2027",
    tourName: "Dambadiva Sacred Buddhist Pilgrimage 8-Day Circuit",
    packageSlug: "dambadiva-buddhist-pilgrimage-8-day-sacred-circuit",
    duration: "8D / 7N",
    priceLkr: "LKR 195,000",
    tourLeader: "Sinhala Dharma Guide",
    status: "Available",
  },
  {
    month: "April 2027 (Avurudu)",
    departureDate: "10 Apr 2027",
    tourName: "Kuala Lumpur & Genting Highlands 4-Night Family Getaway",
    packageSlug: "kuala-lumpur-genting-4-night-family-getaway",
    duration: "5D / 4N",
    priceLkr: "LKR 195,000",
    tourLeader: "Sri Lankan Tour Manager",
    status: "Filling Fast",
  },
  {
    month: "April 2027 (Avurudu)",
    departureDate: "11 Apr 2027",
    tourName: "Vietnam 7-Day Explorer: Hanoi, Ha Long Bay & Da Nang",
    packageSlug: "vietnam-hanoi-halong-danang-7-day-explorer",
    duration: "7D / 6N",
    priceLkr: "LKR 325,000",
    tourLeader: "Sri Lankan Tour Manager",
    status: "Available",
  },
  {
    month: "April 2027 (Avurudu)",
    departureDate: "13 Apr 2027",
    tourName: "Baku & Shahdag 6-Day Eurasian Discovery",
    packageSlug: "baku-azerbaijan-6-day-eurasian-discovery",
    duration: "6D / 5N",
    priceLkr: "LKR 365,000",
    tourLeader: "Sri Lankan Tour Manager",
    status: "Available",
  },
  {
    month: "August 2027 (School Break)",
    departureDate: "06 Aug 2027",
    tourName: "London, Paris & Swiss Alps 10-Day Europe Grand Tour",
    packageSlug: "london-paris-swiss-10-day-europe-grand-tour",
    duration: "10D / 9N",
    priceLkr: "LKR 685,000",
    tourLeader: "Colombo & London Escorts",
    status: "Available",
  },
];

export const collections: CollectionPageData[] = [
  {
    slug: "fixed-departure-group-tours",
    title: "Fixed-Departure Escorted Group Tours from Sri Lanka (2026 / 2027)",
    metaTitle: "Group Tours from Sri Lanka 2026 / 2027 | Sri Lankan Tour Leaders | Tucan Holidays",
    badge: "Escorted Group Departures",
    tagline:
      "Travel from Colombo (CMB) with a dedicated Sri Lankan Tour Manager, guaranteed LKR all-in rates, and friendly fellow travellers.",
    description:
      "Ideal for families, solo travellers, and senior parents who want complete peace of mind from check-in at Bandaranaike International Airport until landing back home. Every group departure includes return CMB airfare, 4★ hotels, breakfast, core tours, and full visa coordination.",
    heroImage:
      "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1600&auto=format&fit=crop",
    keyBenefits: [
      {
        icon: "🧑‍✈️",
        title: "Sri Lankan Tour Manager",
        detail: "Escorted from Colombo (CMB) to assist at immigration, hotels, and sightseeing.",
      },
      {
        icon: "💱",
        title: "Transparent All-In LKR Pricing",
        detail: "Taxes, airline fuel surcharges, transfers, and key tickets bundled upfront.",
      },
      {
        icon: "🗓️",
        title: "April Avurudu & Dec School Breaks",
        detail: "Departures timed around Sri Lankan long weekends and school holidays.",
      },
    ],
    faqs: [
      {
        question: "What happens if I travel solo on a fixed-departure group tour?",
        answer:
          "Solo travellers are warmly welcomed! You can either opt for a private single room supplement or request twin-sharing pairing where available.",
      },
    ],
  },
  {
    slug: "tailor-made-private-holidays",
    title: "Tailor-Made Private Holidays from Colombo",
    metaTitle: "Tailor-Made Private Outbound Holidays from Sri Lanka | Tucan Holidays",
    badge: "Bespoke Multi-Centre Journeys",
    tagline:
      "Your dates, your preferred airline from CMB, private chauffeur-guides, and handcrafted London & Colombo supplier rates.",
    description:
      "Skip the rigid group bus. Whether you want a private Bali rainforest pool villa, a bespoke Dubai + Maldives twin-centre, or a multi-city UK & Europe rail holiday visiting family, our Colombo and London travel designers build every detail around your schedule and LKR budget.",
    heroImage:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1600&auto=format&fit=crop",
    keyBenefits: [
      {
        icon: "🚗",
        title: "100% Private Transfers & Pace",
        detail: "Your own AC vehicle, flexible morning starts, and handpicked boutique hotels.",
      },
      {
        icon: "🌍",
        title: "London & Colombo Network",
        detail: "Access exclusive UK wholesale hotel & resort contracts unavailable locally.",
      },
      {
        icon: "🛂",
        title: "Dedicated Visa Desk",
        detail: "Complete visa dossiers prepared for UAE, Singapore, Vietnam, UK & Schengen.",
      },
    ],
    faqs: [
      {
        question: "Is a tailor-made private trip much more expensive than a group tour?",
        answer:
          "For families of 4+ or couples travelling off-peak, private itineraries often cost nearly the same per person—with far more freedom!",
      },
    ],
  },
  {
    slug: "overseas-honeymoon-packages",
    title: "Overseas Honeymoon Packages from Sri Lanka",
    metaTitle: "Best Overseas Honeymoon Packages from Colombo Sri Lanka | Tucan Holidays",
    badge: "Honeymoon & Couples Collection",
    tagline:
      "Overwater Maldives villas, Ubud private pool retreats, Dubai desert luxury & Eurasian escapes crafted for Sri Lankan newlyweds.",
    description:
      "Celebrate your new chapter with zero wedding-planning exhaustion. We arrange Visa-on-Arrival honeymoons (Maldives in 75 minutes, Bali pool villas) plus romantic Dubai, Vietnam, and Baku escapes—complete with complimentary bed decorations, floating breakfasts, and candlelit dinners.",
    heroImage:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1600&auto=format&fit=crop",
    keyBenefits: [
      {
        icon: "💐",
        title: "Verified Honeymoon Perks",
        detail: "Complimentary floral bed turns, honeymoon cakes, and resort room upgrades.",
      },
      {
        icon: "🏝️",
        title: "Zero-Stress Visa Escapes",
        detail: "Maldives free VoA and Bali e-VOA mean you can book right after your wedding.",
      },
      {
        icon: "🥂",
        title: "All-Inclusive Transparency",
        detail: "Speedboat/seaplane transfers, Green Tax, and dining clearly quoted in LKR.",
      },
    ],
    faqs: [
      {
        question: "What documents are needed for complimentary Maldives honeymoon perks?",
        answer:
          "Most resorts offer free honeymoon amenities (cake, wine/sparkling juice, bed decor) when you present a marriage certificate dated within 6 months of check-in.",
      },
    ],
  },
  {
    slug: "family-and-kids-holidays",
    title: "Family & Kids Outbound Holidays from Sri Lanka",
    metaTitle: "Family & Kids Holiday Packages Abroad from Sri Lanka | Tucan Holidays",
    badge: "Multi-Generational Family Favourites",
    tagline:
      "Universal Studios Sentosa, Genting SkyWorlds, Safari World Bangkok & Dubai theme parks designed for kids, parents & grandparents.",
    description:
      "Travelling with children and senior parents requires short flights from Colombo, connecting rooms, stroller-friendly paces, and familiar halal or vegetarian dining. Explore our top-rated family packages across Malaysia, Singapore, Thailand, Dubai, and India.",
    heroImage:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1600&auto=format&fit=crop",
    keyBenefits: [
      {
        icon: "🎢",
        title: "Theme Park Passes Bundled",
        detail: "Universal Studios, Safari World, Sunway Lagoon & IMG Worlds pre-ticketed.",
      },
      {
        icon: "✈️",
        title: "Direct 3.5-Hr Flights from CMB",
        detail: "Minimise jetlag with direct daytime flights to Singapore, KL, Bangkok & Dubai.",
      },
      {
        icon: "🍛",
        title: "Halal & Vegetarian Friendly",
        detail: "Hotels and itineraries vetted for family dietary needs and easy transit.",
      },
    ],
    faqs: [
      {
        question: "Do you offer child discounts and triple/connecting family rooms?",
        answer:
          "Yes—children under 12 sharing with parents receive reduced child-without-bed or child-with-bed LKR rates, and we prioritize connecting rooms.",
      },
    ],
  },
  {
    slug: "dambadiva-and-pilgrimage-tours",
    title: "Dambadiva & Sacred Pilgrimage Tours from Sri Lanka",
    metaTitle: "Dambadiva Pilgrimage Tour Packages from Sri Lanka | Tucan Holidays",
    badge: "Sacred Buddhist & Heritage Journeys",
    tagline:
      "Respectful, comfort-first Dambadiva circuits covering Bodh Gaya, Lumbini, Sarnath & Kushinagar with Sinhala Dharma guides.",
    description:
      "Honour the footsteps of the Buddha in comfort and serenity. Designed especially for Sri Lankan devotees and elderly parents, our Dambadiva packages include return flights from CMB, clean hotels, AC coaches, Sri Lankan-style meals, and caring tour assistants.",
    heroImage:
      "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=1600&auto=format&fit=crop",
    keyBenefits: [
      {
        icon: "☸️",
        title: "All Four Sacred Sites",
        detail: "Lumbini, Bodh Gaya, Sarnath & Kushinagar plus Rajgir, Nalanda & Savatthi.",
      },
      {
        icon: "🍲",
        title: "Clean Sri Lankan Menus",
        detail: "Freshly prepared Sri Lankan rice & curry, herbal teas, and bottled water.",
      },
      {
        icon: "🤝",
        title: "Senior-Care Pacing",
        detail: "Attentive Sinhala-speaking tour managers supporting elderly devotees throughout.",
      },
    ],
    faqs: [
      {
        question: "Can families book a private Dambadiva pilgrimage tour?",
        answer:
          "Yes! In addition to scheduled group departures, we arrange private family vehicles and guides for 4 to 20 pilgrims.",
      },
    ],
  },
  {
    slug: "corporate-mice-and-incentive-travel",
    title: "Corporate MICE, Dealer Incentives & Conferences from Colombo",
    metaTitle: "Corporate MICE & Incentive Tours from Sri Lanka | Tucan Holidays",
    badge: "Corporate & Group Incentives",
    tagline:
      "Annual dealer conventions, leadership retreats, Canton Fair business trips & team offsites in Bangkok, KL, Dubai, Baku & London.",
    description:
      "Backed by our dual UK & Sri Lanka operations, Tucan Holidays delivers seamless corporate group flights from CMB, gala dinner staging, conference AV halls, brand-themed team-building excursions, and consolidated GST/corporate invoicing.",
    heroImage:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop",
    keyBenefits: [
      {
        icon: "🏢",
        title: "End-to-End Group Block Space",
        detail: "Group airfares for 15 to 250+ delegates out of Colombo (CMB).",
      },
      {
        icon: "🎤",
        title: "Gala Dinners & AV Halls",
        detail: "Private desert camps in Dubai, Chao Phraya charters & KL ballroom buyouts.",
      },
      {
        icon: "📑",
        title: "Batch Visa Processing",
        detail: "Streamlined UAE, Singapore, Vietnam, China (Canton Fair) & Schengen group visas.",
      },
    ],
    faqs: [
      {
        question: "Can you customize an incentive trip for 30–100+ corporate delegates?",
        answer:
          "Yes! Contact our Colombo Corporate Desk via WhatsApp or our Tailor-Made Quote page with your delegate count and target LKR per-head budget for a formal proposal within 24 hours.",
      },
    ],
  },
];

export function getCollectionBySlug(slug: string): CollectionPageData | undefined {
  return collections.find((c) => c.slug === slug);
}

export function getAllCollectionSlugs(): string[] {
  return collections.map((c) => c.slug);
}
