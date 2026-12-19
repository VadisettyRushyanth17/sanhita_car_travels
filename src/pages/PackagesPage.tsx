import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, Compass, Info } from 'lucide-react';
import { PACKAGE_CATEGORIES, PACKAGES } from '../data/packages';
import { VEHICLES } from '../data/vehicles';
import { siteConfig } from '../config/siteConfig';
import type { PackageCategory, TravelPackage } from '../types';
import { useTrip } from '../context/TripContext';
import { PackageCard } from '../components/PackageCard';
import { PackageDetailModal } from '../components/PackageDetailModal';
import { SEOHead } from '../components/SEOHead';
import { formatDateIN, getTodayISO } from '../utils/format';

export function PackagesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { updateDraft, setInitialStep } = useTrip();

  const [category, setCategory] = useState<'All' | PackageCategory>('All');
  const [selectedPackage, setSelectedPackage] = useState<TravelPackage | null>(null);

  // Custom package builder state
  const [customStart, setCustomStart] = useState('Vijayawada');
  const [customDestinations, setCustomDestinations] = useState('');
  const [customDate, setCustomDate] = useState(getTodayISO());
  const [customDays, setCustomDays] = useState(2);
  const [customPassengers, setCustomPassengers] = useState(4);
  const [customVehicleId, setCustomVehicleId] = useState('muv-ertiga');
  const [customNotes, setCustomNotes] = useState('');
  const [customError, setCustomError] = useState('');
  const [customSummaryReady, setCustomSummaryReady] = useState(false);

  // Auto-open package modal if `?package=` query parameter is present
  useEffect(() => {
    const pkgId = searchParams.get('package');
    if (pkgId) {
      const match = PACKAGES.find((p) => p.id === pkgId);
      if (match) setSelectedPackage(match);
    }
  }, [searchParams]);

  const closeModal = () => {
    setSelectedPackage(null);
    if (searchParams.has('package')) {
      searchParams.delete('package');
      setSearchParams(searchParams, { replace: true });
    }
  };

  const filteredPackages = useMemo(() => {
    if (category === 'All') return PACKAGES;
    return PACKAGES.filter((p) => p.category === category);
  }, [category]);

  const handleEnquirePackage = (pkg: TravelPackage) => {
    updateDraft({
      tripType: pkg.daysCount > 1 ? 'multi_day' : 'round_trip',
      pickupLocation: pkg.startingLocation.includes('Choice')
        ? 'Vijayawada'
        : pkg.startingLocation.split('/')[0].trim(),
      destination: pkg.name,
      days: pkg.daysCount,
      selectedVehicleId: pkg.suggestedVehicleIds[0] ?? 'sedan-dzire',
      packageName: pkg.name,
    });
    setInitialStep(1);
    closeModal();
    navigate('/book');
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCustomError('');
    if (!customStart.trim()) {
      setCustomError('Please enter your starting city.');
      return;
    }
    if (!customDestinations.trim()) {
      setCustomError('Please list at least one destination you would like to visit.');
      return;
    }
    if (!customDate || customDate < getTodayISO()) {
      setCustomError('Please choose a valid upcoming travel date.');
      return;
    }
    setCustomSummaryReady(true);
  };

  const proceedCustomToPlanner = () => {
    const destList = customDestinations
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    updateDraft({
      tripType: customDays > 1 ? 'multi_day' : 'round_trip',
      pickupLocation: customStart.trim(),
      destination: destList[0] ?? customDestinations.trim(),
      extraDestinations: destList.slice(1),
      pickupDate: customDate,
      returnDate: customDate,
      days: customDays,
      adults: customPassengers,
      children: 0,
      selectedVehicleId: customVehicleId,
      packageName: 'Customized Family Tour',
      specialInstructions: customNotes.trim(),
    });
    setInitialStep(4);
    navigate('/book');
  };

  return (
    <>
      <SEOHead
        title={`Travel & Temple Tour Packages | ${siteConfig.brandName}`}
        description="Vijayawada city tours, Kanaka Durga, Mangalagiri, Undavalli, Kondapalli, Amaravati, Machilipatnam, Annavaram, Tirupati, and Srisailam car packages."
        path="/packages"
      />

      {/* Page Header */}
      <section className="bg-[#102A43] py-12 text-white lg:py-16">
        <div className="container-page">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F28C28]">
            Tour Packages
          </span>
          <h1 className="mt-2 text-[30px] font-bold text-white sm:text-[42px]">
            Travel &amp; Temple Tour Packages
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-slate-200">
            Discover scenic hill stations, coastal sights, and spiritual pilgrimages across Andhra
            Pradesh and Odisha. Customize any package or build your own route below.
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page space-y-10">
          {/* Category Filter Bar */}
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {PACKAGE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`min-h-[42px] shrink-0 rounded-[10px] px-4 text-xs font-semibold transition cursor-pointer sm:text-sm ${
                  category === cat
                    ? 'bg-[#102A43] text-white'
                    : 'border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#1769AA] hover:text-[#1769AA]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredPackages.length === 0 ? (
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-10 text-center">
              <h2 className="text-lg font-bold text-[#102A43]">
                No packages available in this category yet.
              </h2>
              <p className="mt-2 text-sm text-[#64748B]">
                Choose another category or design a custom itinerary using our builder below.
              </p>
              <button
                type="button"
                onClick={() => setCategory('All')}
                className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#102A43] px-5 text-sm font-semibold text-white cursor-pointer"
              >
                View All Packages
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredPackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  onViewDetails={setSelectedPackage}
                  onEnquire={handleEnquirePackage}
                />
              ))}
            </div>
          )}

          {/* Custom Package Builder */}
          <div
            id="custom-builder"
            className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F2FA] text-[#1769AA]">
                <Compass className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-2xl font-bold text-[#102A43]">Custom Package Builder</h2>
                <p className="mt-1 text-sm text-[#64748B]">
                  Combine multiple temples, hill stations, or family stops into one itinerary and
                  carry the summary straight into our enquiry planner.
                </p>
              </div>
            </div>

            <form onSubmit={handleCustomSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <label htmlFor="cb-start" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                  Starting City *
                </label>
                <input
                  id="cb-start"
                  type="text"
                  value={customStart}
                  onChange={(e) => {
                    setCustomStart(e.target.value);
                    setCustomSummaryReady(false);
                  }}
                  placeholder="e.g., Vijayawada"
                  className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="cb-dest" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                  Destinations (comma separated) *
                </label>
                <input
                  id="cb-dest"
                  type="text"
                  value={customDestinations}
                  onChange={(e) => {
                    setCustomDestinations(e.target.value);
                    setCustomSummaryReady(false);
                  }}
                  placeholder="e.g., Kanaka Durga, Mangalagiri, Tirupati"
                  className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                />
              </div>

              <div>
                <label htmlFor="cb-date" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                  Preferred Travel Date *
                </label>
                <input
                  id="cb-date"
                  type="date"
                  min={getTodayISO()}
                  value={customDate}
                  onChange={(e) => {
                    setCustomDate(e.target.value);
                    setCustomSummaryReady(false);
                  }}
                  className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                />
              </div>

              <div>
                <label htmlFor="cb-days" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                  Number of Days
                </label>
                <input
                  id="cb-days"
                  type="number"
                  min={1}
                  max={21}
                  value={customDays}
                  onChange={(e) => setCustomDays(Math.max(1, Number(e.target.value) || 1))}
                  className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                />
              </div>

              <div>
                <label htmlFor="cb-pax" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                  Passengers
                </label>
                <input
                  id="cb-pax"
                  type="number"
                  min={1}
                  max={17}
                  value={customPassengers}
                  onChange={(e) => setCustomPassengers(Math.max(1, Number(e.target.value) || 1))}
                  className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                />
              </div>

              <div>
                <label htmlFor="cb-veh" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                  Vehicle Preference
                </label>
                <select
                  id="cb-veh"
                  value={customVehicleId}
                  onChange={(e) => setCustomVehicleId(e.target.value)}
                  className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3 text-sm text-[#172B4D]"
                >
                  {VEHICLES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} (up to {v.passengers} pax)
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="cb-notes" className="mb-1.5 block text-xs font-semibold text-[#172B4D]">
                  Special Requirements (Optional)
                </label>
                <input
                  id="cb-notes"
                  type="text"
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="e.g., travelling with elders, early morning start, extra luggage"
                  className="min-h-[44px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-3 flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-[10px] bg-[#102A43] px-6 text-sm font-semibold text-white transition hover:bg-[#1B3E60] cursor-pointer"
                >
                  Generate Trip Summary
                </button>
                {customError && <span className="text-sm text-[#DC2626]">{customError}</span>}
              </div>
            </form>

            {customSummaryReady && (
              <div className="mt-6 rounded-xl border border-[#15803D]/25 bg-[#15803D]/5 p-5 animate-fade-in-up">
                <h3 className="text-base font-bold text-[#102A43]">Your Custom Trip Summary</h3>
                <div className="mt-3 grid grid-cols-1 gap-2 text-sm text-[#172B4D] sm:grid-cols-2">
                  <div>
                    <span className="text-[#64748B]">Route:</span>{' '}
                    <strong>
                      {customStart} → {customDestinations}
                    </strong>
                  </div>
                  <div>
                    <span className="text-[#64748B]">Date:</span>{' '}
                    <strong>{formatDateIN(customDate)}</strong> ({customDays}{' '}
                    {customDays === 1 ? 'day' : 'days'})
                  </div>
                  <div>
                    <span className="text-[#64748B]">Travellers:</span>{' '}
                    <strong>{customPassengers} passengers</strong>
                  </div>
                  <div>
                    <span className="text-[#64748B]">Preferred Vehicle:</span>{' '}
                    <strong>{VEHICLES.find((v) => v.id === customVehicleId)?.name}</strong>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={proceedCustomToPlanner}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] bg-[#F28C28] px-5 text-sm font-semibold text-white transition hover:bg-[#DC7B19] cursor-pointer"
                  >
                    Continue to Enquiry Form <ArrowRight className="h-4 w-4" />
                  </button>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                    <Info className="h-3.5 w-3.5" /> No payment collected — quote confirmed directly.
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <PackageDetailModal
        pkg={selectedPackage}
        onClose={closeModal}
        onEnquire={handleEnquirePackage}
      />
    </>
  );
}
