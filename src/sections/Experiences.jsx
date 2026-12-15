import React from 'react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import ResponsiveImage from '../components/ResponsiveImage';
import { CURATED_EXPERIENCES } from '../data/experiences';

function ExperienceTile({ item, aspectClass, className = '', aos = 'fade-up', delay = 0 }) {
  return (
    <article
      data-aos={aos}
      data-aos-delay={delay}
      className={`group relative overflow-hidden rounded-[4px] border border-[#D9D2C5] bg-[#102923] ${className}`}
    >
      <ResponsiveImage
        src={item.image}
        alt={item.alt}
        aspectClass={aspectClass}
        hoverZoom
        className="w-full h-full"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#102923]/90 via-[#102923]/35 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 text-[#F9F7F2]">
        <div className="flex items-center gap-2.5 mb-2">
          <span className="eyebrow-label text-[#C5A46D]">{item.number}</span>
          <span className="h-px w-6 bg-[#C5A46D]/70" aria-hidden="true" />
        </div>
        <h3 className="font-editorial text-[1.5rem] sm:text-[1.75rem] font-medium leading-tight text-[#F9F7F2]">
          {item.title}
        </h3>
        <p className="mt-2 text-[0.875rem] leading-relaxed text-[#F9F7F2]/85 max-w-md">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export default function Experiences() {
  const [nature, romantic, yoga, family, sunset, culture] = CURATED_EXPERIENCES;

  return (
    <section
      id="experiences"
      aria-labelledby="experiences-heading"
      className="bg-[#F7F3EB] py-16 sm:py-24 lg:py-32"
    >
      <Container>
        <SectionHeading
          eyebrow="MORE THAN A STAY"
          title="Moments worth remembering."
          description="Every journey is different. Discover experiences imagined to inspire exploration, connection, relaxation and celebration."
          className="mb-12 sm:mb-16"
        />

        {/* Magazine-Style Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Featured Tall Cell (01. Guided Nature Walks) */}
          <div className="lg:col-span-6 lg:row-span-2">
            <ExperienceTile
              item={nature}
              aspectClass="aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-[580px]"
              className="h-full"
              aos="zoom-in"
            />
          </div>

          {/* Two Medium Landscape Cells (02 & 03) */}
          <div className="lg:col-span-6">
            <ExperienceTile
              item={romantic}
              aspectClass="aspect-[4/3] lg:aspect-[16/10]"
              aos="fade-up"
              delay={80}
            />
          </div>
          <div className="lg:col-span-6">
            <ExperienceTile
              item={yoga}
              aspectClass="aspect-[4/3] lg:aspect-[16/10]"
              aos="fade-up"
              delay={140}
            />
          </div>

          {/* Bottom Row: Three Varied Dimensions (04, 05, 06) */}
          <div className="lg:col-span-4">
            <ExperienceTile
              item={family}
              aspectClass="aspect-[4/3] lg:aspect-[4/4]"
              className="h-full"
              aos="fade-up"
              delay={80}
            />
          </div>
          <div className="lg:col-span-5">
            <ExperienceTile
              item={sunset}
              aspectClass="aspect-[16/9] lg:aspect-[5/4]"
              className="h-full"
              aos="fade-up"
              delay={140}
            />
          </div>
          <div className="lg:col-span-3">
            <ExperienceTile
              item={culture}
              aspectClass="aspect-[4/3] lg:aspect-[3/4]"
              className="h-full"
              aos="fade-up"
              delay={200}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
