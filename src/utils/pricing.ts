import type { PriceBreakdown, TripType, Vehicle } from '../types';
import { siteConfig } from '../config/siteConfig';

export const TRIP_TYPE_LABELS: Record<TripType, string> = {
  one_way: 'One Way',
  round_trip: 'Round Trip',
  local_hourly: 'Local Hourly Rental',
  full_day: 'Full-Day Rental',
  multi_day: 'Multi-Day Tour',
};

export interface PriceCalcInput {
  vehicle: Vehicle;
  tripType: TripType;
  hours?: number;
  days?: number;
  estimatedDistanceKm?: number | null;
  includeDriverAllowance?: boolean;
}

/**
 * Transparent, non-double-counting indicative fare calculator.
 * Never fabricates unknown route distances — returns hasDistanceEstimate: false
 * so the UI can cleanly ask the user to request a confirmed quotation.
 */
export function calculateEstimatedFare(input: PriceCalcInput): PriceBreakdown {
  const {
    vehicle,
    tripType,
    hours = vehicle.pricing.minHours,
    days = 1,
    estimatedDistanceKm = null,
    includeDriverAllowance = true,
  } = input;

  const p = vehicle.pricing;
  const notes: string[] = [];

  if (tripType === 'local_hourly') {
    const billableHours = Math.max(hours, p.minHours);
    const baseFare = billableHours * p.hourlyRate;
    if (hours < p.minHours) {
      notes.push(`Minimum local rental duration is ${p.minHours} hours for this category.`);
    }
    notes.push(`Extra hours beyond booked duration are estimated at ₹${p.extraHourCharge}/hr.`);
    notes.push(siteConfig.chargeSettings.tollParkingNote);
    return {
      baseFare,
      baseLabel: `${billableHours} hrs × ₹${p.hourlyRate.toLocaleString('en-IN')}/hr`,
      driverAllowance: 0,
      totalEstimate: baseFare,
      hasDistanceEstimate: true,
      notes,
    };
  }

  if (tripType === 'full_day') {
    const billableDays = Math.max(1, days);
    const baseFare = billableDays * p.fullDayRate;
    notes.push('Full-day estimate covers standard local city sightseeing duration as confirmed during booking.');
    notes.push(siteConfig.chargeSettings.tollParkingNote);
    return {
      baseFare,
      baseLabel: `${billableDays} ${billableDays === 1 ? 'day' : 'days'} × ₹${p.fullDayRate.toLocaleString('en-IN')}/day`,
      driverAllowance: 0,
      totalEstimate: baseFare,
      hasDistanceEstimate: true,
      notes,
    };
  }

  // Outstation: one_way, round_trip, multi_day
  const billableDays = Math.max(1, days);
  const driverAllowance = includeDriverAllowance
    ? billableDays * p.driverAllowancePerDay
    : 0;

  if (estimatedDistanceKm && estimatedDistanceKm > 0) {
    const minKm = billableDays * p.minKmPerDay;
    const rawKm =
      tripType === 'round_trip'
        ? estimatedDistanceKm * 2
        : estimatedDistanceKm;
    const billableKm =
      tripType === 'one_way'
        ? Math.max(rawKm, p.minKmPerDay)
        : Math.max(rawKm, minKm);
    const baseFare = billableKm * p.outstationPerKm;

    if (tripType === 'round_trip') {
      notes.push(`Round-trip calculation uses 2 × entered one-way distance (${estimatedDistanceKm} km).`);
    }
    if (billableKm > rawKm) {
      notes.push(`Minimum billing of ${billableKm} km applies (${p.minKmPerDay} km/day).`);
    }
    if (driverAllowance > 0) {
      notes.push(`Estimated driver allowance: ₹${p.driverAllowancePerDay}/day × ${billableDays} ${billableDays === 1 ? 'day' : 'days'}.`);
    }
    notes.push(siteConfig.chargeSettings.tollParkingNote);
    notes.push(siteConfig.chargeSettings.taxNote);

    return {
      baseFare,
      baseLabel: `${billableKm.toLocaleString('en-IN')} km × ₹${p.outstationPerKm}/km`,
      driverAllowance,
      billableKm,
      totalEstimate: baseFare + driverAllowance,
      hasDistanceEstimate: true,
      notes,
    };
  }

  // Distance not known — show transparent minimum-day estimate basis without pretending exact distance
  const minKmTotal = billableDays * p.minKmPerDay;
  notes.push('Exact route distance is not entered. Submit your enquiry for a confirmed route-based quotation.');
  notes.push(`Typical outstation minimum billing: ${p.minKmPerDay} km/day at ₹${p.outstationPerKm}/km.`);
  if (driverAllowance > 0) {
    notes.push(`Driver allowance estimate: ₹${p.driverAllowancePerDay}/day × ${billableDays} ${billableDays === 1 ? 'day' : 'days'}.`);
  }
  notes.push(siteConfig.chargeSettings.tollParkingNote);

  return {
    baseFare: 0,
    baseLabel: `₹${p.outstationPerKm}/km (min ${minKmTotal} km basis)`,
    driverAllowance,
    totalEstimate: driverAllowance,
    hasDistanceEstimate: false,
    notes,
  };
}
