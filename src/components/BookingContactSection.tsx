import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Facebook,
  Globe,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { AGENCY_PROFILE, FLEET_VEHICLES, TOUR_PACKAGES } from '../data/agencyData';
import { OfficialLogo } from './OfficialLogo';

export interface PrefillInquiry {
  circuit?: string;
  vehicle?: string;
  travelers?: number;
  notes?: string;
}

interface BookingContactSectionProps {
  prefill: PrefillInquiry | null;
}

export const BookingContactSection: React.FC<BookingContactSectionProps> = ({
  prefill,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [circuit, setCircuit] = useState(TOUR_PACKAGES[0].title);
  const [vehicle, setVehicle] = useState(FLEET_VEHICLES[0].name);
  const [travelDate, setTravelDate] = useState('');
  const [travelers, setTravelers] = useState('4');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedDossier, setSubmittedDossier] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    if (prefill.circuit) setCircuit(prefill.circuit);
    if (prefill.vehicle) setVehicle(prefill.vehicle);
    if (prefill.travelers) setTravelers(String(prefill.travelers));
    if (prefill.notes) setNotes(prefill.notes);
    setSubmittedDossier(null);
    setError(null);
  }, [prefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[^0-9+]/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    const summary = [
      `Amazing India Travels (Shimla) — Trip Request`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Circuit: ${circuit}`,
      `Vehicle: ${vehicle}`,
      `Travelers: ${travelers}`,
      travelDate ? `Preferred Date: ${travelDate}` : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedDossier(summary);
  };

  const handleCopy = async () => {
    if (!submittedDossier) return;
    try {
      await navigator.clipboard.writeText(submittedDossier);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = submittedDossier
    ? `https://wa.me/${AGENCY_PROFILE.phoneRaw}?text=${encodeURIComponent(submittedDossier)}`
    : AGENCY_PROFILE.whatsappUrl;

  return (
    <section
      id="contact"
      className="relative py-[68px] sm:py-[110px] bg-[#040D1B] text-white overflow-hidden"
    >
      {/* Full-Bleed Scenic Kalpa & Kinnaur Kailash Sunrise Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        {!bgFailed ? (
          <img
            src="/src/assets/images/kalpa_kailash_sunrise_1796906919172.jpg"
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgFailed(true)}
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-[#040D1B] via-[#0B2545] to-[#0369A1]" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#040D1B]/84 via-[#06162E]/64 to-[#040D1B]/95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#38BDF8] tracking-wide">
            05. Shimla Head Office & Custom Trip Desk
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-[42px] leading-[1.15] font-semibold tracking-tight text-white text-balance">
            Request your written Himachal itinerary directly from Summer Hill.
          </h2>
          <p className="mt-3 text-[15px] text-slate-200 leading-[1.618]">
            Fill in your dates and preferred circuit below to prepare a ready-to-send booking dossier for our Shimla desk, or message us directly on WhatsApp at{' '}
            <a
              href={AGENCY_PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7DD3FC] font-mono font-semibold underline decoration-[#38BDF8] underline-offset-4 hover:text-white"
            >
              {AGENCY_PROFILE.phoneDisplay}
            </a>
            .
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-[1.618fr_1fr] gap-8 items-stretch">
          {/* Major Golden Track (61.8%): Crisp Luminous Frosted-White Custom Trip Planner Form */}
          <div className="rounded-xl border border-white/30 bg-white/95 backdrop-blur-md text-[#081C36] p-6 sm:p-8 shadow-2xl shadow-black/40">
            {submittedDossier ? (
              <div className="space-y-5">
                <div className="flex items-center gap-2.5 text-[#0369A1]">
                  <Check className="w-5 h-5" />
                  <h3 className="font-display text-xl font-semibold text-[#081C36]">
                    Trip Dossier Ready for Shimla Desk
                  </h3>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  Your inquiry has been formatted with all route details. Send it directly on WhatsApp (
                  <span className="font-mono font-semibold text-[#081C36]">
                    {AGENCY_PROFILE.phoneDisplay}
                  </span>
                  ) or copy it to share with your group.
                </p>

                <pre className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 text-xs font-mono text-[#081C36] whitespace-pre-wrap leading-relaxed">
                  {submittedDossier}
                </pre>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send on WhatsApp ({AGENCY_PROFILE.phoneDisplay})</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#081C36] bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-[#0369A1]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    <span>{copied ? 'Copied Dossier' : 'Copy Details'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSubmittedDossier(null)}
                    className="px-3 py-2.5 text-xs font-semibold text-slate-600 hover:text-[#081C36] transition-colors cursor-pointer"
                  >
                    Edit Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inq-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Arnav Thakur"
                      className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#081C36] placeholder:text-slate-500 focus:border-[#0369A1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#081C36] placeholder:text-slate-500 focus:border-[#0369A1] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="inq-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Email (Optional, for PDF voucher)
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#081C36] placeholder:text-slate-500 focus:border-[#0369A1] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inq-date"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Preferred Start Date
                    </label>
                    <input
                      id="inq-date"
                      type="date"
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#081C36] focus:border-[#0369A1] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="inq-circuit"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Circuit / Destination
                    </label>
                    <select
                      id="inq-circuit"
                      value={circuit}
                      onChange={(e) => setCircuit(e.target.value)}
                      className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#081C36] focus:border-[#0369A1] focus:outline-none"
                    >
                      {TOUR_PACKAGES.map((p) => (
                        <option key={p.id} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                      <option value="Custom Shimla / Himachal Taxi Rental">
                        Custom Shimla / Himachal Taxi Rental
                      </option>
                      <option value="Spiti Royal Enfield Bike Expedition">
                        Spiti Royal Enfield Bike Expedition
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="inq-pax"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Travelers
                    </label>
                    <input
                      id="inq-pax"
                      type="number"
                      min={1}
                      max={40}
                      value={travelers}
                      onChange={(e) => setTravelers(e.target.value)}
                      className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm font-mono tabular-nums text-[#081C36] focus:border-[#0369A1] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inq-vehicle"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Preferred Vehicle Class
                  </label>
                  <select
                    id="inq-vehicle"
                    value={vehicle}
                    onChange={(e) => setVehicle(e.target.value)}
                    className="w-full h-11 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#081C36] focus:border-[#0369A1] focus:outline-none"
                  >
                    {FLEET_VEHICLES.map((v) => (
                      <option key={v.id} value={v.name}>
                        {v.name} ({v.seats})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inq-notes"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Special Requirements (Pickup point, hotel tier, honeymoon decor)
                  </label>
                  <textarea
                    id="inq-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Pickup from Kalka Toy Train station, prefer valley-view rooms in Kalpa and Kaza..."
                    className="w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-[#081C36] placeholder:text-slate-500 focus:border-[#0369A1] focus:outline-none"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-800"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs font-medium text-slate-600">
                    Zero upfront charge · Written hotel & vehicle quote
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#06162E] hover:bg-[#0F294A] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Generate Quote Request</span>
                    <Send className="w-4 h-4 text-[#38BDF8]" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Minor Golden Track (38.2%): Frosted Sapphire Glass Shimla Head Office Dossier */}
          <aside className="rounded-xl border border-white/20 bg-[#06162E]/84 backdrop-blur-lg text-white p-6 sm:p-8 flex flex-col justify-between shadow-2xl shadow-black/40">
            <div>
              <div className="flex items-center gap-4">
                <OfficialLogo size="md" />
                <div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    Shimla Head Office
                  </h3>
                  <p className="text-xs text-[#7DD3FC]">
                    {AGENCY_PROFILE.establishedYear} · {AGENCY_PROFILE.motto}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-200 leading-[1.618]">
                {AGENCY_PROFILE.tagline}
              </p>

              {/* Direct Call & WhatsApp Action Pair */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={AGENCY_PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#040D1B] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Chat</span>
                </a>
                <a
                  href={`tel:+${AGENCY_PROFILE.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 text-[#38BDF8]" />
                  <span>Call Desk</span>
                </a>
              </div>

              <dl className="mt-6 space-y-5 border-t border-white/15 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs font-medium text-slate-300">
                      Registered Office Address
                    </dt>
                    <dd className="mt-0.5 text-white font-medium leading-relaxed">
                      {AGENCY_PROFILE.addressLine1}
                      <br />
                      {AGENCY_PROFILE.addressLine2}
                      <br />
                      {AGENCY_PROFILE.cityPin}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs font-medium text-slate-300">
                      Phone & WhatsApp Number
                    </dt>
                    <dd className="mt-0.5 flex flex-wrap items-center gap-2.5">
                      <a
                        href={`tel:+${AGENCY_PROFILE.phoneRaw}`}
                        className="font-mono text-base font-semibold text-white hover:text-[#38BDF8] transition-colors"
                      >
                        {AGENCY_PROFILE.phoneDisplay}
                      </a>
                      <span aria-hidden="true" className="text-white/30">·</span>
                      <a
                        href={AGENCY_PROFILE.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-[#7DD3FC] hover:text-white underline underline-offset-2 transition-colors"
                      >
                        Message on WhatsApp
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs font-medium text-slate-300">Desk Hours</dt>
                    <dd className="mt-0.5 text-white font-medium">
                      {AGENCY_PROFILE.hours}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-[#38BDF8] shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs font-medium text-slate-300">
                      Official Website & Social Channels
                    </dt>
                    <dd className="mt-2 flex flex-col gap-2">
                      <a
                        href={AGENCY_PROFILE.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-[#38BDF8] transition-colors"
                      >
                        <span>{AGENCY_PROFILE.websiteDisplay}</span>
                        <ExternalLink className="w-3.5 h-3.5 text-[#38BDF8]" />
                      </a>
                      <a
                        href={AGENCY_PROFILE.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-[#38BDF8] transition-colors"
                      >
                        <Instagram className="w-4 h-4 text-[#38BDF8]" />
                        <span>Instagram · {AGENCY_PROFILE.instagramHandle}</span>
                      </a>
                      <a
                        href={AGENCY_PROFILE.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-[#38BDF8] transition-colors"
                      >
                        <Facebook className="w-4 h-4 text-[#38BDF8]" />
                        <span>{AGENCY_PROFILE.facebookLabel}</span>
                      </a>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15">
              <div className="text-xs font-semibold text-[#7DD3FC]">
                Active Destinations Operated
              </div>
              <p className="mt-2 text-xs text-slate-200 leading-relaxed">
                {AGENCY_PROFILE.coverageRegions.join(' · ')}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
