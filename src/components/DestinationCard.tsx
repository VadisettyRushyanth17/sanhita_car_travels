import { ArrowRight, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Destination } from '../types';

interface DestinationCardProps {
  destination: Destination;
}

export function DestinationCard({ destination }: DestinationCardProps) {
  const href = destination.relatedPackageId
    ? `/packages?package=${encodeURIComponent(destination.relatedPackageId)}`
    : '/packages';

  return (
    <article className="card-elevated group flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        <img
          src={destination.image}
          alt={destination.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-lg bg-[#102A43]/85 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-xs">
          <MapPin className="h-3 w-3 text-[#F28C28]" />
          {destination.state}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-[19px] font-bold leading-snug text-[#102A43]">
          {destination.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#64748B]">
          {destination.shortDescription}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#475569]">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-[#1769AA]" />
            Suggested: {destination.suggestedDuration}
          </span>
          {destination.distanceLabel && (
            <span className="inline-flex items-center gap-1">
              • Approx. {destination.distanceLabel}
            </span>
          )}
        </div>

        <div className="mt-auto pt-4">
          <Link
            to={href}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#1769AA] transition hover:text-[#102A43]"
          >
            Explore Package
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
