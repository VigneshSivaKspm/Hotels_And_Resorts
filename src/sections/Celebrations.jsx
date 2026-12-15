import React from 'react';
import { ArrowRight } from 'lucide-react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import ResponsiveImage from '../components/ResponsiveImage';
import Button from '../components/Button';
import { CELEBRATION_CATEGORIES } from '../data/experiences';

export default function Celebrations() {
  return (
    <section
      id="celebrations"
      aria-labelledby="celebrations-heading"
      className="bg-[#183D35] text-[#F9F7F2] py-16 sm:py-24 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Large Celebration Photo + Supporting Corporate Photo */}
          <div data-aos="fade-right" className="lg:col-span-7 space-y-5">
            <ResponsiveImage
              src="/images/event-wedding.webp"
              alt="Elegant outdoor destination wedding setting framed by tropical greenery and floral stone arches at Aurevia Retreats"
              aspectClass="aspect-[16/9]"
              className="rounded-[4px] border border-[#F9F7F2]/15"
            />

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
              <div className="sm:col-span-7">
                <ResponsiveImage
                  src="/images/event-corporate.webp"
                  alt="Refined boutique resort corporate retreat meeting room with warm teak table and garden views"
                  aspectClass="aspect-[4/3]"
                  className="rounded-[4px] border border-[#F9F7F2]/15"
                />
              </div>
              <div className="sm:col-span-5 p-4 sm:p-5 border-l border-[#C5A46D]/45">
                <p className="eyebrow-label text-[#C5A46D] mb-2">Bespoke Gatherings</p>
                <p className="font-editorial italic text-[1.2rem] leading-snug text-[#F9F7F2]/90">
                  Intimate lawns, open-air pavilions and thoughtfully composed boardrooms in the
                  hills.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Forest-Green Editorial Content */}
          <div data-aos="fade-left" className="lg:col-span-5 lg:pl-4">
            <SectionHeading
              theme="dark"
              eyebrow="CELEBRATE BEAUTIFULLY"
              title={'Extraordinary settings.\nTimeless memories.'}
              description="From intimate celebrations to meaningful gatherings, Aurevia imagines extraordinary spaces where every occasion becomes a cherished memory."
              aos=""
            />

            <div className="mt-8 border-t border-[#F9F7F2]/15 divide-y divide-[#F9F7F2]/15">
              {CELEBRATION_CATEGORIES.map((category, idx) => (
                <div key={category.title} className="py-4 sm:py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-editorial text-[1.35rem] sm:text-[1.5rem] font-medium text-[#C5A46D]">
                      {category.title}
                    </h3>
                    <span className="font-ui text-[0.6875rem] tracking-[0.2em] text-[#F9F7F2]/50">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[0.875rem] leading-relaxed text-[#F9F7F2]/78">
                    {category.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button href="#stay-preview" variant="primary-light" icon={ArrowRight}>
                Explore Celebration Spaces
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
