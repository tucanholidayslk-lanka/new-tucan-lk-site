import type { LkrBracket } from "./siteConfig";
import type { FiveCs } from "./destinations";
import { packagesExtra } from "./packagesExtra";

export type TravelStyleSlug =
  | "fixed-departure-group-tours"
  | "tailor-made-private-holidays"
  | "overseas-honeymoon-packages"
  | "family-and-kids-holidays"
  | "dambadiva-and-pilgrimage-tours"
  | "corporate-mice-and-incentive-travel";

export interface ItineraryDay {
  day: number | string;
  title: string;
  location: string;
  mealsIncluded: string;
  description: string;
  hotel: string;
}

export interface GalleryPhoto {
  url: string;
  caption: string;
  location?: string;
}

export interface PackageDetail {
  slug: string;
  name: string;
  tagline: string;
  destinationSlug: string;
  destinationName: string;
  duration: string;
  startingPriceLkr: string;
  numericPriceLkr: number;
  lkrBracket: Exclude<LkrBracket["id"], "all">;
  depositLkr: string;
  rating: number;
  reviewsCount: number;
  hotelCategory: string;
  boardBasis: string;
  cmbFlightSummary: string;
  visaBadge: string;
  styles: TravelStyleSlug[];
  heroImage: string;
  galleryImages: GalleryPhoto[];
  overview: string;
  highlights: string[];
  fiveCs: FiveCs;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  faqs: { question: string; answer: string }[];
  targetKeywords: string[];
  isFeatured?: boolean;
  isNewYearSpecial?: boolean;
}

