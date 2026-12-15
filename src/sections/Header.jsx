import React, { useState } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';
import Logo from '../components/Logo';
import MobileMenu from '../components/MobileMenu';
import { NAV_LINKS } from '../data/navigation';
import { useScrollPosition } from '../hooks/useScrollPosition';

export default function Header({ activeSection = 'home' }) {
  const { isScrolled } = useScrollPosition(40);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className={`left-0 right-0 z-40 transition-all duration-400 ${
          isScrolled
            ? 'fixed top-0 bg-[#F7F3EB]/95 backdrop-blur-md text-[#183D35] border-b border-[#D9D2C5] shadow-[0_4px_24px_rgba(16,41,35,0.06)]'
            : 'fixed top-9 bg-gradient-to-b from-[#102923]/75 via-[#102923]/40 to-transparent text-[#F9F7F2]'
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16 xl:px-20 h-20 flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <a
            href="#home"
            aria-label="Aurevia Retreats — Home"
            className="shrink-0 focus-visible:outline-[#C5A46D]"
          >
            <Logo variant={isScrolled ? 'dark' : 'light'} />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2 font-ui text-[0.8125rem] xl:text-[0.875rem] tracking-[0.06em] font-medium transition-colors duration-200 ${
                    isScrolled
                      ? isActive
                        ? 'text-[#183D35]'
                        : 'text-[#252B27]/80 hover:text-[#183D35]'
                      : isActive
                        ? 'text-[#C5A46D]'
                        : 'text-[#F9F7F2]/90 hover:text-[#C5A46D]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#C5A46D] transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center shrink-0">
            <a
              href="#accommodation"
              className={`group inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-[4px] font-ui text-[0.8125rem] font-medium tracking-[0.06em] transition-all duration-300 ${
                isScrolled
                  ? 'bg-[#183D35] text-[#F9F7F2] hover:bg-[#102923]'
                  : 'bg-[#F9F7F2]/12 text-[#F9F7F2] border border-[#F9F7F2]/35 hover:bg-[#F9F7F2] hover:text-[#102923] hover:border-[#F9F7F2]'
              }`}
            >
              <span>Explore Your Stay</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className={`lg:hidden w-11 h-11 flex items-center justify-center rounded-[4px] border transition-colors cursor-pointer ${
              isScrolled
                ? 'border-[#D9D2C5] text-[#183D35] hover:bg-[#EDE5D8]'
                : 'border-[#F9F7F2]/30 text-[#F9F7F2] hover:bg-[#F9F7F2]/10'
            }`}
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
}
