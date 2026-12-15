import React from 'react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import Button from '../components/Button';
import Container from '../components/Container';

export default function Hero() {
  return (
    <section
      id="home"
      aria-label="Aurevia Retreats Hero"
      className="relative w-full min-h-[590px] sm:min-h-[650px] h-[82svh] sm:h-[90vh] max-h-[960px] flex items-end sm:items-center bg-[#102923] overflow-hidden"
    >
      {/* Full-bleed Architectural Photography (high priority, eager) */}
      <img
        src="/images/hero-resort.webp"
        alt="Aurevia Retreats luxury hill resort featuring contemporary stone-and-timber architecture and an infinity pool overlooking misty forest hills"
        loading="eager"
        fetchPriority="high"
        decoding="sync"
        className="absolute inset-0 w-full h-full object-cover object-center animate-hero-image"
      />

      {/* Restrained Directional Dark Overlays for Editorial Legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#102923]/88 via-[#102923]/52 to-[#102923]/18"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#102923]/80 via-transparent to-[#102923]/45"
        aria-hidden="true"
      />

      {/* Primary Hero Content */}
      <Container wide className="relative z-10 pt-24 pb-24 sm:pt-28 sm:pb-28">
        <div className="max-w-2xl flex items-stretch gap-5 sm:gap-7">
          {/* Thin Champagne-Gold Vertical Line */}
          <div
            className="hidden sm:block w-px bg-gradient-to-b from-[#C5A46D] via-[#C5A46D]/60 to-transparent shrink-0 my-1"
            aria-hidden="true"
          />

          <div>
            <p className="eyebrow-label text-[#C5A46D] mb-4 sm:mb-5 animate-hero-eyebrow">
              A SANCTUARY BEYOND THE ORDINARY
            </p>

            <h1 className="heading-hero text-[#F9F7F2] animate-hero-title">
              Discover the Art
              <br />
              of Escape.
            </h1>

            <p className="mt-5 sm:mt-6 max-w-xl text-[0.9375rem] sm:text-[1.0625rem] leading-[1.75] text-[#F9F7F2]/88 animate-hero-copy">
              Retreat into a world where breathtaking landscapes, refined living and thoughtful
              hospitality come together. Experience the extraordinary, at your own pace.
            </p>

            <div className="mt-8 sm:mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4 animate-hero-cta">
              <Button href="#accommodation" variant="primary-light" icon={ArrowRight}>
                Explore Your Stay
              </Button>
              <Button href="#our-story" variant="secondary-light">
                Discover Aurevia
              </Button>
            </div>

            <p className="mt-7 text-[0.75rem] sm:text-[0.8125rem] tracking-[0.12em] uppercase text-[#F9F7F2]/70 animate-hero-cta">
              Luxury Living · Nature-Inspired Experiences · Thoughtful Hospitality
            </p>
          </div>
        </div>
      </Container>

      {/* Editorial Image Caption & Scroll Indicator (Desktop) */}
      <div className="hidden lg:flex absolute right-16 xl:right-20 bottom-20 z-10 items-end gap-8 text-[#F9F7F2]/75">
        <div className="text-right">
          <p className="eyebrow-label text-[#C5A46D] text-[0.625rem]">Architectural Study</p>
          <p className="font-editorial italic text-[0.95rem] text-[#F9F7F2]/85 mt-0.5">
            Hillside Infinity Pavilion — South India Concept
          </p>
        </div>
        <a
          href="#stay-preview"
          aria-label="Scroll to explore resort"
          className="flex flex-col items-center gap-2 text-[#F9F7F2]/80 hover:text-[#C5A46D] transition-colors"
        >
          <span className="h-10 w-px bg-[#C5A46D]/60" aria-hidden="true" />
          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
