import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CalendarRange,
  CarFront,
  CheckCircle2,
  ClipboardList,
  Compass,
  Headphones,
  MapPin,
  ReceiptIndianRupee,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { VEHICLES } from '../data/vehicles';
import { DESTINATIONS } from '../data/destinations';
import { PACKAGES } from '../data/packages';
import { useTrip } from '../context/TripContext';
import type { TravelPackage, Vehicle } from '../types';
import { BookingWidget } from '../components/BookingWidget';
import { VehicleCard } from '../components/VehicleCard';
import { VehicleDetailsModal } from '../components/VehicleDetailsModal';
import { DestinationCard } from '../components/DestinationCard';
import { PackageCard } from '../components/PackageCard';
import { PackageDetailModal } from '../components/PackageDetailModal';
import { WhatsAppButton } from '../components/WhatsAppAction';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';
import { SEOHead } from '../components/SEOHead';

const WHY_CHOOSE = [
  {
    icon: CarFront,
    title: 'Comfortable Rides',
    text: 'Travel in clean, comfortable vehicles suitable for city runs, temple trips, and long highway journeys.',
  },
  {
    icon: CalendarRange,
    title: 'Flexible Travel Plans',
    text: 'Choose hourly rentals, full-day sightseeing, outstation trips, or customized multi-day packages.',
  },
  {
    icon: ReceiptIndianRupee,
    title: 'Clear Pricing',
    text: 'Understand estimated travel costs upfront before you confirm your journey directly with us.',
  },
  {
    icon: Headphones,
    title: 'Easy Booking',
    text: 'Share your trip details online or on WhatsApp and connect directly with our team.',
  },
];

const HOW_IT_WORKS = [
  {
    step: '01',
    icon: Compass,
    title: 'Choose Your Trip',
    text: 'Pick a local rental, one-way drop, outstation route, or curated tour package.',
  },
  {
    step: '02',
    icon: CarFront,
    title: 'Select Your Vehicle',
    text: 'Compare hatchbacks, sedans, SUVs, family MUVs, Innova Crysta, and Tempo Travellers.',
  },
  {
    step: '03',
    icon: ClipboardList,
    title: 'Share Your Travel Details',
    text: 'Enter pickup location, dates, passengers, and any special stops or requests.',
  },
  {
    step: '04',
    icon: CheckCircle2,
    title: 'Confirm Directly With Us',
    text: 'Every request is an enquiry. Our team verifies availability and shares your final quotation.',
  },
];

const FEATURED_VEHICLE_IDS = [
  'hatchback-swift',
  'sedan-dzire',
  'suv-scorpio',
  'muv-ertiga',
  'innova-crysta',
  'tempo-traveller',
];

