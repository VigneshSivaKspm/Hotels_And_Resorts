import React from 'react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import ResponsiveImage from '../components/ResponsiveImage';
import AmenityItem from '../components/AmenityItem';
import { AMENITIES } from '../data/amenities';

export default function Amenities() {
  return (
    <section
      id="amenities"
      aria-labelledby="amenities-heading"
      className="bg-[#183D35] text-[#F9F7F2] py-16 sm:py-24 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Heading + Tall Infinity Pool Photograph */}
          <div className="lg:col-span-5">
            <SectionHeading
              theme="dark"
              eyebrow="THOUGHTFULLY CURATED"
              title={"Everything you need.\nNothing you don't."}
              description="Discover an imagined resort where every detail is considered, every space serves a purpose and every experience is designed around your comfort."
            />

            <div data-aos="fade-up" data-aos-delay="120" className="mt-9 sm:mt-11">
              <ResponsiveImage
                src="/images/amenities-pool.webp"
                alt="Aurevia Retreats infinity swimming pool framed by lush South Indian hillside forest"
                aspectClass="aspect-[3/4]"
                className="rounded-[4px] border border-[#F9F7F2]/15"
              />
              <p className="mt-3 text-[0.75rem] tracking-[0.06em] text-[#F9F7F2]/60 italic">
                All amenities represent fictional resort concept features.
              </p>
            </div>
          </div>

          {/* Right Column: Structured Editorial Amenity Grid */}
          <div className="lg:col-span-7 lg:pt-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-[#F9F7F2]/14">
              {AMENITIES.map((item, idx) => (
                <AmenityItem
                  key={item.title}
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                  index={idx}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
