import { useEffect } from 'react';
import { Briefcase, CheckCircle2, Fuel, Gauge, Info, Snowflake, Users, X } from 'lucide-react';
import type { Vehicle } from '../types';
import { formatINR } from '../utils/format';
import { siteConfig } from '../config/siteConfig';
import { WhatsAppButton } from './WhatsAppAction';
import { buildVehicleWhatsAppMessage } from '../utils/whatsapp';

interface VehicleDetailsModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onBook: (vehicle: Vehicle) => void;
}

export function VehicleDetailsModal({ vehicle, onClose, onBook }: VehicleDetailsModalProps) {
  useEffect(() => {
    if (!vehicle) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/65 p-3 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="veh-detail-title"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100">
          <img
            src={vehicle.image}
            alt={vehicle.imageAlt}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close vehicle details"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#102A43] shadow hover:bg-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <span className="absolute bottom-4 left-4 rounded-lg bg-[#102A43]/90 px-3 py-1 text-xs font-semibold text-white">
            {vehicle.category}
          </span>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 id="veh-detail-title" className="text-2xl font-bold text-[#102A43]">
                {vehicle.name}
              </h2>
              <p className="mt-1 text-sm text-[#64748B]">Example: {vehicle.exampleModels}</p>
            </div>
            <div className="rounded-xl bg-[#E8F2FA] px-3.5 py-2 text-right">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#1769AA]">
                Outstation Estimate
              </div>
              <div className="text-xl font-bold text-[#102A43]">
                ₹{vehicle.pricing.outstationPerKm}/km
              </div>
            </div>
          </div>

          <p className="mt-4 text-[15px] leading-relaxed text-[#475569]">{vehicle.description}</p>

          {/* Specs grid */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-3">
              <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
                <Users className="h-3.5 w-3.5 text-[#1769AA]" /> Capacity
              </div>
              <div className="mt-1 text-sm font-semibold text-[#102A43]">
                Up to {vehicle.passengers} Passengers
              </div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-3">
              <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
                <Briefcase className="h-3.5 w-3.5 text-[#1769AA]" /> Luggage
              </div>
              <div className="mt-1 text-sm font-semibold text-[#102A43]">{vehicle.luggage}</div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-3">
              <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
                <Snowflake className="h-3.5 w-3.5 text-[#1769AA]" /> Comfort
              </div>
              <div className="mt-1 text-sm font-semibold text-[#102A43]">{vehicle.acLabel}</div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-3">
              <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
                <Fuel className="h-3.5 w-3.5 text-[#1769AA]" /> Fuel Type
              </div>
              <div className="mt-1 text-sm font-semibold text-[#102A43]">{vehicle.fuelType}</div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-3">
              <div className="flex items-center gap-1.5 text-xs text-[#64748B]">
                <Gauge className="h-3.5 w-3.5 text-[#1769AA]" /> Transmission
              </div>
              <div className="mt-1 text-sm font-semibold text-[#102A43]">
                {vehicle.transmission}
              </div>
            </div>
            <div className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-3">
              <div className="text-xs text-[#64748B]">Min Outstation</div>
              <div className="mt-1 text-sm font-semibold text-[#102A43]">
                {vehicle.pricing.minKmPerDay} km / day
              </div>
            </div>
          </div>

          {/* Pricing Breakdown Table */}
          <div className="mt-6">
            <h3 className="text-sm font-bold uppercase tracking-wide text-[#102A43]">
              Indicative Pricing Details
            </h3>
            <div className="mt-2.5 overflow-hidden rounded-xl border border-[#E2E8F0]">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-[#E2E8F0]">
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 text-[#475569]">Local Hourly Estimate</td>
                    <td className="px-4 py-2.5 text-right font-semibold text-[#102A43]">
                      {formatINR(vehicle.pricing.hourlyRate)}/hr (min {vehicle.pricing.minHours} hrs)
                    </td>
                  </tr>
                  <tr className="bg-[#F7F9FC]">
                    <td className="px-4 py-2.5 text-[#475569]">Full-Day Local Estimate</td>
                    <td className="px-4 py-2.5 text-right font-semibold text-[#102A43]">
                      {formatINR(vehicle.pricing.fullDayRate)}
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 text-[#475569]">Outstation Rate per km</td>
                    <td className="px-4 py-2.5 text-right font-semibold text-[#102A43]">
                      ₹{vehicle.pricing.outstationPerKm}/km
                    </td>
                  </tr>
                  <tr className="bg-[#F7F9FC]">
                    <td className="px-4 py-2.5 text-[#475569]">Driver Allowance (Outstation)</td>
                    <td className="px-4 py-2.5 text-right font-semibold text-[#102A43]">
                      {formatINR(vehicle.pricing.driverAllowancePerDay)}/day
                    </td>
                  </tr>
                  <tr className="bg-white">
                    <td className="px-4 py-2.5 text-[#475569]">Extra Hour / Waiting Estimate</td>
                    <td className="px-4 py-2.5 text-right font-semibold text-[#102A43]">
                      {formatINR(vehicle.pricing.extraHourCharge)}/hr •{' '}
                      {formatINR(vehicle.pricing.waitingChargePerHour)}/hr wait
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Features & Ideal For */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold text-[#102A43]">Key Comfort Highlights</h3>
              <ul className="mt-2.5 space-y-2 text-sm text-[#475569]">
                {vehicle.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#102A43]">Best Suited For</h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {vehicle.idealFor.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F7F9FC] px-3 py-1.5 text-xs font-medium text-[#172B4D]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#1769AA]/20 bg-[#E8F2FA]/60 p-3.5 text-xs leading-relaxed text-[#102A43]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]" />
            <span>
              {vehicle.additionalChargesNote} {siteConfig.pricingDisclaimer}
            </span>
          </div>

          {/* Footer CTAs */}
          <div className="mt-6 flex flex-col gap-3 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:justify-end">
            <WhatsAppButton
              message={buildVehicleWhatsAppMessage(vehicle)}
              label="Ask on WhatsApp"
              variant="outline"
            />
            <button
              type="button"
              onClick={() => onBook(vehicle)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#F28C28] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#DC7B19] cursor-pointer"
            >
              Book This Vehicle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
