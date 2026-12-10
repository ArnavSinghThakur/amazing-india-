import React, { useState } from 'react';
import { ArrowUpRight, Calendar, Compass, MapPin, Mountain } from 'lucide-react';
import { CIRCUIT_STOPS, CircuitStop } from '../data/agencyData';

const STOP_IMAGES: Record<string, string> = {
  shimla: '/src/assets/images/shimla_heritage_ridge_1796904350612.jpg',
  narkanda: '/src/assets/images/shimla_deodar_mist_1796906914061.jpg',
  kinnaur: '/src/assets/images/kinnaur_sangla_valley_1796904349855.jpg',
  spiti: '/src/assets/images/spiti_key_monastery_1796904349737.jpg',
  manali: '/src/assets/images/manali_solang_snow_1796904351875.jpg',
};

const ELEVATION_POINTS: { id: string; x: number; y: number }[] = [
  { id: 'shimla', x: 75, y: 92 },
  { id: 'narkanda', x: 285, y: 74 },
  { id: 'kinnaur', x: 500, y: 62 },
  { id: 'spiti', x: 735, y: 24 },
  { id: 'manali', x: 925, y: 100 },
];

interface HimachalRouteGuideProps {
  onQuoteStop: (stop: CircuitStop) => void;
}

export const HimachalRouteGuide: React.FC<HimachalRouteGuideProps> = ({
  onQuoteStop,
}) => {
  const [selectedStopId, setSelectedStopId] = useState<string>(CIRCUIT_STOPS[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeStop =
    CIRCUIT_STOPS.find((s) => s.id === selectedStopId) || CIRCUIT_STOPS[0];
  const activeIdx = CIRCUIT_STOPS.findIndex((s) => s.id === activeStop.id);

  const polylinePoints = ELEVATION_POINTS.map((p) => `${p.x},${p.y}`).join(' ');
  const areaPath = `M 75,134 L ${ELEVATION_POINTS.map((p) => `${p.x},${p.y}`).join(' L ')} L 925,134 Z`;

  return (
    <section
      id="destinations"
      className="relative py-[68px] sm:py-[110px] bg-[#040D1B] text-white border-b border-white/15 overflow-hidden"
    >
      {/* Dynamic Full-Bleed Scenic Backdrop synced to the selected Himalayan stop */}
      <div className="absolute inset-0 pointer-events-none">
        {!failedImages[`bg-${activeStop.id}`] ? (
          <img
            key={`bg-${activeStop.id}`}
            src={STOP_IMAGES[activeStop.id]}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() =>
              setFailedImages((prev) => ({
                ...prev,
                [`bg-${activeStop.id}`]: true,
              }))
            }
            className="w-full h-full object-cover object-center transition-opacity duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#040D1B] via-[#0B2545] to-[#0369A1]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#040D1B]/86 via-[#051429]/70 to-[#040D1B]/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#38BDF8] tracking-wide">
              02. Himachal Altitude & Route Atlas
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-[42px] leading-[1.15] font-semibold tracking-tight text-white text-balance">
              Trace our signature Himalayan road loop from Shimla to Spiti.
            </h2>
            <p className="mt-3 text-[15px] text-slate-200 leading-[1.618]">
              Select any mountain peak or milestone below — the scenery, elevation profile, road distance from Shimla, and ideal travel months update live.
            </p>
          </div>

          <div className="text-xs text-slate-200 font-mono tabular-nums lg:text-right">
            <div>Peak Altitude · <span className="text-[#FBBF24] font-semibold">4,166 m</span> (Key Monastery)</div>
            <div className="mt-1 text-[#7DD3FC]">NH-5 & Pir Panjal Traverse</div>
          </div>
        </div>

        {/* Interactive Architectural SVG Elevation Profile on Frosted Sapphire Glass */}
        <div className="mt-10 rounded-xl border border-white/20 bg-[#06162E]/78 backdrop-blur-md p-5 sm:p-6 shadow-xl shadow-black/30">
          <div className="w-full overflow-x-auto">
            <svg
              viewBox="0 0 1000 156"
              className="w-full min-w-[640px] h-auto"
              role="img"
              aria-label="Interactive Himachal elevation profile from Shimla to Spiti Valley and Manali"
            >
              <defs>
                <linearGradient id="alpineElevationFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.38" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              <line x1="40" y1="24" x2="960" y2="24" stroke="#ffffff" strokeOpacity="0.12" strokeDasharray="4 4" />
              <line x1="40" y1="74" x2="960" y2="74" stroke="#ffffff" strokeOpacity="0.12" strokeDasharray="4 4" />
              <line x1="40" y1="124" x2="960" y2="124" stroke="#ffffff" strokeOpacity="0.16" />

              <path d={areaPath} fill="url(#alpineElevationFill)" />
              <polyline
                points={polylinePoints}
                fill="none"
                stroke="#38BDF8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {ELEVATION_POINTS.map((pt, idx) => {
                const stop = CIRCUIT_STOPS[idx];
                const isSelected = stop.id === activeStop.id;
                return (
                  <g
                    key={pt.id}
                    onClick={() => setSelectedStopId(stop.id)}
                    className="cursor-pointer"
                  >
                    <line
                      x1={pt.x}
                      y1={pt.y}
                      x2={pt.x}
                      y2="134"
                      stroke={isSelected ? '#FBBF24' : '#ffffff'}
                      strokeOpacity={isSelected ? 0.85 : 0.16}
                      strokeWidth={isSelected ? 1.5 : 1}
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isSelected ? 8.5 : 5.5}
                      fill={isSelected ? '#FBBF24' : '#06162E'}
                      stroke={isSelected ? '#ffffff' : '#38BDF8'}
                      strokeWidth="2.5"
                    />
                    <text
                      x={pt.x}
                      y={pt.y - 14}
                      textAnchor="middle"
                      fill={isSelected ? '#FBBF24' : '#E2E8F0'}
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight={isSelected ? '600' : '400'}
                    >
                      {stop.elevationMeters.toLocaleString()}m
                    </text>
                    <text
                      x={pt.x}
                      y="151"
                      textAnchor="middle"
                      fill={isSelected ? '#FFFFFF' : '#CBD5E1'}
                      fontSize="12"
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontWeight={isSelected ? '600' : '500'}
                    >
                      {stop.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* 5-Stop Glass Selector Buttons */}
        <div
          role="tablist"
          aria-label="Himachal circuit milestones"
          className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
        >
          {CIRCUIT_STOPS.map((stop, idx) => {
            const isSelected = stop.id === activeStop.id;
            return (
              <button
                key={stop.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedStopId(stop.id)}
                className={`text-left p-4 rounded-xl border transition-colors cursor-pointer backdrop-blur-md ${
                  isSelected
                    ? 'bg-[#38BDF8] text-[#040D1B] border-[#38BDF8] shadow-lg shadow-sky-950/40'
                    : 'bg-[#06162E]/78 text-white border-white/20 hover:border-[#38BDF8]/80 hover:bg-[#0B2545]/85'
                }`}
              >
                <div
                  className={`font-mono text-[11px] font-semibold tabular-nums ${
                    isSelected ? 'text-[#040D1B]' : 'text-[#7DD3FC]'
                  }`}
                >
                  Stop 0{idx + 1} · {stop.elevationMeters.toLocaleString()} m
                </div>
                <div className="mt-1 font-display text-base font-semibold truncate">
                  {stop.name}
                </div>
                <div
                  className={`mt-0.5 text-xs truncate ${
                    isSelected ? 'text-[#040D1B]/85 font-medium' : 'text-slate-200'
                  }`}
                >
                  {stop.distanceFromShimlaKm === 0
                    ? 'Starting Office'
                    : `${stop.distanceFromShimlaKm} km from Shimla`}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Stop Golden Ratio Editorial Feature Card (61.8% Visual / 38.2% Brief) */}
        <div className="mt-6 rounded-xl border border-white/20 bg-[#06162E]/84 backdrop-blur-lg overflow-hidden grid grid-cols-1 lg:grid-cols-[1.618fr_1fr] items-stretch shadow-2xl shadow-black/40">
          <div className="relative min-h-[280px] sm:min-h-[380px] bg-[#040D1B]">
            {!failedImages[activeStop.id] ? (
              <img
                src={STOP_IMAGES[activeStop.id]}
                alt={`${activeStop.name} — ${activeStop.region}`}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [activeStop.id]: true }))
                }
                className="w-full h-full object-cover lg:h-full"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#06162E] to-[#0369A1] flex items-center justify-center p-8 text-white font-display text-2xl">
                {activeStop.name}
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 lg:p-9 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-200">
                <span className="font-semibold text-[#38BDF8]">
                  Stage 0{activeIdx + 1} of 05
                </span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>{activeStop.region}</span>
              </div>

              <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-semibold text-white">
                {activeStop.name}
              </h3>

              <p className="mt-1.5 text-sm font-medium text-[#7DD3FC]">
                {activeStop.highlight}
              </p>

              <p className="mt-4 text-[15px] text-slate-100 leading-relaxed">
                {activeStop.description}
              </p>

              <div className="mt-7 pt-6 border-t border-white/15 grid grid-cols-3 gap-4">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300">
                    <Mountain className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Elevation</span>
                  </div>
                  <div className="mt-1 font-mono text-base font-semibold text-white tabular-nums">
                    {activeStop.elevationMeters.toLocaleString()} m
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300">
                    <Compass className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>From Shimla</span>
                  </div>
                  <div className="mt-1 font-mono text-base font-semibold text-white tabular-nums">
                    {activeStop.distanceFromShimlaKm === 0
                      ? '0 km (HQ)'
                      : `${activeStop.distanceFromShimlaKm} km`}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Best Window</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">
                    {activeStop.bestMonths}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <MapPin className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span>Private cab & custom stay stops available</span>
              </div>

              <button
                type="button"
                onClick={() => onQuoteStop(activeStop)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-semibold text-[#040D1B] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Plan {activeStop.name} Trip</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
