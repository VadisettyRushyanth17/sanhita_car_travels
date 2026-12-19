import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowRight, Calendar, Clock, MapPin, Search, Users } from 'lucide-react';
import { VEHICLES } from '../data/vehicles';
import { useTrip } from '../context/TripContext';
import type { TripType, Vehicle } from '../types';
import { formatINR, getTodayISO } from '../utils/format';
import { calculateEstimatedFare, TRIP_TYPE_LABELS } from '../utils/pricing';
import { siteConfig } from '../config/siteConfig';

const QUICK_TRIP_TYPES: { value: TripType; label: string }[] = [
  { value: 'one_way', label: 'One Way' },
  { value: 'round_trip', label: 'Round Trip' },
  { value: 'local_hourly', label: 'Local Rental' },
  { value: 'multi_day', label: 'Multi-Day Trip' },
];

export function BookingWidget() {
  const navigate = useNavigate();
  const { draft, updateDraft, setInitialStep } = useTrip();

  const [pickup, setPickup] = useState(draft.pickupLocation || 'Vijayawada');
  const [destination, setDestination] = useState(draft.destination || '');
  const [pickupDate, setPickupDate] = useState(draft.pickupDate || getTodayISO());
  const [pickupTime, setPickupTime] = useState(draft.pickupTime || '08:00');
  const [tripType, setTripType] = useState<TripType>(draft.tripType || 'round_trip');
  const [passengers, setPassengers] = useState(Math.max(1, draft.adults + draft.children));
  const [preferredVehicleId, setPreferredVehicleId] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [matchedVehicles, setMatchedVehicles] = useState<Vehicle[] | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!pickup.trim()) {
      setError('Please enter your pickup location.');
      return;
    }
    if (tripType !== 'local_hourly' && !destination.trim()) {
      setError('Please enter your destination or select Local Rental.');
      return;
    }
    if (!pickupDate) {
      setError('Please select a pickup date.');
      return;
    }
    if (pickupDate < getTodayISO()) {
      setError('Pickup date cannot be in the past.');
      return;
    }
    if (!pickupTime) {
      setError('Please select a pickup time.');
      return;
    }
    if (passengers < 1 || passengers > 17) {
      setError('Passenger count must be between 1 and 17. Contact us for larger groups.');
      return;
    }

    const filtered = VEHICLES.filter((v) => {
      const capOk = v.passengers >= passengers;
      const prefOk = !preferredVehicleId || v.id === preferredVehicleId;
      return capOk && prefOk;
    });

    // If preferred vehicle is too small, show all matching passenger count
    const results =
      filtered.length > 0 ? filtered : VEHICLES.filter((v) => v.passengers >= passengers);

    setMatchedVehicles(results);
    updateDraft({
      pickupLocation: pickup.trim(),
      destination: tripType === 'local_hourly' ? `${pickup.trim()} Local Sightseeing` : destination.trim(),
      pickupDate,
      returnDate: pickupDate,
      pickupTime,
      tripType,
      adults: passengers,
      children: 0,
      selectedVehicleId: results[0]?.id ?? 'tempo-traveller',
    });
  };

  const continueWithVehicle = (vehicle: Vehicle) => {
    updateDraft({
      pickupLocation: pickup.trim(),
      destination: tripType === 'local_hourly' ? `${pickup.trim()} Local Sightseeing` : destination.trim(),
      pickupDate,
      returnDate: pickupDate,
      pickupTime,
      tripType,
      adults: passengers,
      children: 0,
      selectedVehicleId: vehicle.id,
    });
    setInitialStep(4);
    navigate('/book');
  };

  return (
    <div className="container-page relative z-20 -mt-12 sm:-mt-16 lg:-mt-20">
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_18px_45px_rgba(16,42,67,0.12)] sm:p-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#102A43] sm:text-xl">
              Find the Right Ride for Your Trip
            </h2>
            <p className="text-xs text-[#64748B] sm:text-sm">
              Check indicative vehicle estimates and continue to a quick enquiry.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label="Trip type">
            {QUICK_TRIP_TYPES.map((t) => (
              <button
                key={t.value}
                type="button"
                role="radio"
                aria-checked={tripType === t.value}
                onClick={() => {
                  setTripType(t.value);
                  setMatchedVehicles(null);
                  setError('');
                }}
                className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer sm:text-[13px] ${
                  tripType === t.value
                    ? 'bg-[#102A43] text-white'
                    : 'bg-[#F7F9FC] text-[#475569] hover:bg-[#E8F2FA] hover:text-[#1769AA]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={handleSearch} noValidate>
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label
                htmlFor="qw-pickup"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#172B4D]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#1769AA]" /> Pickup Location *
              </label>
              <input
                id="qw-pickup"
                type="text"
                value={pickup}
                onChange={(e) => setPickup(e.target.value)}
                placeholder="e.g., Mogalrajapuram, Vijayawada"
                className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D] placeholder:text-[#94A3B8] focus:border-[#1769AA] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="qw-destination"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#172B4D]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#F28C28]" /> Destination{' '}
                {tripType !== 'local_hourly' ? '*' : '(Optional)'}
              </label>
              <input
                id="qw-destination"
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                disabled={tripType === 'local_hourly'}
                placeholder={
                  tripType === 'local_hourly'
                    ? 'Within city limits'
                    : 'e.g., Kanaka Durga, Tirupati, Srisailam'
                }
                className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D] placeholder:text-[#94A3B8] focus:border-[#1769AA] focus:bg-white focus:outline-none disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="qw-date"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#172B4D]"
              >
                <Calendar className="h-3.5 w-3.5 text-[#1769AA]" /> Pickup Date *
              </label>
              <input
                id="qw-date"
                type="date"
                min={getTodayISO()}
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="qw-time"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#172B4D]"
              >
                <Clock className="h-3.5 w-3.5 text-[#1769AA]" /> Pickup Time *
              </label>
              <input
                id="qw-time"
                type="time"
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="qw-passengers"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#172B4D]"
              >
                <Users className="h-3.5 w-3.5 text-[#1769AA]" /> Passengers *
              </label>
              <input
                id="qw-passengers"
                type="number"
                min={1}
                max={17}
                value={passengers}
                onChange={(e) => setPassengers(Math.max(1, Number(e.target.value) || 1))}
                className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="lg:col-span-2">
              <label
                htmlFor="qw-vehicle"
                className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
              >
                Preferred Vehicle (Optional)
              </label>
              <select
                id="qw-vehicle"
                value={preferredVehicleId}
                onChange={(e) => setPreferredVehicleId(e.target.value)}
                className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:bg-white focus:outline-none"
              >
                <option value="">Any suitable vehicle ({passengers} passengers)</option>
                {VEHICLES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} — up to {v.passengers} passengers ({v.category})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-[10px] bg-[#F28C28] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#DC7B19] active:scale-[0.99] cursor-pointer"
              >
                <Search className="h-4 w-4" />
                Find My Ride
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-4 flex items-center gap-2 rounded-xl border border-[#DC2626]/25 bg-[#DC2626]/5 px-4 py-2.5 text-sm text-[#DC2626]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </form>

        {/* Indicative Match Results */}
        {matchedVehicles !== null && (
          <div className="mt-6 border-t border-[#E2E8F0] pt-5 animate-fade-in-up">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-[#102A43]">
                Suitable Vehicle Categories ({TRIP_TYPE_LABELS[tripType]} • {passengers}{' '}
                {passengers === 1 ? 'Passenger' : 'Passengers'})
              </h3>
              <span className="text-xs text-[#64748B]">
                Indicative estimates — final availability confirmed on enquiry
              </span>
            </div>

            {matchedVehicles.length === 0 ? (
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-4 text-sm text-[#475569]">
                For groups larger than 12 passengers, please submit a direct enquiry so we can
                suggest a 17-seater Tempo Traveller or multiple vehicles.{' '}
                <button
                  type="button"
                  onClick={() => navigate('/book')}
                  className="font-semibold text-[#1769AA] underline cursor-pointer"
                >
                  Open Trip Planner
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {matchedVehicles.slice(0, 3).map((v) => {
                  const est = calculateEstimatedFare({
                    vehicle: v,
                    tripType,
                    hours: 8,
                    days: 1,
                    estimatedDistanceKm: null,
                  });
                  return (
                    <div
                      key={v.id}
                      className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-3.5 transition hover:border-[#1769AA]/40 hover:bg-white"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={v.image}
                          alt={v.imageAlt}
                          className="h-16 w-24 shrink-0 rounded-lg object-cover bg-slate-200"
                          loading="lazy"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#1769AA]">{v.category}</div>
                          <div className="truncate text-sm font-bold text-[#102A43]">{v.name}</div>
                          <div className="text-xs text-[#64748B]">
                            Up to {v.passengers} pax • {v.acLabel}
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3">
                        <div>
                          <div className="text-[11px] uppercase tracking-wide text-[#64748B]">
                            Indicative Estimate
                          </div>
                          <div className="text-sm font-bold text-[#102A43]">
                            {tripType === 'local_hourly'
                              ? `${formatINR(est.totalEstimate)} (8 hrs)`
                              : `₹${v.pricing.outstationPerKm}/km (from)`}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => continueWithVehicle(v)}
                          className="inline-flex min-h-[38px] items-center gap-1 rounded-[10px] bg-[#102A43] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#1769AA] cursor-pointer"
                        >
                          Continue <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <p className="mt-3 text-[11.5px] leading-relaxed text-[#64748B]">
              {siteConfig.pricingDisclaimer}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
