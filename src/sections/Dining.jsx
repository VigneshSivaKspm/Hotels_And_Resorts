import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import ResponsiveImage from '../components/ResponsiveImage';
import Button from '../components/Button';
import { DINING_VENUES, CULINARY_HIGHLIGHTS } from '../data/dining';

export default function Dining() {
  const featuredVenue = DINING_VENUES.find((v) => v.featured) || DINING_VENUES[0];
  const supportingVenues = DINING_VENUES.filter((v) => v.id !== featuredVenue.id);

  return (
    <section
      id="dining"
      aria-labelledby="dining-heading"
      className="bg-[#F7F3EB] py-16 sm:py-24 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="A TASTE OF AUREVIA"
              title={'Extraordinary flavours.\nUnforgettable tables.'}
              description="Discover the joy of dining through locally inspired ingredients, contemporary culinary creativity and beautifully considered settings."
            />
          </div>
          <div data-aos="fade-up" className="lg:col-span-4 lg:text-right">
            <Button href="#stay-preview" variant="secondary" icon={ArrowRight}>
              Explore Your Dining Experience
            </Button>
          </div>
        </div>

        {/* Dominant Featured Dining Venue */}
        <article className="group mb-12 sm:mb-16 bg-[#F9F7F2] border border-[#D9D2C5] rounded-[4px] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div data-aos="fade-right" className="lg:col-span-7">
              <ResponsiveImage
                src={featuredVenue.image}
                alt={featuredVenue.alt}
                aspectClass="aspect-[4/3] lg:aspect-[16/11]"
                hoverZoom
              />
            </div>

            <div data-aos="fade-left" className="lg:col-span-5 p-7 sm:p-10 lg:p-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="eyebrow-label text-[#987443]">{featuredVenue.number}</span>
                <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
                <span className="eyebrow-label text-[#626B63]">{featuredVenue.subtitle}</span>
              </div>

              <h3 className="heading-secondary text-[#183D35]">{featuredVenue.name}</h3>

              <p className="mt-4 text-[0.9375rem] sm:text-[1rem] leading-[1.75] text-[#626B63]">
                {featuredVenue.description}
              </p>

              <div className="mt-7 pt-5 border-t border-[#D9D2C5] flex items-center gap-2.5 text-[0.875rem] text-[#252B27]">
                <Clock className="w-4 h-4 text-[#987443] shrink-0" aria-hidden="true" />
                <span>
                  <span className="text-[#626B63]">Illustrative hours: </span>
                  <strong className="font-medium">{featuredVenue.hours}</strong>
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* Supporting Dining Venues */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
          {supportingVenues.map((venue, idx) => (
            <article
              key={venue.id}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
              className="group bg-[#F9F7F2] border border-[#D9D2C5] rounded-[4px] overflow-hidden flex flex-col"
            >
              <ResponsiveImage
                src={venue.image}
                alt={venue.alt}
                aspectClass="aspect-[4/3]"
                hoverZoom
              />
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="eyebrow-label text-[#987443]">{venue.number}</span>
                    <span className="h-px w-6 bg-[#C5A46D]" aria-hidden="true" />
                    <span className="eyebrow-label text-[#626B63]">{venue.subtitle}</span>
                  </div>
                  <h3 className="heading-card text-[#183D35]">{venue.name}</h3>
                  <p className="mt-3 text-[0.9375rem] leading-[1.7] text-[#626B63]">
                    {venue.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#D9D2C5] flex items-center gap-2 text-[0.8125rem] text-[#252B27]">
                  <Clock className="w-4 h-4 text-[#987443] shrink-0" aria-hidden="true" />
                  <span>
                    <span className="text-[#626B63]">Illustrative hours: </span>
                    <span className="font-medium">{venue.hours}</span>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Signature Culinary Highlights Strip */}
        <div
          data-aos="fade-up"
          className="mt-12 sm:mt-16 pt-8 border-t border-[#D9D2C5] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <p className="eyebrow-label text-[#987443] shrink-0">Signature Culinary Highlights</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2.5 text-[0.875rem] text-[#252B27]">
            {CULINARY_HIGHLIGHTS.map((highlight) => (
              <li key={highlight} className="inline-flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C5A46D]" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
