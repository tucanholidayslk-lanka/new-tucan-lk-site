"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { LkrBracket } from "@/lib/siteConfig";
import type { DestinationHub } from "@/lib/destinations";

interface HeroSlide {
  id: string;
  destSlug: string;
  destination: string;
  countryTag: string;
  weatherBadge: string;
  flightBadge: string;
  visaBadge: string;
  headlineTop: string;
  headlineAccent: string;
  subline: string;
  priceFrom: string;
  href: string;
  packageHref: string;
  image: string;
  thumbImage: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "maldives",
    destSlug: "maldives-holidays-from-sri-lanka",
    destination: "Maldives Islands",
    countryTag: "Indian Ocean Paradise",
    weatherBadge: "☀️ 30°C Crystal Lagoon",
    flightBadge: "✈️ 1 hr 15m Direct from CMB",
    visaBadge: "🛂 Free 30-Day Visa on Arrival",
    headlineTop: "Wake Up Above",
    headlineAccent: "Turquoise Island Lagoons",
    subline:
      "Step straight from your deck into warm coral waters—overwater villas, sunset dolphin cruises, and barefoot island bliss just 75 minutes away.",
    priceFrom: "LKR 139,000",
    href: "/destinations/maldives-holidays-from-sri-lanka",
    packageHref: "/packages/maldives-4-day-all-inclusive-honeymoon",
    image:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=85&w=2000&auto=format&fit=crop",
    thumbImage:
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: "thailand",
    destSlug: "thailand-tours-from-sri-lanka",
    destination: "Thailand",
    countryTag: "Islands, Temples & Shopping",
    weatherBadge: "🌴 Tropical Beach & City Buzz",
    flightBadge: "✈️ 3 hrs 35m Direct from CMB",
    visaBadge: "✨ Family & Shopping #1 Pick",
    headlineTop: "Sail Emerald Bays &",
    headlineAccent: "Vibrant Bangkok Nights",
    subline:
      "Speedboat to Coral Island's white sands, cheer at Safari World with the kids, cruise the Chao Phraya at dusk, and shop Bangkok's liveliest markets.",
    priceFrom: "LKR 239,000",
    href: "/destinations/thailand-tours-from-sri-lanka",
    packageHref: "/packages/bangkok-pattaya-5-day-shopping-escape",
    image:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=85&w=2000&auto=format&fit=crop",
    thumbImage:
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: "bali",
    destSlug: "bali-indonesia-tours-from-sri-lanka",
    destination: "Bali, Indonesia",
    countryTag: "Rainforest Villas & Cliffs",
    weatherBadge: "🌺 Lush Ubud & Sunset Beaches",
    flightBadge: "🏝️ Nusa Penida & Private Villas",
    visaBadge: "🛂 Easy Visa on Arrival",
    headlineTop: "Unwind in Private",
    headlineAccent: "Jungle Infinity Pools",
    subline:
      "Floating flower breakfasts in misty Ubud valleys, dramatic Nusa Penida ocean cliffs, and golden beach club sunsets crafted for couples & friends.",
    priceFrom: "LKR 289,000",
    href: "/destinations/bali-indonesia-tours-from-sri-lanka",
    packageHref: "/packages/bali-ubud-and-beach-6-day-romantic-escape",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=85&w=2000&auto=format&fit=crop",
    thumbImage:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: "dubai",
    destSlug: "dubai-uae-tours-from-sri-lanka",
    destination: "Dubai & UAE",
    countryTag: "Desert & Skyline Glamour",
    weatherBadge: "🌅 Golden Dunes & Marina Lights",
    flightBadge: "✈️ 4 hrs 30m Direct from CMB",
    visaBadge: "🛂 30-Day UAE Visa Included",
    headlineTop: "Dazzle Under",
    headlineAccent: "Arabian Skies & Skylines",
    subline:
      "Race across red desert dunes at sunset, dine aboard a luxury Dubai Marina yacht, and gaze from the top of Burj Khalifa—with your UAE visa handled.",
    priceFrom: "LKR 295,000",
    href: "/destinations/dubai-uae-tours-from-sri-lanka",
    packageHref: "/packages/dubai-5-day-desert-and-city-luxury",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=85&w=2000&auto=format&fit=crop",
    thumbImage:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=500&auto=format&fit=crop",
  },
  {
    id: "singapore-malaysia",
    destSlug: "singapore-tours-from-sri-lanka",
    destination: "Singapore & Malaysia",
    countryTag: "Twin-Centre Wonder",
    weatherBadge: "🎢 Theme Parks & Cool Highlands",
    flightBadge: "✈️ 3 hrs 45m Direct from CMB",
    visaBadge: "👨‍👩‍👧‍👦 Ultimate Family Holiday",
    headlineTop: "Make Magical",
    headlineAccent: "Family Holiday Memories",
    subline:
      "From Universal Studios Sentosa and glowing Gardens by the Bay Supertrees to cool misty cable-car rides in Genting Highlands.",
    priceFrom: "LKR 185,000",
    href: "/destinations/singapore-tours-from-sri-lanka",
    packageHref: "/packages/singapore-malaysia-7-day-twin-centre",
    image:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=85&w=2000&auto=format&fit=crop",
    thumbImage:
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=500&auto=format&fit=crop",
  },
];

