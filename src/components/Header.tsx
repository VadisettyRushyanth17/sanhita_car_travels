import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { getSanitizedPhoneHref, siteConfig } from '../config/siteConfig';
import { WhatsAppButton } from './WhatsAppAction';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/vehicles', label: 'Vehicles & Pricing' },
  { to: '/packages', label: 'Tour Packages' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const phoneHref = getSanitizedPhoneHref();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md shadow-sm'
          : 'border-b border-[#E2E8F0]/80 bg-white'
      }`}
    >
      <div className="container-page flex h-[68px] lg:h-[76px] items-center justify-between gap-4">
        <Link
          to="/"
          className="shrink-0 rounded-lg focus-visible:outline-2"
          aria-label={`${siteConfig.brandName} Home`}
        >
          <span className="hidden sm:inline-flex">
            <BrandLogo />
          </span>
          <span className="inline-flex sm:hidden">
            <BrandLogo compact />
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-[14.5px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#E8F2FA] text-[#1769AA]'
                    : 'text-[#172B4D] hover:bg-[#F7F9FC] hover:text-[#102A43]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          {phoneHref && (
            <a
              href={phoneHref}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[#102A43] hover:bg-[#F7F9FC]"
            >
              <Phone className="h-4 w-4 text-[#1769AA]" />
              <span>{siteConfig.phoneNumber}</span>
            </a>
          )}
          <Link
            to="/book"
            className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#F28C28] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#DC7B19] active:scale-[0.99] whitespace-nowrap"
          >
            Book Your Ride
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            to="/book"
            className="inline-flex min-h-[40px] items-center justify-center rounded-[10px] bg-[#F28C28] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#DC7B19] whitespace-nowrap"
          >
            Book Your Ride
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[10px] border border-[#E2E8F0] text-[#102A43] hover:bg-[#F7F9FC]"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-[#E2E8F0] bg-white shadow-lg"
        >
          <nav aria-label="Mobile navigation" className="container-page flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-xl px-4 text-[15px] font-medium transition ${
                    isActive
                      ? 'bg-[#E8F2FA] text-[#1769AA]'
                      : 'text-[#172B4D] hover:bg-[#F7F9FC]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-[#E2E8F0] pt-4 sm:grid-cols-2">
              <Link
                to="/book"
                className="inline-flex min-h-[44px] items-center justify-center rounded-[10px] bg-[#F28C28] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#DC7B19]"
              >
                Plan Your Trip
              </Link>
              <WhatsAppButton
                message={buildGeneralWhatsAppMessage()}
                label="WhatsApp Us"
                variant="outline"
                className="w-full"
              />
            </div>

            {phoneHref && (
              <a
                href={phoneHref}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] bg-[#F7F9FC] px-4 py-2.5 text-sm font-semibold text-[#102A43]"
              >
                <Phone className="h-4 w-4 text-[#1769AA]" />
                {siteConfig.phoneNumber}
              </a>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
