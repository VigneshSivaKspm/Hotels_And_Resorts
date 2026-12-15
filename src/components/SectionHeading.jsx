import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
  aos = 'fade-up',
}) {
  const isDark = theme === 'dark';
  const isCentered = align === 'center';

  return (
    <div
      data-aos={aos}
      className={`${isCentered ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`flex items-center gap-3 mb-4 ${
            isCentered ? 'justify-center' : 'justify-start'
          }`}
        >
          <span className="h-px w-8 bg-[#C5A46D] shrink-0" aria-hidden="true" />
          <span
            className={`eyebrow-label ${
              isDark ? 'text-[#C5A46D]' : 'text-[#987443]'
            }`}
          >
            {eyebrow}
          </span>
          {isCentered && <span className="h-px w-8 bg-[#C5A46D] shrink-0" aria-hidden="true" />}
        </div>
      )}

      <h2
        className={`heading-section whitespace-pre-line ${
          isDark ? 'text-[#F9F7F2]' : 'text-[#252B27]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-5 text-[0.9375rem] sm:text-[1.0625rem] leading-[1.75] ${
            isDark ? 'text-[#F9F7F2]/80' : 'text-[#626B63]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
