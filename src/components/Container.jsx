import React from 'react';

export default function Container({ children, wide = false, className = '' }) {
  return (
    <div
      className={`mx-auto w-full ${
        wide ? 'max-w-[1440px]' : 'max-w-[1280px]'
      } px-5 sm:px-8 lg:px-16 xl:px-20 ${className}`}
    >
      {children}
    </div>
  );
}
