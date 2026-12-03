export interface GuideSection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface GuideArticle {
  slug: string;
  title: string;
  metaTitle: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  excerpt: string;
  heroImage: string;
  targetKeywords: string[];
  sections: GuideSection[];
  comparisonRows?: {
    item: string;
    colA: string;
    colB: string;
    colC?: string;
  }[];
  comparisonHeaders?: string[];
  relatedPackageSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export const guides: GuideArticle[] = [
  {
    slug: "visa-free-and-visa-on-arrival-countries-for-sri-lankans",
    title: "Visa-Free & Visa-on-Arrival Countries for Sri Lankans (2026 / 2027 Guide)",
    metaTitle: "Visa Free & Visa on Arrival Countries for Sri Lankan Passport | Tucan Holidays",
    category: "Visa & Passport Guides",
    readTime: "6 min read",
    publishedAt: "2026-11-15",
    updatedAt: "2026-12-01",
    author: "Tucan Holidays Colombo Visa Desk",
    excerpt:
      "Tired of lengthy embassy queues? Discover the best visa-free, free Visa-on-Arrival (Maldives, Nepal), and fast 3-day e-Visa destinations for Sri Lankan passport holders.",
    heroImage:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1600&auto=format&fit=crop",
    targetKeywords: [
      "visa free countries for Sri Lankan passport",
      "countries with visa on arrival for Sri Lankans",
      "easy visa countries from Sri Lanka",
    ],
    sections: [
      {
        heading: "1. Zero-Embassy Hassle: Top Visa-Free & Free VoA Destinations",
        body: [
          "For Sri Lankan passport holders, visa paperwork is often the biggest barrier to spontaneous travel. Fortunately, several top-tier destinations within 1–7 hours of Colombo (CMB) welcome Sri Lankans with Visa-Free entry or Visa on Arrival.",
        ],
        bullets: [
          "Maldives (Free 30-day Visa on Arrival): Only 75 minutes from CMB—complete the free IMUGA online form within 96 hours before arrival.",
          "Indonesia / Bali (30-day Visa on Arrival / e-VOA): Pay ~IDR 500,000 (~LKR 10,500) on arrival or online beforehand for effortless Ubud & beach trips.",
          "Nepal (SAARC Gratis Visa): Sri Lankan citizens get one free tourist visa per calendar year on arrival in Kathmandu.",
          "Seychelles & Mauritius: Stunning Indian Ocean islands offering visitor permits / VoA for confirmed hotel bookings.",
          "Cambodia (30-day VoA / e-Visa): Easy USD 30 arrival visa at Siem Reap (Angkor Wat) and Phnom Penh.",
        ],
      },
      {
        heading: "2. Fast 3-to-5 Day Online e-Visa Destinations",
        body: [
          "Even where a pre-arrival permit is required, modern e-Visa portals eliminate physical embassy visits in Colombo:",
        ],
        bullets: [
          "Azerbaijan (Baku): ASAN e-Visa approved in 3 working days with just a passport scan.",
          "Vietnam: Official 90-day e-Visa approved online in 3–5 working days.",
          "Dubai & UAE: 30-day & 60-day tourist visas sponsored directly by Tucan Holidays in 3–4 working days.",
          "India: 30-day / 1-year e-Tourist Visa typically approved in 48–72 hours.",
        ],
      },
    ],
    comparisonHeaders: ["Destination", "Entry Rule (LK Passport)", "Flight from CMB"],
    comparisonRows: [
      { item: "Maldives", colA: "Free 30-Day VoA", colB: "1 hr 15 mins direct" },
      { item: "Bali (Indonesia)", colA: "30-Day VoA / e-VOA", colB: "6.5 – 8 hrs (1-stop)" },
      { item: "Azerbaijan (Baku)", colA: "3-Day ASAN e-Visa", colB: "7 – 8 hrs (via DXB/DOH)" },
      { item: "Dubai (UAE)", colA: "Sponsored 30-Day e-Visa", colB: "4 hrs 30 mins direct" },
      { item: "Vietnam", colA: "90-Day Online e-Visa", colB: "5.5 – 7 hrs (1-stop)" },
    ],
    relatedPackageSlugs: [
      "maldives-maafushi-3-night-budget-escape",
      "bali-ubud-and-beach-6-day-romantic-escape",
      "baku-azerbaijan-6-day-eurasian-discovery",
    ],
    faqs: [
      {
        question: "What passport validity do I need for Visa-on-Arrival countries?",
        answer:
          "Always ensure your Sri Lankan passport has at least 6 months validity from your return date (and at least 2 blank pages) before booking international flights.",
      },
    ],
  },
  {
    slug: "10-best-budget-countries-to-visit-from-sri-lanka",
    title: "10 Best Budget Countries to Visit from Sri Lanka (Under LKR 150k – 300k)",
    metaTitle: "10 Best Budget Countries to Visit from Sri Lanka in LKR | Tucan Holidays",
    category: "Budget & LKR Planning",
    readTime: "7 min read",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-01",
    author: "Tucan Holidays Editorial Team",
    excerpt:
      "Planning an affordable foreign trip from Colombo? Compare real all-in LKR package prices across Maldives Maafushi, Malaysia, Thailand, India, Nepal, Vietnam, and Bali.",
    heroImage:
      "https://images.unsplash.com/photo-1597148543182-830ef7bbb904?q=80&w=1600&auto=format&fit=crop",
    targetKeywords: [
      "cheapest countries to visit from Sri Lanka",
      "budget foreign tours from Sri Lanka",
      "international holiday packages under 200k Sri Lanka",
    ],
    sections: [
      {
        heading: "How to Keep Foreign Travel Affordable from Colombo (CMB)",
        body: [
          "The two biggest drivers of your total LKR trip cost are airfare distance from CMB and local accommodation/food rates. By picking direct regional hubs and travelling slightly outside school-holiday peaks, Sri Lankan travellers can enjoy genuine 4★ international holidays starting under LKR 150,000–240,000.",
        ],
        bullets: [
          "1. Maldives (Maafushi Island): From LKR 139,000 all-in with 75-min CMB flights & free VoA.",
          "2. South India (Chennai / Kerala / Madurai): Direct 1.5-hour flights & affordable hotels.",
          "3. Malaysia (Kuala Lumpur & Genting): From LKR 185,000 for 5 days with direct flights.",
          "4. North India (Golden Triangle / Dambadiva): From LKR 195,000–215,000 half/full board.",
          "5. Nepal (Kathmandu & Pokhara): SAARC free visa + great Himalayan scenery.",
          "6. Thailand (Bangkok & Pattaya): From LKR 239,000 with Safari World & Coral Island.",
          "7. Bali, Indonesia: From LKR 289,000 for 6 days with private driver & Nusa Penida.",
          "8. Dubai, UAE: From LKR 295,000 including 30-day visa, Desert Safari & Burj Khalifa.",
          "9. Vietnam (Hanoi, Ha Long Bay & Da Nang): Luxury cruises & 4★ hotels from LKR 325,000.",
          "10. Baku, Azerbaijan: Affordable European-style city & Caucasus snow from LKR 365,000.",
        ],
      },
    ],
    comparisonHeaders: ["Destination", "Typical 4–6 Day Budget (LKR)", "Why It's Great Value"],
    comparisonRows: [
      { item: "Maldives (Maafushi)", colA: "LKR 139,000 – 165,000", colB: "Free VoA + 75m flight" },
      { item: "Malaysia (KL + Genting)", colA: "LKR 185,000 – 215,000", colB: "3.5h flight + low food costs" },
      { item: "Thailand (BKK + Pattaya)", colA: "LKR 239,000 – 269,000", colB: "Wholesale shopping + street food" },
      { item: "India (Golden Triangle)", colA: "LKR 195,000 – 235,000", colB: "SAARC monument discounts" },
    ],
    relatedPackageSlugs: [
      "maldives-maafushi-3-night-budget-escape",
      "kuala-lumpur-genting-4-night-family-getaway",
      "bangkok-pattaya-5-day-shopping-escape",
    ],
    faqs: [
      {
        question: "What is the single cheapest country to fly to from Sri Lanka?",
        answer:
          "India (Chennai/Kochi) and Maldives (Maafushi Island) consistently offer the lowest total flight + stay + visa cost from Colombo—often under LKR 140,000–160,000 per person.",
      },
    ],
  },
  {
    slug: "thailand-vs-malaysia-which-is-better-for-sri-lankan-families",
    title: "Thailand vs Malaysia: Which Is Better for Sri Lankan Families?",
    metaTitle: "Thailand vs Malaysia for Sri Lankan Families | Complete Comparison | Tucan Holidays",
    category: "Family Comparison",
    readTime: "5 min read",
    publishedAt: "2026-11-20",
    updatedAt: "2026-12-01",
    author: "Tucan Holidays Colombo Desk",
    excerpt:
      "Deciding between Bangkok/Pattaya and Kuala Lumpur/Genting for your next family trip from Colombo? Compare LKR prices, halal food, theme parks, and shopping side-by-side.",
    heroImage:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=1600&auto=format&fit=crop",
    targetKeywords: [
      "Thailand vs Malaysia from Sri Lanka",
      "family holiday packages from Sri Lanka",
      "Thailand tour cost from Sri Lanka in rupees",
    ],
    sections: [
      {
        heading: "Side-by-Side Breakdown for Colombo Families",
        body: [
          "Both Thailand and Malaysia sit roughly 3 hours 40 minutes direct from Bandaranaike International Airport (CMB), making them effortless first trips for kids and grandparents.",
          "Choose Malaysia if you prioritise 100% halal dining everywhere, cool misty weather in Genting Highlands, English/Tamil friendliness, and lower starting LKR prices (from LKR 185,000). Choose Thailand if you want vibrant Pratunam wholesale fashion shopping, Safari World & Coral Island beaches, and ornate Buddhist temples.",
        ],
      },
    ],
    comparisonHeaders: ["Factor", "Thailand (Bangkok & Pattaya)", "Malaysia (KL & Genting)"],
    comparisonRows: [
      { item: "Starting 5-Day Price", colA: "From LKR 239,000", colB: "From LKR 185,000" },
      { item: "Flight Time from CMB", colA: "3 hrs 35 mins direct", colB: "3 hrs 45 mins direct" },
      { item: "Top Family Highlight", colA: "Safari World & Coral Island", colB: "Genting Cable Car & Sunway Lagoon" },
      { item: "Shopping Vibe", colA: "Pratunam / Platinum / MBK", colB: "Pavilion KL / Bukit Bintang / GPO" },
      { item: "Climate", colA: "Warm Tropical Coastal", colB: "Tropical City + Cool 18°C Highlands" },
    ],
    relatedPackageSlugs: [
      "kuala-lumpur-genting-4-night-family-getaway",
      "bangkok-pattaya-5-day-shopping-escape",
      "singapore-malaysia-7-day-twin-centre",
    ],
    faqs: [
      {
        question: "Can we combine Malaysia and Singapore instead of choosing Thailand?",
        answer:
          "Yes! Our 7-Day Singapore & Malaysia Twin-Centre lets kids experience Universal Studios Singapore plus Genting Highlands in one holiday.",
      },
    ],
  },
  {
    slug: "best-overseas-honeymoon-destinations-from-colombo",
    title: "Best Overseas Honeymoon Destinations from Colombo (2026 / 2027)",
    metaTitle: "Best Overseas Honeymoon Destinations from Colombo Sri Lanka | Tucan Holidays",
    category: "Honeymoon Inspiration",
    readTime: "6 min read",
    publishedAt: "2026-11-24",
    updatedAt: "2026-12-01",
    author: "Tucan Holidays Luxury Concierge",
    excerpt:
      "From 75-minute direct Maldives overwater villas to Bali's Ubud pool retreats, Vietnam Ha Long cruises, and Baku city breaks—discover the best honeymoon spots for Sri Lankan newlyweds.",
    heroImage:
      "https://images.unsplash.com/photo-1573790387438-4da905039392?q=80&w=1600&auto=format&fit=crop",
    targetKeywords: [
      "overseas honeymoon destinations from Sri Lanka",
      "Maldives honeymoon packages from Sri Lanka",
      "Bali tour packages from Sri Lanka for couples",
    ],
    sections: [
      {
        heading: "Top 5 Honeymoon Picks Departing Colombo (CMB)",
        body: [
          "After months of Sri Lankan wedding celebrations, most newlyweds want zero jetlag and minimal visa hassle. Here are our five highest-rated romantic routes:",
        ],
        bullets: [
          "1. Maldives All-Inclusive Resorts (From LKR 385,000): Just 75 mins from CMB, free 30-day VoA, and private beach/water villas.",
          "2. Bali Ubud & Seminyak (From LKR 289,000): Private jungle pool villas, floating breakfasts, spa rituals, and easy e-VOA.",
          "3. Vietnam Hanoi, Ha Long Bay & Hoi An (From LKR 325,000): Overnight 5★ balcony cruise and glowing lantern river evenings.",
          "4. Dubai Luxury & Desert Glamour (From LKR 295,000): Marina yacht cruises, Burj Khalifa sunsets, and 5★ Palm resorts.",
          "5. Baku & Caucasus Mountains (From LKR 365,000): Romantic European boulevards and alpine chalets with a 3-day e-Visa.",
        ],
      },
    ],
    relatedPackageSlugs: [
      "maldives-4-day-all-inclusive-honeymoon",
      "bali-ubud-and-beach-6-day-romantic-escape",
      "vietnam-hanoi-halong-danang-7-day-explorer",
    ],
    faqs: [
      {
        question: "Which honeymoon destination is easiest right after a wedding with zero visa delay?",
        answer:
          "The Maldives (free VoA, 75 mins from Colombo) and Bali (instant VoA/e-VOA) are unbeatable if you want to fly within days of your Poruwa or church ceremony.",
      },
    ],
  },
  {
    slug: "april-new-year-outbound-tour-deals-guide",
    title: "April New Year (Avurudu) & December Outbound Tour Deals Guide from Sri Lanka",
    metaTitle: "April New Year & December Outbound Tour Deals from Sri Lanka | Tucan Holidays",
    category: "Seasonal Planning",
    readTime: "5 min read",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-02",
    author: "Tucan Holidays Colombo Desk",
    excerpt:
      "How to lock in low LKR airfares for Sinhala & Tamil New Year (April) and December school holidays before CMB flights sell out.",
    heroImage:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1600&auto=format&fit=crop",
    targetKeywords: [
      "April holiday packages from Sri Lanka",
      "December holiday tours from Sri Lanka",
      "Sinhala Tamil New Year tour packages Colombo",
    ],
    sections: [
      {
        heading: "Why Peak Sri Lankan Holiday Seats Sell Out Months Ahead",
        body: [
          "During the April Sinhala & Tamil New Year week and December school break, direct departures out of Bandaranaike International Airport (CMB) to Bangkok, Kuala Lumpur, Singapore, Dubai, and Malé surge by 40–70% if booked late.",
          "With Tucan Holidays, you can lock in your seat on our April Avurudu or December fixed-departure group tours with a low LKR 35,000–60,000 per-person deposit—freezing your flight and hotel allocation early.",
        ],
        bullets: [
          "Book 90+ days ahead for April Avurudu group tours to Malaysia, Thailand, Vietnam & Baku.",
          "Submit Schengen / UK / Singapore visa documents at least 8–12 weeks early for April/August breaks.",
          "Consider flying 2 days before the main Avurudu weekend to save up to LKR 45,000 per ticket.",
        ],
      },
    ],
    relatedPackageSlugs: [
      "bangkok-pattaya-5-day-shopping-escape",
      "kuala-lumpur-genting-4-night-family-getaway",
      "singapore-malaysia-7-day-twin-centre",
    ],
    faqs: [
      {
        question: "Can I pay a deposit first for April or December group tours?",
        answer:
          "Yes! Lock your group seat with an initial LKR deposit (typically LKR 35,000–60,000 pp) and settle the balance in scheduled milestones prior to ticketing.",
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return guides.find((g) => g.slug === slug);
}

export function getAllGuideSlugs(): string[] {
  return guides.map((g) => g.slug);
}
