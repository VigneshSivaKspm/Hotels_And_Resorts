import React from 'react';
import { BedDouble, Trees, Utensils, ConciergeBell } from 'lucide-react';
import Container from '../components/Container';
import { HIGHLIGHTS } from '../data/accommodations';

const ICON_MAP = {
  BedDouble,
  Trees,
  Utensils,
  ConciergeBell,
};

export default function ResortHighlights() {
  return (
    <section
      aria-label="Resort highlights"
      className="bg-[#F7F3EB] pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-[#D9D2C5]"
    >
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6 lg:gap-x-0 lg:divide-x lg:divide-[#D9D2C5]">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || BedDouble;
            return (
              <div
                key={item.label}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className="lg:px-8 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
                  <Icon
                    className="w-5 h-5 text-[#987443] stroke-[1.4] shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="font-editorial text-[2.25rem] sm:text-[2.75rem] lg:text-[3rem] font-medium text-[#183D35] leading-none tracking-tight">
                    {item.value}
                  </p>
                  <p className="mt-2.5 font-ui text-[0.8125rem] sm:text-[0.875rem] text-[#626B63] leading-snug">
                    {item.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-right text-[0.75rem] tracking-[0.06em] text-[#626B63]/85 italic">
          Illustrative resort specifications.
        </p>
      </Container>
    </section>
  );
}