const HOLIDAY_VIBES = [
  { id: "all", icon: "🌴", label: "All Escapes", query: "" },
  { id: "beach", icon: "🏝️", label: "Beach & Islands", query: "Maldives" },
  { id: "family", icon: "🎢", label: "Family & Theme Parks", query: "Family" },
  { id: "honeymoon", icon: "💖", label: "Romantic Honeymoons", query: "Romantic" },
  { id: "luxury", icon: "🕌", label: "Dubai & Skylines", query: "Dubai" },
  { id: "scenic", icon: "🚢", label: "Vietnam & Eurasia", query: "Vietnam" },
];

interface TourismHeroProps {
  destinations?: DestinationHub[];
  searchText: string;
  onSearchTextChange: (val: string) => void;
  selectedBracket: LkrBracket["id"];
  onBracketChange: (val: LkrBracket["id"]) => void;
  onOpenQuickQuote: (destination: string) => void;
}

export default function TourismHero({
  destinations = [],
  searchText,
  onSearchTextChange,
  selectedBracket,
  onBracketChange,
  onOpenQuickQuote,
}: TourismHeroProps) {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [activeVibe, setActiveVibe] = useState("all");
  const [travelSeason, setTravelSeason] = useState("April Avurudu Holidays");
  const [paused, setPaused] = useState(false);

  const slides = HERO_SLIDES.map((s) => {
    const liveMatch = destinations.find((d) => d.slug === s.destSlug);
    if (!liveMatch) return s;
    return {
      ...s,
      image: liveMatch.heroImage || s.image,
      thumbImage: liveMatch.heroImage || s.thumbImage,
      priceFrom: liveMatch.startingPriceLkr || s.priceFrom,
    };
  });

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  const slide = slides[activeSlideIdx];

  const handleExploreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById("lkr-packages");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative min-h-[640px] lg:min-h-[700px] bg-toucan-charcoal text-white overflow-hidden flex flex-col justify-between"
    >
      {/* Full-Vibrancy Crossfading Scenic Photography */}
      {slides.map((s, idx) => {
        const isActive = idx === activeSlideIdx;
        return (
          <div
            key={s.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 z-0 transition-opacity duration-1000 ease-out ${
              isActive ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.image}
              alt={s.destination}
              className={`w-full h-full object-cover object-center ${
                isActive ? "animate-hero-zoom" : ""
              }`}
            />
            {/* Light, Crystal-Clear Cinematic Gradients so Turquoise Water & Sunsets Shine Through */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-black/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-toucan-charcoal/95 via-black/15 to-black/25" />
          </div>
        );
      })}

      {/* Warm Golden Sunbeam Glow */}
      <div className="absolute -top-28 right-1/4 w-[460px] h-[460px] bg-toucan-yellow/20 rounded-full blur-3xl pointer-events-none z-0" />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left: Aspirational Wanderlust Headline */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-toucan-yellow text-toucan-charcoal text-xs font-black uppercase tracking-wider shadow-lg">
                <span>✈️</span>
                <span>Escape the Everyday • Departing Colombo</span>
              </span>
              <span className="px-3 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/25 text-xs font-bold text-white">
                {slide.weatherBadge}
              </span>
              <span className="hidden sm:inline-block px-3 py-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/25 text-xs font-bold text-emerald-300">
                {slide.visaBadge}
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-[64px] font-black tracking-tight leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)]">
              {slide.headlineTop}{" "}
              <span className="text-toucan-yellow block sm:inline">{slide.headlineAccent}</span>
            </h1>

            <p className="text-base sm:text-xl text-white/95 max-w-2xl leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.6)] font-medium">
              {slide.subline}
            </p>

            {/* Active Spotlight Action Strip */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={slide.packageHref}
                className="px-6 py-3.5 rounded-2xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-sm sm:text-base shadow-xl hover:scale-[1.02] transition-all flex items-center gap-2"
              >
                <span>Explore {slide.destination}</span>
                <span className="text-xs px-2 py-0.5 rounded-lg bg-toucan-charcoal text-toucan-yellow font-extrabold">
                  From {slide.priceFrom}
                </span>
              </Link>

              <button
                type="button"
                onClick={() => onOpenQuickQuote(slide.destination)}
                className="px-5 py-3.5 rounded-2xl bg-white/20 hover:bg-white/30 backdrop-blur-md border border-white/35 text-white font-extrabold text-sm transition-all cursor-pointer shadow-lg"
              >
                ✨ Plan My Holiday
              </button>

              <span className="text-xs sm:text-sm font-bold text-white/90 drop-shadow pl-1">
                {slide.flightBadge}
              </span>
            </div>
          </div>

          {/* Right: Floating Destination Postcard Selector */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end">
            <div className="w-full max-w-md bg-black/40 backdrop-blur-md border border-white/25 rounded-3xl p-4 shadow-2xl space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-black uppercase tracking-wider text-toucan-yellow">
                  🌍 Pick Your Dream Scene
                </span>
                <Link href={slide.href} className="font-bold text-white hover:underline">
                  {slide.countryTag} →
                </Link>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {slides.map((s, idx) => {
                  const active = idx === activeSlideIdx;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setActiveSlideIdx(idx)}
                      className={`group relative h-16 sm:h-20 rounded-2xl overflow-hidden transition-all cursor-pointer ${
                        active
                          ? "ring-2 ring-toucan-yellow scale-105 shadow-lg"
                          : "opacity-75 hover:opacity-100"
                      }`}
                      title={s.destination}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={s.thumbImage}
                        alt={s.destination}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <span className="absolute bottom-1 left-1 right-1 text-[9px] font-extrabold text-white leading-tight truncate">
                        {s.destination.split(",")[0].split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-1 text-[11px] text-gray-200">
                <span>🇱🇰 Colombo Desk + 🇬🇧 London HQ</span>
                <span className="text-toucan-yellow font-bold">★ 4.9/5 Happy Travellers</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Floating Holiday Finder Bar (Resort-Style Booking Card) */}
        <div className="pt-2">
          {/* Attached Holiday Vibe Tabs */}
          <div className="flex overflow-x-auto no-scrollbar">
            <div className="bg-white/95 backdrop-blur-md rounded-t-2xl px-2 pt-2 pb-0 flex items-center gap-1 border-t border-x border-white/40">
              {HOLIDAY_VIBES.map((vibe) => {
                const isSelected = activeVibe === vibe.id;
                return (
                  <button
                    key={vibe.id}
                    type="button"
                    onClick={() => {
                      setActiveVibe(vibe.id);
                      onSearchTextChange(vibe.query);
                    }}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-t-xl text-xs sm:text-sm font-extrabold whitespace-nowrap transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-toucan-charcoal text-white"
                        : "text-toucan-charcoal hover:bg-toucan-cream"
                    }`}
                  >
                    <span>{vibe.icon}</span>
                    <span>{vibe.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crisp White Search & Holiday Builder Bar */}
          <form
            onSubmit={handleExploreSubmit}
            className="bg-white text-toucan-charcoal rounded-b-3xl rounded-tr-3xl p-4 sm:p-5 shadow-2xl border border-gray-100"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
              {/* Destination Input */}
              <div className="lg:col-span-4 bg-toucan-cream/70 rounded-2xl px-4 py-2.5 border border-gray-200/80">
                <label className="block text-[10px] font-black uppercase tracking-wider text-toucan-green">
                  🌴 Where Do You Want to Go?
                </label>
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => onSearchTextChange(e.target.value)}
                  placeholder="Maldives, Bangkok, Bali, Dubai, Genting..."
                  className="w-full bg-transparent text-sm font-bold text-toucan-charcoal placeholder:text-gray-400 focus:outline-none mt-0.5"
                />
              </div>

              {/* Holiday Season */}
              <div className="lg:col-span-3 bg-toucan-cream/70 rounded-2xl px-4 py-2.5 border border-gray-200/80">
                <label className="block text-[10px] font-black uppercase tracking-wider text-toucan-green">
                  🗓️ When Are You Flying?
                </label>
                <select
                  value={travelSeason}
                  onChange={(e) => setTravelSeason(e.target.value)}
                  className="w-full bg-transparent text-sm font-bold text-toucan-charcoal focus:outline-none mt-0.5 cursor-pointer"
                >
                  <option>April Avurudu Holidays</option>
                  <option>December School Holidays</option>
                  <option>Upcoming Long Weekend</option>
                  <option>Honeymoon / Anniversary</option>
                  <option>August Summer Break</option>
                  <option>Flexible 2026 / 2027</option>
                </select>
              </div>

              {/* All-In LKR Budget */}
              <div className="lg:col-span-3 bg-toucan-cream/70 rounded-2xl px-4 py-2.5 border border-gray-200/80">
                <label className="block text-[10px] font-black uppercase tracking-wider text-toucan-green">
                  💱 All-In Holiday Budget
                </label>
                <select
                  value={selectedBracket}
                  onChange={(e) => onBracketChange(e.target.value as LkrBracket["id"])}
                  className="w-full bg-transparent text-sm font-bold text-toucan-charcoal focus:outline-none mt-0.5 cursor-pointer"
                >
                  <option value="all">Any LKR Budget</option>
                  <option value="below-150k">Under LKR 150,000 pp</option>
                  <option value="150k-250k">LKR 150,000 – 250,000 pp</option>
                  <option value="250k-400k">LKR 250,000 – 400,000 pp</option>
                  <option value="above-400k">Luxury Above LKR 400,000</option>
                </select>
              </div>

              {/* Submit Button */}
              <div className="lg:col-span-2">
                <button
                  type="submit"
                  className="w-full h-full min-h-[54px] px-5 py-3 rounded-2xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-sm shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>Find Trips</span>
                  <span>→</span>
                </button>
              </div>
            </div>

            {/* Quick Trending Holiday Chips */}
            <div className="mt-3 pt-3 border-t border-gray-100 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-extrabold text-gray-500">🔥 Trending Escapes:</span>
              {[
                { label: "🇲🇻 Maldives Under 150k", href: "/packages/maldives-maafushi-3-night-budget-escape" },
                { label: "🇹🇭 Bangkok + Coral Island", href: "/packages/bangkok-pattaya-5-day-shopping-escape" },
                { label: "🇲🇾 KL + Genting Cable Car", href: "/packages/kuala-lumpur-genting-4-night-family-getaway" },
                { label: "🇦🇪 Dubai + Free Visa Processing", href: "/packages/dubai-5-day-desert-and-city-luxury" },
                { label: "🇮🇩 Bali Ubud Villa Escape", href: "/packages/bali-ubud-and-beach-6-day-romantic-escape" },
                { label: "🇦🇿 Baku Snow & Old City", href: "/packages/baku-azerbaijan-6-day-eurasian-discovery" },
              ].map((chip) => (
                <Link
                  key={chip.href}
                  href={chip.href}
                  className="px-3 py-1 rounded-full bg-toucan-cream hover:bg-toucan-yellow/30 text-toucan-charcoal font-bold transition-colors"
                >
                  {chip.label}
                </Link>
              ))}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
