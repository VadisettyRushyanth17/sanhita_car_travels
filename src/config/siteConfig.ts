import type { Testimonial } from '../types';

/**
 * Central Business Configuration for Sanhita Car Travels.
 *
 * Update values here to reflect your live business information across the entire website.
 * Any optional contact field left empty ("") is automatically hidden in the UI
 * so placeholder or invented information is never displayed to customers.
 */
export const siteConfig = {
  // Brand identity
  // Note: Change to "Sangita Car Travels" here if you prefer that spelling — it updates everywhere automatically.
  brandName: 'Sanhita Car Travels',
  shortBrandName: 'Sanhita',
  tagline: 'Your Trusted Travel Partner for Every Journey.',
  heroHeadline: 'Every Journey Begins with the Right Ride.',
  heroSubtext:
    'Explore Vijayawada, its temples, and the Krishna region with comfortable cars, flexible travel packages, and dependable service from Sanhita Car Travels.',
  footerDescription:
    'Comfortable car rentals, local cab services, temple tours, and customized outstation travel packages from Vijayawada across Andhra Pradesh, Telangana, and nearby destinations.',

  // Contact details shown to clients
  phoneNumber: '+91 89195 87083',
  whatsappNumber: '918919587083',
  email: '',
  address:
    '4th Lane, Mogalrajapuram, Siddharth Nagar, Christurajupuram, Vijayawada, Andhra Pradesh 520010, India',
  city: 'Vijayawada',
  state: 'Andhra Pradesh',
  country: 'India',
  operatingHours: '',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=4th%20Lane%2C%20Mogalrajapuram%2C%20Siddharth%20Nagar%2C%20Christurajupuram%2C%20Vijayawada%2C%20Andhra%20Pradesh%20520010&z=16&output=embed',

  // Social media links (only displayed when provided)
  socialLinks: {
    facebook: '',
    instagram: '',
    youtube: '',
    x: '',
  },

  // Primary backend endpoint (optional). When empty, enquiries work through WhatsApp / copyable summary.
  enquiryApiEndpoint: '', // e.g. 'https://api.yourdomain.com/enquiries'

  // Region & SEO
  siteUrl: '', // Set your live domain (e.g. 'https://www.sanhitacartravels.in') for canonical tags
  serviceRegions: [
    'Vijayawada',
    'Krishna & NTR districts',
    'Andhra Pradesh',
    'Telangana',
    'Nearby South Indian destinations',
    'Other destinations on request',
  ],

  // Charge & policy defaults (editable)
  chargeSettings: {
    defaultMinHours: 4,
    defaultMinKmPerDay: 250,
    tollParkingNote: 'Tolls, parking fees, and inter-state permits are charged at actuals unless explicitly included in a confirmed quotation.',
    driverAllowanceNote: 'Driver allowance applies on outstation and overnight multi-day journeys.',
    waitingChargeNote: 'Waiting charges apply after the complimentary grace period as confirmed during booking.',
    taxNote: 'Applicable taxes, if any, will be confirmed in your final written quotation.',
  },

  pricingDisclaimer:
    'Prices shown are indicative estimates. Final quotations may vary depending on distance, trip duration, vehicle availability, tolls, parking, driver allowance, and other applicable charges. Contact us for a confirmed quotation.',

  bookingModelNotice:
    'Submitting this form creates a travel enquiry — not a live reservation. Our team will verify vehicle availability and share your final quotation directly.',

  // Add verified customer testimonials here when available.
  // Kept empty intentionally so no fabricated reviews are shown.
  testimonials: [] as Testimonial[],

  // Policies shown on Privacy / Terms modals & footer
  policies: {
    cancellation:
      'Cancellation and rescheduling terms are confirmed directly at the time of booking confirmation based on trip type and vehicle reserved.',
    payment:
      'No online payment is collected on this website. Payment schedule and accepted modes are shared directly with your confirmed quotation.',
    privacy:
      'Details submitted through enquiry forms are used solely to respond to your travel request and are never sold to third parties.',
  },
} as const;

export function hasConfiguredWhatsApp(): boolean {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

export function hasConfiguredPhone(): boolean {
  return siteConfig.phoneNumber.trim().length >= 10;
}

export function getSanitizedPhoneHref(): string | null {
  if (!hasConfiguredPhone()) return null;
  const cleaned = siteConfig.phoneNumber.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}
