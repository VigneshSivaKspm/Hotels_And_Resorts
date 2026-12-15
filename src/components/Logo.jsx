import React from 'react';

export const LOGO_URL = 'https://www.legendaryone.in/logo.png';

export function BrandMonogram({ className = 'w-9 h-9' }) {
  return (
    <img
      src={LOGO_URL}
      alt=""
      aria-hidden="true"
      width="1938"
      height="1938"
      decoding="async"
      className={`${className} object-contain`}
    />
  );
}

export default function Logo({
  variant = 'dark',
  layout = 'horizontal',
  showWordmark = true,
  className = '',
}) {
  const isLight = variant === 'light';
  const wordColor = isLight ? 'text-[#F9F7F2]' : 'text-[#183D35]';
  const subColor = isLight ? 'text-[#C5A46D]' : 'text-[#987443]';

  return (
    <span
      className={`inline-flex ${
        layout === 'vertical' ? 'flex-col items-center text-center gap-2' : 'items-center gap-3'
      } ${className}`}
    >
      <BrandMonogram
        className={layout === 'vertical' ? 'w-12 h-12 shrink-0' : 'w-10 h-10 sm:w-12 sm:h-12 shrink-0'}
      />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-editorial text-[1.25rem] sm:text-[1.425rem] font-semibold tracking-[0.26em] uppercase ${wordColor} transition-colors duration-300`}
          >
            LEO
          </span>
          <span
            className={`font-ui text-[0.5625rem] sm:text-[0.625rem] font-semibold tracking-[0.38em] uppercase mt-1 ${subColor} transition-colors duration-300`}
          >
            RESORTS
          </span>
        </span>
      )}
    </span>
  );
}