export const corePackages: PackageDetail[] = [
  {
    slug: "bangkok-pattaya-5-day-shopping-escape",
    name: "Bangkok & Pattaya 5-Day Shopping & Family Escape",
    tagline:
      "Direct CMB flights, Pratunam shopping hub stay, Coral Island speedboat & Safari World Marine Park",
    destinationSlug: "thailand-tours-from-sri-lanka",
    destinationName: "Thailand",
    duration: "5 Days / 4 Nights",
    startingPriceLkr: "LKR 239,000",
    numericPriceLkr: 239000,
    lkrBracket: "150k-250k",
    depositLkr: "LKR 45,000 pp",
    rating: 4.9,
    reviewsCount: 312,
    hotelCategory: "4★ Central Pratunam & Pattaya Beach",
    boardBasis: "Daily Breakfast + Selected Lunches & Dinners",
    cmbFlightSummary: "Direct SriLankan / Thai Airways CMB → BKK (3h 35m)",
    visaBadge: "Visa / ETA Assistance Included",
    styles: ["fixed-departure-group-tours", "family-and-kids-holidays", "tailor-made-private-holidays"],
    isFeatured: true,
    isNewYearSpecial: true,
    heroImage:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=1600&auto=format&fit=crop",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=1200&auto=format&fit=crop",
        caption: "Wat Arun & Chao Phraya River Sunset Cruise in Bangkok",
        location: "Bangkok, Thailand",
      },
      {
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
        caption: "Speedboat excursion to Coral Island (Koh Larn) turquoise sands",
        location: "Pattaya Coast",
      },
      {
        url: "https://images.unsplash.com/photo-1563492065599-3520f775eeed?q=80&w=1200&auto=format&fit=crop",
        caption: "Steps from Platinum Fashion Mall, MBK & Pratunam Wholesale Market",
        location: "Pratunam, Bangkok",
      },
      {
        url: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=1200&auto=format&fit=crop",
        caption: "Safari World & Marine Park family wildlife shows",
        location: "Min Buri, Bangkok",
      },
      {
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
        caption: "Nong Nooch Tropical Botanical Garden & Thai Cultural Village",
        location: "Pattaya",
      },
    ],
    overview:
      "Designed specifically for Sri Lankan families, shoppers, and first-time flyers departing Colombo (CMB), this bestselling 5-day Thailand itinerary pairs two breezy coastal nights in Pattaya with two prime shopping nights right in Bangkok's Pratunam district. Travel stress-free with transparent all-in LKR pricing, 23kg–30kg checked luggage for shopping hauls, and an experienced tour leader.",
    highlights: [
      "Return direct economy flights from Colombo (CMB) with 30kg baggage allowance",
      "2 Nights 4★ Pattaya resort + 2 Nights 4★ Pratunam central Bangkok hotel",
      "Coral Island (Koh Larn) speedboat tour with Indian/Thai buffet lunch",
      "Full-day Safari World & Marine Park entry with dolphin & spy-war shows",
      "Evening Chao Phraya Princess Dinner Cruise & free Pratunam shopping day",
    ],
    fiveCs: {
      culture:
        "Guided Golden Buddha & Marble Temple tour plus Nong Nooch traditional Thai dance showcase.",
      cuisine:
        "Daily international hotel breakfasts, Coral Island buffet lunch, and Chao Phraya river dinner cruise (halal & vegetarian menus available).",
      community:
        "Escorted by Sri Lankan tour managers on group departures, with licensed Thai local guides.",
      content:
        "Floating river skyline photos, Coral Island turquoise waters, and Nong Nooch manicured gardens.",
      customisation:
        "Extend by 2 nights to Phuket/Krabi or upgrade to private MPV transfers and 5★ Siam Kempinski.",
    },
    itinerary: [
      {
        day: 1,
        title: "Colombo (CMB) to Bangkok & Pattaya Transfer",
        location: "Colombo → Bangkok → Pattaya",
        mealsIncluded: "In-flight & Welcome Dinner",
        description:
          "Board your direct flight from Bandaranaike International Airport (CMB) to Bangkok Suvarnabhumi (BKK). Meet our airport representative and travel 2 hours via luxury AC coach directly to Pattaya. Check in, unwind by the pool, and enjoy an optional evening Alcazar Cabaret Show.",
        hotel: "4★ Pattaya Beach / Central Resort",
      },
      {
        day: 2,
        title: "Coral Island (Koh Larn) Speedboat & Nong Nooch Village",
        location: "Pattaya & Koh Larn",
        mealsIncluded: "Breakfast & Buffet Lunch",
        description:
          "After breakfast, board a speedboat across shimmering Gulf waters to Coral Island for swimming, optional parasailing, or banana-boat rides. Return for lunch followed by an afternoon at Nong Nooch Tropical Garden & Cultural Show.",
        hotel: "4★ Pattaya Beach / Central Resort",
      },
      {
        day: 3,
        title: "Bangkok Temple Highlights & Chao Phraya Dinner Cruise",
        location: "Pattaya → Bangkok",
        mealsIncluded: "Breakfast & Cruise Dinner",
        description:
          "Drive back to Bangkok with a Gems Gallery & city landmark stop, visiting the Golden Buddha (Wat Traimit) and Marble Temple. Check into your central Pratunam hotel, then sail along the illuminated Chao Phraya River on a 2-hour luxury buffet dinner cruise.",
        hotel: "4★ Pratunam Central Hotel, Bangkok",
      },
      {
        day: 4,
        title: "Safari World & Marine Park + Pratunam Shopping",
        location: "Bangkok",
        mealsIncluded: "Breakfast & Park Buffet Lunch",
        description:
          "Spend the morning and afternoon at Thailand's favourite family park—Safari World open-air drive-through zoo and Marine Park live shows. Return by late afternoon for prime shopping at Platinum Fashion Mall, Pratunam Night Market, and Big C Supercenter.",
        hotel: "4★ Pratunam Central Hotel, Bangkok",
      },
      {
        day: 5,
        title: "ICONSIAM / MBK Last-Minute Shopping & Fly to Colombo",
        location: "Bangkok → Colombo (CMB)",
        mealsIncluded: "Breakfast",
        description:
          "Enjoy a relaxed morning to pick up last-minute souvenirs at MBK Center or ICONSIAM before your private airport transfer to BKK for your direct return flight to Colombo.",
        hotel: "Return Flight Home",
      },
    ],
    inclusions: [
      "Return economy airfare from Colombo (CMB) with checked baggage",
      "4 nights accommodation at handpicked 4★ hotels with daily breakfast",
      "Coral Island speedboat tour, Safari World & Marine Park, and Chao Phraya Dinner Cruise",
      "All airport & inter-city air-conditioned transfers",
      "Thailand visa/ETA documentation assistance from our Colombo desk",
    ],
    exclusions: [
      "Optional Alcazar Show or Pattaya water-sports upgrades",
      "Personal shopping expenses & porterage tips",
      "Travel insurance (available on request from LKR 4,500)",
    ],
    faqs: [
      {
        question: "Is the hotel in Bangkok close to Pratunam and Platinum Mall?",
        answer:
          "Yes! We specifically book central Pratunam or Ratchaprasong 4★ hotels within a 5–10 minute walk of Platinum Fashion Mall, Palladium, and Big C so families save on tuk-tuk/taxi fares.",
      },
      {
        question: "Can I join this as a private family trip instead of a group tour?",
        answer:
          "Absolutely. Every Tucan Holidays Thailand package can be booked as a fixed-departure group tour with a Sri Lankan tour leader OR as a private tailor-made family departure on your preferred dates.",
      },
    ],
    targetKeywords: [
      "Bangkok Pattaya tour package price in Sri Lanka",
      "Thailand tour packages from Sri Lanka",
      "Thailand tour cost from Sri Lanka in rupees",
    ],
  },
  {
    slug: "kuala-lumpur-genting-4-night-family-getaway",
    name: "Kuala Lumpur & Genting Highlands 4-Night Family Getaway",
    tagline:
      "Short 3.5-hour direct CMB flight • Awana SkyWay Cable Car, Batu Caves & Sunway Lagoon option",
    destinationSlug: "malaysia-tours-from-sri-lanka",
    destinationName: "Malaysia",
    duration: "5 Days / 4 Nights",
    startingPriceLkr: "LKR 185,000",
    numericPriceLkr: 185000,
    lkrBracket: "150k-250k",
    depositLkr: "LKR 35,000 pp",
    rating: 4.9,
    reviewsCount: 248,
    hotelCategory: "4★ Bukit Bintang & Genting Resort",
    boardBasis: "Daily Breakfast",
    cmbFlightSummary: "Direct SriLankan / Malaysia Airlines / AirAsia CMB → KUL (3h 45m)",
    visaBadge: "MDAC & e-Visa Support Included",
    styles: ["fixed-departure-group-tours", "family-and-kids-holidays", "tailor-made-private-holidays"],
    isFeatured: true,
    isNewYearSpecial: true,
    heroImage:
      "https://images.unsplash.com/photo-1597148543182-830ef7bbb904?q=80&w=1600&auto=format&fit=crop",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1597148543182-830ef7bbb904?q=80&w=1200&auto=format&fit=crop",
        caption: "Petronas Twin Towers & KLCC Park illuminated at dusk",
        location: "Kuala Lumpur",
      },
      {
        url: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=1200&auto=format&fit=crop",
        caption: "Bukit Bintang shopping, Pavilion KL & Jalan Alor street food",
        location: "Bukit Bintang, KL",
      },
      {
        url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
        caption: "Awana SkyWay gondola ascending into cool Genting Highlands clouds",
        location: "Genting Highlands",
      },
      {
        url: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?q=80&w=1200&auto=format&fit=crop",
        caption: "Iconic Batu Caves golden statue and 272 colourful steps",
        location: "Selangor, Malaysia",
      },
      {
        url: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1200&auto=format&fit=crop",
        caption: "Optional upgrade to Sunway Lagoon 6-Park Adventure Day",
        location: "Sunway City",
      },
    ],
    overview:
      "Sri Lanka's best-value international family holiday! Fly just 3 hours 45 minutes direct from Colombo into Kuala Lumpur, stay steps from Bukit Bintang's malls and halal restaurants, ride the Awana SkyWay cable car above tropical rainforests to cool Genting Highlands, and enjoy effortless sightseeing across Batu Caves, KL Tower, and Putrajaya.",
    highlights: [
      "Return CMB–KUL flights with checked baggage & airport transfers",
      "1 Night cool-climate Genting Highlands + 3 Nights central Bukit Bintang 4★ stay",
      "Two-way Awana SkyWay Cable Car ticket & Genting Premium Outlets stop",
      "Half-day KL City Tour: Petronas Twin Towers photo stop, King's Palace & Independence Square",
      "En-route Batu Caves visit + optional Sunway Lagoon 6-Park full-day pass",
    ],
    fiveCs: {
      culture:
        "Batu Caves Hindu shrine, KL Sultan Abdul Samad heritage plaza, and Chin Swee mountain temple.",
      cuisine:
        "100% halal-friendly Malaysian nasi lemak, Jalan Alor satay, and Brickfields South Asian dining.",
      community:
        "Friendly English/Tamil/Malay-speaking local guides and Sri Lankan tour leaders on group departures.",
      content:
        "Petronas Twin Towers night reflections, Batu Caves rainbow steps, and Genting cloud-top views.",
      customisation:
        "Add Sunway Lagoon Theme Park, Aquaria KLCC, or extend to Langkawi / Singapore.",
    },
    itinerary: [
      {
        day: 1,
        title: "Colombo to Kuala Lumpur & Putrajaya Orientation",
        location: "Colombo → Kuala Lumpur",
        mealsIncluded: "In-flight",
        description:
          "Fly direct from CMB to KLIA. Meet your Tucan Holidays chauffeur/guide, stop by Putrajaya's lakeside Pink Mosque and Prime Minister's Office, and check into your central Bukit Bintang hotel.",
        hotel: "4★ Bukit Bintang Central Hotel, KL",
      },
      {
        day: 2,
        title: "Batu Caves & Genting Highlands Mountain Overnight",
        location: "Kuala Lumpur → Genting Highlands",
        mealsIncluded: "Breakfast",
        description:
          "Morning visit to Batu Caves & Royal Selangor Visitor Centre before ascending via the scenic Awana SkyWay cable car to Resorts World Genting (1,800m elevation). Enjoy SkyAvenue, indoor Skytropolis, or Genting SkyWorlds Theme Park.",
        hotel: "First World / Resorts World Genting (or 4★ Highland Hotel)",
      },
      {
        day: 3,
        title: "Genting Premium Outlets & Kuala Lumpur City Tour",
        location: "Genting → Kuala Lumpur",
        mealsIncluded: "Breakfast",
        description:
          "Descend by cable car with a shopping stop at Genting Premium Outlets before a panoramic Kuala Lumpur city tour: Petronas Twin Towers photo stop, King's Palace, National Monument, and Beryl's Chocolate Kingdom.",
        hotel: "4★ Bukit Bintang Central Hotel, KL",
      },
      {
        day: 4,
        title: "Free Day for Sunway Lagoon or Pavilion KL Shopping",
        location: "Kuala Lumpur / Sunway City",
        mealsIncluded: "Breakfast",
        description:
          "Choose an optional full-day Sunway Lagoon 6-Park adventure (Water Park, Nickelodeon Lost Lagoon, Scream Park) or shop across Pavilion KL, Suria KLCC, and Masjid India.",
        hotel: "4★ Bukit Bintang Central Hotel, KL",
      },
      {
        day: 5,
        title: "Berjaya Times Square & Return Flight to Colombo",
        location: "Kuala Lumpur → Colombo (CMB)",
        mealsIncluded: "Breakfast",
        description:
          "Free morning for final souvenir shopping before private transfer to KLIA for your return flight to Colombo.",
        hotel: "Return Flight Home",
      },
    ],
    inclusions: [
      "Return CMB–KUL flights with checked baggage",
      "4 nights 4★ accommodation (3N Kuala Lumpur + 1N Genting Highlands) with daily breakfast",
      "Two-way Awana SkyWay Cable Car ticket",
      "Kuala Lumpur Half-Day City Tour, Putrajaya & Batu Caves stop",
      "MDAC digital arrival registration & visa guidance",
    ],
    exclusions: [
      "Sunway Lagoon or Genting SkyWorlds entry tickets (available as add-ons)",
      "Malaysian Tourism Tax (MYR 10 per room/night payable at hotel)",
      "Personal expenses & travel insurance",
    ],
    faqs: [
      {
        question: "Is this package suitable for senior citizens and young kids?",
        answer:
          "Yes! The 3h 45m flight from Colombo is very manageable, and our itinerary balances relaxed morning departures with accessible coach transfers.",
      },
      {
        question: "Can you add Sunway Lagoon tickets to our LKR quote?",
        answer:
          "Yes—we can pre-bundle Sunway Lagoon 6-Park e-tickets with return transfers so you skip ticket counter lines.",
      },
    ],
    targetKeywords: [
      "Malaysia tour packages from Sri Lanka",
      "Kuala Lumpur Genting tour package",
      "affordable family holiday packages abroad from Sri Lanka",
    ],
  },
  {
    slug: "singapore-malaysia-7-day-twin-centre",
    name: "Singapore & Malaysia 7-Day Twin-Centre Explorer",
    tagline:
      "Two Iconic Nations in One Holiday • Universal Studios Sentosa, Marina Bay, Genting & KL",
    destinationSlug: "singapore-tours-from-sri-lanka",
    destinationName: "Singapore & Malaysia",
    duration: "7 Days / 6 Nights",
    startingPriceLkr: "LKR 345,000",
    numericPriceLkr: 345000,
    lkrBracket: "250k-400k",
    depositLkr: "LKR 60,000 pp",
    rating: 4.9,
    reviewsCount: 184,
    hotelCategory: "4★ Central Orchard/Bugis & Bukit Bintang",
    boardBasis: "Daily Breakfast",
    cmbFlightSummary: "Open-Jaw CMB → SIN / KUL → CMB (Singapore / SriLankan / Malaysia Airlines)",
    visaBadge: "Singapore e-Visa + Malaysia MDAC Handled",
    styles: ["family-and-kids-holidays", "fixed-departure-group-tours", "tailor-made-private-holidays"],
    isFeatured: true,
    heroImage:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1600&auto=format&fit=crop",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=1200&auto=format&fit=crop",
        caption: "Gardens by the Bay Supertree Grove & Marina Bay Skyline",
        location: "Singapore",
      },
      {
        url: "https://images.unsplash.com/photo-1565967511849-76a60a516170?q=80&w=1200&auto=format&fit=crop",
        caption: "Universal Studios Singapore & Sentosa Island resort world",
        location: "Sentosa Island",
      },
      {
        url: "https://images.unsplash.com/photo-1597148543182-830ef7bbb904?q=80&w=1200&auto=format&fit=crop",
        caption: "Petronas Twin Towers & KLCC Evening Lights",
        location: "Kuala Lumpur, Malaysia",
      },
      {
        url: "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?q=80&w=1200&auto=format&fit=crop",
        caption: "Jewel Changi HSBC Rain Vortex & Orchard Road",
        location: "Changi, Singapore",
      },
      {
        url: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?q=80&w=1200&auto=format&fit=crop",
        caption: "Batu Caves & Genting Highlands scenic day excursion",
        location: "Malaysia",
      },
    ],
    overview:
      "Our signature multi-generational Sri Lankan family tour! Fly direct from Colombo into Singapore for 3 unforgettable nights covering Marina Bay, Gardens by the Bay, and Universal Studios Sentosa, then glide across the border by luxury executive coach (or short flight) to Kuala Lumpur and Genting Highlands for 3 nights before flying home from KUL—eliminating backtracking.",
    highlights: [
      "Smart open-jaw routing (Fly into Singapore, return from Kuala Lumpur)",
      "3 Nights 4★ Singapore + 3 Nights 4★ Kuala Lumpur with daily breakfast",
      "Universal Studios Singapore full-day pass & Sentosa Cable Car / Wings of Time option",
      "Singapore City Tour (Merlion Park, Little India, Chinatown) + Night Safari option",
      "Luxury First-Class Coach Singapore → Kuala Lumpur + Genting Highlands & Batu Caves tour",
    ],
    fiveCs: {
      culture:
        "Experience Singapore's Chinatown & Little India heritage alongside Kuala Lumpur's Islamic & Tamil landmarks.",
      cuisine:
        "Hawker centre classics in Singapore (Lau Pa Sat) paired with Malaysian halal & South Asian feasts.",
      community:
        "Seamless cross-border immigration guidance and reliable Tucan ground teams in both countries.",
      content:
        "Merlion waterfront, Cloud Forest waterfalls, Universal Studios globe, and Petronas Twin Towers.",
      customisation:
        "Add Singapore Night Safari, S.E.A. Aquarium, or upgrade coach transfer to a 55-minute flight.",
    },
    itinerary: [
      {
        day: 1,
        title: "Arrive Singapore & Evening Marina Bay Orientation",
        location: "Colombo → Singapore",
        mealsIncluded: "In-flight",
        description:
          "Fly from Colombo (CMB) to Singapore Changi. Meet our guide, admire Jewel Changi Rain Vortex, and check into your central Singapore hotel. Evening free at Marina Bay waterfront.",
        hotel: "4★ Central Bugis / Lavender / Orchard Hotel",
      },
      {
        day: 2,
        title: "Singapore City Tour & Gardens by the Bay",
        location: "Singapore",
        mealsIncluded: "Breakfast",
        description:
          "Half-day guided city tour featuring Merlion Park, Civic District, Chinatown, Thian Hock Keng Temple, and Little India. Afternoon visit to Gardens by the Bay (Flower Dome & Cloud Forest) and Supertree light show.",
        hotel: "4★ Central Bugis / Lavender / Orchard Hotel",
      },
      {
        day: 3,
        title: "Sentosa Island & Universal Studios Singapore",
        location: "Sentosa Island, Singapore",
        mealsIncluded: "Breakfast",
        description:
          "Full-day family adventure at Universal Studios Singapore on Sentosa Island—experience Transformers 3D, Jurassic Park Rapids, and Far Far Away. Optional evening Wings of Time laser show.",
        hotel: "4★ Central Bugis / Lavender / Orchard Hotel",
      },
      {
        day: 4,
        title: "Executive Coach from Singapore to Kuala Lumpur",
        location: "Singapore → Kuala Lumpur",
        mealsIncluded: "Breakfast",
        description:
          "Board a reclining luxury executive coach across the Causeway into Malaysia (~5 hrs scenic highway). Check into your Bukit Bintang hotel and explore Pavilion KL or Jalan Alor in the evening.",
        hotel: "4★ Bukit Bintang Hotel, Kuala Lumpur",
      },
      {
        day: 5,
        title: "Batu Caves & Genting Highlands Day Excursion",
        location: "Genting Highlands, Malaysia",
        mealsIncluded: "Breakfast",
        description:
          "Morning photo stop at Batu Caves before riding the Awana SkyWay cable car up to Genting Highlands for crisp mountain air, theme park fun, and outlet shopping.",
        hotel: "4★ Bukit Bintang Hotel, Kuala Lumpur",
      },
      {
        day: 6,
        title: "Kuala Lumpur City Tour & Shopping",
        location: "Kuala Lumpur",
        mealsIncluded: "Breakfast",
        description:
          "Morning tour of Petronas Twin Towers (photo stop), King's Palace, KL Tower exterior, and Cocoa Boutique, leaving the afternoon free for Suria KLCC or Berjaya Times Square.",
        hotel: "4★ Bukit Bintang Hotel, Kuala Lumpur",
      },
      {
        day: 7,
        title: "Depart Kuala Lumpur to Colombo",
        location: "Kuala Lumpur → Colombo (CMB)",
        mealsIncluded: "Breakfast",
        description:
          "Private transfer to KLIA for your direct return flight to Colombo with 30kg luggage allowance.",
        hotel: "Return Flight Home",
      },
    ],
    inclusions: [
      "Return international open-jaw flights (CMB → SIN / KUL → CMB)",
      "6 nights 4★ central hotels (3N Singapore + 3N Kuala Lumpur) with breakfast",
      "Singapore City Tour, Gardens by the Bay (2 Domes) & Universal Studios Singapore ticket",
      "Executive VIP Coach Singapore → Kuala Lumpur",
      "Genting Highlands two-way cable car, Batu Caves & KL City Tour",
      "Singapore e-Visa & Malaysia MDAC processing assistance",
    ],
    exclusions: [
      "Singapore Night Safari / S.E.A. Aquarium optional tickets",
      "Lunch & dinner unless specified",
      "Malaysian Tourism Tax & travel insurance",
    ],
    faqs: [
      {
        question: "Do we need two visas for the Singapore & Malaysia twin-centre?",
        answer:
          "You need a Singapore e-Visa (which our Colombo desk arranges in 3–5 working days) plus Malaysia MDAC registration. Both are coordinated together when you book.",
      },
      {
        question: "Can we fly between Singapore and Kuala Lumpur instead of taking the coach?",
        answer:
          "Yes—we can swap the 5-hour luxury coach for a 55-minute Singapore Airlines / Malaysia Airlines flight for an optional supplement.",
      },
    ],
    targetKeywords: [
      "Singapore Malaysia tour package from Colombo",
      "Singapore tour packages from Sri Lanka",
      "family holiday packages from Sri Lanka",
    ],
  },
  {
    slug: "dubai-5-day-desert-and-city-luxury",
    name: "Dubai 5-Day Desert & City Luxury with 30-Day Visa",
    tagline:
      "30-Day UAE Tourist Visa Included • Burj Khalifa 124th Floor, Desert Safari & Marina Dhow Cruise",
    destinationSlug: "dubai-uae-tours-from-sri-lanka",
    destinationName: "Dubai & UAE",
    duration: "5 Days / 4 Nights",
    startingPriceLkr: "LKR 295,000",
    numericPriceLkr: 295000,
    lkrBracket: "250k-400k",
    depositLkr: "LKR 55,000 pp",
    rating: 4.9,
    reviewsCount: 229,
    hotelCategory: "4★ / 5★ Downtown or Al Barsha / Marina",
    boardBasis: "Daily Breakfast + 2 Speciality Dinners",
    cmbFlightSummary: "Direct Emirates / FlyDubai / SriLankan CMB → DXB (4h 30m)",
    visaBadge: "30-Day UAE Visa Included",
    styles: ["tailor-made-private-holidays", "family-and-kids-holidays", "overseas-honeymoon-packages"],
    isFeatured: true,
    heroImage:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1600&auto=format&fit=crop",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop",
        caption: "Burj Khalifa At The Top 124th/125th Floor Skyline Sunset",
        location: "Downtown Dubai",
      },
      {
        url: "https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?q=80&w=1200&auto=format&fit=crop",
        caption: "4x4 Land Cruiser Red Dunes Desert Safari & BBQ Dinner",
        location: "Lahbab Desert, Dubai",
      },
      {
        url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=1200&auto=format&fit=crop",
        caption: "Optional Day Trip to Sheikh Zayed Grand Mosque in Abu Dhabi",
        location: "Abu Dhabi, UAE",
      },
      {
        url: "https://images.unsplash.com/photo-1546412414-e1885259563a?q=80&w=1200&auto=format&fit=crop",
        caption: "Dubai Marina Skyline & Traditional Wooden Dhow Dinner Cruise",
        location: "Dubai Marina",
      },
      {
        url: "https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?q=80&w=1200&auto=format&fit=crop",
        caption: "Palm Jumeirah, Atlantis The Palm & Dubai Frame",
        location: "Palm Jumeirah",
      },
    ],
    overview:
      "Experience the glamour of Dubai without visa headaches. This all-inclusive 5-day Colombo departure includes your 30-day UAE Tourist Visa, return flights from CMB, a 4★ central hotel near Mall of the Emirates or Downtown, Burj Khalifa 124th Floor entry, Dubai Marina Dhow Dinner Cruise, and an unforgettable 4x4 Desert Safari.",
    highlights: [
      "30-Day UAE Tourist Visa sponsored and processed directly by Tucan Holidays",
      "Return CMB–DXB flights + private airport transfers",
      "Burj Khalifa At The Top (124th/125th Floor) & Dubai Fountain Show",
      "4x4 Red Dunes Desert Safari with camel ride, Tanoura dance & BBQ buffet",
      "Dubai Marina 5★ Dhow Dinner Cruise & Half-Day Old + New Dubai City Tour",
    ],
    fiveCs: {
      culture:
        "Explore Old Dubai's Al Fahidi Fort district, wooden Abra creek boats, and Deira Gold & Spice Souks.",
      cuisine:
        "Bedouin desert BBQ feast and 5★ international buffet aboard a luxury Dubai Marina Dhow Cruise.",
      community:
        "Zero visa stress with dedicated Colombo + Dubai ground operations and 24/7 WhatsApp concierge.",
      content:
        "Burj Khalifa cloud views, desert sunset silhouettes, and illuminated Dubai Marina skyscrapers.",
      customisation:
        "Add Museum of the Future, Global Village, Miracle Garden, or upgrade to a 5★ Palm Jumeirah resort.",
    },
    itinerary: [
      {
        day: 1,
        title: "Colombo to Dubai & Dubai Marina Dhow Dinner Cruise",
        location: "Colombo → Dubai",
        mealsIncluded: "Dhow Cruise Buffet Dinner",
        description:
          "Arrive at Dubai International Airport (DXB), breeze through with your pre-approved UAE e-Visa, and transfer to your 4★ hotel. In the evening, glide past twinkling Marina skyscrapers on a 2-hour glass-boat Dhow Dinner Cruise.",
        hotel: "4★ Al Barsha / Downtown Hotel, Dubai",
      },
      {
        day: 2,
        title: "Half-Day Dubai City Tour & Burj Khalifa At The Top",
        location: "Dubai",
        mealsIncluded: "Breakfast",
        description:
          "Morning tour covering Jumeirah Mosque, Burj Al Arab photo stop, Palm Jumeirah, Al Fahidi Heritage Quarter, and Gold Souk. Afternoon visit to Dubai Mall, Dubai Fountain, and Burj Khalifa 124th & 125th Floor Observation Deck.",
        hotel: "4★ Al Barsha / Downtown Hotel, Dubai",
      },
      {
        day: 3,
        title: "4x4 Red Dunes Desert Safari & Bedouin BBQ Camp",
        location: "Lahbab Desert, Dubai",
        mealsIncluded: "Breakfast & Desert BBQ Dinner",
        description:
          "Relaxed morning for Mall of the Emirates or Dubai Frame. At 3:00 PM, board a 4x4 Land Cruiser for thrilling red-dune bashing, sandboarding, camel rides, henna painting, belly/Tanoura shows, and a live BBQ dinner under desert stars.",
        hotel: "4★ Al Barsha / Downtown Hotel, Dubai",
      },
      {
        day: 4,
        title: "Optional Abu Dhabi Grand Mosque or Theme Parks Day",
        location: "Dubai / Abu Dhabi",
        mealsIncluded: "Breakfast",
        description:
          "Enjoy a free day for Dubai Gold Souk & Outlet shopping, or join our popular Abu Dhabi day excursion featuring Sheikh Zayed Grand Mosque, BAPS Mandir / Louvre stop, and Ferrari World photo stop.",
        hotel: "4★ Al Barsha / Downtown Hotel, Dubai",
      },
      {
        day: 5,
        title: "Last-Minute Shopping & Fly Back to Colombo",
        location: "Dubai → Colombo (CMB)",
        mealsIncluded: "Breakfast",
        description:
          "Morning check-out and transfer to DXB Airport for your direct flight home to Colombo.",
        hotel: "Return Flight Home",
      },
    ],
    inclusions: [
      "Return CMB–DXB economy flights with checked baggage",
      "30-Day Single-Entry UAE Tourist Visa + mandatory visa insurance",
      "4 nights 4★ hotel stay with daily breakfast",
      "Dubai City Tour, Burj Khalifa 124th Floor (Non-Prime), Marina Dhow Cruise & 4x4 Desert Safari",
      "Return Dubai airport transfers",
    ],
    exclusions: [
      "Dubai Tourism Dirham hotel fee (AED 15–20 per room/night paid at check-in)",
      "Optional Abu Dhabi tour, Museum of the Future, or Atlantis Aquaventure",
      "Personal expenses",
    ],
    faqs: [
      {
        question: "How long before travel do I submit documents for my Dubai visa?",
        answer:
          "Just 10–14 days before departure is plenty! Standard UAE e-Visa processing takes 3–4 working days once we receive your passport scan and photo.",
      },
      {
        question: "Can I book Dubai as a stopover on my way to London or Europe?",
        answer:
          "Yes! With our London & Colombo offices, we frequently build 3-night Dubai stopovers onto Emirates flights to London Heathrow or Gatwick.",
      },
    ],
    targetKeywords: [
      "Dubai tour packages from Sri Lanka with visa",
      "Dubai tourist visa from Sri Lanka price and requirements",
      "Dubai holiday package price in LKR",
    ],
  },
  {
    slug: "maldives-4-day-all-inclusive-honeymoon",
    name: "Maldives 4-Day All-Inclusive Resort Honeymoon",
    tagline:
      "75 mins from CMB • Free 30-Day Visa on Arrival, Unlimited Dining/Drinks & Honeymoon Perks",
    destinationSlug: "maldives-holidays-from-sri-lanka",
    destinationName: "Maldives",
    duration: "4 Days / 3 Nights",
    startingPriceLkr: "LKR 385,000",
    numericPriceLkr: 385000,
    lkrBracket: "250k-400k",
    depositLkr: "LKR 75,000 pp",
    rating: 5.0,
    reviewsCount: 196,
    hotelCategory: "5★ Private Island Resort (Beach or Water Villa)",
    boardBasis: "Full All-Inclusive (All Meals & Unlimited Beverages)",
    cmbFlightSummary: "Direct SriLankan / FitsAir CMB → MLE (1h 15m) + Speedboat",
    visaBadge: "Free 30-Day Visa on Arrival",
    styles: ["overseas-honeymoon-packages", "tailor-made-private-holidays"],
    isFeatured: true,
    heroImage:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1600&auto=format&fit=crop",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=1200&auto=format&fit=crop",
        caption: "Private Overwater Villa Deck & Turquoise Lagoon",
        location: "Malé Atoll, Maldives",
      },
      {
        url: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1200&auto=format&fit=crop",
        caption: "Infinity oceanfront pools & romantic candlelit beach dinners",
        location: "Private Resort Island",
      },
      {
        url: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop",
        caption: "Complimentary house-reef snorkelling & kayak adventures",
        location: "Coral Lagoon",
      },
      {
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop",
        caption: "Powder-white sandbanks and golden Indian Ocean sunsets",
        location: "Maldives",
      },
      {
        url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1200&auto=format&fit=crop",
        caption: "Overwater spa pavilions with couples' Balinese massage options",
        location: "Resort Spa",
      },
    ],
    overview:
      "Why spend 10 hours on a plane when paradise is 75 minutes from Colombo? Our signature Maldives Honeymoon Escape places you on a private 5★ resort island with return CMB flights, shared speedboat transfers, All-Inclusive dining and beverages, Maldivian Green Tax, and exclusive Tucan Holidays honeymoon amenities included upfront in LKR.",
    highlights: [
      "Direct 1h 15m Colombo–Malé flights + return resort speedboat transfers included",
      "3 Nights at a 5★ Private Island Resort on Full All-Inclusive board",
      "Complimentary Honeymoon Perks: Romantic bed decoration, fruit basket, honeymoon cake & candlelit dinner",
      "Free 30-day Visa on Arrival for Sri Lankans + IMUGA filing guidance",
      "Option to upgrade to Overwater Sunset Villa with private plunge pool",
    ],
    fiveCs: {
      culture:
        "Bodu Beru sunset drum performances and authentic Maldivian seafood traditions.",
      cuisine:
        "All-inclusive international buffets, beach grills, unlimited mocktails/cocktails & floating breakfast upgrade.",
      community:
        "Contracted UK & Colombo partner rates at eco-certified reef-conservation island resorts.",
      content:
        "Overwater hammocks, turquoise sandbanks, and sunset dolphin cruise frames.",
      customisation:
        "Split 2 nights Beach Villa + 2 nights Water Villa, or add seaplane transfers to Baa/Ari Atolls.",
    },
    itinerary: [
      {
        day: 1,
        title: "Colombo to Malé & Private Speedboat to Your Resort Island",
        location: "Colombo → Malé → Resort Island",
        mealsIncluded: "Lunch & All-Inclusive Dinner",
        description:
          "Take a quick morning flight from CMB to Malé (MLE). Breeze through free Visa on Arrival, meet the resort airport host, and hop aboard a scenic speedboat directly to your private island sanctuary. Romantic welcome bed turn-down awaits.",
        hotel: "5★ Private Island Resort (Beach or Water Villa)",
      },
      {
        day: 2,
        title: "House Reef Snorkelling & Sunset Dolphin Cruise",
        location: "Private Resort Island",
        mealsIncluded: "All-Inclusive (Breakfast, Lunch & Dinner)",
        description:
          "Wake to gentle lagoon waves. Spend the morning snorkelling with complimentary gear along the coral house reef, kayaking, or relaxing at the infinity pool. Join an optional sunset dolphin cruise before your romantic candlelit dinner.",
        hotel: "5★ Private Island Resort",
      },
      {
        day: 3,
        title: "Couples' Spa Ritual & Sandbank Escape",
        location: "Private Resort Island",
        mealsIncluded: "All-Inclusive (Breakfast, Lunch & Dinner)",
        description:
          "Indulge in an optional overwater couples' massage or floating villa breakfast, enjoy unlimited poolside drinks, and capture golden-hour beach portraits along the island's sandbank.",
        hotel: "5★ Private Island Resort",
      },
      {
        day: 4,
        title: "Speedboat to Malé & Direct Flight Home to Colombo",
        location: "Malé → Colombo (CMB)",
        mealsIncluded: "Breakfast",
        description:
          "Final ocean swim and breakfast before your speedboat transfer back to Velana International Airport for your short 75-minute flight home to Colombo.",
        hotel: "Return Flight Home",
      },
    ],
    inclusions: [
      "Return CMB–MLE flights with checked luggage",
      "Return airport-to-resort speedboat transfers",
      "3 Nights 5★ resort accommodation on Full All-Inclusive board",
      "Maldivian Green Tax, Service Charge & GST included",
      "Complimentary Honeymoon Amenities (subject to marriage certificate within 6 months)",
    ],
    exclusions: [
      "Overwater Villa or Seaplane upgrade supplements (quoted transparently on request)",
      "Motorised water sports & private spa treatments",
      "Travel insurance",
    ],
    faqs: [
      {
        question: "Are all resort taxes and speedboat transfers included in LKR 385,000?",
        answer:
          "Yes! Unlike misleading online hotel rates that exclude USD 250+ per person in speedboat transfers and 27.6% Green Tax/GST, our price includes flights, transfers, taxes, and All-Inclusive dining.",
      },
      {
        question: "Can you quote a Water Villa with a private pool for our honeymoon?",
        answer:
          "Of course—just request a Water Villa upgrade in our enquiry form or WhatsApp desk and we'll send exact LKR options across 4★ and 5★ resorts.",
      },
    ],
    targetKeywords: [
      "Maldives honeymoon packages from Sri Lanka",
      "all inclusive Maldives package from Colombo",
      "overseas honeymoon destinations from Sri Lanka",
    ],
  },
  {
    slug: "vietnam-hanoi-halong-danang-7-day-explorer",
    name: "Vietnam 7-Day Explorer: Hanoi, Ha Long Bay & Da Nang",
    tagline:
      "Overnight Ha Long Bay Cruise, Ba Na Hills Golden Bridge & Lantern-Lit Hoi An with e-Visa",
    destinationSlug: "vietnam-tours-from-sri-lanka",
    destinationName: "Vietnam",
    duration: "7 Days / 6 Nights",
    startingPriceLkr: "LKR 325,000",
    numericPriceLkr: 325000,
    lkrBracket: "250k-400k",
    depositLkr: "LKR 60,000 pp",
    rating: 4.9,
    reviewsCount: 142,
    hotelCategory: "4★ Boutique Hotels + 5★ Ha Long Cruise",
    boardBasis: "Daily Breakfast + Cruise Full Board",
    cmbFlightSummary: "1-Stop CMB → HAN / DAD → CMB (Malaysia / Singapore Airlines)",
    visaBadge: "90-Day Vietnam e-Visa Handled",
    styles: ["fixed-departure-group-tours", "tailor-made-private-holidays", "overseas-honeymoon-packages"],
    isFeatured: true,
    heroImage:
      "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1600&auto=format&fit=crop",
    galleryImages: [
      {
        url: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1200&auto=format&fit=crop",
        caption: "Overnight 5★ Balcony Cruise in UNESCO Ha Long Bay",
        location: "Ha Long Bay",
      },
      {
        url: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=1200&auto=format&fit=crop",
        caption: "Iconic Golden Bridge held by giant stone hands at Ba Na Hills",
        location: "Da Nang",
      },
      {
        url: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?q=80&w=1200&auto=format&fit=crop",
        caption: "Lantern-lit Hoi An Ancient Town & Thu Bon River boat ride",
        location: "Hoi An",
      },
      {
        url: "https://images.unsplash.com/photo-1509030450996-dd1a26dda07a?q=80&w=1200&auto=format&fit=crop",
        caption: "Hanoi Old Quarter Train Street & Hoan Kiem Lake",
        location: "Hanoi",
      },
      {
        url: "https://images.unsplash.com/photo-1555921015-5532091f6026?q=80&w=1200&auto=format&fit=crop",
        caption: "Cam Thanh Coconut Forest round basket-boat experience",
        location: "Hoi An Countryside",
      },
    ],
    overview:
      "Vietnam is Sri Lanka's hottest cultural & scenic escape right now—offering 5★ boutique hospitality, UNESCO limestone bays, and dramatic mountain bridges at remarkable LKR value. This 7-day itinerary covers Hanoi's Old Quarter, an overnight cabin aboard a Ha Long Bay cruise, internal flight to Da Nang, the Golden Bridge at Ba Na Hills, and enchanting Hoi An.",
    highlights: [
      "Overnight 5★ Cruise in Ha Long Bay with private balcony cabin & full-board meals",
      "Internal domestic flight Hanoi → Da Nang included (saves 14 hours of road travel)",
      "Ba Na Hills cable car & Golden Bridge entry included",
      "Hoi An Ancient Town walking tour & Cam Thanh Coconut Basket Boat ride",
      "Fast 90-day Vietnam e-Visa filing coordinated by our Colombo desk",
    ],
    fiveCs: {
      culture:
        "Temple of Literature in Hanoi, Hoi An Japanese Covered Bridge, and Vietnamese water puppet heritage.",
      cuisine:
        "Fresh Ha Long Bay seafood lunches, Hanoi egg coffee tastings, and Hoi An specialty kitchens.",
      community:
        "Family-run coconut basket boat rowers in Cam Thanh and local Hoi An lantern workshops.",
      content:
        "Golden Hands Bridge in mountain mist, Ha Long karsts at sunrise, and glowing Hoi An river lanterns.",
      customisation:
        "Add Ho Chi Minh City & Mekong Delta, Ninh Binh boat caves, or Siem Reap Angkor Wat.",
    },
    itinerary: [
      {
        day: 1,
        title: "Arrive Hanoi & Old Quarter Orientation",
        location: "Colombo → Hanoi",
        mealsIncluded: "In-flight",
        description:
          "Arrive at Hanoi Noi Bai Airport, meet your English-speaking guide, and transfer to your Old Quarter boutique hotel. Stroll around Hoan Kiem Lake and bustling Night Market.",
        hotel: "4★ Old Quarter Boutique Hotel, Hanoi",
      },
      {
        day: 2,
        title: "Hanoi Heritage Tour & Street Food Walk",
        location: "Hanoi",
        mealsIncluded: "Breakfast & Lunch",
        description:
          "Visit Ho Chi Minh Mausoleum complex, One Pillar Pagoda, Temple of Literature, and famous Hanoi Train Street, plus a guided cyclo ride through the 36 Streets.",
        hotel: "4★ Old Quarter Boutique Hotel, Hanoi",
      },
      {
        day: 3,
        title: "Board 5★ Overnight Ha Long Bay Cruise",
        location: "Hanoi → Ha Long Bay",
        mealsIncluded: "Breakfast, Cruise Lunch & Dinner",
        description:
          "Scenic expressway transfer to Ha Long Bay. Step aboard your luxury cruise ship, enjoy seafood lunch while sailing among limestone islands, kayak at Luon Cave, and join a sunset deck party.",
        hotel: "5★ Overnight Ha Long Bay Cruise (Balcony Cabin)",
      },
      {
        day: 4,
        title: "Sunrise Tai Chi, Sung Sot Cave & Fly to Da Nang",
        location: "Ha Long Bay → Hanoi → Da Nang",
        mealsIncluded: "Breakfast & Brunch",
        description:
          "Explore Surprise Cave (Sung Sot) before disembarking. Transfer to Hanoi Airport for your included domestic flight to coastal Da Nang and check into your beachfront/river hotel.",
        hotel: "4★ Da Nang / Hoi An Resort Hotel",
      },
      {
        day: 5,
        title: "Ba Na Hills Cable Car & Iconic Golden Bridge",
        location: "Da Nang (Ba Na Hills)",
        mealsIncluded: "Breakfast & Buffet Lunch",
        description:
          "Ascend one of the world's longest cable cars to Ba Na Hills. Walk the world-famous Golden Bridge supported by giant stone hands, explore French Village, and enjoy Fantasy Park.",
        hotel: "4★ Da Nang / Hoi An Resort Hotel",
      },
      {
        day: 6,
        title: "Coconut Basket Boats & Lantern-Lit Hoi An Ancient Town",
        location: "Hoi An",
        mealsIncluded: "Breakfast",
        description:
          "Morning coconut-forest basket boat adventure in Cam Thanh village, followed by a sunset walking tour of UNESCO Hoi An Ancient Town and wish-lantern release on the river.",
        hotel: "4★ Da Nang / Hoi An Resort Hotel",
      },
      {
        day: 7,
        title: "Marble Mountains & Return Flight from Da Nang",
        location: "Da Nang → Colombo (CMB)",
        mealsIncluded: "Breakfast",
        description:
          "Morning stop at My Khe Beach & Dragon Bridge before your airport transfer to Da Nang International Airport for your flight back to Colombo.",
        hotel: "Return Flight Home",
      },
    ],
    inclusions: [
      "Return international flights from Colombo + domestic flight Hanoi → Da Nang",
      "5 nights 4★ hotels + 1 night 5★ Ha Long Bay balcony cruise",
      "Ba Na Hills cable car & Golden Bridge entry, Hoi An & Basket Boat tickets",
      "All AC coach transfers & English-speaking guides",
      "Vietnam e-Visa assistance",
    ],
    exclusions: [
      "Vietnam e-Visa government fee (~USD 25)",
      "Personal expenses, tips for local guide/driver & travel insurance",
    ],
    faqs: [
      {
        question: "Are vegetarian or halal meals available on the Ha Long Bay cruise?",
        answer:
          "Yes! Let us know at booking and we pre-arrange Indian/vegetarian or halal-friendly menus aboard the cruise and in Da Nang.",
      },
      {
        question: "Can we extend this tour to Ho Chi Minh City & Cu Chi Tunnels?",
        answer:
          "Yes, we offer a 9-day North-Central-South Vietnam extension including Ho Chi Minh City and Mekong Delta.",
      },
    ],
    targetKeywords: [
      "Vietnam tour packages from Sri Lanka",
      "Vietnam e-visa for Sri Lankan citizens",
      "Hanoi Ha Long Bay Da Nang tour from Sri Lanka",
    ],
  },
];

export const packages: PackageDetail[] = [...corePackages, ...packagesExtra];

export function getPackageBySlug(slug: string): PackageDetail | undefined {
  return packages.find((p) => p.slug === slug);
}

export function getAllPackageSlugs(): string[] {
  return packages.map((p) => p.slug);
}

export function getPackagesByDestination(destinationSlug: string): PackageDetail[] {
  return packages.filter((p) => p.destinationSlug === destinationSlug);
}

export function getPackagesByStyle(styleSlug: TravelStyleSlug): PackageDetail[] {
  return packages.filter((p) => p.styles.includes(styleSlug));
}

