import React, { useState } from 'react';

export default function ResponsiveImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  objectPosition = 'object-center',
  priority = false,
  hoverZoom = false,
  className = '',
  imgClassName = '',
  children,
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#EDE5D8] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding={priority ? 'sync' : 'async'}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${objectPosition} ${
            hoverZoom
              ? 'transition-transform duration-700 ease-out group-hover:scale-[1.04]'
              : ''
          } ${imgClassName}`}
        />
      ) : (
        <div
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#183D35]/10 border border-[#D9D2C5]"
          role="img"
          aria-label={alt}
        >
          <span className="eyebrow-label text-[#987443] mb-2">Aurevia Retreats</span>
          <span className="font-editorial text-lg text-[#252B27] max-w-xs">{alt}</span>
        </div>
      )}
      {children}
    </div>
  );
}
