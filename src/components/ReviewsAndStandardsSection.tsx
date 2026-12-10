import React, { useState } from 'react';
import { ChevronDown, Star } from 'lucide-react';
import {
  AGENCY_PROFILE,
  TRANSPARENCY_PROMISES,
  TRAVEL_FAQS,
  TRAVELER_REVIEWS,
} from '../data/agencyData';

export const ReviewsAndStandardsSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(TRAVEL_FAQS[0].id);
  const [bgFailed, setBgFailed] = useState<boolean>(false);

  return (
    <section
      id="reviews"
      className="relative py-[68px] sm:py-[110px] bg-[#040D1B] text-white border-b border-white/15 overflow-hidden"
    >
      {/* Full-Bleed Scenic Chandratal Glacial Alpine Lake Twilight Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        {!bgFailed ? (
          <img
            src="/src/assets/images/chandratal_alpine_lake_1796906912123.jpg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#040D1B] via-[#0B2545] to-[#0369A1]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#040D1B]/84 via-[#06162E]/64 to-[#040D1B]/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.618fr_1fr] gap-8 items-end">
          <div>
            <p className="text-xs font-semibold text-[#38BDF8] tracking-wide">
              04. Verified Reputation & Ground Standards
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-[42px] leading-[1.15] font-semibold tracking-tight text-white text-balance">
              Rated 4.7 on Google with written hotel & driver accountability.
            </h2>
            <p className="mt-3 text-[15px] text-slate-200 leading-[1.618] max-w-2xl">
              High-altitude Himachal logistics demand clear coordination. Alongside nearly 200 traveler reviews since 2012, we commit to three written booking guarantees so there are zero surprises on remote Spiti or Kinnaur stretches.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-5 rounded-xl border border-white/20 bg-[#06162E]/80 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24]" />
                <span className="font-mono text-2xl font-semibold text-white tabular-nums">
                  {AGENCY_PROFILE.googleRating}
                </span>
              </div>
              <div className="mt-1.5 text-xs font-medium text-slate-200">
                Google · {AGENCY_PROFILE.googleReviewsCount}
              </div>
            </div>

            <div className="p-5 rounded-xl border border-white/20 bg-[#06162E]/80 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24]" />
                <span className="font-mono text-2xl font-semibold text-white tabular-nums">
                  4.0 / 5
                </span>
              </div>
              <div className="mt-1.5 text-xs font-medium text-slate-200">
                Holidify & Partner Travel Portals
              </div>
            </div>
          </div>
        </div>

        {/* Frosted Sapphire Glass Traveler Testimonials */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TRAVELER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="p-6 rounded-xl border border-white/20 bg-[#06162E]/82 backdrop-blur-md flex flex-col justify-between shadow-xl shadow-black/25"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span className="text-[#FBBF24] font-mono tabular-nums font-semibold">
                    {review.rating.toFixed(1)} / 5.0
                  </span>
                  <span className="font-medium text-sky-200">{review.source}</span>
                </div>
                <p className="mt-4 text-sm text-slate-100 leading-relaxed">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/15">
                <div className="text-sm font-semibold text-white">
                  {review.author}
                </div>
                <div className="mt-0.5 text-xs text-slate-300">
                  {review.origin} · {review.circuit}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Written Pre-Departure Transparency Bar */}
        <div className="mt-10 rounded-xl border border-[#38BDF8]/35 bg-[#040D1B]/86 backdrop-blur-lg text-white p-6 sm:p-9 shadow-2xl shadow-black/35">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 border-b border-white/15">
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
              Our Pre-Departure Transparency Standard
            </h3>
            <span className="text-xs font-medium text-[#7DD3FC]">
              Coordinated by {AGENCY_PROFILE.leadCoordinator}
            </span>
          </div>

          <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-7">
            {TRANSPARENCY_PROMISES.map((item) => (
              <div key={item.number}>
                <div className="font-mono text-xs font-semibold text-[#38BDF8] tabular-nums">
                  {item.number}.
                </div>
                <h4 className="mt-1.5 text-base font-semibold text-white">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm text-slate-200 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Practical Himachal Travel FAQs in Inverse Golden Ratio (38.2% Intro / 61.8% Accordion) */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-[1fr_1.618fr] gap-8 items-start">
          <div>
            <p className="text-xs font-semibold text-[#38BDF8] tracking-wide">
              Common Questions
            </p>
            <h3 className="mt-2 font-display text-[26px] leading-snug font-semibold text-white">
              Before you book your Shimla or Spiti departure.
            </h3>
            <p className="mt-2.5 text-sm text-slate-200 leading-[1.618]">
              Clear answers on mountain permits, Toy Train transfers, winter Spiti access, and written hotel vouchers.
            </p>
          </div>

          <div className="divide-y divide-slate-200 border border-white/30 bg-white/95 backdrop-blur-md text-[#081C36] rounded-xl overflow-hidden shadow-2xl shadow-black/35">
            {TRAVEL_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="px-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-sm sm:text-[15px] font-semibold text-[#081C36]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#0369A1] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-sm text-slate-700 leading-relaxed pr-8">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
