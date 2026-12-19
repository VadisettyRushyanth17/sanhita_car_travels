import { Briefcase, Snowflake, Users } from 'lucide-react';
import type { Vehicle } from '../types';
import { formatINR } from '../utils/format';
import { WhatsAppButton } from './WhatsAppAction';
import { buildVehicleWhatsAppMessage } from '../utils/whatsapp';

interface VehicleCardProps {
  vehicle: Vehicle;
  onViewDetails: (vehicle: Vehicle) => void;
  onBook: (vehicle: Vehicle) => void;
}

export function VehicleCard({ vehicle, onViewDetails, onBook }: VehicleCardProps) {
  return (
    <article className="card-elevated group flex flex-col overflow-hidden">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={vehicle.image}
          alt={vehicle.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-lg bg-[#102A43]/90 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-xs">
          {vehicle.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div>
          <h3 className="text-[20px] font-bold leading-snug text-[#102A43]">{vehicle.name}</h3>
          <p className="mt-0.5 text-sm text-[#64748B]">{vehicle.exampleModels}</p>
        </div>

        {/* Spec Pills */}
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-y border-[#E2E8F0] py-3 text-xs font-medium text-[#172B4D]">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-[#1769AA]" /> {vehicle.passengers} Passengers
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Briefcase className="h-3.5 w-3.5 text-[#1769AA]" /> {vehicle.luggage.split('(')[0].trim()}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Snowflake className="h-3.5 w-3.5 text-[#1769AA]" /> {vehicle.acLabel}
          </span>
        </div>

        {/* Indicative Pricing Grid */}
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-[#F7F9FC] p-3 text-center">
          <div>
            <div className="text-[11px] font-medium text-[#64748B]">Hourly</div>
            <div className="mt-0.5 text-sm font-bold text-[#102A43]">
              {formatINR(vehicle.pricing.hourlyRate)}/hr
            </div>
          </div>
          <div className="border-x border-[#E2E8F0]">
            <div className="text-[11px] font-medium text-[#64748B]">Full Day</div>
            <div className="mt-0.5 text-sm font-bold text-[#102A43]">
              {formatINR(vehicle.pricing.fullDayRate)}
            </div>
          </div>
          <div>
            <div className="text-[11px] font-medium text-[#64748B]">Outstation</div>
            <div className="mt-0.5 text-sm font-bold text-[#102A43]">
              ₹{vehicle.pricing.outstationPerKm}/km
            </div>
          </div>
        </div>

        <p className="mt-2.5 text-[11.5px] text-[#64748B]">
          Min {vehicle.pricing.minHours} hrs local • {vehicle.pricing.minKmPerDay} km/day outstation •
          Driver allowance {formatINR(vehicle.pricing.driverAllowancePerDay)}/day (indicative)
        </p>

        {/* Actions */}
        <div className="mt-auto pt-5 flex flex-col gap-2">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onViewDetails(vehicle)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-white px-3 text-sm font-semibold text-[#102A43] transition hover:border-[#1769AA] hover:text-[#1769AA] cursor-pointer"
            >
              View Details
            </button>
            <button
              type="button"
              onClick={() => onBook(vehicle)}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#F28C28] px-3 text-sm font-semibold text-white transition hover:bg-[#DC7B19] cursor-pointer"
            >
              Book This Car
            </button>
          </div>
          <WhatsAppButton
            message={buildVehicleWhatsAppMessage(vehicle)}
            label="Enquire on WhatsApp"
            variant="ghost"
            className="w-full"
          />
        </div>
      </div>
    </article>
  );
}
