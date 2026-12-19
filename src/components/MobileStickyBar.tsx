import { Link, useLocation } from 'react-router-dom';
import { CalendarCheck } from 'lucide-react';
import { WhatsAppButton } from './WhatsAppAction';
import { buildGeneralWhatsAppMessage } from '../utils/whatsapp';

/**
 * Sticky mobile bottom bar for fast booking & WhatsApp conversion.
 * Hidden on desktop and on /book so it never overlaps the Trip Planner buttons.
 */
export function MobileStickyBar() {
  const { pathname } = useLocation();
  if (pathname === '/book') return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E2E8F0] bg-white/95 px-4 py-2.5 backdrop-blur-md shadow-[0_-4px_20px_rgba(16,42,67,0.08)] lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <WhatsAppButton
          message={buildGeneralWhatsAppMessage()}
          label="WhatsApp"
          variant="outline"
          className="w-full"
        />
        <Link
          to="/book"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[10px] bg-[#F28C28] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#DC7B19]"
        >
          <CalendarCheck className="h-4 w-4" />
          Book Ride
        </Link>
      </div>
    </div>
  );
}
