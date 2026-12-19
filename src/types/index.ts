export type VehicleCategory =
  | 'Hatchback'
  | 'Sedan'
  | 'SUV'
  | 'MUV / Family Car'
  | 'Innova Crysta'
  | 'Premium SUV'
  | 'Tempo Traveller';

export type TripType =
  | 'one_way'
  | 'round_trip'
  | 'local_hourly'
  | 'full_day'
  | 'multi_day';

export type PackageCategory =
  | 'Temple Tours'
  | 'Family Trips'
  | 'Weekend Getaways'
  | 'Hill Station Trips'
  | 'Beach Trips'
  | 'Outstation Travel'
  | 'Customized Tours';

export interface VehiclePricing {
  hourlyRate: number;
  minHours: number;
  halfDayRate?: number;
  fullDayRate: number;
  outstationPerKm: number;
  minKmPerDay: number;
  driverAllowancePerDay: number;
  extraHourCharge: number;
  waitingChargePerHour: number;
}

export interface Vehicle {
  id: string;
  name: string;
  category: VehicleCategory;
  exampleModels: string;
  image: string;
  imageAlt: string;
  passengers: number;
  luggage: string;
  acAvailable: boolean;
  acLabel: 'AC' | 'AC / Non-AC';
  fuelType: string;
  transmission: string;
  pricing: VehiclePricing;
  idealFor: string[];
  features: string[];
  description: string;
  additionalChargesNote: string;
}

export interface Destination {
  id: string;
  name: string;
  state: 'Andhra Pradesh' | 'Odisha' | 'Telangana' | 'Tamil Nadu';
  regionGroup: 'Andhra Pradesh' | 'Nearby States';
  image: string;
  imageAlt: string;
  shortDescription: string;
  suggestedDuration: string;
  distanceLabel?: string; // Only fill when verified by the owner
  category: PackageCategory;
  relatedPackageId?: string;
}

export interface PackageItineraryDay {
  day: string;
  title: string;
  description: string;
}

export interface TravelPackage {
  id: string;
  name: string;
  headline: string;
  category: PackageCategory;
  image: string;
  imageAlt: string;
  duration: string;
  daysCount: number;
  startingLocation: string;
  mainDestinations: string[];
  suggestedVehicleIds: string[];
  indicativeStartPrice: number;
  priceNote: string;
  overview: string;
  highlights: string[];
  itinerary: PackageItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  importantInfo: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  customerName: string;
  city: string;
  tripType: string;
  quote: string;
}

export interface TripDraft {
  tripType: TripType;
  pickupLocation: string;
  destination: string;
  extraDestinations: string[];
  pickupDate: string; // YYYY-MM-DD internal input value
  returnDate: string; // YYYY-MM-DD internal input value
  pickupTime: string; // HH:MM
  adults: number;
  children: number;
  selectedVehicleId: string;
  hours: number;
  days: number;
  estimatedDistanceKm: number | null;
  includeDriverAllowance: boolean;
  packageName?: string;
  customerName: string;
  mobile: string;
  whatsapp: string;
  email: string;
  pickupAddress: string;
  specialInstructions: string;
}

export interface PriceBreakdown {
  baseFare: number;
  baseLabel: string;
  driverAllowance: number;
  billableKm?: number;
  totalEstimate: number;
  hasDistanceEstimate: boolean;
  notes: string[];
}
