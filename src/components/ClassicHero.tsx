import React, { useState } from 'react';
import { ArrowRight, MapPin, MessageCircle, Search, Star } from 'lucide-react';
import { AGENCY_PROFILE, PackageCategory } from '../data/agencyData';
import { OfficialLogo } from './OfficialLogo';

interface HeroSlide {
  id: string;
  label: string;
  location: string;
  altitude: string;
  image: string;
  category: PackageCategory;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'shimla',
    label: 'Shimla Ridge',
    location: 'Christ Church & Mall Road · Head Office Base',
    altitude: '2,276 m',
    image: '/src/assets/images/shimla_heritage_ridge_1796904350612.jpg',
    category: 'honeymoon',
  },
  {
    id: 'spiti',
    label: 'Spiti Valley',
    location: 'Key Monastery & High-Altitude Cold Desert',
    altitude: '4,166 m',
    image: '/src/assets/images/spiti_key_monastery_1796904349737.jpg',
    category: 'spiti',
  },
  {
    id: 'chandratal',
    label: 'Chandratal Lake',
    location: 'Glacial Turquoise Lake · Spiti High Pass',
    altitude: '4,250 m',
    image: '/src/assets/images/chandratal_alpine_lake_1796906912123.jpg',
    category: 'spiti',
  },
  {
    id: 'kinnaur',
    label: 'Kinnaur & Kalpa',
    location: 'Kinnaur Kailash Sunrise & Sangla Orchards',
    altitude: '2,960 m',
    image: '/src/assets/images/kalpa_kailash_sunrise_1796906919172.jpg',
    category: 'spiti',
  },
  {
    id: 'manali',
    label: 'Manali & Solang',
    location: 'Pir Panjal Snowfields & Atal Tunnel',
    altitude: '2,050 m',
    image: '/src/assets/images/manali_solang_snow_1796904351875.jpg',
    category: 'himachal',
  },
];

interface ClassicHeroProps {
  onQuickSearch: (params: {
    category: PackageCategory;
    durationFilter: string;
    travelers: number;
  }) => void;
}

