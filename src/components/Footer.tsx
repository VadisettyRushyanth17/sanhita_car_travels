import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { getSanitizedPhoneHref, siteConfig } from '../config/siteConfig';
import { WhatsAppButton } from './WhatsAppAction';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';

type PolicyType = 'privacy' | 'terms' | null;

export function Footer() {
  const [policyModal, setPolicyModal] = useState<PolicyType>(null);
  const currentYear = new Date().getFullYear();
  const phoneHref = getSanitizedPhoneHref();
  const hasAnySocial = Object.values(siteConfig.socialLinks).some((v) => v.trim().length > 0);
  const hasAnyContactDetail = Boolean(
    siteConfig.phoneNumber || siteConfig.email || siteConfig.address || siteConfig.operatingHours
  );

  return (
    <footer className="bg-[#102A43] text-slate-200 pb-20 lg:pb-0">
      <div className="container-page py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="inline-flex">
              <BrandLogo inverted />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {siteConfig.footerDescription}
            </p>
            <div className="mt-5">
              <WhatsAppButton
                message={buildGeneralWhatsAppMessage()}
                label="Enquire on WhatsApp"
                variant="solid"
                className="w-full sm:w-auto"
              />
            </div>
            {hasAnySocial && (
              <div className="mt-5 flex items-center gap-3">
                {siteConfig.socialLinks.facebook && (
                  <a
                    href={siteConfig.socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10"
                  >
                    Facebook
                  </a>
                )}
                {siteConfig.socialLinks.instagram && (
                  <a
                    href={siteConfig.socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10"
                  >
                    Instagram
                  </a>
                )}
                {siteConfig.socialLinks.youtube && (
                  <a
                    href={siteConfig.socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10"
                  >
                    YouTube
                  </a>
                )}
                {siteConfig.socialLinks.x && (
                  <a
                    href={siteConfig.socialLinks.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10"
                  >
                    X
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li><Link to="/" className="hover:text-[#F28C28] transition">Home</Link></li>
              <li><Link to="/vehicles" className="hover:text-[#F28C28] transition">Vehicles &amp; Pricing</Link></li>
              <li><Link to="/packages" className="hover:text-[#F28C28] transition">Travel Packages</Link></li>
              <li><Link to="/book" className="hover:text-[#F28C28] transition">Plan Your Trip</Link></li>
              <li><Link to="/about" className="hover:text-[#F28C28] transition">About Us</Link></li>
              <li><Link to="/faq" className="hover:text-[#F28C28] transition">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-[#F28C28] transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Vehicle Categories & Destinations */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Popular Choices
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/vehicles?category=Sedan" className="hover:text-[#F28C28] transition">
                  Sedans (Dzire / Etios)
                </Link>
              </li>
              <li>
                <Link to="/vehicles?category=MUV+%2F+Family+Car" className="hover:text-[#F28C28] transition">
                  Family MUVs (Ertiga / Carens)
                </Link>
              </li>
              <li>
                <Link to="/vehicles?category=Innova+Crysta" className="hover:text-[#F28C28] transition">
                  Innova Crysta Tours
                </Link>
              </li>
              <li>
                <Link to="/vehicles?category=Tempo+Traveller" className="hover:text-[#F28C28] transition">
                  Tempo Traveller Groups
                </Link>
              </li>
              <li>
                <Link to="/packages?package=vijayawada-city-tour" className="hover:text-[#F28C28] transition">
                  Vijayawada City &amp; Temples
                </Link>
              </li>
              <li>
                <Link to="/packages?package=kanaka-durga-temple-tour" className="hover:text-[#F28C28] transition">
                  Kanaka Durga Temple
                </Link>
              </li>
              <li>
                <Link to="/packages?package=tirupati-temple-trip" className="hover:text-[#F28C28] transition">
                  Tirupati Temple Trip
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Service Area */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Service Region &amp; Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" />
                <span>
                  {siteConfig.address
                    ? siteConfig.address
                    : `${siteConfig.city}, ${siteConfig.state}, ${siteConfig.country}`}
                </span>
              </li>
              {phoneHref && (
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#F28C28]" />
                  <a href={phoneHref} className="hover:text-white transition">
                    {siteConfig.phoneNumber}
                    <span className="mt-0.5 block text-xs text-slate-400">Call or WhatsApp</span>
                  </a>
                </li>
              )}
              {siteConfig.email && (
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#F28C28]" />
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-white transition">
                    {siteConfig.email}
                  </a>
                </li>
              )}
              {siteConfig.operatingHours && (
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#F28C28]" />
                  <span>{siteConfig.operatingHours}</span>
                </li>
              )}
              {!hasAnyContactDetail && (
                <li className="text-xs leading-relaxed text-slate-400">
                  Serving Vijayawada, Andhra Pradesh, Telangana, and nearby South Indian destinations.
                  Use the enquiry form or WhatsApp to request a quotation.
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {currentYear} {siteConfig.brandName}. All rights reserved. Prices shown across
            the site are indicative estimates.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setPolicyModal('privacy')}
              className="hover:text-white transition cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal('terms')}
              className="hover:text-white transition cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      {policyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/70 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          onClick={() => setPolicyModal(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#E2E8F0] bg-white p-6 text-[#172B4D] shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
              <h3 id="policy-modal-title" className="text-lg font-bold text-[#102A43]">
                {policyModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="rounded-lg p-2 text-[#64748B] hover:bg-[#F7F9FC] hover:text-[#102A43]"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#475569]">
              {policyModal === 'privacy' ? (
                <>
                  <p>{siteConfig.policies.privacy}</p>
                  <p>
                    Trip details shared through our Trip Planner or Contact form are used strictly to
                    prepare quotations, confirm vehicle availability, and coordinate pickup logistics.
                  </p>
                  <p>
                    We do not collect online card payments or sensitive financial credentials through
                    this website.
                  </p>
                </>
              ) : (
                <>
                  <p>{siteConfig.pricingDisclaimer}</p>
                  <p>{siteConfig.chargeSettings.tollParkingNote}</p>
                  <p>{siteConfig.policies.cancellation}</p>
                  <p>{siteConfig.policies.payment}</p>
                </>
              )}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setPolicyModal(null)}
                className="min-h-[44px] rounded-[10px] bg-[#102A43] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1B3E60] cursor-pointer"
              >
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
