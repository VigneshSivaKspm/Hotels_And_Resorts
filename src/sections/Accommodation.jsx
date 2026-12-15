import React from 'react';
import {
  ArrowRight,
  Maximize2,
  UsersRound,
  Waves,
  Armchair,
  Sparkles,
  BedDouble,
  Trees,
  Sun,
  Mountain,
} from 'lucide-react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import ResponsiveImage from '../components/ResponsiveImage';
import Button from '../components/Button';
import { ACCOMMODATIONS } from '../data/accommodations';

const SPEC_ICON_MAP = {
  Maximize2,
  UsersRound,
  Waves,
  Armchair,
  Sparkles,
  BedDouble,
  Trees,
  Sun,
  Mountain,
};

function SpecList({ specs }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2.5 text-[0.8125rem] text-[#626B63]">
      {specs.map((spec) => {
        const Icon = SPEC_ICON_MAP[spec.icon] || Sparkles;
        return (
          <li key={spec.label} className="inline-flex items-center gap-1.5">
            <Icon className="w-3.5 h-3.5 text-[#987443] shrink-0 stroke-[1.6]" aria-hidden="true" />
            <span>{spec.label}</span>
          </li>
        );
      })}
    </ul>
  );
}

export default function Accommodation() {
  const featuredVilla = ACCOMMODATIONS.find((a) => a.layout === 'featured');
  const pairRooms = ACCOMMODATIONS.filter((a) => a.layout === 'pair');
  const familySuite = ACCOMMODATIONS.find((a) => a.layout === 'horizontal');

  return (
    <section
      id="accommodation"
      aria-labelledby="accommodation-heading"
      className="bg-[#EDE5D8] py-16 sm:py-24 lg:py-32 border-t border-[#D9D2C5]"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeading
            eyebrow="STAY BEAUTIFULLY"
            title="Your own world of comfort."
            description="From intimate rooms overlooking the gardens to private villas with expansive views, discover spaces designed for rest, connection and unforgettable moments."
          />
          <p className="text-[0.75rem] tracking-[0.08em] uppercase text-[#626B63] shrink-0">
            All tariffs shown are illustrative demo rates
          </p>
        </div>

        {/* 1. Large Editorial Feature — 03. Private Pool Villa */}
        {featuredVilla && (
          <article
            data-aos="fade-up"
            className="group bg-[#F9F7F2] border border-[#D9D2C5] hover:border-[#987443]/60 transition-colors duration-500 rounded-[4px] overflow-hidden mb-10 sm:mb-14"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7">
                <ResponsiveImage
                  src={featuredVilla.image}
                  alt={featuredVilla.alt}
                  aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[460px]"
                  hoverZoom
                />
              </div>

              <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="eyebrow-label text-[#987443]">
                      {featuredVilla.number} · {featuredVilla.category}
                    </span>
                    <span className="h-px flex-1 bg-[#D9D2C5]" aria-hidden="true" />
                  </div>

                  <h3 className="heading-secondary text-[#252B27]">{featuredVilla.title}</h3>

                  <p className="mt-4 text-[0.9375rem] sm:text-[1rem] leading-[1.75] text-[#626B63]">
                    {featuredVilla.description}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#D9D2C5]">
                    <SpecList specs={featuredVilla.specs} />
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#D9D2C5] flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow-label text-[#626B63] text-[0.625rem]">
                      {featuredVilla.tariffNote}
                    </p>
                    <p className="font-editorial text-[1.625rem] sm:text-[1.875rem] font-medium text-[#183D35] leading-tight mt-0.5">
                      {featuredVilla.tariff}
                    </p>
                  </div>

                  <Button href="#stay-preview" variant="text" icon={ArrowRight}>
                    Discover Stay
                  </Button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* 2. Refined Two-Column Grid — 01. Garden Deluxe & 02. Mountain View Suite */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 mb-10 sm:mb-14">
          {pairRooms.map((room, index) => (
            <article
              key={room.id}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              className="group bg-[#F9F7F2] border border-[#D9D2C5] hover:border-[#987443]/60 transition-colors duration-500 rounded-[4px] overflow-hidden flex flex-col"
            >
              <ResponsiveImage
                src={room.image}
                alt={room.alt}
                aspectClass="aspect-[4/3]"
                hoverZoom
              />

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="eyebrow-label text-[#987443]">
                      {room.number} · {room.category}
                    </span>
                  </div>

                  <h3 className="heading-card text-[#252B27]">{room.title}</h3>

                  <p className="mt-3 text-[0.9375rem] leading-[1.7] text-[#626B63]">
                    {room.description}
                  </p>

                  <div className="mt-5 pt-5 border-t border-[#D9D2C5]">
                    <SpecList specs={room.specs} />
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[#D9D2C5] flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow-label text-[#626B63] text-[0.625rem]">
                      {room.tariffNote}
                    </p>
                    <p className="font-editorial text-[1.5rem] font-medium text-[#183D35] leading-tight mt-0.5">
                      {room.tariff}
                    </p>
                  </div>

                  <Button href="#stay-preview" variant="text" icon={ArrowRight}>
                    Discover Stay
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 3. Wide Horizontal Image-and-Content Composition — 04. Family Retreat Suite */}
        {familySuite && (
          <article className="group bg-[#F9F7F2] border border-[#D9D2C5] hover:border-[#987443]/60 transition-colors duration-500 rounded-[4px] overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div
                data-aos="fade-right"
                className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between order-2 lg:order-1"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="eyebrow-label text-[#987443]">
                      {familySuite.number} · {familySuite.category}
                    </span>
                    <span className="h-px flex-1 bg-[#D9D2C5]" aria-hidden="true" />
                  </div>

                  <h3 className="heading-secondary text-[#252B27]">{familySuite.title}</h3>

                  <p className="mt-4 text-[0.9375rem] sm:text-[1rem] leading-[1.75] text-[#626B63]">
                    {familySuite.description}
                  </p>

                  <div className="mt-6 pt-6 border-t border-[#D9D2C5]">
                    <SpecList specs={familySuite.specs} />
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[#D9D2C5] flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="eyebrow-label text-[#626B63] text-[0.625rem]">
                      {familySuite.tariffNote}
                    </p>
                    <p className="font-editorial text-[1.625rem] sm:text-[1.875rem] font-medium text-[#183D35] leading-tight mt-0.5">
                      {familySuite.tariff}
                    </p>
                  </div>

                  <Button href="#stay-preview" variant="text" icon={ArrowRight}>
                    Discover Stay
                  </Button>
                </div>
              </div>

              <div data-aos="fade-left" className="lg:col-span-7 order-1 lg:order-2">
                <ResponsiveImage
                  src={familySuite.image}
                  alt={familySuite.alt}
                  aspectClass="aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[400px]"
                  hoverZoom
                />
              </div>
            </div>
          </article>
        )}
      </Container>
    </section>
  );
}
