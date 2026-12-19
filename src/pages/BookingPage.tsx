import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  Plus,
  Trash2,
} from 'lucide-react';
import { useTrip } from '../context/TripContext';
import { VEHICLES } from '../data/vehicles';
import { siteConfig } from '../config/siteConfig';
import type { TripType } from '../types';
import {
  calculateDaysBetween,
  formatDateIN,
  formatINR,
  formatTime12h,
  getTodayISO,
  isValidEmail,
  isValidIndianPhone,
} from '../utils/format';
import { calculateEstimatedFare, TRIP_TYPE_LABELS } from '../utils/pricing';
import { buildBookingWhatsAppMessage } from '../utils/whatsapp';
import { WhatsAppButton } from '../components/WhatsAppAction';
import { SEOHead } from '../components/SEOHead';

const STEPS = [
  { id: 1, title: 'Journey' },
  { id: 2, title: 'Passengers' },
  { id: 3, title: 'Vehicle' },
  { id: 4, title: 'Fare Estimate' },
  { id: 5, title: 'Your Details' },
  { id: 6, title: 'Summary' },
];

const TRIP_TYPE_OPTIONS: { value: TripType; label: string; desc: string }[] = [
  { value: 'one_way', label: 'One Way', desc: 'Single drop to your destination' },
  { value: 'round_trip', label: 'Round Trip', desc: 'Return journey to pickup city' },
  { value: 'local_hourly', label: 'Local Hourly', desc: 'Flexible hourly city hire' },
  { value: 'full_day', label: 'Full-Day Rental', desc: 'Local sightseeing / errands' },
  { value: 'multi_day', label: 'Multi-Day Tour', desc: '2+ days outstation itinerary' },
];

