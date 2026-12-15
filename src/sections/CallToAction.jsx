import React from 'react';
import { ArrowRight } from 'lucide-react';
import Container from '../components/Container';
import Button from '../components/Button';

export default function CallToAction() {
  return (
    <section
      aria-label="Aurevia Retreats closing invitation"
      className="relative w-full min-h-[440px] lg:h-[520px] flex items-center bg-[#102923] overflow-hidden"
    >
      <img
        src="/images/cta-resort.webp"
        alt="Aurevia Retreats infinity pool overlooking a tranquil mountain valley bathed in golden hour sunlight"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-[#102923]/88 via-[#102923]/65 to-[#102923]/45"
        aria-hidden="true"
      />

      <Container className="relative z-10 py-16 sm:py-20">
        <div data-aos="fade-up" className="max-w-2xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
            <span className="eyebrow-label text-[#C5A46D]">YOUR ESCAPE AWAITS</span>
          </div>

          <h2 className="heading-section text-[#F9F7F2]">
            Some places are meant
            <br />
            to be remembered.
          </h2>

          <p className="mt-5 text-[0.9375rem] sm:text-[1.0625rem] leading-[1.75] text-[#F9F7F2]/85 max-w-xl">
            Discover a world of refined comfort, meaningful experiences and moments that stay with
            you long after the journey ends.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
            <Button href="#accommodation" variant="primary-light" icon={ArrowRight}>
              Explore Your Stay
            </Button>
            <Button href="#contact" variant="secondary-light">
              Discover Aurevia
            </Button>
          </div>

          <p className="mt-7 font-editorial italic text-[1.05rem] text-[#C5A46D]">
            An imagined destination. An extraordinary experience.
          </p>
        </div>
      </Container>
    </section>
  );
}
