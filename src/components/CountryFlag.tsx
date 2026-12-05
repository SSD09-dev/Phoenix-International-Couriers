import React from 'react';

interface CountryFlagProps {
  countryCode: string;
}

export const CountryFlag: React.FC<CountryFlagProps> = ({ countryCode }) => {
  switch (countryCode) {
    case 'US':
      return (
        <svg viewBox="0 0 36 24" className="w-8 h-5 rounded-xs border border-slate-200 shrink-0" aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          {[0, 4, 8, 12, 16, 20].map((y) => (
            <rect key={y} y={y} width="36" height="2" fill="#B22234" />
          ))}
          <rect width="16" height="14" fill="#3C3B6E" />
          <circle cx="4" cy="4" r="1" fill="#FFFFFF" />
          <circle cx="8" cy="4" r="1" fill="#FFFFFF" />
          <circle cx="12" cy="4" r="1" fill="#FFFFFF" />
          <circle cx="6" cy="7" r="1" fill="#FFFFFF" />
          <circle cx="10" cy="7" r="1" fill="#FFFFFF" />
          <circle cx="4" cy="10" r="1" fill="#FFFFFF" />
          <circle cx="8" cy="10" r="1" fill="#FFFFFF" />
          <circle cx="12" cy="10" r="1" fill="#FFFFFF" />
        </svg>
      );
    case 'CA':
      return (
        <svg viewBox="0 0 36 24" className="w-8 h-5 rounded-xs border border-slate-200 shrink-0" aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          <rect width="9" height="24" fill="#D80621" />
          <rect x="27" width="9" height="24" fill="#D80621" />
          <path
            d="M18 5L19.4 9.2L22.5 8.5L20.8 11.4L23.2 12.6L20 14L20.5 16.5L18.5 15.8V19H17.5V15.8L15.5 16.5L16 14L12.8 12.6L15.2 11.4L13.5 8.5L16.6 9.2L18 5Z"
            fill="#D80621"
          />
        </svg>
      );
    case 'GB':
      return (
        <svg viewBox="0 0 36 24" className="w-8 h-5 rounded-xs border border-slate-200 shrink-0" aria-hidden="true">
          <rect width="36" height="24" fill="#012169" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M0 0L36 24M36 0L0 24" stroke="#C8102E" strokeWidth="2" />
          <path d="M18 0V24M0 12H36" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M18 0V24M0 12H36" stroke="#C8102E" strokeWidth="3.5" />
        </svg>
      );
    case 'AU':
      return (
        <svg viewBox="0 0 36 24" className="w-8 h-5 rounded-xs border border-slate-200 shrink-0" aria-hidden="true">
          <rect width="36" height="24" fill="#00008B" />
          <rect width="16" height="12" fill="#012169" />
          <path d="M0 0L16 12M16 0L0 12" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M8 0V12M0 6H16" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M8 0V12M0 6H16" stroke="#C8102E" strokeWidth="1.6" />
          <circle cx="8" cy="18" r="2" fill="#FFFFFF" />
          <circle cx="27" cy="6" r="1.3" fill="#FFFFFF" />
          <circle cx="30" cy="12" r="1.3" fill="#FFFFFF" />
          <circle cx="25" cy="15" r="1.3" fill="#FFFFFF" />
          <circle cx="29" cy="19" r="1.1" fill="#FFFFFF" />
        </svg>
      );
    case 'EU':
      return (
        <svg viewBox="0 0 36 24" className="w-8 h-5 rounded-xs border border-slate-200 shrink-0" aria-hidden="true">
          <rect width="36" height="24" fill="#003399" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 18 + Math.cos(rad) * 7;
            const cy = 12 + Math.sin(rad) * 7;
            return <circle key={deg} cx={cx} cy={cy} r="1.05" fill="#FFCC00" />;
          })}
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 24" className="w-8 h-5 rounded-xs border border-slate-200 shrink-0" aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          <rect x="9" width="27" height="8" fill="#00732F" />
          <rect x="9" y="16" width="27" height="8" fill="#000000" />
          <rect width="9" height="24" fill="#FF0000" />
        </svg>
      );
  }
};