export function HomePage() {
  const navigate = useNavigate();
  const { updateDraft, setInitialStep } = useTrip();

  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<TravelPackage | null>(null);
  const [destRegion, setDestRegion] = useState<'All' | 'Andhra Pradesh' | 'Nearby States'>('All');

  const featuredVehicles = FEATURED_VEHICLE_IDS.map((id) =>
    VEHICLES.find((v) => v.id === id)
  ).filter((v): v is Vehicle => Boolean(v));

  const visibleDestinations =
    destRegion === 'All'
      ? DESTINATIONS.slice(0, 8)
      : DESTINATIONS.filter((d) => d.regionGroup === destRegion);

  const handleBookVehicle = (vehicle: Vehicle) => {
    updateDraft({
      selectedVehicleId: vehicle.id,
      packageName: undefined,
    });
    setInitialStep(1);
    setSelectedVehicle(null);
    navigate('/book');
  };

  const handleEnquirePackage = (pkg: TravelPackage) => {
    updateDraft({
      tripType: pkg.daysCount > 1 ? 'multi_day' : 'round_trip',
      pickupLocation: pkg.startingLocation.split('/')[0].trim(),
      destination: pkg.name,
      days: pkg.daysCount,
      selectedVehicleId: pkg.suggestedVehicleIds[0] ?? 'sedan-dzire',
      packageName: pkg.name,
    });
    setInitialStep(1);
    setSelectedPackage(null);
    navigate('/book');
  };

  const homeSchema = {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    name: siteConfig.brandName,
    description: siteConfig.footerDescription,
    areaServed: ['Vijayawada', 'Andhra Pradesh', 'Telangana'],
    ...(siteConfig.siteUrl ? { url: siteConfig.siteUrl } : {}),
    ...(siteConfig.phoneNumber ? { telephone: siteConfig.phoneNumber } : {}),
    ...(siteConfig.address
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: siteConfig.address,
            addressLocality: siteConfig.city,
            addressRegion: siteConfig.state,
            addressCountry: 'IN',
          },
        }
      : {}),
  };

  return (
    <>
      <SEOHead
        title={`${siteConfig.brandName} | Car Rentals, Cab Services & Tour Packages`}
        description="Car rentals, local cabs, and temple tours from Vijayawada. Kanaka Durga, Undavalli, Mangalagiri, Tirupati, Srisailam, and outstation trips with Sanhita Car Travels."
        path="/"
        structuredData={homeSchema}
      />

      {/* SECTION 1: Hero */}
      <section className="relative overflow-hidden bg-[#102A43]">
        <img
          src="/images/hero-highway.jpg"
          alt="Modern white SUV travelling along a scenic green highway in Andhra Pradesh"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(95deg, rgba(16,42,67,0.92) 0%, rgba(16,42,67,0.78) 46%, rgba(16,42,67,0.28) 100%)',
          }}
        />
        <div className="container-page relative z-10 pb-28 pt-16 sm:pb-32 sm:pt-24 lg:pb-40 lg:pt-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-100 backdrop-blur-xs">
              <MapPin className="h-3.5 w-3.5 text-[#F28C28]" />
              Vijayawada • Krishna River • Andhra Pradesh • Telangana
            </span>

            <h1 className="mt-5 text-[34px] font-bold leading-[1.15] text-white sm:text-[46px] lg:text-[56px]">
              {siteConfig.heroHeadline}
            </h1>

            <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-slate-200 sm:text-[17px]">
              {siteConfig.heroSubtext}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/book"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-[#F28C28] px-6 py-3 text-[15px] font-semibold text-white shadow-md transition hover:bg-[#DC7B19] active:scale-[0.99]"
              >
                Plan Your Trip
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/vehicles"
                className="inline-flex min-h-[48px] items-center justify-center rounded-[10px] border border-white/35 bg-white/10 px-6 py-3 text-[15px] font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
              >
                Explore Our Cars
              </Link>
              <WhatsAppButton
                message={buildGeneralWhatsAppMessage()}
                label="WhatsApp"
                variant="solid"
                className="min-h-[48px] px-5"
              />
            </div>

            {/* 3 Trust-Oriented Highlights */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-medium text-slate-100">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#F28C28]" /> Comfortable Vehicles
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#F28C28]" /> Flexible Travel Packages
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#F28C28]" /> Easy Direct Booking
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Quick Booking Widget */}
      <BookingWidget />

      {/* SECTION 3: Why Choose */}
      <section className="section-pad">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1769AA]">
              Why Travel With Us
            </span>
            <h2 className="mt-2 text-[26px] font-bold text-[#102A43] sm:text-[34px] lg:text-[38px]">
              Why Choose {siteConfig.brandName}?
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[#64748B]">
              {siteConfig.tagline} From local pickups to family temple journeys, we keep booking
              clear, comfortable, and dependable.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card-elevated p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F2FA] text-[#1769AA]">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-[19px] font-bold text-[#102A43]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: Explore Our Fleet */}
      <section className="section-pad bg-white border-y border-[#E2E8F0]">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1769AA]">
                Our Fleet Categories
              </span>
              <h2 className="mt-2 text-[26px] font-bold text-[#102A43] sm:text-[34px] lg:text-[38px]">
                Explore Our Fleet
              </h2>
              <p className="mt-2.5 text-[15.5px] text-[#64748B]">
                Representative vehicle models across every travel budget—from quick city hatchbacks
                to spacious Tempo Travellers. Model availability is confirmed on enquiry.
              </p>
            </div>
            <Link
              to="/vehicles"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[10px] border border-[#1769AA] px-5 py-2.5 text-sm font-semibold text-[#1769AA] transition hover:bg-[#1769AA] hover:text-white"
            >
              View All Vehicles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onViewDetails={setSelectedVehicle}
                onBook={handleBookVehicle}
              />
            ))}
          </div>

          <p className="mt-6 text-xs leading-relaxed text-[#64748B]">
            {siteConfig.pricingDisclaimer}
          </p>
        </div>
      </section>

      {/* SECTION 5: Popular Travel Destinations */}
      <section className="section-pad">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1769AA]">
                Where We Drive
              </span>
              <h2 className="mt-2 text-[26px] font-bold text-[#102A43] sm:text-[34px] lg:text-[38px]">
                Popular Travel Destinations
              </h2>
              <p className="mt-2.5 text-[15.5px] text-[#64748B]">
                Vijayawada temples, the Krishna riverfront, nearby forts and caves, and pilgrimage
                towns across Andhra Pradesh.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter destinations">
              {(['All', 'Andhra Pradesh', 'Nearby States'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={destRegion === tab}
                  onClick={() => setDestRegion(tab)}
                  className={`min-h-[40px] rounded-[10px] px-4 text-sm font-semibold transition cursor-pointer ${
                    destRegion === tab
                      ? 'bg-[#102A43] text-white'
                      : 'border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#1769AA] hover:text-[#1769AA]'
                  }`}
                >
                  {tab === 'All' ? 'Featured' : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {visibleDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest} />
            ))}
          </div>

          {destRegion === 'All' && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setDestRegion('Andhra Pradesh')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#E2E8F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#102A43] transition hover:border-[#1769AA] hover:text-[#1769AA] cursor-pointer"
              >
                Explore All {DESTINATIONS.length} Destinations <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 6: Featured Travel Packages */}
      <section className="section-pad bg-white border-y border-[#E2E8F0]">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1769AA]">
                Curated Itineraries
              </span>
              <h2 className="mt-2 text-[26px] font-bold text-[#102A43] sm:text-[34px] lg:text-[38px]">
                Featured Travel Packages
              </h2>
              <p className="mt-2.5 text-[15.5px] text-[#64748B]">
                Private-car packages from Vijayawada for temples, city sightseeing, coastal days, and
                family holidays. Every itinerary can be customized to your schedule.
              </p>
            </div>
            <Link
              to="/packages"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-[10px] border border-[#1769AA] px-5 py-2.5 text-sm font-semibold text-[#1769AA] transition hover:bg-[#1769AA] hover:text-white"
            >
              View All Packages <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PACKAGES.slice(0, 6).map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onViewDetails={setSelectedPackage}
                onEnquire={handleEnquirePackage}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: How Booking Works */}
      <section className="section-pad">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1769AA]">
              Simple Enquiry Process
            </span>
            <h2 className="mt-2 text-[26px] font-bold text-[#102A43] sm:text-[34px] lg:text-[38px]">
              How Booking Works
            </h2>
            <p className="mt-2.5 text-[15.5px] text-[#64748B]">
              No confusing checkouts or online payment barriers. Requests are handled as direct
              enquiries so we can confirm final availability and pricing transparently.
            </p>
          </div>

          <div className="mt-11 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map(({ step, icon: Icon, title, text }) => (
              <div key={step} className="relative rounded-2xl border border-[#E2E8F0] bg-white p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F2FA] text-[#1769AA]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-[var(--font-heading)] text-2xl font-bold text-[#E2E8F0]">
                    {step}
                  </span>
                </div>
                <h3 className="mt-4 text-[18px] font-bold text-[#102A43]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Customer Trust Section (no fake reviews) */}
      <section className="section-pad bg-white border-t border-[#E2E8F0]">
        <div className="container-page">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1769AA]">
                Honest Service Promise
              </span>
              <h2 className="mt-2 text-[26px] font-bold text-[#102A43] sm:text-[34px] lg:text-[38px]">
                Built for Comfortable Family &amp; Group Journeys
              </h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#475569]">
                Whether you are planning a quiet morning darshan at Kanaka Durga with parents or a
                multi-day drive to Tirupati or Srisailam, we focus on straightforward communication
                and clean, dependable road transport.
              </p>

              <ul className="mt-6 space-y-3.5 text-[15px] text-[#172B4D]">
                {[
                  { icon: Headphones, text: 'Direct customer assistance before and during your trip' },
                  { icon: ReceiptIndianRupee, text: 'Transparent estimated pricing with clear extra-charge notes' },
                  { icon: CarFront, text: 'Vehicle choices suited for solo travellers to 17-member groups' },
                  { icon: ShieldCheck, text: 'Customizable itineraries without rushed stopovers' },
                  { icon: Users, text: 'Comfortable options tailored for elders, children & families' },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#15803D]/10 text-[#15803D]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-md bg-slate-100 aspect-[4/3]">
                <img
                  src="/images/about-interior.jpg"
                  alt="Spacious comfortable car interior suitable for family road trips"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] p-4 sm:mx-4 sm:-mt-10 sm:relative sm:z-10 sm:bg-white sm:shadow-lg">
                <div className="text-xs font-bold uppercase tracking-wide text-[#1769AA]">
                  Service Coverage
                </div>
                <p className="mt-1 text-sm font-medium text-[#102A43]">
                  Vijayawada • Andhra Pradesh • Telangana • South India on request
                </p>
              </div>
            </div>
          </div>

          {/* Only render verified testimonials if added in siteConfig */}
          {siteConfig.testimonials.length > 0 && (
            <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
              {siteConfig.testimonials.map((t) => (
                <blockquote key={t.id} className="card-elevated p-6">
                  <p className="text-sm leading-relaxed text-[#475569]">“{t.quote}”</p>
                  <footer className="mt-4 text-xs font-semibold text-[#102A43]">
                    {t.customerName} — {t.city} ({t.tripType})
                  </footer>
                </blockquote>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 9: Final CTA */}
      <section className="relative overflow-hidden bg-[#102A43] py-16 lg:py-20">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#1769AA]/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#F28C28]/15 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-page relative z-10 text-center">
          <h2 className="text-[28px] font-bold text-white sm:text-[38px]">
            Planning Your Next Journey?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15.5px] leading-relaxed text-slate-200 sm:text-[17px]">
            Tell us where you want to go. We&apos;ll help you find the right vehicle and travel plan.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/book"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] bg-[#F28C28] px-7 py-3 text-[15px] font-semibold text-white transition hover:bg-[#DC7B19]"
            >
              Plan Your Trip <ArrowRight className="h-4 w-4" />
            </Link>
            <WhatsAppButton
              message={buildGeneralWhatsAppMessage()}
              label="Contact Us on WhatsApp"
              variant="solid"
              className="min-h-[48px] px-7"
            />
          </div>
        </div>
      </section>

      <VehicleDetailsModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onBook={handleBookVehicle}
      />

      <PackageDetailModal
        pkg={selectedPackage}
        onClose={() => setSelectedPackage(null)}
        onEnquire={handleEnquirePackage}
      />
    </>
  );
}