export function BookingPage() {
  const { draft, updateDraft, resetDraft, initialStep, setInitialStep } = useTrip();

  const [step, setStep] = useState<number>(initialStep || 1);
  const [extraStopInput, setExtraStopInput] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'saved' | 'fallback' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');
  const [referenceId, setReferenceId] = useState('');
  const [copiedMsg, setCopiedMsg] = useState(false);

  useEffect(() => {
    if (initialStep && initialStep >= 1 && initialStep <= 6) {
      setStep(initialStep);
      setInitialStep(1);
    }
  }, [initialStep, setInitialStep]);

  // Keep days synchronized on multi-day or round-trip when dates change
  useEffect(() => {
    if (
      (draft.tripType === 'round_trip' || draft.tripType === 'multi_day') &&
      draft.pickupDate &&
      draft.returnDate &&
      draft.returnDate >= draft.pickupDate
    ) {
      const computedDays = calculateDaysBetween(draft.pickupDate, draft.returnDate);
      if (computedDays !== draft.days) {
        updateDraft({ days: computedDays });
      }
    }
  }, [draft.tripType, draft.pickupDate, draft.returnDate, draft.days, updateDraft]);

  const totalPassengers = draft.adults + draft.children;
  const selectedVehicle = VEHICLES.find((v) => v.id === draft.selectedVehicleId);
  const matchingVehicles = useMemo(
    () => VEHICLES.filter((v) => v.passengers >= totalPassengers),
    [totalPassengers]
  );

  const breakdown = useMemo(() => {
    if (!selectedVehicle) return undefined;
    return calculateEstimatedFare({
      vehicle: selectedVehicle,
      tripType: draft.tripType,
      hours: draft.hours,
      days: draft.days,
      estimatedDistanceKm: draft.estimatedDistanceKm,
      includeDriverAllowance: draft.includeDriverAllowance,
    });
  }, [
    selectedVehicle,
    draft.tripType,
    draft.hours,
    draft.days,
    draft.estimatedDistanceKm,
    draft.includeDriverAllowance,
  ]);

  const whatsAppMessage = useMemo(
    () => buildBookingWhatsAppMessage(draft, selectedVehicle, breakdown),
    [draft, selectedVehicle, breakdown]
  );

  const validateStep = (targetStep: number): boolean => {
    const errs: Record<string, string> = {};
    const today = getTodayISO();

    if (targetStep === 1) {
      if (!draft.pickupLocation.trim()) errs.pickupLocation = 'Pickup location is required.';
      if (draft.tripType !== 'local_hourly' && !draft.destination.trim()) {
        errs.destination = 'Destination is required for this trip type.';
      }
      if (!draft.pickupDate) {
        errs.pickupDate = 'Please select a pickup date.';
      } else if (draft.pickupDate < today) {
        errs.pickupDate = 'Pickup date cannot be in the past.';
      }
      if (
        (draft.tripType === 'round_trip' || draft.tripType === 'multi_day') &&
        draft.returnDate &&
        draft.returnDate < draft.pickupDate
      ) {
        errs.returnDate = 'Return date cannot be earlier than pickup date.';
      }
      if (!draft.pickupTime) errs.pickupTime = 'Please choose a pickup time.';
    }

    if (targetStep === 2) {
      if (draft.adults < 1) errs.adults = 'At least 1 adult passenger is required.';
      if (totalPassengers > 17) {
        errs.passengers =
          'Online planning supports up to 17 passengers per vehicle. Please submit a custom group request via Contact Us.';
      }
    }

    if (targetStep === 3) {
      if (!selectedVehicle) {
        errs.vehicle = 'Please select a vehicle category to continue.';
      } else if (selectedVehicle.passengers < totalPassengers) {
        errs.vehicle = `Selected vehicle seats up to ${selectedVehicle.passengers}. Please pick a larger vehicle for ${totalPassengers} passengers.`;
      }
    }

    if (targetStep === 5) {
      if (!draft.customerName.trim()) errs.customerName = 'Please enter your full name.';
      if (!draft.mobile.trim()) {
        errs.mobile = 'Please enter your Indian mobile number.';
      } else if (!isValidIndianPhone(draft.mobile)) {
        errs.mobile = 'Enter a valid 10-digit Indian mobile number (with or without +91).';
      }
      if (draft.whatsapp.trim() && !isValidIndianPhone(draft.whatsapp)) {
        errs.whatsapp = 'Enter a valid 10-digit WhatsApp number or leave blank.';
      }
      if (!isValidEmail(draft.email)) {
        errs.email = 'Please enter a valid email address or leave blank.';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(6, s + 1));
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const goBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const jumpToStep = (target: number) => {
    if (target < step) {
      setErrors({});
      setStep(target);
      return;
    }
    for (let s = step; s < target; s += 1) {
      if (!validateStep(s)) return;
    }
    setStep(target);
  };

  const addExtraStop = () => {
    const cleaned = extraStopInput.trim();
    if (!cleaned) return;
    updateDraft({ extraDestinations: [...draft.extraDestinations, cleaned] });
    setExtraStopInput('');
  };

  const removeExtraStop = (index: number) => {
    updateDraft({
      extraDestinations: draft.extraDestinations.filter((_, i) => i !== index),
    });
  };

  const handleSubmitEnquiry = async () => {
    if (!validateStep(5)) {
      setStep(5);
      return;
    }
    setSubmitting(true);
    setSubmitError('');

    const payload = {
      ...draft,
      vehicleName: selectedVehicle?.name,
      vehicleCategory: selectedVehicle?.category,
      priceBreakdown: breakdown,
      submittedAt: new Date().toISOString(),
    };

    try {
      if (siteConfig.enquiryApiEndpoint) {
        const res = await fetch(siteConfig.enquiryApiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error('Unable to submit enquiry right now.');
        const data = (await res.json()) as { referenceId?: string };
        setReferenceId(data.referenceId || '');
        setSubmitState('saved');
      } else {
        // Honest fallback: no backend endpoint configured, so prepare WhatsApp / copyable enquiry
        await new Promise((r) => setTimeout(r, 350));
        setSubmitState('fallback');
      }
    } catch {
      setSubmitState('error');
      setSubmitError(
        'We could not reach the enquiry server right now. Please send your prepared details via WhatsApp or copy the summary below.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(whatsAppMessage);
      setCopiedMsg(true);
      setTimeout(() => setCopiedMsg(false), 2200);
    } catch {
      setCopiedMsg(false);
    }
  };

  const isOutstation =
    draft.tripType === 'one_way' ||
    draft.tripType === 'round_trip' ||
    draft.tripType === 'multi_day';

  return (
    <>
      <SEOHead
        title={`Plan Your Trip & Fare Estimator | ${siteConfig.brandName}`}
        description="Plan your local, temple, or outstation trip in 6 simple steps. Choose your vehicle, view indicative INR fare estimates, and send a booking enquiry directly."
        path="/book"
      />

      <section className="bg-[#102A43] py-10 text-white lg:py-14">
        <div className="container-page">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F28C28]">
            Smart Trip Planner
          </span>
          <h1 className="mt-2 text-[28px] font-bold text-white sm:text-[40px]">
            Plan Your Trip &amp; Request a Quote
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-[15.5px]">
            {siteConfig.bookingModelNotice}
          </p>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-page max-w-5xl">
          {/* Progress Indicator */}
          <nav aria-label="Booking steps" className="mb-8 overflow-x-auto pb-2 no-scrollbar">
            <ol className="flex min-w-[540px] items-center justify-between gap-2">
              {STEPS.map((s, idx) => {
                const isActive = step === s.id;
                const isDone = step > s.id;
                return (
                  <li key={s.id} className="flex flex-1 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => jumpToStep(s.id)}
                      className="group flex items-center gap-2 cursor-pointer"
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold transition ${
                          isDone
                            ? 'bg-[#15803D] text-white'
                            : isActive
                              ? 'bg-[#F28C28] text-white shadow-sm'
                              : 'border border-[#E2E8F0] bg-white text-[#64748B] group-hover:border-[#1769AA]'
                        }`}
                      >
                        {isDone ? <Check className="h-4 w-4" /> : s.id}
                      </span>
                      <span
                        className={`whitespace-nowrap text-xs font-semibold sm:text-[13px] ${
                          isActive
                            ? 'text-[#102A43]'
                            : isDone
                              ? 'text-[#15803D]'
                              : 'text-[#64748B]'
                        }`}
                      >
                        {s.title}
                      </span>
                    </button>
                    {idx < STEPS.length - 1 && (
                      <div
                        className={`h-[2px] flex-1 rounded-full ${
                          isDone ? 'bg-[#15803D]/50' : 'bg-[#E2E8F0]'
                        }`}
                      />
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>

          {/* Main Card */}
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-8">
            {draft.packageName && (
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#1769AA]/25 bg-[#E8F2FA]/70 px-4 py-2.5 text-sm text-[#102A43]">
                <span>
                  Enquiring for package: <strong>{draft.packageName}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => updateDraft({ packageName: undefined })}
                  className="text-xs font-semibold text-[#1769AA] underline cursor-pointer"
                >
                  Clear package
                </button>
              </div>
            )}

            {/* STEP 1: Journey Information */}
            {step === 1 && (
              <div className="space-y-6 animate-fade-in-up">
                <div>
                  <h2 className="text-2xl font-bold text-[#102A43]">1. Journey Information</h2>
                  <p className="mt-1 text-sm text-[#64748B]">
                    Tell us your trip type, pickup location, destination, and schedule.
                  </p>
                </div>

                <div>
                  <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                    Trip Type
                  </span>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {TRIP_TYPE_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => updateDraft({ tripType: opt.value })}
                        className={`rounded-xl border p-3.5 text-left transition cursor-pointer ${
                          draft.tripType === opt.value
                            ? 'border-[#1769AA] bg-[#E8F2FA]/70 ring-1 ring-[#1769AA]'
                            : 'border-[#E2E8F0] bg-[#F7F9FC] hover:bg-white'
                        }`}
                      >
                        <div className="text-sm font-bold text-[#102A43]">{opt.label}</div>
                        <div className="mt-0.5 text-xs text-[#64748B]">{opt.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="tp-pickup"
                      className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                    >
                      Pickup Location *
                    </label>
                    <input
                      id="tp-pickup"
                      type="text"
                      value={draft.pickupLocation}
                      onChange={(e) => updateDraft({ pickupLocation: e.target.value })}
                      placeholder="e.g., Vijayawada"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:bg-white"
                    />
                    {errors.pickupLocation && (
                      <p className="mt-1 text-xs text-[#DC2626]">{errors.pickupLocation}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="tp-dest"
                      className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                    >
                      Primary Destination {draft.tripType !== 'local_hourly' ? '*' : '(Optional)'}
                    </label>
                    <input
                      id="tp-dest"
                      type="text"
                      value={draft.destination}
                      onChange={(e) => updateDraft({ destination: e.target.value })}
                      placeholder={
                        draft.tripType === 'local_hourly'
                          ? 'City limits / local sightseeing'
                          : 'e.g., Kanaka Durga, Undavalli, Tirupati'
                      }
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D] focus:border-[#1769AA] focus:bg-white"
                    />
                    {errors.destination && (
                      <p className="mt-1 text-xs text-[#DC2626]">{errors.destination}</p>
                    )}
                  </div>
                </div>

                {/* Extra destinations */}
                <div>
                  <label
                    htmlFor="tp-extra"
                    className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                  >
                    Additional Stops / Multiple Destinations (Optional)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="tp-extra"
                      type="text"
                      value={extraStopInput}
                      onChange={(e) => setExtraStopInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addExtraStop();
                        }
                      }}
                      placeholder="e.g., Undavalli Caves, Kondapalli Fort"
                      className="min-h-[44px] flex-1 rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                    />
                    <button
                      type="button"
                      onClick={addExtraStop}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-[#1769AA] px-4 text-sm font-semibold text-[#1769AA] hover:bg-[#E8F2FA] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" /> Add
                    </button>
                  </div>
                  {draft.extraDestinations.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {draft.extraDestinations.map((stop, idx) => (
                        <span
                          key={`${stop}-${idx}`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#E8F2FA] px-3 py-1.5 text-xs font-semibold text-[#102A43]"
                        >
                          {stop}
                          <button
                            type="button"
                            onClick={() => removeExtraStop(idx)}
                            aria-label={`Remove ${stop}`}
                            className="text-[#64748B] hover:text-[#DC2626] cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Dates & Time */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="tp-date"
                      className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                    >
                      Pickup Date *
                    </label>
                    <input
                      id="tp-date"
                      type="date"
                      min={getTodayISO()}
                      value={draft.pickupDate}
                      onChange={(e) => {
                        const val = e.target.value;
                        updateDraft({
                          pickupDate: val,
                          returnDate:
                            draft.returnDate && draft.returnDate < val ? val : draft.returnDate,
                        });
                      }}
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                    />
                    {draft.pickupDate && (
                      <p className="mt-1 text-[11px] text-[#64748B]">
                        Selected: {formatDateIN(draft.pickupDate)}
                      </p>
                    )}
                    {errors.pickupDate && (
                      <p className="mt-1 text-xs text-[#DC2626]">{errors.pickupDate}</p>
                    )}
                  </div>

                  {(draft.tripType === 'round_trip' || draft.tripType === 'multi_day') && (
                    <div>
                      <label
                        htmlFor="tp-return"
                        className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                      >
                        Return Date (Optional)
                      </label>
                      <input
                        id="tp-return"
                        type="date"
                        min={draft.pickupDate || getTodayISO()}
                        value={draft.returnDate}
                        onChange={(e) => updateDraft({ returnDate: e.target.value })}
                        className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                      />
                      {draft.returnDate && (
                        <p className="mt-1 text-[11px] text-[#64748B]">
                          Return: {formatDateIN(draft.returnDate)}
                        </p>
                      )}
                      {errors.returnDate && (
                        <p className="mt-1 text-xs text-[#DC2626]">{errors.returnDate}</p>
                      )}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="tp-time"
                      className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                    >
                      Pickup Time *
                    </label>
                    <input
                      id="tp-time"
                      type="time"
                      value={draft.pickupTime}
                      onChange={(e) => updateDraft({ pickupTime: e.target.value })}
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                    />
                    {errors.pickupTime && (
                      <p className="mt-1 text-xs text-[#DC2626]">{errors.pickupTime}</p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Passenger Details */}
            {step === 2 && (
              <div className="space-y-6 animate-fade-in-up">
                <div>
                  <h2 className="text-2xl font-bold text-[#102A43]">2. Passenger Details</h2>
                  <p className="mt-1 text-sm text-[#64748B]">
                    We use your group size to recommend safe and comfortable seating categories.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-5">
                    <label htmlFor="tp-adults" className="block text-sm font-bold text-[#102A43]">
                      Adults (12+ years)
                    </label>
                    <p className="mt-0.5 text-xs text-[#64748B]">Minimum 1 adult required</p>
                    <div className="mt-4 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => updateDraft({ adults: Math.max(1, draft.adults - 1) })}
                        className="h-11 w-11 rounded-[10px] border border-[#E2E8F0] bg-white text-lg font-bold text-[#102A43] hover:bg-[#E8F2FA] cursor-pointer"
                        aria-label="Decrease adults"
                      >
                        −
                      </button>
                      <input
                        id="tp-adults"
                        type="number"
                        min={1}
                        max={20}
                        value={draft.adults}
                        onChange={(e) =>
                          updateDraft({ adults: Math.max(1, Number(e.target.value) || 1) })
                        }
                        className="h-11 w-20 rounded-[10px] border border-[#E2E8F0] bg-white text-center text-base font-bold text-[#102A43]"
                      />
                      <button
                        type="button"
                        onClick={() => updateDraft({ adults: Math.min(20, draft.adults + 1) })}
                        className="h-11 w-11 rounded-[10px] border border-[#E2E8F0] bg-white text-lg font-bold text-[#102A43] hover:bg-[#E8F2FA] cursor-pointer"
                        aria-label="Increase adults"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-5">
                    <label htmlFor="tp-children" className="block text-sm font-bold text-[#102A43]">
                      Children (Under 12)
                    </label>
                    <p className="mt-0.5 text-xs text-[#64748B]">Counted in total seating</p>
                    <div className="mt-4 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => updateDraft({ children: Math.max(0, draft.children - 1) })}
                        className="h-11 w-11 rounded-[10px] border border-[#E2E8F0] bg-white text-lg font-bold text-[#102A43] hover:bg-[#E8F2FA] cursor-pointer"
                        aria-label="Decrease children"
                      >
                        −
                      </button>
                      <input
                        id="tp-children"
                        type="number"
                        min={0}
                        max={15}
                        value={draft.children}
                        onChange={(e) =>
                          updateDraft({ children: Math.max(0, Number(e.target.value) || 0) })
                        }
                        className="h-11 w-20 rounded-[10px] border border-[#E2E8F0] bg-white text-center text-base font-bold text-[#102A43]"
                      />
                      <button
                        type="button"
                        onClick={() => updateDraft({ children: Math.min(15, draft.children + 1) })}
                        className="h-11 w-11 rounded-[10px] border border-[#E2E8F0] bg-white text-lg font-bold text-[#102A43] hover:bg-[#E8F2FA] cursor-pointer"
                        aria-label="Increase children"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#1769AA]/20 bg-[#E8F2FA]/70 p-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#102A43]">
                    Total Passengers (Auto-calculated)
                  </span>
                  <span className="text-2xl font-bold text-[#1769AA]">{totalPassengers}</span>
                </div>

                {(errors.adults || errors.passengers) && (
                  <div className="flex items-start gap-2 rounded-xl border border-[#DC2626]/25 bg-[#DC2626]/5 p-3 text-sm text-[#DC2626]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{errors.adults || errors.passengers}</span>
                  </div>
                )}
              </div>
            )}

            {/* STEP 3: Vehicle Selection */}
            {step === 3 && (
              <div className="space-y-6 animate-fade-in-up">
                <div>
                  <h2 className="text-2xl font-bold text-[#102A43]">3. Select Your Vehicle</h2>
                  <p className="mt-1 text-sm text-[#64748B]">
                    Showing options suited for <strong>{totalPassengers}</strong>{' '}
                    {totalPassengers === 1 ? 'passenger' : 'passengers'}.
                  </p>
                </div>

                {matchingVehicles.length === 0 ? (
                  <div className="rounded-xl border border-[#F28C28]/40 bg-[#F28C28]/10 p-5 text-sm text-[#102A43]">
                    No single standard listing covers {totalPassengers} passengers. You can still
                    select our Tempo Traveller (12–17 seater options available on enquiry) or contact
                    us for multiple vehicles.
                  </div>
                ) : null}

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {(matchingVehicles.length > 0 ? matchingVehicles : VEHICLES).map((v) => {
                    const isSelected = draft.selectedVehicleId === v.id;
                    const tooSmall = v.passengers < totalPassengers;
                    const previewFare = calculateEstimatedFare({
                      vehicle: v,
                      tripType: draft.tripType,
                      hours: draft.hours,
                      days: draft.days,
                      estimatedDistanceKm: draft.estimatedDistanceKm,
                      includeDriverAllowance: draft.includeDriverAllowance,
                    });
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          updateDraft({ selectedVehicleId: v.id });
                          setErrors((prev) => ({ ...prev, vehicle: '' }));
                        }}
                        className={`flex flex-col rounded-2xl border p-4 text-left transition cursor-pointer ${
                          isSelected
                            ? 'border-[#F28C28] bg-[#F28C28]/5 ring-2 ring-[#F28C28]/35'
                            : tooSmall
                              ? 'border-[#E2E8F0] bg-slate-50 opacity-70'
                              : 'border-[#E2E8F0] bg-white hover:border-[#1769AA]'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <img
                            src={v.image}
                            alt={v.imageAlt}
                            className="h-20 w-28 shrink-0 rounded-xl object-cover bg-slate-100"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#1769AA]">
                                {v.category}
                              </span>
                              {isSelected && (
                                <span className="rounded-md bg-[#F28C28] px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                                  Selected
                                </span>
                              )}
                            </div>
                            <div className="mt-0.5 text-base font-bold text-[#102A43]">
                              {v.name}
                            </div>
                            <div className="text-xs text-[#64748B]">{v.exampleModels}</div>
                            <div className="mt-1.5 text-xs font-medium text-[#475569]">
                              {v.passengers} pax • {v.luggage.split('(')[0].trim()} • {v.acLabel}
                            </div>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs">
                          <span className="text-[#64748B]">
                            {draft.tripType === 'local_hourly'
                              ? `${formatINR(v.pricing.hourlyRate)}/hr`
                              : draft.tripType === 'full_day'
                                ? `${formatINR(v.pricing.fullDayRate)}/day`
                                : `₹${v.pricing.outstationPerKm}/km outstation`}
                          </span>
                          <span className="font-bold text-[#102A43]">
                            {previewFare.hasDistanceEstimate
                              ? `Est. ${formatINR(previewFare.totalEstimate)}`
                              : 'Quote on enquiry'}
                          </span>
                        </div>
                        {tooSmall && (
                          <span className="mt-2 text-[11px] font-medium text-[#DC2626]">
                            Seats up to {v.passengers} — smaller than your group
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {errors.vehicle && (
                  <p className="text-sm text-[#DC2626] flex items-center gap-1.5">
                    <AlertCircle className="h-4 w-4" /> {errors.vehicle}
                  </p>
                )}
              </div>
            )}

            {/* STEP 4: Duration & Price Calculation */}
            {step === 4 && selectedVehicle && breakdown && (
              <div className="space-y-6 animate-fade-in-up">
                <div>
                  <h2 className="text-2xl font-bold text-[#102A43]">
                    4. Rental Duration &amp; Price Estimate
                  </h2>
                  <p className="mt-1 text-sm text-[#64748B]">
                    Review the calculation for <strong>{selectedVehicle.name}</strong> (
                    {TRIP_TYPE_LABELS[draft.tripType]}).
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {draft.tripType === 'local_hourly' && (
                    <div>
                      <label
                        htmlFor="tp-hours"
                        className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                      >
                        Booked Hours (min {selectedVehicle.pricing.minHours} hrs)
                      </label>
                      <input
                        id="tp-hours"
                        type="number"
                        min={selectedVehicle.pricing.minHours}
                        max={24}
                        value={draft.hours}
                        onChange={(e) =>
                          updateDraft({
                            hours: Math.max(
                              selectedVehicle.pricing.minHours,
                              Number(e.target.value) || selectedVehicle.pricing.minHours
                            ),
                          })
                        }
                        className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                      />
                    </div>
                  )}

                  {draft.tripType !== 'local_hourly' && (
                    <div>
                      <label
                        htmlFor="tp-days"
                        className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                      >
                        Number of Days
                      </label>
                      <input
                        id="tp-days"
                        type="number"
                        min={1}
                        max={30}
                        value={draft.days}
                        onChange={(e) =>
                          updateDraft({ days: Math.max(1, Number(e.target.value) || 1) })
                        }
                        className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                      />
                    </div>
                  )}

                  {isOutstation && (
                    <div>
                      <label
                        htmlFor="tp-distance"
                        className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                      >
                        Estimated Distance in km (Optional)
                      </label>
                      <input
                        id="tp-distance"
                        type="number"
                        min={0}
                        max={10000}
                        value={draft.estimatedDistanceKm ?? ''}
                        onChange={(e) =>
                          updateDraft({
                            estimatedDistanceKm: e.target.value ? Number(e.target.value) : null,
                          })
                        }
                        placeholder="Leave blank for manual quote"
                        className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                      />
                      <p className="mt-1 text-[11px] text-[#64748B]">
                        For round trip, enter one-way distance (calculator doubles it automatically).
                      </p>
                    </div>
                  )}

                  {isOutstation && (
                    <div className="flex items-start pt-6">
                      <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[#172B4D] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={draft.includeDriverAllowance}
                          onChange={(e) =>
                            updateDraft({ includeDriverAllowance: e.target.checked })
                          }
                          className="h-4 w-4 accent-[#1769AA]"
                        />
                        <span>
                          Include driver allowance (
                          {formatINR(selectedVehicle.pricing.driverAllowancePerDay)}/day)
                        </span>
                      </label>
                    </div>
                  )}
                </div>

                {/* Price Breakdown Card */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-[#F7F9FC] p-5 sm:p-6">
                  <h3 className="text-base font-bold text-[#102A43]">Indicative Cost Breakdown</h3>
                  <div className="mt-4 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#475569]">Base fare ({breakdown.baseLabel})</span>
                      <span className="font-semibold text-[#102A43]">
                        {breakdown.hasDistanceEstimate
                          ? formatINR(breakdown.baseFare)
                          : 'To be quoted'}
                      </span>
                    </div>

                    {isOutstation && (
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[#475569]">
                          Estimated driver allowance ({draft.days}{' '}
                          {draft.days === 1 ? 'day' : 'days'})
                        </span>
                        <span className="font-semibold text-[#102A43]">
                          {breakdown.driverAllowance > 0
                            ? formatINR(breakdown.driverAllowance)
                            : 'Excluded / As confirmed'}
                        </span>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#475569]">Tolls, parking &amp; state permits</span>
                      <span className="text-xs font-medium text-[#64748B]">At actuals</span>
                    </div>

                    <div className="border-t border-[#CBD5E1] pt-3.5 flex items-center justify-between gap-4">
                      <span className="text-base font-bold text-[#102A43]">
                        {breakdown.hasDistanceEstimate
                          ? 'Total Indicative Estimate'
                          : 'Estimated Pre-Distance Total'}
                      </span>
                      <span className="text-2xl font-bold text-[#1769AA]">
                        {breakdown.hasDistanceEstimate
                          ? formatINR(breakdown.totalEstimate)
                          : 'Manual Quote'}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-1.5 rounded-xl bg-white p-3.5 border border-[#E2E8F0]">
                    {breakdown.notes.map((n) => (
                      <p key={n} className="text-xs leading-relaxed text-[#475569]">
                        • {n}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl border border-[#1769AA]/20 bg-[#E8F2FA]/60 p-3.5 text-xs leading-relaxed text-[#102A43]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]" />
                  <span>{siteConfig.pricingDisclaimer}</span>
                </div>
              </div>
            )}

            {/* STEP 5: Customer Details */}
            {step === 5 && (
              <div className="space-y-6 animate-fade-in-up">
                <div>
                  <h2 className="text-2xl font-bold text-[#102A43]">5. Your Contact Details</h2>
                  <p className="mt-1 text-sm text-[#64748B]">
                    Share where we can reach you with availability and your confirmed quotation.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="tp-name"
                      className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="tp-name"
                      type="text"
                      value={draft.customerName}
                      onChange={(e) => updateDraft({ customerName: e.target.value })}
                      placeholder="Your full name"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                    />
                    {errors.customerName && (
                      <p className="mt-1 text-xs text-[#DC2626]">{errors.customerName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="tp-mobile"
                      className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                    >
                      Mobile Number (+91) *
                    </label>
                    <input
                      id="tp-mobile"
                      type="tel"
                      value={draft.mobile}
                      onChange={(e) => updateDraft({ mobile: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                    />
                    {errors.mobile && (
                      <p className="mt-1 text-xs text-[#DC2626]">{errors.mobile}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="tp-wa"
                      className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                    >
                      WhatsApp Number (Optional)
                    </label>
                    <input
                      id="tp-wa"
                      type="tel"
                      value={draft.whatsapp}
                      onChange={(e) => updateDraft({ whatsapp: e.target.value })}
                      placeholder="Same as mobile if blank"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                    />
                    {errors.whatsapp && (
                      <p className="mt-1 text-xs text-[#DC2626]">{errors.whatsapp}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="tp-email"
                      className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="tp-email"
                      type="email"
                      value={draft.email}
                      onChange={(e) => updateDraft({ email: e.target.value })}
                      placeholder="you@example.com"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#DC2626]">{errors.email}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="tp-address"
                      className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                    >
                      Pickup Landmark / Address (Optional)
                    </label>
                    <input
                      id="tp-address"
                      type="text"
                      value={draft.pickupAddress}
                      onChange={(e) => updateDraft({ pickupAddress: e.target.value })}
                      placeholder="Area, hotel, railway station gate, or airport terminal"
                      className="min-h-[46px] w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 text-sm text-[#172B4D]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="tp-notes"
                      className="mb-1.5 block text-xs font-semibold text-[#172B4D]"
                    >
                      Special Instructions (Optional)
                    </label>
                    <textarea
                      id="tp-notes"
                      rows={3}
                      value={draft.specialInstructions}
                      onChange={(e) => updateDraft({ specialInstructions: e.target.value })}
                      placeholder="Flight/train number, travelling with seniors or infants, luggage details, preferred start point..."
                      className="w-full rounded-[10px] border border-[#E2E8F0] bg-[#F7F9FC] p-3.5 text-sm text-[#172B4D]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 6: Booking Summary */}
            {step === 6 && (
              <div className="space-y-6 animate-fade-in-up">
                <div>
                  <h2 className="text-2xl font-bold text-[#102A43]">6. Review Your Travel Enquiry</h2>
                  <p className="mt-1 text-sm text-[#64748B]">
                    Please verify your details below. Submitting creates an enquiry request—not a
                    final reservation.
                  </p>
                </div>

                {/* Confirmation banners */}
                {(submitState === 'saved' || submitState === 'fallback') && (
                  <div className="rounded-2xl border border-[#15803D]/30 bg-[#15803D]/8 p-5 space-y-3">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#15803D]" />
                      <div>
                        <h3 className="text-base font-bold text-[#102A43]">
                          Your travel enquiry is ready!
                        </h3>
                        <p className="mt-1 text-sm text-[#172B4D]">
                          {submitState === 'saved'
                            ? `We received your request${referenceId ? ` (Ref: ${referenceId})` : ''}. Our team will contact you to confirm vehicle availability and your final quotation.`
                            : `Contact ${siteConfig.brandName} via WhatsApp (or copy your summary below) to confirm vehicle availability and your final quotation.`}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <WhatsAppButton
                        message={whatsAppMessage}
                        label="Send Enquiry via WhatsApp"
                        variant="solid"
                      />
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#E2E8F0] bg-white px-4 text-sm font-semibold text-[#102A43] hover:bg-[#F7F9FC] cursor-pointer"
                      >
                        {copiedMsg ? <Check className="h-4 w-4 text-[#15803D]" /> : <Copy className="h-4 w-4" />}
                        {copiedMsg ? 'Copied!' : 'Copy Enquiry Summary'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          resetDraft();
                          setSubmitState('idle');
                          setStep(1);
                        }}
                        className="inline-flex min-h-[44px] items-center px-3 text-sm font-semibold text-[#1769AA] underline cursor-pointer"
                      >
                        Plan Another Trip
                      </button>
                    </div>
                  </div>
                )}

                {submitState === 'error' && (
                  <div className="flex items-start gap-2.5 rounded-xl border border-[#DC2626]/30 bg-[#DC2626]/5 p-4 text-sm text-[#DC2626]">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-5 space-y-2.5 text-sm">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#1769AA]">
                      Journey Details
                    </h3>
                    <div><span className="text-[#64748B]">Trip Type:</span> <strong>{TRIP_TYPE_LABELS[draft.tripType]}</strong></div>
                    {draft.packageName && (
                      <div><span className="text-[#64748B]">Package:</span> <strong>{draft.packageName}</strong></div>
                    )}
                    <div><span className="text-[#64748B]">Pickup:</span> <strong>{draft.pickupLocation}</strong></div>
                    <div>
                      <span className="text-[#64748B]">Destination:</span>{' '}
                      <strong>
                        {[draft.destination, ...draft.extraDestinations].filter(Boolean).join(' → ') || 'Local City'}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#64748B]">Pickup Date:</span>{' '}
                      <strong>{formatDateIN(draft.pickupDate)}</strong> at{' '}
                      <strong>{formatTime12h(draft.pickupTime)}</strong>
                    </div>
                    {draft.returnDate && (draft.tripType === 'round_trip' || draft.tripType === 'multi_day') && (
                      <div><span className="text-[#64748B]">Return Date:</span> <strong>{formatDateIN(draft.returnDate)}</strong></div>
                    )}
                    <div>
                      <span className="text-[#64748B]">Duration:</span>{' '}
                      <strong>
                        {draft.tripType === 'local_hourly'
                          ? `${draft.hours} hours`
                          : `${draft.days} ${draft.days === 1 ? 'day' : 'days'}`}
                      </strong>
                    </div>
                    <div>
                      <span className="text-[#64748B]">Passengers:</span>{' '}
                      <strong>{totalPassengers}</strong> ({draft.adults} adults, {draft.children} children)
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-5 space-y-2.5 text-sm">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#1769AA]">
                      Customer &amp; Estimate
                    </h3>
                    <div><span className="text-[#64748B]">Name:</span> <strong>{draft.customerName}</strong></div>
                    <div><span className="text-[#64748B]">Mobile:</span> <strong>{draft.mobile}</strong></div>
                    {draft.whatsapp && (
                      <div><span className="text-[#64748B]">WhatsApp:</span> <strong>{draft.whatsapp}</strong></div>
                    )}
                    {draft.email && (
                      <div><span className="text-[#64748B]">Email:</span> <strong>{draft.email}</strong></div>
                    )}
                    {draft.pickupAddress && (
                      <div><span className="text-[#64748B]">Address:</span> <strong>{draft.pickupAddress}</strong></div>
                    )}
                    <div className="border-t border-[#CBD5E1] pt-2.5">
                      <span className="text-[#64748B]">Selected Vehicle:</span>{' '}
                      <strong>{selectedVehicle?.name}</strong> ({selectedVehicle?.category})
                    </div>
                    <div>
                      <span className="text-[#64748B]">Estimated Fare:</span>{' '}
                      <strong className="text-base text-[#1769AA]">
                        {breakdown?.hasDistanceEstimate
                          ? `${formatINR(breakdown.totalEstimate)} (indicative)`
                          : 'To be quoted on enquiry'}
                      </strong>
                    </div>
                    {draft.specialInstructions && (
                      <div><span className="text-[#64748B]">Notes:</span> {draft.specialInstructions}</div>
                    )}
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[#64748B]">
                  {siteConfig.pricingDisclaimer}
                </p>

                <div className="flex flex-col gap-3 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-[10px] border border-[#E2E8F0] px-5 text-sm font-semibold text-[#102A43] hover:bg-[#F7F9FC] cursor-pointer"
                  >
                    Edit Details
                  </button>

                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <WhatsAppButton
                      message={whatsAppMessage}
                      label="Send via WhatsApp"
                      variant="outline"
                    />
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={handleSubmitEnquiry}
                      className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-[#F28C28] px-6 text-sm font-semibold text-white transition hover:bg-[#DC7B19] disabled:opacity-70 cursor-pointer"
                    >
                      {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                      {submitting ? 'Preparing Enquiry...' : 'Submit Enquiry'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Step Navigation Footer (Steps 1–5) */}
            {step < 6 && (
              <div className="mt-8 flex items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={step === 1}
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-[10px] border border-[#E2E8F0] px-5 text-sm font-semibold text-[#102A43] transition hover:bg-[#F7F9FC] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-[10px] bg-[#F28C28] px-6 text-sm font-semibold text-white transition hover:bg-[#DC7B19] cursor-pointer"
                >
                  {step === 5 ? 'Review Summary' : 'Next Step'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
