import React from 'react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import { TESTIMONIALS } from '../data/testimonials';

export default function Testimonials() {
  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="bg-[#EDE5D8] py-16 sm:py-24 lg:py-32 border-y border-[#D9D2C5]"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-18">
          <SectionHeading
            eyebrow="THE AUREVIA EXPERIENCE"
            title="Stories imagined from unforgettable stays."
          />
          <p className="text-[0.8125rem] text-[#626B63] border-l-2 border-[#C5A46D] pl-3.5 max-w-xs">
            Fictional guest stories created for website demonstration purposes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {TESTIMONIALS.map((story, idx) => (
            <blockquote
              key={story.id}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className="flex flex-col justify-between pt-6 border-t border-[#C5A46D]/60"
            >
              <div>
                <span
                  className="block font-editorial text-[4rem] leading-[0.65] text-[#C5A46D] select-none mb-4"
                  aria-hidden="true"
                >
                  &ldquo;
                </span>
                <p className="font-editorial text-[1.35rem] sm:text-[1.45rem] leading-[1.45] text-[#252B27]">
                  {story.quote}
                </p>
              </div>

              <footer className="mt-8 pt-5 border-t border-[#D9D2C5]">
                <cite className="not-italic font-ui text-[0.9375rem] font-semibold text-[#183D35] block">
                  {story.author}
                </cite>
                <span className="mt-0.5 block text-[0.75rem] tracking-[0.06em] uppercase text-[#626B63]">
                  {story.context}
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </section>
  );
}
