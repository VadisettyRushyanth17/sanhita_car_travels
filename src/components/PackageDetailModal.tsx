import { useEffect } from 'react';
import { Calendar, CheckCircle2, Info, MapPin, MinusCircle, X } from 'lucide-react';
import type { TravelPackage } from '../types';
import { VEHICLES } from '../data/vehicles';
import { formatINR } from '../utils/format';
import { siteConfig } from '../config/siteConfig';
import { WhatsAppButton } from './WhatsAppAction';
import { buildPackageWhatsAppMessage } from '../utils/whatsapp';

interface PackageDetailModalProps {
  pkg: TravelPackage | null;
  onClose: () => void;
  onEnquire: (pkg: TravelPackage) => void;
}

export function PackageDetailModal({ pkg, onClose, onEnquire }: PackageDetailModalProps) {
  useEffect(() => {
    if (!pkg) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [pkg, onClose]);

  if (!pkg) return null;

  const suggestedVehicles = pkg.suggestedVehicleIds
    .map((id) => VEHICLES.find((v) => v.id === id))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/65 p-3 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pkg-detail-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Banner */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
          <img src={pkg.image} alt={pkg.imageAlt} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/85 via-[#102A43]/25 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close package details"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#102A43] shadow hover:bg-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-5 left-5 right-5 text-white">
            <span className="inline-block rounded-lg bg-[#F28C28] px-2.5 py-1 text-xs font-semibold text-white">
              {pkg.category}
            </span>
            <h2 id="pkg-detail-title" className="mt-2 text-2xl sm:text-3xl font-bold text-white">
              {pkg.headline}
            </h2>
            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-100">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#F28C28]" /> From {pkg.startingLocation}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-[#F28C28]" /> {pkg.duration}
              </span>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#F7F9FC] p-4 border border-[#E2E8F0]">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                Package Name
              </div>
              <div className="text-base font-bold text-[#102A43]">{pkg.name}</div>
            </div>
            <div className="text-left sm:text-right">
              <div className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                Indicative Starting Estimate
              </div>
              <div className="text-2xl font-bold text-[#102A43]">
                {formatINR(pkg.indicativeStartPrice)}
              </div>
              <div className="text-[11px] text-[#64748B]">{pkg.priceNote}</div>
            </div>
          </div>

          <p className="text-[15px] leading-relaxed text-[#475569]">{pkg.overview}</p>

          {/* Highlights */}
          <div>
            <h3 className="text-base font-bold text-[#102A43]">Destination Highlights</h3>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {pkg.highlights.map((h) => (
                <div key={h} className="flex items-start gap-2 text-sm text-[#475569]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Suggested Itinerary */}
          <div>
            <h3 className="text-base font-bold text-[#102A43]">Suggested Itinerary (Editable)</h3>
            <div className="mt-3 space-y-3">
              {pkg.itinerary.map((step) => (
                <div
                  key={step.day}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#1769AA] px-2.5 py-0.5 text-xs font-semibold text-white">
                      {step.day}
                    </span>
                    <span className="text-sm font-bold text-[#102A43]">{step.title}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Suggested Vehicles */}
          <div>
            <h3 className="text-base font-bold text-[#102A43]">Recommended Vehicles</h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {suggestedVehicles.map((v) => (
                <div
                  key={v.id}
                  className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] p-2.5"
                >
                  <img
                    src={v.image}
                    alt={v.imageAlt}
                    className="h-14 w-20 shrink-0 rounded-lg object-cover bg-slate-100"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-[#102A43]">{v.name}</div>
                    <div className="text-xs text-[#64748B]">
                      Up to {v.passengers} pax • ₹{v.pricing.outstationPerKm}/km
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions / Exclusions */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-[#15803D]/20 bg-[#15803D]/5 p-4">
              <h3 className="text-sm font-bold text-[#15803D]">Inclusions</h3>
              <ul className="mt-2.5 space-y-2 text-sm text-[#172B4D]">
                {pkg.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-4">
              <h3 className="text-sm font-bold text-[#102A43]">Exclusions</h3>
              <ul className="mt-2.5 space-y-2 text-sm text-[#475569]">
                {pkg.exclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <MinusCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#64748B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Important travel info */}
          <div className="rounded-xl border border-[#1769AA]/20 bg-[#E8F2FA]/60 p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#1769AA]">
              <Info className="h-4 w-4" /> Important Travel Information
            </div>
            {pkg.importantInfo.map((info) => (
              <p key={info} className="text-xs leading-relaxed text-[#102A43]">
                • {info}
              </p>
            ))}
            <p className="pt-1 text-xs leading-relaxed text-[#475569]">
              {siteConfig.pricingDisclaimer}
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col gap-3 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:justify-end">
            <WhatsAppButton
              message={buildPackageWhatsAppMessage(
                pkg.name,
                pkg.duration,
                pkg.startingLocation,
                pkg.indicativeStartPrice
              )}
              label="Enquire via WhatsApp"
              variant="outline"
            />
            <button
              type="button"
              onClick={() => onEnquire(pkg)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#F28C28] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#DC7B19] cursor-pointer"
            >
              Customize &amp; Book Package
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
