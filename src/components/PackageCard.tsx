import { Calendar, Car, MapPin } from 'lucide-react';
import type { TravelPackage } from '../types';
import { VEHICLES } from '../data/vehicles';
import { formatINR } from '../utils/format';

interface PackageCardProps {
  pkg: TravelPackage;
  onViewDetails: (pkg: TravelPackage) => void;
  onEnquire: (pkg: TravelPackage) => void;
}

export function PackageCard({ pkg, onViewDetails, onEnquire }: PackageCardProps) {
  const suggestedLabels = pkg.suggestedVehicleIds
    .slice(0, 2)
    .map((id) => VEHICLES.find((v) => v.id === id)?.category)
    .filter(Boolean)
    .join(', ');

  return (
    <article className="card-elevated group flex flex-col overflow-hidden">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={pkg.image}
          alt={pkg.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-lg bg-[#102A43]/90 px-2.5 py-1 text-xs font-semibold text-white">
          {pkg.category}
        </span>
        <span className="absolute bottom-3 right-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#102A43] shadow-sm">
          {pkg.duration}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[20px] font-bold leading-snug text-[#102A43]">{pkg.name}</h3>
        <div className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#64748B]">
          <MapPin className="h-3.5 w-3.5 text-[#F28C28]" />
          <span>From {pkg.startingLocation}</span>
        </div>

        <p className="mt-3 text-sm text-[#475569] leading-relaxed">
          {pkg.mainDestinations.slice(0, 3).join(' • ')}
          {pkg.mainDestinations.length > 3 ? ` +${pkg.mainDestinations.length - 3} more` : ''}
        </p>

        <div className="mt-3.5 flex flex-wrap gap-3 text-xs text-[#475569]">
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5 text-[#1769AA]" /> {pkg.duration}
          </span>
          {suggestedLabels && (
            <span className="inline-flex items-center gap-1">
              <Car className="h-3.5 w-3.5 text-[#1769AA]" /> {suggestedLabels}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-end justify-between border-t border-[#E2E8F0] pt-3.5">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-wide text-[#64748B]">
              Indicative Starting Price
            </div>
            <div className="text-xl font-bold text-[#102A43]">
              {formatINR(pkg.indicativeStartPrice)}
            </div>
          </div>
          <span className="text-[11px] text-[#64748B]">Estimate only</span>
        </div>

        <div className="mt-auto pt-4 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onViewDetails(pkg)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] border border-[#E2E8F0] bg-white px-3 text-sm font-semibold text-[#102A43] transition hover:border-[#1769AA] hover:text-[#1769AA] cursor-pointer"
          >
            View Details
          </button>
          <button
            type="button"
            onClick={() => onEnquire(pkg)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#F28C28] px-3 text-sm font-semibold text-white transition hover:bg-[#DC7B19] cursor-pointer"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </article>
  );
}
