import React from 'react';

export function BrandMonogram({ variant = 'dark', className = 'w-9 h-9' }) {
  const strokeMain = variant === 'light' ? '#F9F7F2' : '#183D35';
  const strokeGold = '#C5A46D';

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle architectural A-frame */}
      <path
        d="M24 7L9.5 40"
        stroke={strokeMain}
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 7L38.5 40"
        stroke={strokeMain}
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Delicate base footings */}
      <path d="M7.5 40H12.5" stroke={strokeMain} strokeWidth="1.4" strokeLinecap="round" />
      <path d="M35.5 40H40.5" stroke={strokeMain} strokeWidth="1.4" strokeLinecap="round" />
      {/* Inner sanctuary arch */}
      <path
        d="M16.2 40V29.5C16.2 25.192 19.692 21.7 24 21.7C28.308 21.7 31.8 25.192 31.8 29.5V40"
        stroke={strokeGold}
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Horizon crossbar and rising sun */}
      <path d="M14.2 31.5H33.8" stroke={strokeGold} strokeWidth="1.15" strokeLinecap="round" />
      <path
        d="M19.8 31.5C19.8 29.18 21.68 27.3 24 27.3C26.32 27.3 28.2 29.18 28.2 31.5"
        stroke={strokeGold}
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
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
        variant={variant}
        className={layout === 'vertical' ? 'w-11 h-11 shrink-0' : 'w-9 h-9 sm:w-10 sm:h-10 shrink-0'}
      />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-editorial text-[1.25rem] sm:text-[1.425rem] font-semibold tracking-[0.26em] uppercase ${wordColor} transition-colors duration-300`}
          >
            AUREVIA
          </span>
          <span
            className={`font-ui text-[0.5625rem] sm:text-[0.625rem] font-semibold tracking-[0.38em] uppercase mt-1 ${subColor} transition-colors duration-300`}
          >
            RETREATS
          </span>
        </span>
      )}
    </span>
  );
}
