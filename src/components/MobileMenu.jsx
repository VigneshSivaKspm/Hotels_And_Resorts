import React, { useEffect, useRef } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';
import { NAV_LINKS } from '../data/navigation';
import { BRAND } from '../data/brand';

export default function MobileMenu({ isOpen, onClose, activeSection }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 bg-[#102923] text-[#F9F7F2] flex flex-col justify-between overflow-y-auto px-6 py-6 sm:px-10 sm:py-8"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-[#F9F7F2]/15 pb-5">
        <a href="#home" onClick={onClose} aria-label="Aurevia Retreats Home">
          <Logo variant="light" />
        </a>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="w-11 h-11 flex items-center justify-center border border-[#F9F7F2]/25 rounded-[4px] text-[#F9F7F2] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Editorial Menu Links */}
      <nav aria-label="Mobile sections" className="my-auto py-8">
        <p className="eyebrow-label text-[#C5A46D] mb-6">Explore Aurevia</p>
        <ul className="space-y-2">
          {NAV_LINKS.map((link, idx) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={onClose}
                  className={`flex items-baseline justify-between py-2.5 border-b border-[#F9F7F2]/10 font-editorial text-[2rem] sm:text-[2.5rem] leading-tight transition-colors ${
                    isActive
                      ? 'text-[#C5A46D]'
                      : 'text-[#F9F7F2] hover:text-[#C5A46D]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-ui text-xs tracking-[0.2em] text-[#C5A46D]/75">
                    0{idx + 1}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-8">
          <a
            href="#accommodation"
            onClick={onClose}
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#C5A46D] text-[#102923] font-ui text-[0.875rem] font-semibold tracking-[0.06em] rounded-[4px] px-6 py-3 hover:bg-[#d4b682] transition-colors"
          >
            <span>Explore Your Stay</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </nav>

      {/* Bottom Notice */}
      <div className="pt-5 border-t border-[#F9F7F2]/15 flex flex-col gap-1.5 text-xs text-[#F9F7F2]/65">
        <p className="text-[#C5A46D] tracking-[0.08em] uppercase font-medium">
          {BRAND.conceptNotice}
        </p>
        <p>{BRAND.utilityLocation}</p>
      </div>
    </div>
  );
}
