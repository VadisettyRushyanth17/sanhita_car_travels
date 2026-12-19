import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CarFront,
  CheckCircle2,
  Compass,
  Headphones,
  MapPin,
  Plane,
  ReceiptIndianRupee,
  Users,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SEOHead } from '../components/SEOHead';
import { WhatsAppButton } from '../components/WhatsAppAction';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';

const SERVICES = [
  {
    icon: CarFront,
    title: 'Local Cab Services',
    desc: 'Hourly and full-day cab rentals for city travel, errands, meetings, and local sightseeing.',
  },
  {
    icon: Plane,
    title: 'Airport & Railway Transfers',
    desc: 'Pickup and drop for Vijayawada Airport, Vijayawada Junction, and Pandit Nehru Bus Station.',
  },
  {
    icon: Compass,
    title: 'Outstation Trips',
    desc: 'One-way, round-trip, and multi-day highway journeys from Vijayawada across Andhra Pradesh and Telangana.',
  },
  {
    icon: Users,
    title: 'Temple & Family Tours',
    desc: 'Private vehicles for Kanaka Durga, Mangalagiri, Annavaram, Tirupati, Srisailam, and custom family routes.',
  },
];

export function AboutPage() {
  return (
    <>
      <SEOHead
        title={`About Us | ${siteConfig.brandName}`}
        description="Learn how Sanhita Car Travels supports comfortable local cab rides, temple tours, family holidays, and outstation road travel across Andhra Pradesh and nearby states."
        path="/about"
      />

      {/* Header */}
      <section className="bg-[#102A43] py-12 text-white lg:py-16">
        <div className="container-page">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#F28C28]">
            About {siteConfig.brandName}
          </span>
          <h1 className="mt-2 max-w-2xl text-[30px] font-bold text-white sm:text-[42px]">
            Making Every Journey Comfortable and Convenient.
          </h1>
          <p className="mt-3 max-w-2xl text-[15.5px] leading-relaxed text-slate-200">
            {siteConfig.tagline}
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="section-pad">
        <div className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-[26px] font-bold text-[#102A43] sm:text-[34px]">Who We Are</h2>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#475569]">
              At {siteConfig.brandName}, we aim to make travelling easier by helping customers find
              suitable vehicles for local journeys, family trips, temple visits, and outstation
              travel. Whether you are exploring the beauty of Andhra Pradesh or planning a journey
              to nearby destinations, we help you plan your ride with convenient vehicle choices and
              personalized assistance.
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#475569]">
              We believe booking a car for a family trip, airport drop, or pilgrimage should feel
              straightforward. Share where you need to go, review realistic indicative pricing, and
              speak directly with our team to finalize every detail.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-md aspect-[4/3] bg-slate-100">
            <img
              src="/images/about-interior.jpg"
              alt="Clean spacious car interior ready for family and outstation travel"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="section-pad bg-white border-y border-[#E2E8F0]">
        <div className="container-page">
          <div className="max-w-2xl">
            <h2 className="text-[26px] font-bold text-[#102A43] sm:text-[34px]">
              What We Offer
            </h2>
            <p className="mt-2 text-[15.5px] text-[#64748B]">
              Practical road transport services tailored around families, pilgrims, tourists,
              business travellers, and groups.
            </p>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-[#E2E8F0] bg-[#F7F9FC] p-6">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#1769AA] border border-[#E2E8F0]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-[18px] font-bold text-[#102A43]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Service & Service Regions */}
      <section className="section-pad">
        <div className="container-page grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="card-elevated p-6 sm:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F2FA] text-[#1769AA]">
              <Headphones className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-2xl font-bold text-[#102A43]">
              Our Approach to Customer Service
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569]">
              {[
                'Direct conversation with the team—no automated booking confusion.',
                'Upfront indicative rates so you can plan your family budget early.',
                'Honest clarification of tolls, parking, permits, and driver allowance.',
                'Flexible pacing tailored for senior family members and children.',
                'No pressure or forced online payment before confirming availability.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-elevated p-6 sm:p-8">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F28C28]/15 text-[#F28C28]">
              <MapPin className="h-5 w-5" />
            </span>
            <h2 className="mt-4 text-2xl font-bold text-[#102A43]">Service Regions</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Based around Andhra Pradesh, we coordinate rides for both local residents and visiting
              tourists travelling to:
            </p>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {siteConfig.serviceRegions.map((region) => (
                <div
                  key={region}
                  className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F7F9FC] px-3.5 py-2.5 text-sm font-medium text-[#102A43]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#1769AA] shrink-0" />
                  <span>{region}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-start gap-2.5 text-xs text-[#64748B]">
              <ReceiptIndianRupee className="mt-0.5 h-4 w-4 shrink-0 text-[#1769AA]" />
              <span>{siteConfig.pricingDisclaimer}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#102A43] py-14 text-center text-white">
        <div className="container-page">
          <h2 className="text-[26px] font-bold text-white sm:text-[34px]">
            Ready to Plan Your Journey?
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-slate-200 sm:text-base">
            Explore suitable vehicles or share your itinerary to receive a clear quotation.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/book"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[10px] bg-[#F28C28] px-6 text-sm font-semibold text-white hover:bg-[#DC7B19]"
            >
              Plan Your Journey <ArrowRight className="h-4 w-4" />
            </Link>
            <WhatsAppButton
              message={buildGeneralWhatsAppMessage()}
              label="Chat on WhatsApp"
              variant="solid"
            />
          </div>
        </div>
      </section>
    </>
  );
}
