import React, { useState } from 'react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import ResponsiveImage from '../components/ResponsiveImage';
import FAQItem from '../components/FAQItem';
import { FAQS } from '../data/faqs';

export default function FAQ() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-[#F7F3EB] py-16 sm:py-24 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Heading, Intro & Supporting Architectural Detail */}
          <div data-aos="fade-up" className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="GOOD TO KNOW"
              title="Before your journey begins."
              description="Helpful illustrative notes about the Aurevia Retreats hospitality concept, accommodation styles and demonstration-only scope."
              aos=""
            />

            <div className="mt-8 hidden lg:block">
              <ResponsiveImage
                src="/images/faq-resort.webp"
                alt="Quiet architectural resort courtyard detail with natural stone and filtered morning light"
                aspectClass="aspect-[3/4]"
                className="rounded-[4px] border border-[#D9D2C5]"
              />
            </div>
          </div>

          {/* Right Column: Accessible Single-Open Accordion */}
          <div data-aos="fade-up" data-aos-delay="100" className="lg:col-span-7 border-t border-[#D9D2C5]">
            {FAQS.map((item) => (
              <FAQItem
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => handleToggle(item.id)}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
