export type DestinationTier =
  | "short-haul"
  | "visa-easy-luxury"
  | "cultural-regional"
  | "long-haul-trending";

export interface FiveCs {
  culture: string;
  cuisine: string;
  community: string;
  content: string;
  customisation: string;
}

export interface DestinationHighlight {
  title: string;
  image: string;
  description: string;
  tag: string;
}

export interface DestinationHub {
  slug: string;
  shortName: string;
  countryLabel: string;
  title: string;
  metaTitle: string;
  tagline: string;
  seoDescription: string;
  targetKeywords: string[];
  tier: DestinationTier;
  tierLabel: string;
  heroImage: string;
  flightTimeFromCmb: string;
  airlinesFromCmb: string[];
  bestTimeToVisit: string;
  currency: string;
  visaBadge: string;
  visaSummaryForSriLankans: string;
  startingPriceLkr: string;
  numericPriceLkr: number;
  popularCities: string[];
  whyVisit: string[];
  highlightsGallery: DestinationHighlight[];
  fiveCs: FiveCs;
  faqs: { question: string; answer: string }[];
}

export const destinations: DestinationHub[] = [
  {
    slug: "thailand-tours-from-sri-lanka",
    shortName: "Thailand",
    countryLabel: "Thailand",
    title: "Thailand Tour Packages from Sri Lanka (Bangkok, Pattaya & Phuket)",
    metaTitle: "Thailand Tour Packages from Sri Lanka | LKR All-In Deals | Tucan Holidays",
    tagline: "Direct Flights from CMB • Shopping Hubs, Theme Parks & Island Escapes",
    seoDescription:
      "Book Thailand tour packages from Sri Lanka with direct Colombo (CMB) flights, 4★ central Pratunam/Sukhumvit hotels, Safari World, Coral Island & full visa guidance in transparent LKR.",
    targetKeywords: [
      "Thailand tour packages from Sri Lanka",
      "Bangkok Pattaya tour package price in Sri Lanka",
      "Thailand tour cost from Sri Lanka in rupees",
      "Thailand visa for Sri Lankan passport",
    ],
    tier: "short-haul",
    tierLabel: "Short-Haul Budget & Shopping",
    heroImage: "/images/hero/thailand.webp",
    flightTimeFromCmb: "3 hrs 35 mins (Direct CMB → BKK)",
    airlinesFromCmb: ["SriLankan Airlines", "Thai Airways", "Thai AirAsia"],
    bestTimeToVisit: "November to April (Cool & Dry) • Year-round shopping",
    currency: "Thai Baht (THB)",
    visaBadge: "Thai e-Visa Required (LKR 12,000)",
    visaSummaryForSriLankans:
      "Important 2026 Update: Effective September 15, 2026, Thailand removed Sri Lanka from its visa-free list. Sri Lankan passport holders now require an online Thai Tourist e-Visa (thaievisa.go.th, LKR 12,000 embassy fee, 3–7 working days) plus the TDAC arrival card—all handled end-to-end by our Colombo visa desk.",
    startingPriceLkr: "LKR 239,000",
    numericPriceLkr: 239000,
    popularCities: ["Bangkok", "Pattaya", "Phuket", "Krabi"],
    whyVisit: [
      "Just 3.5 hours direct from Bandaranaike International Airport (CMB) to Bangkok",
      "Unbeatable wholesale & mall shopping at Pratunam, MBK, Platinum Fashion Mall & ICONSIAM",
      "Family favourites including Safari World, Marine Park, Dream World & Pattaya Coral Island",
      "Seamless extension to Phuket & Krabi turquoise beaches with halal & Sri Lankan dining options",
    ],
    highlightsGallery: [
      {
        title: "Bangkok Grand Palace & Chao Phraya Cruise",
        tag: "Cultural Icon",
        image:
          "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=1200&auto=format&fit=crop",
        description:
          "Gilded temple spires along the Chao Phraya River paired with candlelit dinner cruises.",
      },
      {
        title: "Pattaya Coral Island & Andaman Shores",
        tag: "Island & Beach",
        image:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
        description:
          "Speedboat hops to Koh Larn, Phi Phi, and Krabi limestone cliffs.",
      },
      {
        title: "Pratunam & Siam Shopping Districts",
        tag: "Shopping Paradise",
        image:
          "https://images.unsplash.com/photo-1563492065599-3520f775eeed?q=80&w=1200&auto=format&fit=crop",
        description:
          "Handpicked central Bangkok hotels steps from Platinum Mall, Big C, and BTS Skytrain.",
      },
    ],
    fiveCs: {
      culture:
        "Guided visits to Wat Arun, the Reclining Buddha (Wat Pho), and traditional floating markets near Bangkok.",
      cuisine:
        "Curated halal-friendly, vegetarian, and authentic Thai street-food tours alongside Chao Phraya buffet cruises.",
      community:
        "Supporting licensed Sri Lankan-speaking local guides and eco-certified ethical elephant sanctuaries.",
      content:
        "Golden temple sunsets, Koh Phi Phi turquoise lagoons, and rooftop skyline views from Mahanakhon.",
      customisation:
        "Combine Bangkok shopping with Pattaya family fun or upgrade to private Phuket & Krabi pool villas.",
    },
    faqs: [
      {
        question: "How much does a 5-day Thailand tour from Sri Lanka cost in LKR?",
        answer:
          "All-inclusive 5-day Bangkok & Pattaya packages from Colombo typically start from LKR 239,000 per person twin-sharing, including return airfare, 4★ hotels, daily breakfast, transfers, and Safari World or Coral Island tours.",
      },
      {
        question: "Are direct flights from Colombo to Bangkok included?",
        answer:
          "Yes. Most Tucan Holidays departures use direct SriLankan Airlines or Thai Airways flights from CMB with checked baggage included.",
      },
    ],
  },
  {
    slug: "malaysia-tours-from-sri-lanka",
    shortName: "Malaysia",
    countryLabel: "Malaysia",
    title: "Malaysia Tour Packages from Sri Lanka (Kuala Lumpur, Genting & Langkawi)",
    metaTitle: "Malaysia Tour Packages from Sri Lanka | Family LKR Deals | Tucan Holidays",
    tagline: "3.5-Hour Direct Flights • Genting Highlands, Sunway Lagoon & Twin Towers",
    seoDescription:
      "Affordable Malaysia tour packages from Colombo (CMB) featuring Kuala Lumpur city tours, Genting Highlands cable car, Sunway Lagoon & Langkawi island extensions.",
    targetKeywords: [
      "Malaysia tour packages from Sri Lanka",
      "Kuala Lumpur Genting tour package from Colombo",
      "budget foreign tours from Sri Lanka",
    ],
    tier: "short-haul",
    tierLabel: "Short-Haul Budget & Shopping",
    heroImage:
      "https://images.unsplash.com/photo-1597148543182-830ef7bbb904?q=80&w=1600&auto=format&fit=crop",
    flightTimeFromCmb: "3 hrs 45 mins (Direct CMB → KUL)",
    airlinesFromCmb: ["Malaysia Airlines", "SriLankan Airlines", "AirAsia", "Batik Air"],
    bestTimeToVisit: "Year-round (West Coast best Nov–Aug)",
    currency: "Malaysian Ringgit (MYR)",
    visaBadge: "MDAC Digital Arrival Support",
    visaSummaryForSriLankans:
      "Smooth Malaysia Digital Arrival Card (MDAC) & e-Visa processing handled end-to-end by our Colombo desk with zero embassy queues.",
    startingPriceLkr: "LKR 185,000",
    numericPriceLkr: 185000,
    popularCities: ["Kuala Lumpur", "Genting Highlands", "Sunway City", "Langkawi"],
    whyVisit: [
      "Ideal first international family holiday with short 3.5-hour direct CMB flights",
      "Cool misty mountain air and SkyWorlds Theme Park at Resorts World Genting",
      "100% halal dining options, Tamil/English friendliness, and great-value Bukit Bintang shopping",
      "Easy pairing with Singapore by luxury coach or Langkawi duty-free beaches",
    ],
    highlightsGallery: [
      {
        title: "Petronas Twin Towers & KLCC",
        tag: "City Skyline",
        image:
          "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=1200&auto=format&fit=crop",
        description:
          "Illuminated Twin Towers, KL Tower observation deck, and Bukit Bintang night markets.",
      },
      {
        title: "Genting Highlands & Awana SkyWay",
        tag: "Cool Mountain Escape",
        image:
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
        description:
          "Glass-floor gondola rides above tropical rainforests to Chin Swee Caves Temple and SkyWorlds.",
      },
      {
        title: "Batu Caves & Putrajaya",
        tag: "Heritage & Architecture",
        image:
          "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?q=80&w=1200&auto=format&fit=crop",
        description:
          "Iconic 272 rainbow steps at Batu Caves and Putrajaya's lakeside pink mosque.",
      },
    ],
    fiveCs: {
      culture:
        "Blend of Malay, Chinese, and South Asian heritage across Batu Caves, KL Chinatown, and Putrajaya.",
      cuisine:
        "Jalan Alor night food street, authentic banana-leaf meals, and halal-certified international buffets.",
      community:
        "Warm Sri Lankan tour leaders and licensed Malaysian driver-guides focused on family comfort.",
      content:
        "Rainbow steps of Batu Caves, Genting mountain clouds, and KLCC fountain light shows.",
      customisation:
        "Add Sunway Lagoon 6-Park passes, Langkawi mangrove safaris, or onward Singapore coach transfers.",
    },
    faqs: [
      {
        question: "Do Sri Lankans need a visa for Malaysia?",
        answer:
          "Requirements depend on current bilateral exemptions and MDAC rules; Tucan Holidays completes the Malaysia Digital Arrival Card (MDAC) and any required e-Visa paperwork for all package guests.",
      },
      {
        question: "Is Malaysia good for travelling with kids and senior citizens?",
        answer:
          "Yes! Short direct flights from Colombo, smooth highways, halal and South Asian food availability, and indoor attractions in Genting make it Sri Lanka's #1 family-friendly choice.",
      },
    ],
  },
  {
    slug: "singapore-tours-from-sri-lanka",
    shortName: "Singapore",
    countryLabel: "Singapore",
    title: "Singapore Tour Packages from Sri Lanka (Sentosa, Universal Studios & Twin-Centres)",
    metaTitle: "Singapore Tour Packages from Sri Lanka | Visa & Flights | Tucan Holidays",
    tagline: "Multi-Generational Family Wonder • Gardens by the Bay & Sentosa Island",
    seoDescription:
      "Explore Singapore tour packages from Colombo with fast e-Visa assistance, Singapore Airlines/SriLankan flights, Universal Studios Sentosa, Night Safari, and Malaysia twin-centres.",
    targetKeywords: [
      "Singapore tour packages from Sri Lanka",
      "Singapore Malaysia tour package from Colombo",
      "Singapore visa requirements for Sri Lankan passport",
    ],
    tier: "short-haul",
    tierLabel: "Short-Haul Budget & Shopping",
    heroImage: "/images/hero/singapore.webp",
    flightTimeFromCmb: "3 hrs 55 mins (Direct CMB → SIN)",
    airlinesFromCmb: ["Singapore Airlines", "SriLankan Airlines"],
    bestTimeToVisit: "February to October (Great Singapore Sale June–Aug)",
    currency: "Singapore Dollar (SGD)",
    visaBadge: "Authorized e-Visa Support (3–5 Working Days)",
    visaSummaryForSriLankans:
      "Sri Lankan passport holders require a pre-approved Singapore e-Visa. Our Colombo visa desk handles Form 14A, V39A/LOI coordination, hotel vouchers & flight itineraries in 3–5 working days.",
    startingPriceLkr: "LKR 298,000",
    numericPriceLkr: 298000,
    popularCities: ["Marina Bay", "Sentosa Island", "Orchard Road", "Little India"],
    whyVisit: [
      "World-class family attractions: Universal Studios Singapore, S.E.A. Aquarium & Night Safari",
      "Iconic Gardens by the Bay Supertrees, Cloud Forest & Jewel Changi Rain Vortex",
      "Spotless, walkable MRT transit ideal for toddlers, parents, and grandparents",
      "Seamless 7-day Singapore + Kuala Lumpur twin-centre combinations from Colombo",
    ],
    highlightsGallery: [
      {
        title: "Marina Bay Sands & Gardens by the Bay",
        tag: "Futuristic Architecture",
        image:
          "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1200&auto=format&fit=crop",
        description:
          "Evening Garden Rhapsody light shows beneath towering Supertrees and Marina Bay SkyPark.",
      },
      {
        title: "Sentosa Island & Universal Studios",
        tag: "Family Theme Parks",
        image:
          "https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=1200&auto=format&fit=crop",
        description:
          "Cable car rides over Keppel Harbour into Resorts World Sentosa and Wings of Time.",
      },
      {
        title: "Jewel Changi & Orchard Road",
        tag: "Lifestyle & Shopping",
        image:
          "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?q=80&w=1200&auto=format&fit=crop",
        description:
          "Indoor rainforest waterfalls and duty-free luxury shopping.",
      },
    ],
    fiveCs: {
      culture:
        "Peranakan shophouses in Joo Chiat, Sri Veeramakaliamman Temple in Little India, and Kampong Glam.",
      cuisine:
        "Michelin-listed Maxwell Hawker centres, halal Kampong Glam cafes, and Little India vegetarian feasts.",
      community:
        "Private air-conditioned MPV transfers and priority e-ticket skip-the-line access at Sentosa.",
      content:
        "Jewel Changi HSBC Rain Vortex, Marina Bay laser spectra, and Sentosa cable car panoramas.",
      customisation:
        "Pair 3 nights in Singapore with 3 nights in Kuala Lumpur & Genting or a Royal Caribbean Asia cruise.",
    },
    faqs: [
      {
        question: "How long does a Singapore visa take from Sri Lanka?",
        answer:
          "Typically 3 to 5 working days through authorized channels. Apply at least 3 weeks before departure through Tucan Holidays to avoid peak April/December delays.",
      },
      {
        question: "Can we combine Singapore and Malaysia in one package?",
        answer:
          "Yes! Our 7-Day Singapore & Malaysia Twin-Centre is one of our top sellers from Colombo, linking Changi arrival with luxury coach or short flight to Kuala Lumpur.",
      },
    ],
  },
  {
    slug: "dubai-uae-tours-from-sri-lanka",
    shortName: "Dubai & UAE",
    countryLabel: "United Arab Emirates",
    title: "Dubai Tour Packages from Sri Lanka with Visa Included",
    metaTitle: "Dubai Tour Packages from Sri Lanka with Visa | LKR Deals | Tucan Holidays",
    tagline: "30-Day UAE Tourist Visa Included • Burj Khalifa, Desert Safari & Abu Dhabi",
    seoDescription:
      "Book all-inclusive Dubai tour packages from Sri Lanka with 30-day UAE tourist visa processing, Emirates/FlyDubai flights from CMB, Burj Khalifa, Marina Dhow Cruise & Desert Safari.",
    targetKeywords: [
      "Dubai tour packages from Sri Lanka with visa",
      "Dubai tourist visa from Sri Lanka price and requirements",
      "Dubai holiday packages from Colombo",
    ],
    tier: "visa-easy-luxury",
    tierLabel: "Visa-Easy & Quick Luxury",
    heroImage: "/images/hero/dubai.webp",
    flightTimeFromCmb: "4 hrs 30 mins (Direct CMB → DXB)",
    airlinesFromCmb: ["Emirates", "FlyDubai", "SriLankan Airlines", "Air Arabia"],
    bestTimeToVisit: "October to April (Dubai Shopping Festival Dec–Jan)",
    currency: "UAE Dirham (AED)",
    visaBadge: "30-Day UAE Tourist Visa Included",
    visaSummaryForSriLankans:
      "We sponsor and process your 30-day or 60-day UAE e-Visa directly with your package—no local UAE sponsor required. Standard turnaround is 3–4 working days.",
    startingPriceLkr: "LKR 295,000",
    numericPriceLkr: 295000,
    popularCities: ["Downtown Dubai", "Palm Jumeirah", "Dubai Marina", "Abu Dhabi"],
    whyVisit: [
      "Hassle-free 30-day UAE tourist visa sponsored directly by Tucan Holidays",
      "4.5-hour direct flights from CMB on Emirates, SriLankan, or FlyDubai",
      "Bucket-list icons: Burj Khalifa 124th Floor, Museum of the Future, Dubai Frame & Desert Safari",
      "Day trip to Abu Dhabi's Sheikh Zayed Grand Mosque & Ferrari World",
    ],
    highlightsGallery: [
      {
        title: "Burj Khalifa & Dubai Fountain",
        tag: "World Record Icon",
        image:
          "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop",
        description:
          "At The Top observation views paired with evening fountain spectacles at Dubai Mall.",
      },
      {
        title: "Red Dunes 4x4 Desert Safari",
        tag: "Arabian Adventure",
        image:
          "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?q=80&w=1200&auto=format&fit=crop",
        description:
          "Dune bashing across Lahbab red sands, camel rides, and VIP Bedouin camp BBQ dinner.",
      },
      {
        title: "Sheikh Zayed Grand Mosque, Abu Dhabi",
        tag: "Architectural Marvel",
        image:
          "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1200&auto=format&fit=crop",
        description:
          "Glistening white marble domes and chandeliers on our full-day Abu Dhabi excursion.",
      },
    ],
    fiveCs: {
      culture:
        "Al Fahidi Historical Neighbourhood, Abra creek crossings, Gold & Spice Souks, and Abu Dhabi Grand Mosque.",
      cuisine:
        "5★ Marina Dhow Cruise dinners, Arabic mezze spreads, and world-class Downtown Dubai dining.",
      community:
        "Trusted UAE licensed ground partners and direct 24/7 WhatsApp support from our Colombo & London desks.",
      content:
        "Sunset dune portraits, Museum of the Future architecture, and Palm Jumeirah skyline views.",
      customisation:
        "Upgrade to Palm Jumeirah 5★ resorts, Atlantis Aquaventure passes, or use Dubai as a stopover before London/Europe.",
    },
    faqs: [
      {
        question: "Is the Dubai tourist visa included in Tucan Holidays packages?",
        answer:
          "Yes! Our Dubai packages from Sri Lanka include 30-day single-entry UAE e-Visa processing, return flights from CMB, 4★/5★ hotels, and core sightseeing.",
      },
      {
        question: "What documents are needed for a Dubai tourist visa from Sri Lanka?",
        answer:
          "Clear passport bio-page scan (valid 6+ months), a white-background digital photo, and confirmed flight/hotel booking—which we bundle for you.",
      },
    ],
  },
  {
    slug: "maldives-holidays-from-sri-lanka",
    shortName: "Maldives",
    countryLabel: "Maldives",
    title: "Maldives Holiday & Honeymoon Packages from Sri Lanka",
    metaTitle: "Maldives Honeymoon Packages from Sri Lanka | All-Inclusive | Tucan Holidays",
    tagline: "1 hr 15 mins from CMB • Free 30-Day Visa on Arrival & Overwater Villas",
    seoDescription:
      "Unbeatable Maldives honeymoon packages and family resort getaways from Colombo (CMB). Free 30-day Visa on Arrival, speedboat/seaplane transfers, Maafushi & 5★ All-Inclusive water villas.",
    targetKeywords: [
      "Maldives honeymoon packages from Sri Lanka",
      "Maldives packages from Colombo in LKR",
      "budget Maldives trip from Sri Lanka",
    ],
    tier: "visa-easy-luxury",
    tierLabel: "Visa-Easy & Quick Luxury",
    heroImage: "/images/hero/maldives.webp",
    flightTimeFromCmb: "1 hr 15 mins (Direct CMB → MLE)",
    airlinesFromCmb: ["SriLankan Airlines", "FitsAir", "Emirates"],
    bestTimeToVisit: "November to April (Peak Turquoise Skies) • Great weekend deals May–Oct",
    currency: "Maldivian Rufiyaa (MVR) / USD",
    visaBadge: "Free 30-Day Visa on Arrival",
    visaSummaryForSriLankans:
      "Sri Lankan citizens receive a completely FREE 30-day Visa on Arrival at Velana International Airport (MLE)—just complete the free IMUGA traveller declaration 96 hours prior.",
    startingPriceLkr: "LKR 139,000",
    numericPriceLkr: 139000,
    popularCities: ["Malé Atoll", "Maafushi", "Baa Atoll", "Ari Atoll"],
    whyVisit: [
      "Closer than driving to Jaffna—only 75 minutes direct from Colombo (CMB)",
      "Zero visa cost or embassy visits with free 30-day Visa on Arrival",
      "Two distinct tiers: value Maafushi island trips from LKR 139k or 5★ All-Inclusive Water Villas",
      "London & Colombo contract rates unlocking complimentary honeymoon perks & room upgrades",
    ],
    highlightsGallery: [
      {
        title: "Overwater Sunset Villas",
        tag: "Honeymoon Luxury",
        image:
          "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200&auto=format&fit=crop",
        description:
          "Direct lagoon steps, private infinity plunge pools, and floating breakfasts.",
      },
      {
        title: "House Reef Snorkelling & Manta Rays",
        tag: "Marine Life",
        image:
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop",
        description:
          "Crystal-clear house reefs teeming with turtles, reef sharks, and coral gardens.",
      },
      {
        title: "Sandbank Picnics & Maafushi Excursions",
        tag: "Island Hopping",
        image:
          "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1200&auto=format&fit=crop",
        description:
          "Dolphin sunset cruises and private sandbank lunches arranged seamlessly.",
      },
    ],
    fiveCs: {
      culture:
        "Malé Friday Mosque coral-stone heritage and authentic Dhoni boat island craftsmanship.",
      cuisine:
        "Overwater fine dining, underwater restaurant upgrades, and unlimited All-Inclusive resort bars & halal kitchens.",
      community:
        "Partnerships with reef-conservation resorts and locally owned guesthouse operators in Maafushi.",
      content:
        "Drone-worthy turquoise lagoons, floating breakfast trays, and bioluminescent beach walks.",
      customisation:
        "Choose 3-night Maafushi escapes under LKR 150k, split-stay beach + water villas, or seaplane luxury.",
    },
    faqs: [
      {
        question: "Do Sri Lankans need a prior visa for the Maldives?",
        answer:
          "No! Sri Lankan passport holders get a free 30-day Visa on Arrival at Malé Airport. We guide you through the quick free IMUGA online health/arrival form before departure.",
      },
      {
        question: "Are speedboat or seaplane transfers included in your Maldives packages?",
        answer:
          "Yes—every Tucan Holidays Maldives quote includes return airport-to-resort speedboat or seaplane transfers and Maldivian Green Tax so there are zero hidden surprises on arrival.",
      },
    ],
  },
  {
    slug: "vietnam-tours-from-sri-lanka",
    shortName: "Vietnam",
    countryLabel: "Vietnam",
    title: "Vietnam Tour Packages from Sri Lanka (Hanoi, Ha Long Bay & Da Nang)",
    metaTitle: "Vietnam Tour Packages from Sri Lanka | e-Visa & Cruises | Tucan Holidays",
    tagline: "Easy 90-Day e-Visa • Ha Long Bay Cruises, Golden Bridge & Hoi An Lanterns",
    seoDescription:
      "Discover Vietnam tour packages from Sri Lanka covering Hanoi, Ha Long Bay overnight cruise, Da Nang Golden Bridge, Hoi An Ancient Town & Ho Chi Minh with fast Vietnam e-Visa support.",
    targetKeywords: [
      "Vietnam tour packages from Sri Lanka",
      "Vietnam e-visa for Sri Lankan citizens",
      "Hanoi Ha Long Bay Da Nang tour from Colombo",
    ],
    tier: "cultural-regional",
    tierLabel: "Cultural & Scenic Regional",
    heroImage:
      "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1600&auto=format&fit=crop",
    flightTimeFromCmb: "5 hrs 30 mins – 7 hrs (via KUL / SIN / BKK)",
    airlinesFromCmb: ["Malaysia Airlines", "Singapore Airlines", "AirAsia", "VietJet"],
    bestTimeToVisit: "February to May & September to November",
    currency: "Vietnamese Dong (VND)",
    visaBadge: "Fast Online Vietnam e-Visa",
    visaSummaryForSriLankans:
      "Sri Lankan citizens qualify for Vietnam's official 90-day e-Visa portal—processed cleanly in 3–5 working days by our Colombo visa team.",
    startingPriceLkr: "LKR 325,000",
    numericPriceLkr: 325000,
    popularCities: ["Hanoi", "Ha Long Bay", "Da Nang", "Hoi An", "Ho Chi Minh City"],
    whyVisit: [
      "Exceptional 4★ & 5★ value in LKR compared to Europe—luxury cruises at mid-range prices",
      "UNESCO Ha Long Bay emerald limestone karsts & Ba Na Hills Golden Bridge",
      "Fast online e-Visa for Sri Lankan passport holders with zero embassy visits",
      "Optional Siem Reap (Angkor Wat) Cambodia extension in one seamless itinerary",
    ],
    highlightsGallery: [
      {
        title: "Ha Long Bay Overnight Cruise",
        tag: "UNESCO Wonder",
        image:
          "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200&auto=format&fit=crop",
        description:
          "Balcony suites sailing past dramatic karst pillars with kayaking and sunset Tai Chi.",
      },
      {
        title: "Hoi An Lantern Ancient Town",
        tag: "Heritage & Romance",
        image:
          "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?q=80&w=1200&auto=format&fit=crop",
        description:
          "Silk lanterns glowing over the Thu Bon River, tailoring ateliers, and basket boat rides.",
      },
      {
        title: "Da Nang Ba Na Hills Golden Bridge",
        tag: "Scenic Landmark",
        image:
          "https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=1200&auto=format&fit=crop",
        description:
          "Walk across giant stone hands suspended in misty mountain clouds above Da Nang.",
      },
    ],
    fiveCs: {
      culture:
        "Hanoi's thousand-year Old Quarter, Hoi An UNESCO merchant houses, and Cu Chi history.",
      cuisine:
        "Egg coffee workshops, Ha Long seafood banquets, and dedicated vegetarian/halal dining stops.",
      community:
        "Local cyclo riders in Hanoi and coconut-basket boat rowers in Cam Thanh eco-village.",
      content:
        "Golden Hands Bridge above the clouds, lantern-lit Hoi An rivers, and Ha Long karst sunrises.",
      customisation:
        "Add Ninh Binh limestone valleys, Sapa rice terraces, or a 3-night Siem Reap Angkor Wat finale.",
    },
    faqs: [
      {
        question: "How do Sri Lankans get a Vietnam tourist visa?",
        answer:
          "Sri Lankan passport holders apply online via Vietnam's official e-Visa system (valid up to 90 days). Tucan Holidays handles the complete e-Visa filing when you book your tour.",
      },
      {
        question: "Which is the best Vietnam route for first-time travellers from Colombo?",
        answer:
          "Our 7-Day Hanoi, Ha Long Bay & Da Nang (Ba Na Hills + Hoi An) Explorer hits Vietnam's highest-rated northern and central sights without rushing.",
      },
    ],
  },
  {
    slug: "bali-indonesia-tours-from-sri-lanka",
    shortName: "Bali",
    countryLabel: "Indonesia",
    title: "Bali Tour Packages from Sri Lanka (Ubud Villas, Nusa Penida & Seminyak)",
    metaTitle: "Bali Tour Packages from Sri Lanka for Couples & Honeymoon | Tucan Holidays",
    tagline: "Visa on Arrival for Sri Lankans • Private Pool Villas & Island Temples",
    seoDescription:
      "Romantic Bali tour packages from Sri Lanka for couples, honeymooners & friends. Private Ubud pool villas, Nusa Penida cliff views, Kintamani swing, and smooth Visa on Arrival.",
    targetKeywords: [
      "Bali tour packages from Sri Lanka for couples",
      "Bali honeymoon package price in Sri Lanka",
      "Bali visa on arrival for Sri Lankan passport",
    ],
    tier: "visa-easy-luxury",
    tierLabel: "Visa-Easy & Quick Luxury",
    heroImage: "/images/hero/bali.webp",
    flightTimeFromCmb: "6 hrs 30 mins – 8 hrs (via KUL / SIN)",
    airlinesFromCmb: ["Malaysia Airlines", "Singapore Airlines", "Batik Air", "AirAsia"],
    bestTimeToVisit: "April to October (Dry Sunny Season)",
    currency: "Indonesian Rupiah (IDR)",
    visaBadge: "Visa on Arrival (VOA / e-VOA)",
    visaSummaryForSriLankans:
      "Sri Lankan passport holders enjoy easy Visa on Arrival (IDR 500,000, ~30 days) or pre-paid e-VOA at Denpasar Airport—we pre-register your e-VOA and Bali tourist levy.",
    startingPriceLkr: "LKR 289,000",
    numericPriceLkr: 289000,
    popularCities: ["Ubud", "Seminyak", "Nusa Penida", "Uluwatu"],
    whyVisit: [
      "Seamless Visa on Arrival / e-VOA with zero embassy interview hassle",
      "Designer private pool villas in Ubud rainforests at incredible LKR value",
      "Iconic spots: Tegalalang Rice Terraces, Bali Swing, Uluwatu Kecak Sunset & Nusa Penida",
      "Sri Lanka's fastest-growing honeymoon & young couples' getaway",
    ],
    highlightsGallery: [
      {
        title: "Ubud Rainforest Pool Villas",
        tag: "Romantic Luxury",
        image:
          "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop",
        description:
          "Wake up to misty jungle valleys with floating flower-petal breakfasts.",
      },
      {
        title: "Kelingking Beach, Nusa Penida",
        tag: "Island Excursion",
        image:
          "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=1200&auto=format&fit=crop",
        description:
          "Fast-boat island tour to T-Rex cliffs, Angel's Billabong, and Crystal Bay.",
      },
      {
        title: "Ulun Danu Beratan & Rice Terraces",
        tag: "Sacred Bali",
        image:
          "https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=1200&auto=format&fit=crop",
        description:
          "Lakeside Hindu temples, Tanah Lot sunsets, and emerald Tegalalang terraces.",
      },
    ],
    fiveCs: {
      culture:
        "Sacred Tirta Empul water purification, Ubud Royal Palace, and dramatic cliffside Kecak fire dances at Uluwatu.",
      cuisine:
        "Jimbaran Bay grilled seafood sunsets, Ubud organic farm-to-table cafes, and romantic candlelit villa dinners.",
      community:
        "Private English-speaking Balinese driver-guides and heritage batik & silver artisans in Mas Village.",
      content:
        "Bali Swing jungle silhouettes, floating breakfasts, and Nusa Penida turquoise coves.",
      customisation:
        "Upgrade to private 1-bedroom Ubud pool villas, couple Balinese spa rituals, or Nusa Dua beachfront resorts.",
    },
    faqs: [
      {
        question: "Can Sri Lankans get Visa on Arrival in Bali?",
        answer:
          "Yes! Sri Lankan passport holders are eligible for Indonesia's 30-day Visa on Arrival (or online e-VOA) at Bali Denpasar Airport (DPS). We handle your e-VOA before you fly so you breeze past queues.",
      },
      {
        question: "What is included in Tucan's 6-day Bali couple package?",
        answer:
          "Return flights from CMB, split stay in Ubud + Seminyak/Kuta, private airport transfers, Nusa Penida West Tour, Kintamani & Bali Swing tour, and daily breakfast.",
      },
    ],
  },
  {
    slug: "india-tours-from-sri-lanka",
    shortName: "India",
    countryLabel: "India",
    title: "India Tour Packages from Sri Lanka (Golden Triangle, Kashmir & Dambadiva)",
    metaTitle: "India Tour Packages from Sri Lanka | Golden Triangle, Kashmir & Dambadiva | Tucan Holidays",
    tagline: "1.5–3.5 hr Direct CMB Flights • Heritage Circuits, Himalayas & Buddhist Pilgrimages",
    seoDescription:
      "Curated India tour packages from Sri Lanka: Delhi-Agra-Jaipur Golden Triangle, scenic Kashmir & Himachal snow tours, Kerala backwaters, and Dambadiva Buddhist pilgrimage tours.",
    targetKeywords: [
      "India tour packages from Sri Lanka",
      "Shimla Manali tour package from Sri Lanka",
      "Dambadiva pilgrimage tour packages from Sri Lanka",
      "Kashmir tour package from Sri Lanka",
      "Golden Triangle India tour from Colombo",
    ],
    tier: "cultural-regional",
    tierLabel: "Cultural, Pilgrimage & Regional",
    heroImage:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1600&auto=format&fit=crop",
    flightTimeFromCmb: "1 hr 25 mins (Chennai) – 3 hrs 45 mins (Delhi)",
    airlinesFromCmb: ["SriLankan Airlines", "IndiGo", "Air India", "FitsAir"],
    bestTimeToVisit: "October to March (Golden Triangle/Dambadiva) • April to August (Kashmir)",
    currency: "Indian Rupee (INR)",
    visaBadge: "Indian e-Tourist Visa (30 Days / 1 Year)",
    visaSummaryForSriLankans:
      "Fast Indian e-Tourist Visa processing in 48–72 hours via our Colombo desk, including senior citizen & pilgrimage group batch submissions.",
    startingPriceLkr: "LKR 195,000",
    numericPriceLkr: 195000,
    popularCities: [
      "Shimla & Manali",
      "Delhi",
      "Agra (Taj Mahal)",
      "Jaipur",
      "Bodh Gaya (Dambadiva)",
      "Srinagar (Kashmir)",
    ],
    whyVisit: [
      "Short direct flights from Colombo to Delhi, Mumbai, Chennai, Bengaluru & Kochi",
      "Iconic Golden Triangle (Taj Mahal, Amber Fort) plus snow-capped Kashmir houseboats",
      "Respectful, deeply guided Dambadiva Buddhist Circuit (Lumbini, Bodh Gaya, Sarnath, Kushinagar)",
      "Familiar hospitality, vegetarian/Sri Lankan group kitchen options on pilgrimage departures",
    ],
    highlightsGallery: [
      {
        title: "Taj Mahal Sunrise, Agra",
        tag: "Wonder of the World",
        image:
          "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1200&auto=format&fit=crop",
        description:
          "Dawn entry into the ivory-white marble mausoleum along the Yamuna River.",
      },
      {
        title: "Jaipur Amber Fort & Pink City",
        tag: "Royal Rajasthan",
        image:
          "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1200&auto=format&fit=crop",
        description:
          "Hawa Mahal, City Palace, and vibrant Rajasthani textile & gemstone bazaars.",
      },
      {
        title: "Kashmir Dal Lake & Gulmarg Snow",
        tag: "Himalayan Escape",
        image:
          "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?q=80&w=1200&auto=format&fit=crop",
        description:
          "Shikara boat rides across Srinagar's Dal Lake and Gulmarg Gondola snow peaks.",
      },
    ],
    fiveCs: {
      culture:
        "Mughal masterpieces in Agra, Rajput forts in Jaipur, and sacred Buddhist shrines across Bodh Gaya & Sarnath.",
      cuisine:
        "Royal Mughlai, Rajasthani thalis, and clean hygienic Sri Lankan-friendly catering on Dambadiva tours.",
      community:
        "Experienced Sinhala/Tamil/English tour managers caring for elderly pilgrims and multi-gen families.",
      content:
        "Taj Mahal sunrise reflections, pink sandstone palaces, and Kashmir snow-dusted valleys.",
      customisation:
        "Choose between Golden Triangle heritage, Kashmir snow & houseboats, Kerala houseboats, or Dambadiva group circuits.",
    },
    faqs: [
      {
        question: "Do you organize Dambadiva Buddhist pilgrimage tours from Colombo?",
        answer:
          "Yes! Our Dambadiva fixed departures include return CMB flights, clean comfortable hotels, AC coaches, Sinhala-speaking pilgrimage guides, and Sri Lankan meal menus tailored for senior devotees.",
      },
      {
        question: "How fast is the Indian e-Visa for Sri Lankan citizens?",
        answer:
          "Indian e-Tourist Visas typically approve within 2 to 4 working days. Tucan Holidays completes the full online application for our guests.",
      },
    ],
  },
  {
    slug: "azerbaijan-turkey-tours-from-sri-lanka",
    shortName: "Azerbaijan & Turkey",
    countryLabel: "Azerbaijan & Turkey",
    title: "Azerbaijan (Baku) & Turkey Tour Packages from Sri Lanka",
    metaTitle: "Azerbaijan Baku & Turkey Tour Packages from Sri Lanka | e-Visa | Tucan Holidays",
    tagline: "European-Vibe Skylines & Hot Air Balloons • Fast e-Visa Alternatives to Schengen",
    seoDescription:
      "Trending Azerbaijan (Baku & Shahdag) and Turkey (Istanbul & Cappadocia) tour packages from Sri Lanka with easy e-Visa assistance, Emirates/Qatar/Turkish flights from CMB.",
    targetKeywords: [
      "Azerbaijan Baku tour package from Sri Lanka",
      "Turkey tour packages from Sri Lanka",
      "European vibe countries easy visa for Sri Lankans",
    ],
    tier: "long-haul-trending",
    tierLabel: "Trending Eurasian Escapes",
    heroImage:
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=1600&auto=format&fit=crop",
    flightTimeFromCmb: "6 hrs 45 mins – 9 hrs (via DXB / DOH / IST)",
    airlinesFromCmb: ["Turkish Airlines", "Qatar Airways", "Emirates", "Air Arabia"],
    bestTimeToVisit: "April to October (Spring/Autumn) • Dec–Feb for Shahdag Snow",
    currency: "Azerbaijani Manat (AZN) / Turkish Lira (TRY)",
    visaBadge: "Fast 3-Day ASAN e-Visa (Azerbaijan)",
    visaSummaryForSriLankans:
      "Azerbaijan offers Sri Lankans a fast 3-day online ASAN e-Visa! For Turkey, our Colombo & London desks coordinate full embassy/VFS sticker visa files or eligible conditional e-Visas.",
    startingPriceLkr: "LKR 365,000",
    numericPriceLkr: 365000,
    popularCities: ["Baku", "Shahdag / Gabala", "Istanbul", "Cappadocia", "Pamukkale"],
    whyVisit: [
      "European architecture, café culture & snow mountains without Schengen visa wait times",
      "Baku's Flame Towers, Maiden Tower & winter snow fun at Shahdag Mountain Resort",
      "Istanbul's Bosphorus strait paired with iconic sunrise hot air balloons in Cappadocia",
      "Unbeatable LKR value on 4★/5★ boutique cave hotels and historic city stays",
    ],
    highlightsGallery: [
      {
        title: "Cappadocia Sunrise Balloons, Turkey",
        tag: "Bucket List",
        image:
          "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=1200&auto=format&fit=crop",
        description:
          "Hundreds of hot air balloons floating over fairy-chimney valleys at dawn.",
      },
      {
        title: "Baku Flame Towers & Old City, Azerbaijan",
        tag: "Eurasian Gem",
        image:
          "https://images.unsplash.com/photo-1640894236254-589bd188cda7?q=80&w=1200&auto=format&fit=crop",
        description:
          "Caspian Sea boulevards, UNESCO Icherisheher walls, and futuristic Heydar Aliyev Center.",
      },
      {
        title: "Istanbul Bosphorus & Grand Bazaar",
        tag: "Two Continents",
        image:
          "https://images.unsplash.com/photo-1527838832700-5059252407fa?q=80&w=1200&auto=format&fit=crop",
        description:
          "Where Europe meets Asia—Blue Mosque, Hagia Sophia, and private Bosphorus yachts.",
      },
    ],
    fiveCs: {
      culture:
        "Silk Road caravanserais, Ottoman mosques, and Baku's fire-worshipping Ateshgah heritage.",
      cuisine:
        "100% halal kebabs, Turkish baklava, Azerbaijani plov feasts, and Bosphorus tea gardens.",
      community:
        "Supporting local carpet weavers in Cappadocia and family-run Caucasus mountain lodges.",
      content:
        "Fairy chimney sunrise terraces, Caspian boulevard skylines, and snow-covered Shahdag slopes.",
      customisation:
        "Book standalone 6-day Baku & Gabala packages or combine Baku + Istanbul & Cappadocia in 10 days.",
    },
    faqs: [
      {
        question: "Why is Baku (Azerbaijan) so popular with Sri Lankans right now?",
        answer:
          "Baku gives you European boulevards, snow mountains (Gabala/Shahdag), and luxury shopping at half the cost of Western Europe—with a quick 3-working-day ASAN e-Visa for Sri Lankan passport holders.",
      },
      {
        question: "Do you handle Turkey visa assistance from Colombo?",
        answer:
          "Yes. We prepare your complete Turkey tourist visa file (cover letter, confirmed flights, hotels, bank checklist) or check if you qualify for a Turkish e-Visa via valid US/UK/Schengen visas.",
      },
    ],
  },
  {
    slug: "europe-uk-tours-from-sri-lanka",
    shortName: "Europe & UK",
    countryLabel: "Europe & United Kingdom",
    title: "Europe (Schengen) & UK Tour Packages from Sri Lanka",
    metaTitle: "Europe Schengen & UK Tour Packages from Sri Lanka | London Desk | Tucan Holidays",
    tagline: "Backed by Our London HQ • Complete Schengen & UK Visa File Preparation",
    seoDescription:
      "Bespoke & escorted Europe Schengen and UK holiday packages from Sri Lanka. London, Paris, Swiss Alps, Rome & VFR extensions backed by our London HQ & Colombo visa specialists.",
    targetKeywords: [
      "Europe tour packages from Sri Lanka",
      "Schengen visa assistance in Colombo Sri Lanka",
      "UK holiday packages from Sri Lanka",
    ],
    tier: "long-haul-trending",
    tierLabel: "Long-Haul & London HQ Flagship",
    heroImage:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1600&auto=format&fit=crop",
    flightTimeFromCmb: "10 hrs 30 mins – 13 hrs (Direct CMB → LHR or 1-stop)",
    airlinesFromCmb: ["SriLankan Airlines", "Emirates", "Qatar Airways", "British Airways"],
    bestTimeToVisit: "April to October (Spring/Summer) • Dec Christmas Markets",
    currency: "GBP (£) / Euro (€) / CHF",
    visaBadge: "Full UK & Schengen Visa File Desk",
    visaSummaryForSriLankans:
      "Our Colombo & London teams prepare bulletproof VFS Global Schengen & UK Standard Visitor Visa files—verified hotel bookings, flight itineraries, day-by-day plans & cover letters.",
    startingPriceLkr: "LKR 685,000",
    numericPriceLkr: 685000,
    popularCities: ["London", "Paris", "Lucerne & Mt. Titlis", "Rome & Venice"],
    whyVisit: [
      "Operated directly with our London HQ for unmatched UK & European supplier rates",
      "Expert VFS Colombo visa documentation support to maximize approval confidence",
      "Flexible extensions for Visiting Friends & Relatives (VFR) in London, Manchester, or Europe",
      "Scenic Swiss mountain rail, Eiffel Tower, and Vatican City private or escorted tours",
    ],
    highlightsGallery: [
      {
        title: "London Westminster & Royal Parks",
        tag: "Tucan HQ City",
        image:
          "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1200&auto=format&fit=crop",
        description:
          "Direct SriLankan flights from CMB into Heathrow with seamless London concierge support.",
      },
      {
        title: "Paris Eiffel Tower & Seine Cruise",
        tag: "Romantic Capital",
        image:
          "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1200&auto=format&fit=crop",
        description:
          "Eurostar from London to Paris, Louvre highlights, and evening Seine river cruises.",
      },
      {
        title: "Swiss Alps & Mount Titlis",
        tag: "Alpine Snow",
        image:
          "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=1200&auto=format&fit=crop",
        description:
          "Rotating Rotair cable car to 3,020m eternal snow peaks above Lucerne.",
      },
    ],
    fiveCs: {
      culture:
        "London royal palaces, Louvre masterpieces, Roman Colosseum, and Renaissance Florence.",
      cuisine:
        "Parisian patisseries, Swiss alpine fondue, Italian trattorias, and London's finest global dining.",
      community:
        "On-the-ground London management team supporting Sri Lankan families throughout their European circuit.",
      content:
        "Snow-capped Jungfrau/Titlis peaks, Eiffel Tower sparkles, and Thames twilight panoramas.",
      customisation:
        "Add extra days in London to visit family/children studying in the UK, or customize rail-only Swiss escapes.",
    },
    faqs: [
      {
        question: "How far in advance should Sri Lankans apply for a Schengen or UK visa?",
        answer:
          "We recommend starting 10 to 12 weeks before your travel date—especially for April and August holidays—so VFS Global biometric slots in Colombo can be secured comfortably.",
      },
      {
        question: "Can I extend my London or Europe tour to stay with relatives?",
        answer:
          "Yes! Because Tucan Holidays operates in both London and Colombo, we routinely tailor flight dates so you can stay with family in the UK before or after your guided tour.",
      },
    ],
  },
  {
    slug: "japan-tours-from-sri-lanka",
    shortName: "Japan",
    countryLabel: "Japan",
    title: "Japan Tour Packages from Sri Lanka (Tokyo, Hakone, Mt. Fuji & Kyoto)",
    metaTitle: "Japan Tour Packages from Sri Lanka | Tokyo, Fuji & Kyoto in LKR | Tucan Holidays",
    tagline: "Shinkansen Bullet Trains, Mount Fuji Vistas, Ancient Kyoto Shrines & Tokyo Skylines",
    seoDescription:
      "Book 8-day Japan tour packages from Colombo (CMB) in transparent LKR—featuring Tokyo, Hakone & Mount Fuji, Kyoto shrines, 4★ hotels, Shinkansen rail, and full VFS Colombo Japan visa guidance.",
    targetKeywords: [
      "Japan tour packages from Sri Lanka",
      "Tokyo Kyoto tour package price in Sri Lanka",
      "Japan visa assistance Colombo",
    ],
    tier: "long-haul-trending",
    tierLabel: "Long-Haul & Trending",
    heroImage:
      "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=1600&auto=format&fit=crop",
    flightTimeFromCmb: "9 hrs (Direct CMB → NRT / 1-Stop via SIN/KUL/BKK)",
    airlinesFromCmb: ["SriLankan Airlines", "Singapore Airlines", "Malaysia Airlines", "ANA"],
    bestTimeToVisit: "March–May (Cherry Blossom) • October–November (Autumn Foliage) • Dec–Feb (Winter Snow)",
    currency: "Japanese Yen (JPY)",
    visaBadge: "Japan Sticker Visa (VFS Colombo Guidance Included)",
    visaSummaryForSriLankans:
      "Sri Lankan passport holders apply 4–6 weeks before departure via VFS Colombo. Tucan Holidays prepares your complete Embassy Schedule of Stay (Taizai Yoteihyo), verified hotel/flight vouchers, and cover letter.",
    startingPriceLkr: "LKR 954,000",
    numericPriceLkr: 954000,
    popularCities: ["Tokyo", "Hakone (Mt. Fuji)", "Kyoto", "Nara", "Osaka"],
    whyVisit: [
      "Seamless 1-week Golden Route linking Tokyo, Mount Fuji/Hakone, and historic Kyoto by Shinkansen",
      "World-class safety, cleanliness, and unforgettable spring sakura or autumn koyo landscapes",
      "Licensed English-speaking local guides plus Halal & vegetarian dining coordination on request",
      "Backed by Tucan Holidays' Colombo & London Dual-Jurisdiction Desk with full visa dossier prep",
    ],
    highlightsGallery: [
      {
        title: "Mount Fuji & Lake Ashi, Hakone",
        tag: "Iconic Vista",
        image:
          "https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=1200&auto=format&fit=crop",
        description: "Cruising volcanic Lake Ashi with snow-capped Mount Fuji towering in the distance.",
      },
      {
        title: "Fushimi Inari & Arashiyama, Kyoto",
        tag: "Cultural Heritage",
        image:
          "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop",
        description: "Walk beneath vermilion torii gates and serene bamboo groves in imperial Kyoto.",
      },
      {
        title: "Shibuya, Asakusa & Ginza, Tokyo",
        tag: "Modern & Traditional",
        image:
          "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1200&auto=format&fit=crop",
        description: "From centuries-old Senso-ji Temple to neon Shibuya Crossing and Ginza boutiques.",
      },
    ],
    fiveCs: {
      culture: "Shinto shrines, Kyoto geisha districts, Zen gardens, and traditional matcha tea rooms.",
      cuisine: "Artisan ramen, fresh sushi, wagyu options, plus pre-arranged Halal & vegetarian meals.",
      community: "Licensed Japanese local guides and vetted 4★ Shinjuku, Hakone & Kyoto Station stays.",
      content: "Vermilion torii gates, Shinkansen bullet train views, and Tokyo twilight skylines.",
      customisation: "Add Tokyo Disneyland/DisneySea, Universal Studios Osaka, or extra Hiroshima nights.",
    },
    faqs: [
      {
        question: "How early should Sri Lankan passport holders apply for a Japan tourist visa?",
        answer:
          "Apply 4 to 6 weeks prior to your CMB departure date. Our Colombo visa desk builds your complete Japan Embassy Schedule of Stay, confirmed hotel vouchers, and document checklist.",
      },
    ],
  },
  {
    slug: "china-tours-from-sri-lanka",
    shortName: "China",
    countryLabel: "China",
    title: "China Tour Packages from Sri Lanka (Beijing, Great Wall & Shanghai)",
    metaTitle: "China Tour Packages from Sri Lanka | Beijing & Shanghai in LKR | Tucan Holidays",
    tagline: "Imperial Courtyards, the Great Wall, High-Speed Rail & Neon Shanghai Skylines",
    seoDescription:
      "Explore 7-day China tour packages from Colombo (CMB) in LKR—covering Beijing's Great Wall, Forbidden City & Temple of Heaven plus Shanghai's Bund & Yu Garden with full China visa guidance.",
    targetKeywords: [
      "China tour packages from Sri Lanka",
      "Beijing Shanghai tour package price in Sri Lanka",
      "China tourist visa assistance Colombo",
    ],
    tier: "long-haul-trending",
    tierLabel: "Long-Haul & Trending",
    heroImage:
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=1600&auto=format&fit=crop",
    flightTimeFromCmb: "7–9 hrs (CMB → PEK / PVG via Direct / 1-Stop Hub)",
    airlinesFromCmb: ["SriLankan Airlines", "China Eastern", "China Southern", "Air China"],
    bestTimeToVisit: "April–June & September–November (Crisp Skies & Pleasant Temperatures)",
    currency: "Chinese Yuan Renminbi (CNY)",
    visaBadge: "China Tourist Visa (Colombo Guidance Included)",
    visaSummaryForSriLankans:
      "Sri Lankan ordinary passport holders (6+ months validity) require a Chinese L-Tourist Visa via the Embassy of China in Colombo. Tucan Holidays prepares your invitation/itinerary pack and guides every step.",
    startingPriceLkr: "LKR 564,000",
    numericPriceLkr: 564000,
    popularCities: ["Beijing", "Shanghai", "Xi'an (Optional)", "Guangzhou"],
    whyVisit: [
      "Walk along the Mutianyu or Badaling Great Wall and step inside Beijing's imperial Forbidden City",
      "Experience China's 300+ km/h high-speed rail or domestic hop straight into futuristic Shanghai",
      "Stroll The Bund's illuminated skyline, Ming-era Yu Garden, and bustling Nanjing Road shopping",
      "Muslim-friendly Halal & vegetarian dining coordinated smoothly alongside Colombo & London support",
    ],
    highlightsGallery: [
      {
        title: "Mutianyu & Badaling Great Wall",
        tag: "World Wonder",
        image:
          "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=1200&auto=format&fit=crop",
        description: "Ascend watchtowers winding across dramatic mountain ridges north of Beijing.",
      },
      {
        title: "Forbidden City & Temple of Heaven",
        tag: "Imperial Heritage",
        image:
          "https://images.unsplash.com/photo-1584646098378-0874589d76b1?q=80&w=1200&auto=format&fit=crop",
        description: "Explore golden-roofed imperial courtyards and centuries-old ceremonial halls.",
      },
      {
        title: "The Bund & Yu Garden, Shanghai",
        tag: "Neon Skyline",
        image:
          "https://images.unsplash.com/photo-1538428494232-9c0d8a3ab403?q=80&w=1200&auto=format&fit=crop",
        description: "Historic colonial waterfront facing Pudong's futuristic skyscrapers across the Huangpu River.",
      },
    ],
    fiveCs: {
      culture: "Imperial dynasties in Beijing paired with classical Jiangnan gardens and modern Shanghai.",
      cuisine: "Authentic Peking duck, dim sum, plus pre-coordinated Muslim-friendly and vegetarian dining.",
      community: "Experienced English-speaking Chinese guides and vetted 4★ Wangfujing & Nanjing Road stays.",
      content: "Great Wall ridge panoramas, Temple of Heaven symmetry, and neon Bund night reflections.",
      customisation: "Extend by 2 nights to Xi'an for the Terracotta Warriors or add Shanghai Disneyland.",
    },
    faqs: [
      {
        question: "What passport validity is needed for a China tour from Sri Lanka?",
        answer:
          "Your Sri Lankan passport should be valid for at least 6 months beyond your return date with at least 2 blank visa pages. Our Colombo desk handles your complete China visa dossier.",
      },
    ],
  },
];

export function getDestinationBySlug(slug: string): DestinationHub | undefined {
  return destinations.find((d) => d.slug === slug);
}

export function getAllDestinationSlugs(): string[] {
  return destinations.map((d) => d.slug);
}
