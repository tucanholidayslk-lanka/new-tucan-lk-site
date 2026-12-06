"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { LkrBracket } from "@/lib/siteConfig";
import type { DestinationHub } from "@/lib/destinations";

interface HeroSlide {
  id: string;
  destSlug: string;
  shortLabel: string;
  destination: string;
  eyebrow: string;
  headline: string;
  subline: string;
  priceFrom: string;
  packageHref: string;
  image: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "maldives",
    destSlug: "maldives-holidays-from-sri-lanka",
    shortLabel: "Maldives",
    destination: "Maldives Islands",
    eyebrow: "Maldives • 75 Mins Direct from Colombo • Free Visa on Arrival",
    headline: "Wake Up Over Turquoise Lagoons",
    subline: "Overwater villas, coral reefs, and effortless island escapes starting from LKR 139,000.",
    priceFrom: "LKR 139,000",
    packageHref: "/packages/maldives-4-day-all-inclusive-honeymoon",
    image: "/images/hero/maldives.webp",
  },
  {
    id: "thailand",
    destSlug: "thailand-tours-from-sri-lanka",
    shortLabel: "Thailand",
    destination: "Thailand",
    eyebrow: "Thailand • 3.5 Hrs Direct from Colombo",
    headline: "Sunlit Islands & Bangkok Nights",
    subline: "Speedboat beaches, family theme parks, and vibrant shopping from LKR 239,000.",
    priceFrom: "LKR 239,000",
    packageHref: "/packages/bangkok-pattaya-5-day-shopping-escape",
    image: "/images/hero/thailand.webp",
  },
  {
    id: "bali",
    destSlug: "bali-indonesia-tours-from-sri-lanka",
    shortLabel: "Bali",
    destination: "Bali, Indonesia",
    eyebrow: "Bali • Easy Visa on Arrival",
    headline: "Sacred Temples & Rainforest Villas",
    subline: "Misty Ubud pool villas, Nusa Penida cliffs, and golden sunsets from LKR 289,000.",
    priceFrom: "LKR 289,000",
    packageHref: "/packages/bali-ubud-and-beach-6-day-romantic-escape",
    image: "/images/hero/bali.webp",
  },
  {
    id: "dubai",
    destSlug: "dubai-uae-tours-from-sri-lanka",
    shortLabel: "Dubai",
    destination: "Dubai & UAE",
    eyebrow: "Dubai • 30-Day UAE Tourist Visa Included",
    headline: "Iconic Skylines & Desert Sunsets",
    subline: "Burj Khalifa views, Marina cruises, and red-dune safaris from LKR 295,000.",
    priceFrom: "LKR 295,000",
    packageHref: "/packages/dubai-5-day-desert-and-city-luxury",
    image: "/images/hero/dubai.webp",
  },
  {
    id: "singapore",
    destSlug: "singapore-tours-from-sri-lanka",
    shortLabel: "Singapore",
    destination: "Singapore & Malaysia",
    eyebrow: "Singapore & Malaysia • Direct Flights from Colombo",
    headline: "Unforgettable Family Adventures",
    subline: "Marina Bay Sands, Universal Studios Sentosa, and Genting Highlands from LKR 185,000.",
    priceFrom: "LKR 185,000",
    packageHref: "/packages/singapore-malaysia-7-day-twin-centre",
    image: "/images/hero/singapore.webp",
  },
];

interface TourismHeroProps {
  destinations?: DestinationHub[];
  searchText: string;
  onSearchTextChange: (val: string) => void;
  selectedBracket: LkrBracket["id"];
  onBracketChange: (val: LkrBracket["id"]) => void;
  onOpenQuickQuote?: (destination: string) => void;
}

