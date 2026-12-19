import { hasConfiguredWhatsApp, siteConfig } from '../config/siteConfig';
import type { PriceBreakdown, TripDraft, Vehicle } from '../types';
import { formatDateIN, formatINR, formatTime12h } from './format';
import { TRIP_TYPE_LABELS } from './pricing';

export function buildWhatsAppUrl(message: string): string | null {
  if (!hasConfiguredWhatsApp()) return null;
  const number = siteConfig.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppMessage(context?: string): string {
  const intro = `Hello ${siteConfig.brandName},`;
  if (context) {
    return `${intro}\n\n${context}\n\nPlease share availability and the final quotation.`;
  }
  return `${intro}\n\nI would like to enquire about a car booking. Please share vehicle availability and estimated pricing.`;
}

export function buildVehicleWhatsAppMessage(vehicle: Vehicle): string {
  return [
    `Hello ${siteConfig.brandName},`,
    '',
    `I would like to enquire about renting a ${vehicle.name} (${vehicle.category}).`,
    `Example models: ${vehicle.exampleModels}`,
    `Indicative rates: ${formatINR(vehicle.pricing.hourlyRate)}/hr | ${formatINR(vehicle.pricing.fullDayRate)}/day | ₹${vehicle.pricing.outstationPerKm}/km outstation`,
    '',
    'Please share availability and the final quotation.',
  ].join('\n');
}

export function buildPackageWhatsAppMessage(
  packageName: string,
  duration: string,
  startingLocation: string,
  indicativePrice: number
): string {
  return [
    `Hello ${siteConfig.brandName},`,
    '',
    `I would like to enquire about the travel package: ${packageName}`,
    `Duration: ${duration}`,
    `Starting Location: ${startingLocation}`,
    `Indicative Starting Price: ${formatINR(indicativePrice)}`,
    '',
    'Please share vehicle options, itinerary details, and a confirmed quotation.',
  ].join('\n');
}

export function buildBookingWhatsAppMessage(
  draft: TripDraft,
  vehicle: Vehicle | undefined,
  breakdown: PriceBreakdown | undefined
): string {
  const totalPassengers = draft.adults + draft.children;
  const destinations = [draft.destination, ...draft.extraDestinations.filter(Boolean)].join(' → ');
  const durationLabel =
    draft.tripType === 'local_hourly'
      ? `${draft.hours} hours`
      : `${draft.days} ${draft.days === 1 ? 'day' : 'days'}`;

  const priceLabel = breakdown
    ? breakdown.hasDistanceEstimate
      ? `${formatINR(breakdown.totalEstimate)} (indicative estimate)`
      : `Quote required (₹${vehicle?.pricing.outstationPerKm ?? 0}/km outstation rate)`
    : 'To be quoted';

  const lines = [
    `Hello ${siteConfig.brandName},`,
    '',
    'I would like to enquire about a car booking.',
    '',
    draft.customerName ? `Name: ${draft.customerName}` : null,
    draft.mobile ? `Mobile: ${draft.mobile}` : null,
    draft.whatsapp ? `WhatsApp: ${draft.whatsapp}` : null,
    draft.email ? `Email: ${draft.email}` : null,
    draft.packageName ? `Package: ${draft.packageName}` : null,
    `Pickup: ${draft.pickupLocation || 'To be discussed'}`,
    `Destination: ${destinations || 'To be discussed'}`,
    `Date: ${draft.pickupDate ? formatDateIN(draft.pickupDate) : 'To be confirmed'}`,
    draft.returnDate && draft.tripType !== 'one_way' && draft.tripType !== 'local_hourly'
      ? `Return Date: ${formatDateIN(draft.returnDate)}`
      : null,
    `Time: ${draft.pickupTime ? formatTime12h(draft.pickupTime) : 'To be confirmed'}`,
    `Passengers: ${totalPassengers} (${draft.adults} adults, ${draft.children} children)`,
    `Vehicle: ${vehicle ? `${vehicle.name} (${vehicle.category})` : 'Suggest best option'}`,
    `Trip Type: ${TRIP_TYPE_LABELS[draft.tripType]}`,
    `Duration: ${durationLabel}`,
    draft.estimatedDistanceKm ? `Entered Distance: ${draft.estimatedDistanceKm} km (one-way)` : null,
    `Estimated Price: ${priceLabel}`,
    draft.pickupAddress ? `Pickup Address: ${draft.pickupAddress}` : null,
    draft.specialInstructions ? `Notes: ${draft.specialInstructions}` : null,
    '',
    'Please share availability and the final quotation.',
  ];

  return lines.filter((l): l is string => l !== null).join('\n');
}