export const ClassicHero: React.FC<ClassicHeroProps> = ({ onQuickSearch }) => {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<PackageCategory>('all');
  const [durationFilter, setDurationFilter] = useState<string>('any');
  const [travelers, setTravelers] = useState<number>(4);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeSlide = HERO_SLIDES[activeSlideIdx];

  const handleFindTrips = (e: React.FormEvent) => {
    e.preventDefault();
    onQuickSearch({
      category: selectedCategory,
      durationFilter,
      travelers,
    });
  };

  return (
    <section
      id="home"
      className="relative bg-[#040D1B] text-white overflow-hidden border-b border-white/15"
    >
      {/* Full-Bleed Scenic Himalayan Cinema Backdrop */}
      <div className="absolute inset-0">
        {!failedImages[activeSlide.id] ? (
          <img
            key={activeSlide.id}
            src={activeSlide.image}
            alt={`${activeSlide.label} — ${activeSlide.location}`}
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedImages((prev) => ({ ...prev, [activeSlide.id]: true }))
            }
            className="w-full h-full object-cover transition-opacity duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#040D1B] via-[#0B2545] to-[#0369A1]" />
        )}

        {/* Measured Sapphire Scrim — keeps Himalayan peaks crisp & visible while guaranteeing AAA legibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#040D1B]/90 via-[#06162E]/60 to-[#040D1B]/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040D1B]/95 via-[#040D1B]/20 to-[#040D1B]/55" />
      </div>

      {/* Main Hero Container structured on Golden Ratio (61.8% / 38.2%) */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 pt-24 sm:pt-32 pb-12 min-h-[740px] lg:min-h-[800px] flex flex-col justify-between">
        <div className="grid grid-cols-1 lg:grid-cols-[1.618fr_1fr] gap-10 lg:gap-12 items-center">
          {/* Major Golden Track (61.8%): Commanding Editorial Headline & CTAs */}
          <div>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-slate-200">
              <span className="text-[#38BDF8] font-semibold">
                {AGENCY_PROFILE.establishedYear}
              </span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>Lower Summer Hill, Shimla</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="inline-flex items-center gap-1 text-white">
                <Star className="w-3.5 h-3.5 text-[#FBBF24] fill-[#FBBF24]" />
                <span>4.7 / 5 Google Rated</span>
              </span>
            </div>

            <h1 className="mt-5 font-display text-4xl sm:text-[52px] lg:text-[66px] font-semibold tracking-tight text-white leading-[1.06] text-balance">
              Bespoke Himalayan journeys crafted from{' '}
              <span className="italic font-medium text-[#7DD3FC]">Shimla.</span>
            </h1>

            <p className="mt-6 text-base sm:text-[17px] text-slate-100 max-w-xl leading-[1.618]">
              Private Innova Crysta & Tempo Traveller expeditions across Shimla, Kinnaur, Spiti Valley, Manali, Ladakh, and pan-India — backed by written hotel names and seasoned local mountain drivers.
            </p>

            {/* High-Contrast Primary & WhatsApp CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#packages"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#040D1B] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors whitespace-nowrap shadow-lg shadow-sky-950/40"
              >
                <span>Explore Tour Packages</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={AGENCY_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#06162E]/78 hover:bg-[#0B2545]/92 backdrop-blur-md border border-white/30 rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#38BDF8]" />
                <span>WhatsApp {AGENCY_PROFILE.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Minor Golden Track (38.2%): Official Brand Seal & Live Dispatch Card */}
          <div className="hidden lg:flex flex-col justify-between rounded-2xl bg-[#06162E]/76 backdrop-blur-lg border border-white/20 p-7 shadow-2xl shadow-black/40">
            <div className="flex items-center gap-5">
              <OfficialLogo size="lg" />
              <div>
                <div className="text-xs font-semibold text-[#38BDF8] tracking-wide">
                  {AGENCY_PROFILE.establishedYear}
                </div>
                <div className="mt-1 font-display text-xl font-semibold text-white leading-snug">
                  {AGENCY_PROFILE.name}
                </div>
                <div className="mt-1 text-xs text-slate-300 italic">
                  “{AGENCY_PROFILE.motto}”
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-slate-300">Viewing Region</div>
                <div className="mt-1 text-sm font-semibold text-white">
                  {activeSlide.label}
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-300">Altitude</div>
                <div className="mt-1 font-mono text-sm font-semibold text-[#FBBF24] tabular-nums">
                  {activeSlide.altitude}
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/15 flex items-center justify-between text-xs text-slate-200">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Lower Summer Hill, Shimla</span>
              </span>
              <span className="font-mono text-[#7DD3FC] tabular-nums">
                171005
              </span>
            </div>
          </div>
        </div>

        {/* Lower Scenic Stage: Destination Switcher + Floating Frosted Sapphire Trip Finder */}
        <div className="mt-14 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-[#7DD3FC]">
                {activeSlide.label} ·{' '}
                <span className="font-mono tabular-nums text-[#FBBF24]">
                  {activeSlide.altitude}
                </span>
              </div>
              <div className="mt-0.5 text-sm text-slate-100">{activeSlide.location}</div>
            </div>

            <div
              role="tablist"
              aria-label="Preview Himalayan regions"
              className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeSlideIdx;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveSlideIdx(idx)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      isSelected
                        ? 'bg-white text-[#040D1B] border-white'
                        : 'bg-[#040D1B]/65 backdrop-blur-md text-slate-100 border-white/25 hover:border-[#38BDF8] hover:bg-[#06162E]/85'
                    }`}
                  >
                    {slide.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Frosted Sapphire Glass Quick Trip Finder */}
          <form
            onSubmit={handleFindTrips}
            className="rounded-xl bg-[#06162E]/84 backdrop-blur-lg border border-white/20 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end shadow-2xl shadow-black/40"
          >
            <div>
              <label
                htmlFor="hero-region"
                className="block text-xs font-semibold text-sky-100 mb-1.5"
              >
                Destination Circuit
              </label>
              <select
                id="hero-region"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as PackageCategory)}
                className="w-full h-11 rounded-lg border border-white/20 bg-[#040D1B]/85 px-3.5 text-sm font-medium text-white focus:border-[#38BDF8] focus:outline-none"
              >
                <option value="all">All Himachal & Pan-India Circuits</option>
                <option value="himachal">Shimla, Manali, Dharamshala & Dalhousie</option>
                <option value="spiti">Spiti Valley, Kinnaur, Sangla & Kalpa</option>
                <option value="honeymoon">Shimla & Narkanda Honeymoon</option>
                <option value="pan-india">Leh Ladakh, Kashmir & Pan-India Custom</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="hero-duration"
                className="block text-xs font-semibold text-sky-100 mb-1.5"
              >
                Trip Duration
              </label>
              <select
                id="hero-duration"
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value)}
                className="w-full h-11 rounded-lg border border-white/20 bg-[#040D1B]/85 px-3.5 text-sm font-medium text-white focus:border-[#38BDF8] focus:outline-none"
              >
                <option value="any">Any Duration (3 to 10+ Days)</option>
                <option value="short">Short Escape (3 – 5 Days)</option>
                <option value="medium">Classic Circuit (6 – 7 Days)</option>
                <option value="extended">Grand Expedition (8 – 10 Days)</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="hero-pax"
                className="block text-xs font-semibold text-sky-100 mb-1.5"
              >
                Group Size
              </label>
              <select
                id="hero-pax"
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="w-full h-11 rounded-lg border border-white/20 bg-[#040D1B]/85 px-3.5 text-sm font-medium text-white focus:border-[#38BDF8] focus:outline-none"
              >
                <option value={2}>2 Travelers (Couple / Sedan)</option>
                <option value={4}>4 Travelers (Family / SUV)</option>
                <option value={6}>6 Travelers (Innova Crysta)</option>
                <option value={12}>10 – 17 Travelers (Tempo Traveller)</option>
              </select>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-5 h-11 text-sm font-semibold text-[#040D1B] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Find Matching Trips</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
