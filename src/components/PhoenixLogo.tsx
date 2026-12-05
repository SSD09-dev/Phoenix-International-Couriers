import React, { useState } from 'react';

interface PhoenixLogoProps {
  variant?: 'light' | 'dark';
  placement?: 'navbar' | 'footer';
  showTagline?: boolean;
}

export const PhoenixLogo: React.FC<PhoenixLogoProps> = ({
  variant = 'dark',
  placement = 'navbar',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const logoSrc =
    variant === 'dark'
      ? '/assets/phoenix-wordmark-footer.png?v=2'
      : '/assets/phoenix-wordmark-nav.png?v=2';

  const sizeClasses =
    placement === 'footer'
      ? 'h-12 sm:h-14 w-auto max-w-[225px] sm:max-w-[255px]'
      : 'h-9 sm:h-11 md:h-[46px] w-auto max-w-[158px] sm:max-w-[205px]';

  return (
    <a
      href="#top"
      className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-md"
      aria-label="Phoenix International Couriers Home"
    >
      {!imgFailed ? (
        <img
          src={logoSrc}
          alt="Phoenix International Couriers — Caring your parcels as you"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`${sizeClasses} object-contain shrink-0 block`}
        />
      ) : (
        <span
          className={`text-lg font-extrabold tracking-tight ${
            variant === 'dark' ? 'text-white' : 'text-[#0051A3]'
          }`}
        >
          PHOENIX INTERNATIONAL COURIERS
        </span>
      )}
    </a>
  );
};
