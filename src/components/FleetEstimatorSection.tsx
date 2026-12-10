import React, { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { FLEET_VEHICLES, FleetVehicle } from '../data/agencyData';

interface FleetEstimatorSectionProps {
  onLockEstimate: (summary: {
    vehicleName: string;
    days: number;
    travelers: number;
    stayTier: string;
    estimatedTotal: number;
  }) => void;
}

type StayTier = 'cab-only' | 'comfort' | 'boutique';

const STAY_TIER_META: Record<
  StayTier,
  { label: string; perPersonNight: number; desc: string }
> = {
  'cab-only': {
    label: 'Cab Only',
    perPersonNight: 0,
    desc: 'Private vehicle, fuel, state tolls & mountain driver only',
  },
  comfort: {
    label: '3-Star Stays',
    perPersonNight: 1650,
    desc: 'Verified valley hotels & camps with Breakfast + Dinner',
  },
  boutique: {
    label: 'Boutique',
    perPersonNight: 3100,
    desc: 'Pine-view resorts, Kalpa & Spiti boutique properties',
  },
};

export const FleetEstimatorSection: React.FC<FleetEstimatorSectionProps> = ({
  onLockEstimate,
}) => {
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(FLEET_VEHICLES[0].id);
  const [days, setDays] = useState<number>(6);
  const [travelers, setTravelers] = useState<number>(4);
  const [stayTier, setStayTier] = useState<StayTier>('comfort');
  const [imgFailed, setImgFailed] = useState<boolean>(false);
  const [bgFailed, setBgFailed] = useState<boolean>(false);

  const vehicle: FleetVehicle =
    FLEET_VEHICLES.find((v) => v.id === selectedVehicleId) || FLEET_VEHICLES[0];

  const transportTotal = (vehicle.perDayRate + vehicle.driverAllowance) * days;
  const nights = Math.max(0, days - 1);
  const staysTotal = STAY_TIER_META[stayTier].perPersonNight * travelers * nights;
  const grandTotal = transportTotal + staysTotal;
  const perPerson = Math.round(grandTotal / Math.max(1, travelers));

  return (
    <section
      id="fleet"
      className="relative py-[68px] sm:py-[110px] bg-[#040D1B] text-white border-b border-white/15 overflow-hidden"
    >
      {/* Full-Bleed Scenic Rohtang & Atal Pass Snow-Wall Highway Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        {!bgFailed ? (
          <img
            src="/src/assets/images/rohtang_atal_pass_1796906914308.jpg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#040D1B] via-[#0B2545] to-[#0369A1]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#040D1B]/86 via-[#05152C]/66 to-[#040D1B]/90" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#38BDF8] tracking-wide">
            03. Mountain Fleet & Live Tariff Estimator
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-[42px] leading-[1.15] font-semibold tracking-tight text-white text-balance">
            Hill-certified vehicles built for Kinnaur cliffs and Spiti passes.
          </h2>
          <p className="mt-3 text-[15px] text-slate-200 leading-[1.618]">
            Reserve private taxis directly from Shimla, Kalka, or Chandigarh, or combine stays into a transparent multi-day budget estimate below.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[1.618fr_1fr] gap-8 items-stretch">
          <div className="flex flex-col gap-5">
            <div className="relative rounded-xl overflow-hidden border border-white/20 bg-[#06162E] h-64 sm:h-72 shadow-2xl shadow-black/35">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/himachal_expedition_fleet_1796904351565.jpg"
                  alt="Amazing India Travels mountain SUV overlooking Himalayan pass at sunrise"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#06162E] to-[#0369A1] flex items-center justify-center p-8 text-white font-display text-xl">
                  Amazing India Travels — Shimla Hill Fleet
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#040D1B]/92 via-[#040D1B]/25 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5">
                <div className="text-xs text-[#7DD3FC] font-semibold">
                  Shimla Dispatch Guarantee
                </div>
                <div className="mt-1 text-base sm:text-lg font-display font-semibold text-white">
                  Experienced local Himachal drivers on NH-5, Rohtang & Kunzum La
                </div>
              </div>
            </div>

            {/* Frosted Sapphire Vehicle Selector Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {FLEET_VEHICLES.map((item) => {
                const isSelected = item.id === selectedVehicleId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedVehicleId(item.id)}
                    className={`text-left p-5 rounded-xl border transition-colors cursor-pointer backdrop-blur-md ${
                      isSelected
                        ? 'bg-[#38BDF8] text-[#040D1B] border-[#38BDF8] shadow-xl shadow-sky-950/40'
                        : 'bg-[#06162E]/82 text-white border-white/20 hover:border-[#38BDF8]/80 hover:bg-[#0B2545]/88'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div
                          className={`text-xs font-medium ${
                            isSelected ? 'text-[#040D1B]/80' : 'text-slate-300'
                          }`}
                        >
                          {item.category}
                        </div>
                        <div className="mt-0.5 font-display text-base font-semibold">
                          {item.name}
                        </div>
                      </div>
                      <div
                        className={`font-mono text-sm font-semibold tabular-nums whitespace-nowrap ${
                          isSelected ? 'text-[#040D1B]' : 'text-[#38BDF8]'
                        }`}
                      >
                        ₹{item.perDayRate.toLocaleString('en-IN')}/d
                      </div>
                    </div>

                    <div
                      className={`mt-2.5 flex items-center gap-2 text-xs font-medium ${
                        isSelected ? 'text-[#040D1B]' : 'text-slate-100'
                      }`}
                    >
                      <span>{item.seats}</span>
                      <span aria-hidden="true" className="opacity-45">·</span>
                      <span className="truncate">{item.luggage}</span>
                    </div>

                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isSelected ? 'text-[#040D1B]/85' : 'text-slate-300'
                      }`}
                    >
                      {item.bestFor}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crisp Luminous Frosted-White Tariff Calculator Card (38.2% Minor Golden Track) */}
          <div className="rounded-xl border border-white/30 bg-white/95 backdrop-blur-md text-[#081C36] p-6 sm:p-7 flex flex-col justify-between shadow-2xl shadow-black/40">
            <div>
              <div className="pb-4 border-b border-slate-200">
                <h3 className="font-display text-xl font-semibold text-[#081C36]">
                  Instant Trip Budget Estimator
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Indicative Shimla tariff calculator · Written quote issued before booking
                </p>
              </div>

              <div className="mt-6 space-y-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Selected Vehicle</span>
                  <span className="font-semibold text-[#081C36]">{vehicle.name}</span>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="est-days" className="text-slate-700 font-medium">
                      Trip Duration
                    </label>
                    <span className="font-mono font-semibold text-[#0369A1] tabular-nums">
                      {days} Days / {Math.max(1, days - 1)} Nights
                    </span>
                  </div>
                  <input
                    id="est-days"
                    type="range"
                    min={2}
                    max={14}
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    className="w-full accent-[#0369A1] cursor-pointer"
                  />
                  <div className="flex justify-between text-xs font-mono text-slate-600 mt-1">
                    <span>2d Weekend</span>
                    <span>7d Kinnaur</span>
                    <span>14d Grand Loop</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <label htmlFor="est-pax" className="text-slate-700 font-medium">
                      Group Size
                    </label>
                    <span className="font-mono font-semibold text-[#081C36] tabular-nums">
                      {travelers} {travelers === 1 ? 'Traveler' : 'Travelers'}
                    </span>
                  </div>
                  <input
                    id="est-pax"
                    type="range"
                    min={1}
                    max={16}
                    value={travelers}
                    onChange={(e) => setTravelers(Number(e.target.value))}
                    className="w-full accent-[#0369A1] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="text-sm font-medium text-slate-700 mb-2">
                    Hotel & Meal Bundle
                  </div>
                  <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                    {(Object.keys(STAY_TIER_META) as StayTier[]).map((tierKey) => (
                      <button
                        key={tierKey}
                        type="button"
                        onClick={() => setStayTier(tierKey)}
                        className={`px-2 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                          stayTier === tierKey
                            ? 'bg-[#06162E] text-white'
                            : 'text-slate-700 hover:text-[#081C36] hover:bg-white'
                        }`}
                      >
                        {STAY_TIER_META[tierKey].label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-slate-600">
                    {STAY_TIER_META[stayTier].desc}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-200">
                  {vehicle.specs.map((spec) => (
                    <div key={spec} className="flex items-center gap-2 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-[#0369A1] shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-slate-200">
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Vehicle + Mountain Driver ({days} days)</span>
                  <span className="font-mono font-semibold text-[#081C36] tabular-nums">
                    ₹{transportTotal.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Hotels & MAP Meals ({nights} nights × {travelers} pax)</span>
                  <span className="font-mono font-semibold text-[#081C36] tabular-nums">
                    ₹{staysTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-baseline justify-between">
                <div>
                  <div className="text-xs text-slate-600">Estimated Total</div>
                  <div className="font-mono text-2xl font-semibold text-[#081C36] tabular-nums">
                    ₹{grandTotal.toLocaleString('en-IN')}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-600">Per Person</div>
                  <div className="font-mono text-base font-semibold text-[#0369A1] tabular-nums">
                    ₹{perPerson.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onLockEstimate({
                    vehicleName: vehicle.name,
                    days,
                    travelers,
                    stayTier: STAY_TIER_META[stayTier].label,
                    estimatedTotal: grandTotal,
                  })
                }
                className="mt-5 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors cursor-pointer"
              >
                <span>Lock Written Quote with Shimla Desk</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