export default function TourismHero({
  destinations = [],
  searchText,
  onSearchTextChange,
  selectedBracket,
  onBracketChange,
}: TourismHeroProps) {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [travelSeason, setTravelSeason] = useState("Flexible Dates");
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slides = HERO_SLIDES.map((s) => {
    const liveMatch = destinations.find((d) => d.slug === s.destSlug);
    if (!liveMatch) return s;
    return {
      ...s,
      priceFrom: liveMatch.startingPriceLkr || s.priceFrom,
    };
  });

  const goNextSlide = useCallback(() => {
    setActiveSlideIdx((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goPrevSlide = useCallback(() => {
    setActiveSlideIdx((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(goNextSlide, 6000);
    return () => clearInterval(timer);
  }, [paused, goNextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    if (Math.abs(deltaX) > 45) {
      if (deltaX < 0) goNextSlide();
      else goPrevSlide();
    }
    touchStartX.current = null;
  };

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
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative h-[560px] sm:h-[620px] lg:h-[660px] bg-toucan-charcoal text-white overflow-hidden flex flex-col justify-end"
    >
      {/* Desktop Frosted Glass Left / Right Slider Arrow Controls */}
      <button
        type="button"
        onClick={goPrevSlide}
        aria-label="Previous destination slide"
        className="hidden md:flex absolute left-4 xl:left-7 top-1/2 -translate-y-1/2 z-20 w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-black/45 hover:bg-toucan-yellow text-white hover:text-toucan-charcoal backdrop-blur-md border border-white/30 hover:border-toucan-yellow items-center justify-center shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer group"
      >
        <svg
          className="w-5 h-5 transition-transform duration-200 group-hover:-translate-x-0.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        type="button"
        onClick={goNextSlide}
        aria-label="Next destination slide"
        className="hidden md:flex absolute right-4 xl:right-7 top-1/2 -translate-y-1/2 z-20 w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-black/45 hover:bg-toucan-yellow text-white hover:text-toucan-charcoal backdrop-blur-md border border-white/30 hover:border-toucan-yellow items-center justify-center shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer group"
      >
        <svg
          className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Mobile Compact Frosted Slider Pill (Top-Right, Never Blocks Headline) */}
      <div className="flex md:hidden items-center gap-1 absolute top-4 right-4 z-20 p-1 rounded-full bg-black/50 backdrop-blur-md border border-white/25 shadow-lg">
        <button
          type="button"
          onClick={goPrevSlide}
          aria-label="Previous slide"
          className="w-7 h-7 rounded-full hover:bg-white/20 active:bg-toucan-yellow active:text-toucan-charcoal flex items-center justify-center text-white transition-colors cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <span className="px-1.5 text-[11px] font-extrabold tracking-wider text-white/90 tabular-nums">
          {activeSlideIdx + 1}/{slides.length}
        </span>
        <button
          type="button"
          onClick={goNextSlide}
          aria-label="Next slide"
          className="w-7 h-7 rounded-full hover:bg-white/20 active:bg-toucan-yellow active:text-toucan-charcoal flex items-center justify-center text-white transition-colors cursor-pointer"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
      {/* Clean, Unobstructed Full-Screen Destination Photography */}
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
              alt={`${s.destination} holiday packages from Colombo – Tucan Holidays Sri Lanka`}
              className={`w-full h-full object-cover object-center ${
                isActive ? "animate-hero-zoom" : ""
              }`}
            />
            {/* Directional Left + Bottom Contrast Scrim while keeping right scenery crystal clear */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />
          </div>
        );
      })}

      {/* Minimal Foreground Content Anchored Cleanly at Bottom */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12 space-y-6">
        <div className="max-w-2xl space-y-3">
          <h1 className="inline-flex flex-wrap items-center gap-1.5 px-3.5 py-1 rounded-full bg-toucan-charcoal/85 backdrop-blur-md border border-toucan-yellow/50 text-xs font-bold tracking-wide text-toucan-yellow shadow-sm">
            <span>Tucan Holidays Sri Lanka</span>
            <span className="text-white/50">•</span>
            <span>{slide.eyebrow}</span>
          </h1>

          <p className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.08] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
            {slide.headline}
          </p>

          <p className="text-sm sm:text-lg text-white/95 leading-relaxed font-medium drop-shadow-[0_2px_8px_rgba(0,0,0,0.75)] max-w-xl">
            {slide.subline}
          </p>

          {/* Clean Slide Switcher Pills + Subtle Package Link */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {slides.map((s, idx) => {
              const active = idx === activeSlideIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSlideIdx(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-white text-toucan-charcoal shadow-sm"
                      : "bg-black/55 hover:bg-black/75 text-white backdrop-blur-md border border-white/25"
                  }`}
                >
                  {s.shortLabel}
                </button>
              );
            })}

            <Link
              href={slide.packageHref}
              className="px-3.5 py-1.5 rounded-full bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal text-xs font-extrabold shadow-md transition-colors"
            >
              Explore {slide.shortLabel} ({slide.priceFrom}) →
            </Link>
          </div>
        </div>

        {/* Single Sleek Pill Search Bar */}
        <form
          onSubmit={handleExploreSubmit}
          className="bg-white/95 backdrop-blur-md text-toucan-charcoal rounded-3xl lg:rounded-full p-2.5 sm:p-3 shadow-2xl border border-white/40 max-w-4xl"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-12 gap-2 items-center">
            <div className="lg:col-span-5 px-4 py-1.5 sm:border-r border-gray-200">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Destination
              </label>
              <input
                type="text"
                value={searchText}
                onChange={(e) => onSearchTextChange(e.target.value)}
                placeholder="Where would you like to go?"
                className="w-full bg-transparent text-sm font-semibold text-toucan-charcoal placeholder:text-gray-400 focus:outline-none"
              />
            </div>

            <div className="lg:col-span-3 px-4 py-1.5 lg:border-r border-gray-200">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                When
              </label>
              <select
                value={travelSeason}
                onChange={(e) => setTravelSeason(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-toucan-charcoal focus:outline-none cursor-pointer"
              >
                <option>Flexible Dates</option>
                <option>April Holidays</option>
                <option>August Break</option>
                <option>December Holidays</option>
                <option>Honeymoon</option>
              </select>
            </div>

            <div className="lg:col-span-2 px-4 py-1.5">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Budget
              </label>
              <select
                value={selectedBracket}
                onChange={(e) => onBracketChange(e.target.value as LkrBracket["id"])}
                className="w-full bg-transparent text-sm font-semibold text-toucan-charcoal focus:outline-none cursor-pointer"
              >
                <option value="all">Any LKR</option>
                <option value="below-150k">Under 150k</option>
                <option value="150k-250k">150k – 250k</option>
                <option value="250k-400k">250k – 400k</option>
                <option value="above-400k">400k+</option>
              </select>
            </div>

            <div className="sm:col-span-3 lg:col-span-2">
              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-2xl lg:rounded-full bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-extrabold text-sm transition-colors cursor-pointer shadow-sm"
              >
                Search
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
