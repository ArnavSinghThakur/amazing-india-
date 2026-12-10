import { useEffect, useState } from 'react';
import { ArrowUp, Facebook, Instagram, Menu, MessageCircle, Star, X } from 'lucide-react';
import {
  AGENCY_PROFILE,
  CircuitStop,
  PackageCategory,
  TourPackage,
} from './data/agencyData';
import { OfficialLogo } from './components/OfficialLogo';
import { ClassicHero } from './components/ClassicHero';
import { PackagesSection } from './components/PackagesSection';
import { HimachalRouteGuide } from './components/HimachalRouteGuide';
import { FleetEstimatorSection } from './components/FleetEstimatorSection';
import { ReviewsAndStandardsSection } from './components/ReviewsAndStandardsSection';
import {
  BookingContactSection,
  PrefillInquiry,
} from './components/BookingContactSection';

const NAV_ITEMS = [
  { id: 'packages', href: '#packages', label: 'Packages' },
  { id: 'destinations', href: '#destinations', label: 'Route Atlas' },
  { id: 'fleet', href: '#fleet', label: 'Fleet' },
  { id: 'reviews', href: '#reviews', label: 'Reviews' },
  { id: 'contact', href: '#contact', label: 'Contact' },
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<PackageCategory>('all');
  const [durationFilter, setDurationFilter] = useState<string>('any');
  const [inquiryPrefill, setInquiryPrefill] = useState<PrefillInquiry | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [activeSection, setActiveSection] = useState<string>('');

  // Smooth scroll progress & active navigation section tracking
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
      setScrollPercent(pct);

      const triggerY = window.scrollY + 140;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= triggerY) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuickSearch = ({
    category,
    durationFilter: dur,
    travelers,
  }: {
    category: PackageCategory;
    durationFilter: string;
    travelers: number;
  }) => {
    setActiveCategory(category);
    setDurationFilter(dur);
    setInquiryPrefill((prev) => ({
      ...prev,
      travelers,
    }));
    scrollToSection('packages');
  };

  const handleQuoteStop = (stop: CircuitStop) => {
    setInquiryPrefill({
      circuit:
        stop.id === 'spiti'
          ? 'Trans-Himalayan Spiti Valley & Kinnaur Loop'
          : stop.id === 'kinnaur'
            ? 'Kinnaur, Sangla, Chitkul & Kalpa Valley Drive'
            : stop.id === 'manali'
              ? 'Shimla, Kufri, Manali & Atal Tunnel Grand Circuit'
              : 'Shimla, Mashobra & Narkanda Luxury Honeymoon',
      notes: `Planning a trip covering ${stop.name} (${stop.elevationMeters.toLocaleString()}m). Please share written hotel names and transport quote.`,
    });
    scrollToSection('contact');
  };

  const handleSelectPackage = (pkg: TourPackage) => {
    setInquiryPrefill({
      circuit: pkg.title,
      notes: `Interested in ${pkg.title} (${pkg.duration}, ${pkg.startPoint}). Please share written hotel names and final quote.`,
    });
    scrollToSection('contact');
  };

  const handleLockEstimate = (summary: {
    vehicleName: string;
    days: number;
    travelers: number;
    stayTier: string;
    estimatedTotal: number;
  }) => {
    setInquiryPrefill({
      vehicle: summary.vehicleName,
      travelers: summary.travelers,
      notes: `Estimator locked: ${summary.days} days for ${summary.travelers} travelers in ${summary.vehicleName} (${summary.stayTier}). Indicative total: ₹${summary.estimatedTotal.toLocaleString('en-IN')}.`,
    });
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#040D1B] text-white">
      {/* Strict 3-Zone Translucent Sapphire Glass Top Bar — Pure Typographic Wordmark */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#040D1B]/78 backdrop-blur-md border-b border-white/15">
        <div className="max-w-7xl mx-auto h-16 px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Official Circular Brand Emblem + Clean Single-Line Wordmark */}
          <a
            href="#home"
            className="inline-flex items-center gap-3 font-display text-lg sm:text-xl font-semibold tracking-tight text-white hover:text-[#7DD3FC] transition-colors whitespace-nowrap shrink-0"
          >
            <OfficialLogo size="sm" />
            <span>{AGENCY_PROFILE.name}</span>
          </a>

          {/* Zone 2: 5 Concise Single-Line Desktop Navigation Links with Scroll-Spy */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-200"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#38BDF8] font-semibold underline underline-offset-8 decoration-[#38BDF8]'
                      : 'hover:text-[#38BDF8] hover:underline underline-offset-4'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action (+ Mobile Drawer Toggle below md) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="px-4 py-2 text-xs font-semibold text-[#040D1B] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Plan Trip
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Sleek 2px Alpine Sky-to-Gold Journey Scroll Progress Line */}
        <svg
          className="block w-full h-[2px]"
          viewBox="0 0 100 2"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="journeyProgressGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="70%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#FBBF24" />
            </linearGradient>
          </defs>
          <rect
            x="0"
            y="0"
            width={scrollPercent}
            height="2"
            fill="url(#journeyProgressGrad)"
          />
        </svg>

        {/* Clean Frosted Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden bg-[#06162E]/95 backdrop-blur-lg border-b border-white/15 px-5 py-4 flex flex-col gap-3 shadow-2xl"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-sm font-semibold text-white hover:text-[#38BDF8] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {/* Full-Bleed Switchable 5-Region Himalayan Hero + Floating Glass Quick Finder */}
        <ClassicHero onQuickSearch={handleQuickSearch} />

        {/* Sleek Sapphire Credentials Strip bridging Hero & Tour Packages */}
        <section
          aria-label="Agency credentials"
          className="bg-[#06162E] border-b border-white/15"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 lg:divide-x lg:divide-white/15">
            <div>
              <div className="text-xs font-medium text-sky-200/80">
                Headquarters · {AGENCY_PROFILE.establishedYear}
              </div>
              <div className="mt-1 text-sm font-semibold text-white">
                Lower Summer Hill, Shimla
              </div>
              <div className="mt-0.5 text-xs text-slate-300">
                University Teachers Colony Rd · 171005
              </div>
            </div>

            <div className="lg:pl-8">
              <div className="text-xs font-medium text-sky-200/80">Traveler Rating</div>
              <div className="mt-1 flex items-center gap-1.5 font-mono text-sm font-semibold text-white tabular-nums">
                <Star className="w-3.5 h-3.5 text-[#FBBF24] fill-[#FBBF24]" />
                <span>{AGENCY_PROFILE.googleRating} on Google</span>
              </div>
              <div className="mt-0.5 text-xs text-slate-300">
                {AGENCY_PROFILE.googleReviewsCount}
              </div>
            </div>

            <div className="lg:pl-8">
              <div className="text-xs font-medium text-sky-200/80">Call & WhatsApp Desk</div>
              <a
                href={AGENCY_PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block font-mono text-sm font-semibold text-[#7DD3FC] hover:text-white transition-colors tabular-nums"
              >
                {AGENCY_PROFILE.phoneDisplay}
              </a>
              <div className="mt-0.5 text-xs text-slate-300">
                Direct Call & WhatsApp · 9 AM – 8 PM
              </div>
            </div>

            <div className="lg:pl-8">
              <div className="text-xs font-medium text-sky-200/80">Official Social Channels</div>
              <div className="mt-1.5 flex items-center gap-4 text-xs font-semibold text-white">
                <a
                  href={AGENCY_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#38BDF8]" />
                  <span>Instagram</span>
                </a>
                <a
                  href={AGENCY_PROFILE.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors"
                >
                  <Facebook className="w-4 h-4 text-[#38BDF8]" />
                  <span>Facebook</span>
                </a>
              </div>
              <div className="mt-0.5 text-xs text-slate-300">
                {AGENCY_PROFILE.instagramHandle}
              </div>
            </div>
          </div>
        </section>

        {/* 01. Curated Tour Packages over Shimla Deodar Mist Sunrise */}
        <PackagesSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          durationFilter={durationFilter}
          onClearDurationFilter={() => setDurationFilter('any')}
          onSelectPackageForBooking={handleSelectPackage}
        />

        {/* 02. Interactive Himachal Altitude & Route Atlas with Dynamic Per-Stop Backdrop */}
        <HimachalRouteGuide onQuoteStop={handleQuoteStop} />

        {/* 03. Mountain Fleet Showcase & Live Cost Estimator over Rohtang Snow Pass */}
        <FleetEstimatorSection onLockEstimate={handleLockEstimate} />

        {/* 04. Verified Reviews, Pre-Departure Standards & FAQs over Chandratal Lake */}
        <ReviewsAndStandardsSection />

        {/* 05. Custom Trip Planner & Shimla Office Contact over Kalpa Kailash Sunrise */}
        <BookingContactSection prefill={inquiryPrefill} />
      </main>

      {/* Quiet Editorial Footer in Deep Sapphire */}
      <footer className="bg-[#040D1B] text-white border-t border-white/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <OfficialLogo size="md" />
            <div>
              <a
                href="#home"
                className="font-display text-xl font-semibold tracking-tight text-white"
              >
                {AGENCY_PROFILE.name}
              </a>
              <p className="mt-1 text-xs text-[#7DD3FC]">
                {AGENCY_PROFILE.motto} · {AGENCY_PROFILE.establishedYear}
              </p>
              <p className="mt-1.5 text-xs text-slate-300 max-w-md leading-relaxed">
                {AGENCY_PROFILE.fullAddress}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-slate-300">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={AGENCY_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>{AGENCY_PROFILE.instagramHandle}</span>
            </a>
            <a
              href={AGENCY_PROFILE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Facebook className="w-3.5 h-3.5 text-[#38BDF8]" />
              <span>Facebook</span>
            </a>
            <a
              href={AGENCY_PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[#7DD3FC] hover:text-white transition-colors tabular-nums"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{AGENCY_PROFILE.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              aria-label="Back to top"
              className="inline-flex items-center gap-1 text-slate-200 hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </footer>

      {/* Compact High-Contrast Direct WhatsApp Chat Action */}
      <a
        href={AGENCY_PROFILE.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp with Amazing India Travels at ${AGENCY_PROFILE.phoneDisplay}`}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#38BDF8] hover:bg-[#7DD3FC] text-[#040D1B] text-xs font-semibold shadow-xl shadow-black/40 transition-colors whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4" />
        <span>WhatsApp Us</span>
      </a>
    </div>
  );
}
