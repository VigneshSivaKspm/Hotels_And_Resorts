import React from 'react';
import { CalendarDays, UsersRound, BedDouble, ArrowRight } from 'lucide-react';
import Container from '../components/Container';
import Button from '../components/Button';

const PREVIEW_FIELDS = [
  {
    label: 'Check-in',
    value: 'Select arrival date',
    icon: CalendarDays,
  },
  {
    label: 'Check-out',
    value: 'Select departure date',
    icon: CalendarDays,
  },
  {
    label: 'Guests',
    value: '2 Adults · 1 Room',
    icon: UsersRound,
  },
  {
    label: 'Accommodation',
    value: 'Explore room categories',
    icon: BedDouble,
  },
];

export default function StayPreview() {
  return (
    <section
      id="stay-preview"
      aria-label="Stay enquiry demonstration preview"
      className="relative z-20 -mt-10 sm:-mt-14 pb-6"
    >
      <Container wide>
        <div
          data-aos="fade-up"
          className="bg-[#FFFFFF] border border-[#D9D2C5] rounded-[4px] shadow-[0_18px_48px_rgba(16,41,35,0.08)]"
        >
          <div className="grid grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1fr_auto] divide-y lg:divide-y-0 lg:divide-x divide-[#D9D2C5]">
            {PREVIEW_FIELDS.map((field, index) => {
              const Icon = field.icon;
              return (
                <div
                  key={field.label}
                  className={`px-4 py-4 sm:px-6 sm:py-5 flex items-start gap-3 ${
                    index % 2 === 1 ? 'border-l border-[#D9D2C5] lg:border-l-0' : ''
                  }`}
                >
                  <Icon
                    className="w-4 h-4 text-[#987443] shrink-0 mt-1 stroke-[1.6]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="eyebrow-label text-[#626B63] text-[0.625rem]">
                      {field.label}
                    </p>
                    <p className="mt-1 font-ui text-[0.875rem] font-medium text-[#252B27] truncate">
                      {field.value}
                    </p>
                  </div>
                </div>
              );
            })}

            <div className="col-span-2 lg:col-span-1 p-4 sm:p-5 flex items-center justify-stretch lg:justify-end bg-[#F9F7F2]/60">
              <Button
                href="#accommodation"
                variant="primary"
                icon={ArrowRight}
                className="w-full lg:w-auto whitespace-nowrap"
              >
                Explore Rooms
              </Button>
            </div>
          </div>

          <div className="px-4 sm:px-6 py-2.5 bg-[#F9F7F2] border-t border-[#D9D2C5] flex flex-wrap items-center justify-between gap-2 text-[0.75rem] text-[#626B63]">
            <span>Stay enquiry preview — demonstration only.</span>
            <span className="hidden sm:inline text-[#987443] font-medium">
              Illustrative hospitality interface · No live booking
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
