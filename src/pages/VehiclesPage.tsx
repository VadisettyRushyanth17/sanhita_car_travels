import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Info, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { PRICING_SUMMARY_ROWS, VEHICLE_CATEGORIES, VEHICLES } from '../data/vehicles';
import { siteConfig } from '../config/siteConfig';
import type { Vehicle } from '../types';
import { useTrip } from '../context/TripContext';
import { VehicleCard } from '../components/VehicleCard';
import { VehicleDetailsModal } from '../components/VehicleDetailsModal';
import { formatINR } from '../utils/format';
import { SEOHead } from '../components/SEOHead';

type SortOption = 'price_asc' | 'price_desc' | 'capacity_desc';
type DurationFocus = 'hourly' | 'full_day' | 'outstation';

export function VehiclesPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { updateDraft, setInitialStep } = useTrip();

  const initialCategory = searchParams.get('category') || 'All';
  const [category, setCategory] = useState<string>(initialCategory);
  const [minPassengers, setMinPassengers] = useState<number>(1);
  const [maxBudget, setMaxBudget] = useState<number>(8000);
  const [acFilter, setAcFilter] = useState<'all' | 'ac_only' | 'non_ac_option'>('all');
  const [durationFocus, setDurationFocus] = useState<DurationFocus>('full_day');
  const [sortBy, setSortBy] = useState<SortOption>('price_asc');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);

  const filteredVehicles = useMemo(() => {
    const list = VEHICLES.filter((v) => {
      if (category !== 'All' && v.category !== category) return false;
      if (v.passengers < minPassengers) return false;
      const comparePrice =
        durationFocus === 'hourly'
          ? v.pricing.hourlyRate * v.pricing.minHours
          : durationFocus === 'outstation'
            ? v.pricing.outstationPerKm * v.pricing.minKmPerDay
            : v.pricing.fullDayRate;
      if (maxBudget < 8000 && comparePrice > maxBudget) return false;
      if (acFilter === 'ac_only' && v.acLabel !== 'AC') return false;
      if (acFilter === 'non_ac_option' && v.acLabel !== 'AC / Non-AC') return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'capacity_desc') return b.passengers - a.passengers;
      const priceA =
        durationFocus === 'hourly'
          ? a.pricing.hourlyRate
          : durationFocus === 'outstation'
            ? a.pricing.outstationPerKm
            : a.pricing.fullDayRate;
      const priceB =
        durationFocus === 'hourly'
          ? b.pricing.hourlyRate
          : durationFocus === 'outstation'
            ? b.pricing.outstationPerKm
            : b.pricing.fullDayRate;
      return sortBy === 'price_asc' ? priceA - priceB : priceB - priceA;
    });
  }, [category, minPassengers, maxBudget, acFilter, durationFocus, sortBy]);

  const resetFilters = () => {
    setCategory('All');
    setMinPassengers(1);
    setMaxBudget(8000);
    setAcFilter('all');
    setDurationFocus('full_day');
    setSortBy('price_asc');
  };

  const handleBook = (vehicle: Vehicle) => {
    updateDraft({
      selectedVehicleId: vehicle.id,
      tripType:
        durationFocus === 'hourly'
          ? 'local_hourly'
          : durationFocus === 'outstation'
            ? 'round_trip'
            : 'full_day',
      packageName: undefined,
    });
    setInitialStep(1);
    setSelectedVehicle(null);
    navigate('/book');
  };

  return (
    <>
      <SEOHead
        title={`Vehicles & Pricing | ${siteConfig.brandName}`}
        description="Compare hatchbacks, sedans, SUVs, Ertiga, Carens, Innova Crysta, Fortuner, and Tempo Travellers with indicative rental rates in Vijayawada and Andhra Pradesh."
        path="/vehicles"
      />

      {/* Page Header */}
      <section className="bg-[#102A43] py-12 text-white lg:py-16">
        <div className="container-page">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F28C28]">
            Fleet Comparison
          </span>
          <h1 className="mt-2 text-[30px] font-bold text-white sm:text-[42px]">
            Vehicles &amp; Indicative Pricing
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-slate-200">
            Browse comfortable vehicle categories for local rentals, temple tours, airport transfers,
            and outstation journeys. Filter by seats, budget, AC option, and trip duration.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page space-y-8">
          {/* Pricing Disclaimer Banner */}
          <div className="flex items-start gap-3 rounded-2xl border border-[#1769AA]/25 bg-[#E8F2FA]/70 p-4 text-sm text-[#102A43]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#1769AA]" />
            <p className="leading-relaxed">{siteConfig.pricingDisclaimer}</p>
          </div>

          {/* Filter Panel */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[#102A43]">
                <SlidersHorizontal className="h-4 w-4 text-[#1769AA]" />
                Filter &amp; Sort Fleet
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-[#1769AA] hover:bg-[#E8F2FA] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset Filters
              </button>
            </div>

            {/* Category Chips */}
            <div className="mb-4 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {VEHICLE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`min-h-[40px] shrink-0 rounded-[10px] px-3.5 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                    category === cat
                      ? 'bg-[#102A43] text-white'
                      : 'border border-[#E2E8F0] bg-[#F7F9FC] text-[#475569] hover:border-[#1769AA] hover:text-[#1769AA]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div>
                <label htmlFor="flt-passengers" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                  Minimum Passengers
                </label>
                <select
                  id="flt-passengers"
                  value={minPassengers}
                  onChange={(e) => setMinPassengers(Number(e.target.value))}
                  className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3 text-sm text-[#172B4D]"
                >
                  <option value={1}>Any capacity</option>
                  <option value={4}>4+ passengers</option>
                  <option value={6}>6+ passengers</option>
                  <option value={7}>7+ passengers</option>
                  <option value={12}>12+ passengers (Group)</option>
                </select>
              </div>

              <div>
                <label htmlFor="flt-duration" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                  Preferred Duration
                </label>
                <select
                  id="flt-duration"
                  value={durationFocus}
                  onChange={(e) => setDurationFocus(e.target.value as DurationFocus)}
                  className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3 text-sm text-[#172B4D]"
                >
                  <option value="hourly">Local Hourly Rental</option>
                  <option value="full_day">Full-Day Local Rental</option>
                  <option value="outstation">Outstation (per km)</option>
                </select>
              </div>

              <div>
                <label htmlFor="flt-budget" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                  Budget Limit:{' '}
                  <span className="text-[#1769AA]">
                    {maxBudget >= 8000 ? 'Any' : formatINR(maxBudget)}
                  </span>
                </label>
                <input
                  id="flt-budget"
                  type="range"
                  min={1500}
                  max={8000}
                  step={500}
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(Number(e.target.value))}
                  className="mt-2.5 w-full accent-[#F28C28]"
                />
              </div>

              <div>
                <label htmlFor="flt-ac" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                  AC / Non-AC Option
                </label>
                <select
                  id="flt-ac"
                  value={acFilter}
                  onChange={(e) => setAcFilter(e.target.value as typeof acFilter)}
                  className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3 text-sm text-[#172B4D]"
                >
                  <option value="all">All Vehicles</option>
                  <option value="ac_only">AC Only</option>
                  <option value="non_ac_option">AC / Non-AC Option</option>
                </select>
              </div>

              <div>
                <label htmlFor="flt-sort" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                  Sort By
                </label>
                <select
                  id="flt-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3 text-sm text-[#172B4D]"
                >
                  <option value="price_asc">Lowest Price</option>
                  <option value="price_desc">Highest Price</option>
                  <option value="capacity_desc">Passenger Capacity</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between text-sm text-[#64748B]">
            <span>
              Showing <strong className="text-[#102A43]">{filteredVehicles.length}</strong> of{' '}
              {VEHICLES.length} vehicle options
            </span>
          </div>

          {/* Vehicle Grid */}
          {filteredVehicles.length === 0 ? (
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center">
              <h2 className="text-lg font-bold text-[#102A43]">
                No vehicles match your selected filters.
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                Try increasing your budget range or resetting your passenger filter.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#102A43] px-5 text-sm font-semibold text-white hover:bg-[#1B3E60] cursor-pointer"
              >
                Show All Vehicles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredVehicles.map((v) => (
                <VehicleCard
                  key={v.id}
                  vehicle={v}
                  onViewDetails={setSelectedVehicle}
                  onBook={handleBook}
                />
              ))}
            </div>
          )}

          {/* Indicative Rate Overview Table */}
          <div className="pt-6">
            <h2 className="text-2xl font-bold text-[#102A43]">Quick Rate Comparison Table</h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Initial illustrative estimates in Indian Rupees (₹), subject to confirmation.
            </p>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-[#102A43] text-white">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Vehicle Category</th>
                    <th className="px-5 py-3.5 font-semibold">Representative Model</th>
                    <th className="px-5 py-3.5 text-right font-semibold">Hourly Estimate</th>
                    <th className="px-5 py-3.5 text-right font-semibold">Full-Day Estimate</th>
                    <th className="px-5 py-3.5 text-right font-semibold">Outstation Estimate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {PRICING_SUMMARY_ROWS.map((row) => (
                    <tr key={row.category} className="hover:bg-[#F7F9FC] transition-colors">
                      <td className="px-5 py-3.5 font-semibold text-[#102A43]">{row.category}</td>
                      <td className="px-5 py-3.5 text-[#64748B]">{row.example}</td>
                      <td className="px-5 py-3.5 text-right font-medium text-[#172B4D]">
                        {formatINR(row.hourly)}/hr
                      </td>
                      <td className="px-5 py-3.5 text-right font-medium text-[#172B4D]">
                        {formatINR(row.fullDay)}
                      </td>
                      <td className="px-5 py-3.5 text-right font-semibold text-[#1769AA]">
                        ₹{row.perKm}/km
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#64748B]">
              {siteConfig.chargeSettings.tollParkingNote}{' '}
              {siteConfig.chargeSettings.driverAllowanceNote}
            </p>
          </div>
        </div>
      </section>

      <VehicleDetailsModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onBook={handleBook}
      />
    </>
  );
}
