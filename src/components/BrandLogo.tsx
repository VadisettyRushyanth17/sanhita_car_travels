import { siteConfig } from '../config/siteConfig';

interface BrandLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

export function BrandLogo({ inverted = false, compact = false }: BrandLogoProps) {
  const mark = compact ? 40 : 46;

  return (
    <span className="relative inline-flex items-center select-none">
      <svg
        aria-hidden="true"
        viewBox="0 0 168 48"
        className={`pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 ${
          compact ? 'h-10 w-[132px]' : 'h-12 w-[158px]'
        }`}
      >
        <path
          d="M18 34c14-1 28-7 42-8 16-1 34 2 52 1 12-.6 24-4 36-3"
          fill="none"
          stroke={inverted ? '#F28C28' : '#1769AA'}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.35"
        />
        <g opacity={inverted ? 0.42 : 0.22}>
          <path
            d="M46 31.5l7.2-8.2c.7-.8 1.8-1.3 2.9-1.3h16.6c1.2 0 2.3.5 3 1.4l6.3 8.1H46z"
            fill={inverted ? '#FFFFFF' : '#102A43'}
          />
          <path
            d="M58.2 23.2l3.2-3.4c.5-.5 1.2-.8 1.9-.8h8.8c.8 0 1.5.3 2 .9l2.7 3.3H58.2z"
            fill={inverted ? '#1769AA' : '#1769AA'}
          />
          <path
            d="M42 31.5h48.2c1.2 0 2.2 1 2.2 2.2v1.6H40.2v-1.6c0-1.2.9-2.2 1.8-2.2z"
            fill={inverted ? '#E2E8F0' : '#102A43'}
          />
          <circle cx="56" cy="36.2" r="3.3" fill={inverted ? '#102A43' : '#F28C28'} />
          <circle cx="80.5" cy="36.2" r="3.3" fill={inverted ? '#102A43' : '#F28C28'} />
          <circle cx="56" cy="36.2" r="1.3" fill={inverted ? '#F28C28' : '#FFFFFF'} />
          <circle cx="80.5" cy="36.2" r="1.3" fill={inverted ? '#F28C28' : '#FFFFFF'} />
        </g>
      </svg>

      <svg
        width={mark}
        height={mark}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="relative z-10 shrink-0"
      >
        <rect width="64" height="64" rx="16" fill="#102A43" />
        <circle cx="46" cy="16" r="7" fill="#F28C28" />
        <path d="M0 40c10-8 18-6 28-10 8-3 14 2 24-2 6-2 10 1 12 3v33H0V40z" fill="#1769AA" />
        <path d="M0 48c12 2 18-4 30-3 10 1 16 5 34 2v17H0V48z" fill="#0B1F33" opacity="0.35" />
        <path
          d="M8 42h48"
          stroke="#F7F9FC"
          strokeWidth="1.4"
          strokeDasharray="4 3.2"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path
          d="M12 40.5l6.4-7.4c.8-.9 1.9-1.4 3.1-1.4h18.2c1.3 0 2.5.6 3.3 1.6L50 40.5"
          fill="#FFFFFF"
        />
        <path d="M10.5 40.5h43.2c1.1 0 2 .9 2 2V45H8.6v-2.5c0-1.1.8-2 1.9-2z" fill="#FFFFFF" />
        <path
          d="M24.2 32.8l3.4-3.6c.5-.5 1.2-.8 1.9-.8h9.4c.8 0 1.6.4 2.1 1l2.8 3.4H24.2z"
          fill="#1769AA"
        />
        <path d="M33 30.2h3.2" stroke="#F28C28" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="22" cy="45.2" r="4.1" fill="#102A43" />
        <circle cx="44.5" cy="45.2" r="4.1" fill="#102A43" />
        <circle cx="22" cy="45.2" r="1.7" fill="#F28C28" />
        <circle cx="44.5" cy="45.2" r="1.7" fill="#F28C28" />
        <path d="M14 41.6h4.2" stroke="#F28C28" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M47.2 41.6H51" stroke="#F28C28" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      <span className="relative z-10 ml-2.5 flex flex-col leading-tight">
        <span
          className={`font-[var(--font-heading)] font-bold tracking-tight ${
            compact ? 'text-[15px]' : 'text-[17px]'
          } ${inverted ? 'text-white' : 'text-[#102A43]'}`}
        >
          {siteConfig.shortBrandName}
          <span className="text-[#F28C28]">.</span>
        </span>
        <span
          className={`text-[10.5px] font-medium uppercase tracking-[0.14em] ${
            inverted ? 'text-slate-300' : 'text-[#64748B]'
          }`}
        >
          Car Travels
        </span>
      </span>
    </span>
  );
}
