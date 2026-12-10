import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, MapPin, MessageCircle, X } from 'lucide-react';
import {
  AGENCY_PROFILE,
  PackageCategory,
  TOUR_PACKAGES,
  TourPackage,
} from '../data/agencyData';

interface PackagesSectionProps {
  activeCategory: PackageCategory;
  onCategoryChange: (cat: PackageCategory) => void;
  durationFilter: string;
  onClearDurationFilter: () => void;
  onSelectPackageForBooking: (pkg: TourPackage) => void;
}

const CATEGORIES: { id: PackageCategory; label: string }[] = [
  { id: 'all', label: 'All Circuits' },
  { id: 'himachal', label: 'Himachal Classics' },
  { id: 'spiti', label: 'Spiti & Kinnaur' },
  { id: 'honeymoon', label: 'Honeymoon' },
  { id: 'pan-india', label: 'Pan-India Custom' },
];

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  activeCategory,
  onCategoryChange,
  durationFilter,
  onClearDurationFilter,
  onSelectPackageForBooking,
}) => {
  const [inspectedPkg, setInspectedPkg] = useState<TourPackage | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [bgFailed, setBgFailed] = useState<boolean>(false);

  useEffect(() => {
    if (!inspectedPkg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectedPkg(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inspectedPkg]);

  const filteredPackages = TOUR_PACKAGES.filter((p) => {
    const matchesCategory =
      activeCategory === 'all' || p.category === activeCategory;
    const matchesDuration =
      durationFilter === 'any' ||
      (durationFilter === 'short' && p.days <= 5) ||
      (durationFilter === 'medium' && p.days >= 6 && p.days <= 7) ||
      (durationFilter === 'extended' && p.days >= 8);
    return matchesCategory && matchesDuration;
  });

  const useGoldenMarquee =
    activeCategory === 'all' &&
    durationFilter === 'any' &&
    filteredPackages.length >= 2;
  const marqueePackages = useGoldenMarquee ? filteredPackages.slice(0, 2) : [];
  const restPackages = useGoldenMarquee
    ? filteredPackages.slice(2)
    : filteredPackages;

  const renderPackageCard = (pkg: TourPackage, isMarqueePrimary = false) => {
    const hasPhoto = Boolean(pkg.image) && !failedImages[pkg.id];

    if (!hasPhoto) {
      return (
        <article
          key={pkg.id}
          className="flex flex-col justify-between rounded-xl border border-[#38BDF8]/35 bg-[#06162E]/86 backdrop-blur-md text-white overflow-hidden shadow-2xl shadow-black/35 transition-transform duration-300 hover:-translate-y-1"
        >
          <div className="p-7">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#38BDF8]">
                {pkg.categoryLabel}
              </span>
              <span className="font-mono tabular-nums text-[#FBBF24]">
                {pkg.duration}
              </span>
            </div>

            <h3 className="mt-4 font-display text-[26px] font-semibold text-white leading-snug">
              {pkg.title}
            </h3>

            <p className="mt-3 text-xs text-slate-300 leading-relaxed">
              {pkg.routeSummary}
            </p>

            <ul className="mt-6 space-y-2.5 border-t border-white/15 pt-5">
              {pkg.highlights.map((item) => (
                <li
                  key={item}
                  className="text-sm text-slate-100 leading-[1.618] flex items-start gap-2.5"
                >
                  <Check className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="px-7 py-5 border-t border-white/15 bg-[#040D1B]/80 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-300">Starting from</div>
              <div className="font-mono text-lg font-semibold text-white tabular-nums">
                ₹{pkg.pricePerPerson.toLocaleString('en-IN')}
                <span className="text-xs font-sans font-normal text-slate-300">
                  {' '}
                  / person
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setInspectedPkg(pkg)}
                className="px-3.5 py-2 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Itinerary
              </button>
              <button
                type="button"
                onClick={() => onSelectPackageForBooking(pkg)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#040D1B] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Plan Trip</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </article>
      );
    }

    return (
      <article
        key={pkg.id}
        className="group flex flex-col justify-between rounded-xl border border-white/25 bg-white/95 backdrop-blur-md text-[#081C36] overflow-hidden shadow-2xl shadow-black/35 transition-transform duration-300 hover:-translate-y-1"
      >
        <div>
          {/* Golden Ratio 1.618 : 1 Image Viewport */}
          <div className="relative w-full aspect-[1.618/1] overflow-hidden bg-[#06162E]">
            <img
              src={pkg.image}
              alt={pkg.title}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedImages((prev) => ({ ...prev, [pkg.id]: true }))
              }
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#040D1B]/90 via-[#040D1B]/15 to-transparent" />
            <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-xs text-white">
              <span className="font-semibold tracking-wide">
                {pkg.categoryLabel}
              </span>
              <span className="font-mono font-semibold tabular-nums text-[#7DD3FC]">
                {pkg.duration}
              </span>
            </div>
          </div>

          <div className="p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 font-medium">
              <span>{pkg.startPoint}</span>
              <span aria-hidden="true" className="text-slate-400">·</span>
              <span>Private Cab + MAP Meals</span>
            </div>

            <h3
              className={`mt-2 font-display font-semibold text-[#081C36] leading-snug ${
                isMarqueePrimary ? 'text-2xl sm:text-[26px]' : 'text-xl'
              }`}
            >
              {pkg.title}
            </h3>

            <p className="mt-2 text-xs text-slate-600 leading-relaxed">
              {pkg.routeSummary}
            </p>

            <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4">
              {pkg.highlights.slice(0, isMarqueePrimary ? 4 : 3).map((item) => (
                <li
                  key={item}
                  className="text-sm text-slate-700 leading-[1.618] flex items-start gap-2.5"
                >
                  <Check className="w-4 h-4 text-[#0369A1] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-[#F8FAFC]/90 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs text-slate-600">Indicative fare</div>
            <div className="font-mono text-lg font-semibold text-[#081C36] tabular-nums">
              ₹{pkg.pricePerPerson.toLocaleString('en-IN')}
              <span className="text-xs font-sans font-normal text-slate-600">
                {' '}
                / person
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setInspectedPkg(pkg)}
              className="px-3.5 py-2 text-xs font-semibold text-[#081C36] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Itinerary
            </button>
            <button
              type="button"
              onClick={() => onSelectPackageForBooking(pkg)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Plan Trip</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="packages"
      className="relative py-[68px] sm:py-[110px] bg-[#040D1B] text-white border-b border-white/15 overflow-hidden"
    >
      {/* Full-Bleed Scenic Shimla Deodar Sunrise Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        {!bgFailed ? (
          <img
            src="/src/assets/images/shimla_deodar_mist_1796906914061.jpg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#040D1B] via-[#0B2545] to-[#06162E]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#040D1B]/86 via-[#06162E]/62 to-[#040D1B]/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#38BDF8] tracking-wide">
              01. Curated Tour Packages
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-[42px] leading-[1.15] font-semibold tracking-tight text-white text-balance">
              Tailor-made itineraries dispatched directly from Shimla.
            </h2>
            <p className="mt-3 text-[15px] text-slate-200 leading-[1.618]">
              Every departure includes a private hill-certified vehicle, written hotel confirmations before advance payment, and direct local coordination from Summer Hill.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter tour packages by region"
            className="flex items-center gap-1 p-1 bg-[#06162E]/82 backdrop-blur-md border border-white/20 rounded-lg overflow-x-auto self-start lg:self-end"
          >
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onCategoryChange(cat.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#38BDF8] text-[#040D1B]'
                      : 'text-slate-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {durationFilter !== 'any' && (
          <div className="mt-6 flex items-center justify-between gap-4 py-3 px-4 rounded-lg bg-[#06162E]/82 backdrop-blur-md border border-white/20 text-xs text-slate-200">
            <span>
              Filtered by duration:{' '}
              <strong className="text-white">
                {durationFilter === 'short'
                  ? '3 – 5 Days'
                  : durationFilter === 'medium'
                    ? '6 – 7 Days'
                    : '8 – 10+ Days'}
              </strong>
            </span>
            <button
              type="button"
              onClick={onClearDurationFilter}
              className="font-semibold text-[#38BDF8] underline underline-offset-4 hover:text-white cursor-pointer"
            >
              Show All Durations
            </button>
          </div>
        )}

        {filteredPackages.length === 0 ? (
          <div className="mt-10 p-10 rounded-xl border border-white/20 bg-[#06162E]/82 backdrop-blur-md text-center">
            <p className="font-display text-xl font-semibold text-white">
              No standard circuit matches this exact filter.
            </p>
            <p className="mt-2 text-sm text-slate-200 max-w-md mx-auto">
              We customize Shimla, Spiti, and pan-India routes for any trip length. Reset filters or send your dates below.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                onClearDurationFilter();
              }}
              className="mt-5 px-5 py-2.5 text-sm font-semibold text-[#040D1B] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-7">
            {/* Marquee Golden Ratio Row (61.8% Flagship Spiti + 38.2% Shimla–Manali) */}
            {useGoldenMarquee && (
              <div className="grid grid-cols-1 lg:grid-cols-[1.618fr_1fr] gap-7 items-stretch">
                {renderPackageCard(marqueePackages[0], true)}
                {renderPackageCard(marqueePackages[1], false)}
              </div>
            )}

            {/* Balanced Remaining Circuits Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7 items-stretch">
              {restPackages.map((pkg) => renderPackageCard(pkg, false))}
            </div>
          </div>
        )}
      </div>

      {/* Day-by-Day Itinerary Inspection Modal */}
      {inspectedPkg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#040D1B]/82 backdrop-blur-sm p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="itinerary-modal-title"
          onClick={() => setInspectedPkg(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl border border-slate-200 bg-white text-[#081C36] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 py-5 border-b border-slate-200 bg-white">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                  <span className="font-semibold text-[#0369A1]">
                    {inspectedPkg.categoryLabel}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono font-medium tabular-nums text-[#081C36]">
                    {inspectedPkg.duration}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{inspectedPkg.startPoint}</span>
                </div>
                <h3
                  id="itinerary-modal-title"
                  className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#081C36]"
                >
                  {inspectedPkg.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedPkg(null)}
                aria-label="Close itinerary modal"
                className="p-2 rounded-lg text-slate-600 hover:text-[#081C36] hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="flex items-start gap-2.5 text-sm text-slate-700 bg-[#F8FAFC] p-4 rounded-lg border border-slate-200">
                <MapPin className="w-4 h-4 text-[#0369A1] shrink-0 mt-0.5" />
                <span>{inspectedPkg.routeSummary}</span>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-600 tracking-wide mb-3">
                  Day-by-Day Route Plan
                </h4>
                <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
                  {inspectedPkg.itinerary.map((step) => (
                    <div
                      key={step.day}
                      className="py-3.5 grid grid-cols-1 sm:grid-cols-[84px_1fr] gap-1.5 sm:gap-4"
                    >
                      <div className="font-mono text-xs font-semibold text-[#0369A1] tabular-nums pt-0.5">
                        {step.day}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#081C36]">
                          {step.title}
                        </div>
                        <p className="mt-1 text-sm text-slate-700 leading-[1.618]">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-600 tracking-wide mb-2.5">
                  Included with Amazing India Travels
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {inspectedPkg.inclusions.map((inc) => (
                    <div
                      key={inc}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <Check className="w-4 h-4 text-[#0369A1] shrink-0" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-600">Indicative per-person rate</div>
                  <div className="font-mono text-xl font-semibold text-[#081C36] tabular-nums">
                    ₹{inspectedPkg.pricePerPerson.toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`https://wa.me/${AGENCY_PROFILE.phoneRaw}?text=${encodeURIComponent(
                      `Hello Amazing India Travels Shimla, please share a written quote for ${inspectedPkg.title} (${inspectedPkg.duration}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#081C36] bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#0369A1]" />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const target = inspectedPkg;
                      setInspectedPkg(null);
                      onSelectPackageForBooking(target);
                    }}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Request Written Quote
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
