import React from 'react';
import { ArrowRight } from 'lucide-react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import ResponsiveImage from '../components/ResponsiveImage';
import Button from '../components/Button';
import { WELLNESS_OFFERINGS } from '../data/experiences';

export default function Wellness() {
  return (
    <section
      id="wellness"
      aria-labelledby="wellness-heading"
      className="bg-[#EDE5D8] py-16 sm:py-24 lg:py-32 border-y border-[#D9D2C5]"
    >
      <Container wide>
        <div className="relative">
          {/* Wide Editorial Spa Photograph */}
          <div data-aos="fade-in" className="lg:w-[76%] ml-auto">
            <ResponsiveImage
              src="/images/wellness-spa.webp"
              alt="Aurevia Sanctuary Spa interior with carved natural stone walls, soft ivory linen beds and peaceful garden light"
              aspectClass="aspect-[16/9]"
              className="rounded-[4px] border border-[#D9D2C5]"
            />
          </div>

          {/* Adjacent / Overlapping Warm Ivory Content Panel */}
          <div
            data-aos="fade-up"
            data-aos-duration="900"
            className="mt-6 lg:mt-0 lg:w-[48%] lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 z-10 bg-[#F9F7F2] border border-[#D9D2C5] rounded-[4px] p-7 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(16,41,35,0.08)]"
          >
            <p className="font-editorial italic text-[1.125rem] text-[#987443] mb-2">
              Aurevia Sanctuary Spa
            </p>

            <SectionHeading
              eyebrow="RESTORE YOUR BALANCE"
              title="Wellness begins with stillness."
              description="Step away from everyday distractions and reconnect with a quieter rhythm. Our wellness concept combines nature-inspired spaces, mindful movement and restorative experiences designed to encourage relaxation."
              aos=""
            />

            <div className="mt-7 pt-6 border-t border-[#D9D2C5]">
              <p className="eyebrow-label text-[#987443] mb-4">Wellness Offerings</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                {WELLNESS_OFFERINGS.map((item, idx) => (
                  <li
                    key={item}
                    data-aos="fade-up"
                    data-aos-delay={idx * 60}
                    className="flex items-center gap-2.5 text-[0.875rem] text-[#252B27]"
                  >
                    <span className="w-3 h-px bg-[#C5A46D] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <Button href="#contact" variant="primary" icon={ArrowRight}>
                Discover the Sanctuary
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
