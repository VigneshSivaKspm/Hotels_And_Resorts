import React from 'react';
import { Compass } from 'lucide-react';
import Container from '../components/Container';
import Logo from '../components/Logo';
import { BRAND } from '../data/brand';
import { FOOTER_DISCOVER_LINKS, FOOTER_EXPERIENCE_LINKS } from '../data/navigation';

function InstagramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YoutubeIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

const DEMO_SOCIALS = [
  { label: 'Instagram (Demo placeholder)', icon: InstagramIcon },
  { label: 'Facebook (Demo placeholder)', icon: FacebookIcon },
  { label: 'YouTube (Demo placeholder)', icon: YoutubeIcon },
  { label: 'Editorial Journal (Demo placeholder)', icon: Compass },
];

export default function Footer() {
  return (
    <footer className="bg-[#102923] text-[#F9F7F2] pt-16 pb-10 sm:pt-20 border-t border-[#C5A46D]/25">
      <Container wide>
        {/* Main 4-Column Editorial Footer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10 pb-14 border-b border-[#F9F7F2]/14">
          {/* Column 01 — Brand Identity */}
          <div className="lg:col-span-4 pr-0 lg:pr-8">
            <a href="#home" aria-label="Return to top — Aurevia Retreats">
              <Logo variant="light" />
            </a>
            <p className="mt-4 font-editorial italic text-[1.2rem] text-[#C5A46D]">
              {BRAND.tagline}
            </p>
            <p className="mt-3 text-[0.875rem] leading-[1.75] text-[#F9F7F2]/75 max-w-sm">
              {BRAND.footerDescription}
            </p>
          </div>

          {/* Column 02 — Discover */}
          <div className="lg:col-span-2">
            <p className="eyebrow-label text-[#C5A46D] mb-4">Discover</p>
            <ul className="space-y-2.5 text-[0.875rem]">
              {FOOTER_DISCOVER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#F9F7F2]/80 hover:text-[#C5A46D] transition-colors duration-200 inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 03 — Experiences */}
          <div className="lg:col-span-3">
            <p className="eyebrow-label text-[#C5A46D] mb-4">Experiences</p>
            <ul className="space-y-2.5 text-[0.875rem]">
              {FOOTER_EXPERIENCE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#F9F7F2]/80 hover:text-[#C5A46D] transition-colors duration-200 inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 04 — Contact & Social Presentation */}
          <div className="lg:col-span-3">
            <p className="eyebrow-label text-[#C5A46D] mb-4">Contact</p>
            <ul className="space-y-2.5 text-[0.875rem] text-[#F9F7F2]/80">
              <li>{BRAND.location.state} — illustrative location</li>
              <li>{BRAND.contact.phone}</li>
              <li>{BRAND.contact.email}</li>
              <li className="text-[#F9F7F2]/65">{BRAND.contact.shortHours}</li>
            </ul>

            <div className="mt-6">
              <p className="text-[0.6875rem] uppercase tracking-[0.14em] text-[#C5A46D]/90 mb-2.5">
                Social Placeholders (Demo Only)
              </p>
              <div className="flex items-center gap-2.5">
                {DEMO_SOCIALS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <span
                      key={item.label}
                      title={item.label}
                      aria-label={item.label}
                      className="w-10 h-10 rounded-[4px] border border-[#F9F7F2]/20 flex items-center justify-center text-[#F9F7F2]/75"
                    >
                      <Icon className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Demonstration Disclaimer */}
        <div className="py-6 border-b border-[#F9F7F2]/12">
          <p className="text-[0.75rem] leading-[1.7] text-[#F9F7F2]/65 max-w-5xl">
            {BRAND.disclaimer}
          </p>
        </div>

        {/* Compact Bottom Bar */}
        <div className="pt-6 flex flex-wrap items-center justify-center md:justify-between gap-x-5 gap-y-2 text-[0.75rem] text-[#F9F7F2]/75">
          <span>{BRAND.copyright}</span>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <span className="text-[#F9F7F2]/60">Privacy Policy — Demo Placeholder</span>
            <span className="text-[#F9F7F2]/30" aria-hidden="true">
              |
            </span>
            <span className="text-[#F9F7F2]/60">Terms &amp; Conditions — Demo Placeholder</span>
          </div>
        </div>

        {/* Mandatory Developer Credit */}
        <div className="mt-6 pt-5 border-t border-[#F9F7F2]/10 text-center">
          <p className="inline-block whitespace-nowrap text-[0.8125rem] sm:text-[0.875rem] leading-none text-[#F9F7F2]/75">
            {BRAND.developer.prefix}{' '}
            <a
              href={BRAND.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="legendary-one-gradient no-underline transition-opacity duration-300 hover:opacity-80"
            >
              {BRAND.developer.name}
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
