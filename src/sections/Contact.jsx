import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { BRAND } from '../data/brand';

const PREVIEW_INPUTS = [
  { id: 'demo-name', label: 'Full Name', placeholder: 'e.g. Aarav Nair', span: 'sm:col-span-1' },
  {
    id: 'demo-email',
    label: 'Email Address',
    placeholder: 'e.g. guest@leoresorts.example',
    span: 'sm:col-span-1',
  },
  { id: 'demo-phone', label: 'Mobile Number', placeholder: '+91 XXXXX XXXXX', span: 'sm:col-span-1' },
  {
    id: 'demo-guests',
    label: 'Number of Guests',
    placeholder: '2 Adults · 1 Room',
    span: 'sm:col-span-1',
  },
  {
    id: 'demo-checkin',
    label: 'Preferred Check-in',
    placeholder: 'Select arrival date',
    span: 'sm:col-span-1',
  },
  {
    id: 'demo-checkout',
    label: 'Preferred Check-out',
    placeholder: 'Select departure date',
    span: 'sm:col-span-1',
  },
  {
    id: 'demo-accommodation',
    label: 'Accommodation Preference',
    placeholder: 'Private Pool Villa / Mountain View Suite',
    span: 'sm:col-span-2',
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F7F3EB] py-16 sm:py-24 lg:py-32 border-t border-[#D9D2C5]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Demonstration Contact Information & Abstract Map */}
          <div data-aos="fade-right" className="lg:col-span-5">
            <SectionHeading
              eyebrow="LET'S BEGIN YOUR JOURNEY"
              title="Every great escape starts somewhere."
              description="Discover how thoughtful hospitality can transform an ordinary journey into something extraordinary."
              aos=""
            />

            <div className="mt-9 space-y-6 border-t border-[#D9D2C5] pt-7">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#987443] shrink-0 mt-0.5 stroke-[1.6]" aria-hidden="true" />
                <div>
                  <p className="eyebrow-label text-[#987443] text-[0.625rem]">Illustrative Location</p>
                  <p className="mt-1 font-medium text-[#252B27]">{BRAND.location.property}</p>
                  <p className="text-[0.9rem] text-[#626B63]">
                    {BRAND.location.region} · {BRAND.location.state}
                  </p>
                  <p className="text-[0.75rem] text-[#987443] italic mt-0.5">{BRAND.location.note}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#987443] shrink-0 mt-0.5 stroke-[1.6]" aria-hidden="true" />
                <div>
                  <p className="eyebrow-label text-[#987443] text-[0.625rem]">Telephone</p>
                  <p className="mt-1 font-medium text-[#252B27]">{BRAND.contact.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#987443] shrink-0 mt-0.5 stroke-[1.6]" aria-hidden="true" />
                <div>
                  <p className="eyebrow-label text-[#987443] text-[0.625rem]">Email</p>
                  <p className="mt-1 font-medium text-[#252B27]">{BRAND.contact.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#987443] shrink-0 mt-0.5 stroke-[1.6]" aria-hidden="true" />
                <div>
                  <p className="eyebrow-label text-[#987443] text-[0.625rem]">
                    {BRAND.contact.hoursLabel}
                  </p>
                  <p className="mt-1 font-medium text-[#252B27]">{BRAND.contact.hoursDays}</p>
                  <p className="text-[0.9rem] text-[#626B63]">{BRAND.contact.hoursTime}</p>
                </div>
              </div>
            </div>

            {/* Decorative Static Topographic Map Presentation */}
            <div className="mt-8 bg-[#EDE5D8] border border-[#D9D2C5] rounded-[4px] overflow-hidden">
              <div className="relative h-44 w-full">
                <svg
                  viewBox="0 0 420 180"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full object-cover"
                  aria-hidden="true"
                >
                  <rect width="420" height="180" fill="#EDE5D8" />
                  <path
                    d="M-20 150C55 120 110 140 185 95C260 50 325 75 440 30"
                    stroke="#C5A46D"
                    strokeOpacity="0.5"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M-20 120C60 90 120 110 195 68C270 25 335 45 440 12"
                    stroke="#183D35"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />
                  <path
                    d="M-20 175C80 148 150 165 235 125C315 88 370 102 440 70"
                    stroke="#183D35"
                    strokeOpacity="0.18"
                    strokeWidth="1"
                  />
                  <path
                    d="M35 180C90 130 165 115 240 130C315 145 360 120 420 95"
                    stroke="#987443"
                    strokeOpacity="0.28"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <circle cx="212" cy="84" r="22" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1" />
                  <circle cx="212" cy="84" r="10" fill="#183D35" fillOpacity="0.14" />
                  <circle cx="212" cy="84" r="5" fill="#183D35" />
                </svg>
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-[#F9F7F2]/92 border border-[#D9D2C5] rounded-[4px] px-3 py-2 text-[0.75rem] text-[#252B27]">
                  <span className="font-medium">South Indian Hill Region</span>
                  <span className="text-[#987443]">Concept Pin</span>
                </div>
              </div>
              <p className="px-3.5 py-2 text-[0.75rem] text-[#626B63] bg-[#F9F7F2] border-t border-[#D9D2C5]">
                Illustrative location preview — not a real property location.
              </p>
            </div>
          </div>

          {/* Right Column: Read-Only / Disabled Demonstration Enquiry Form Preview */}
          <div
            data-aos="fade-left"
            className="lg:col-span-7 bg-[#F9F7F2] border border-[#D9D2C5] rounded-[4px] p-6 sm:p-10 lg:p-12"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-7 border-b border-[#D9D2C5]">
              <div>
                <p className="eyebrow-label text-[#987443]">Enquiry Form Preview</p>
                <h3 className="heading-card text-[#183D35] mt-1">Plan an Illustrative Stay</h3>
              </div>
              <span className="px-3 py-1.5 rounded-[4px] bg-[#EDE5D8] border border-[#D9D2C5] text-[0.75rem] font-medium text-[#626B63]">
                Demonstration Preview Only
              </span>
            </div>

            <form
              onSubmit={(e) => e.preventDefault()}
              aria-label="Demonstration stay enquiry preview (non-submitting)"
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              {PREVIEW_INPUTS.map((field) => (
                <div key={field.id} className={field.span}>
                  <label
                    htmlFor={field.id}
                    className="block eyebrow-label text-[#626B63] text-[0.625rem] mb-2"
                  >
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type="text"
                    readOnly
                    disabled
                    value=""
                    placeholder={field.placeholder}
                    aria-readonly="true"
                    className="w-full min-h-[46px] px-4 py-2.5 bg-[#FFFFFF] border border-[#D9D2C5] rounded-[4px] text-[0.875rem] text-[#252B27] placeholder:text-[#626B63]/75 disabled:opacity-90 disabled:cursor-not-allowed"
                  />
                </div>
              ))}

              <div className="sm:col-span-2">
                <label
                  htmlFor="demo-notes"
                  className="block eyebrow-label text-[#626B63] text-[0.625rem] mb-2"
                >
                  Special Requirements
                </label>
                <textarea
                  id="demo-notes"
                  rows={3}
                  readOnly
                  disabled
                  value=""
                  placeholder="Dietary preferences, celebration arrangements or arrival notes (illustrative preview)"
                  aria-readonly="true"
                  className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#D9D2C5] rounded-[4px] text-[0.875rem] text-[#252B27] placeholder:text-[#626B63]/75 disabled:opacity-90 disabled:cursor-not-allowed resize-none"
                />
              </div>

              <div className="sm:col-span-2 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <Button type="button" variant="primary" disabled>
                  Enquiry Preview
                </Button>
                <p className="text-[0.75rem] leading-relaxed text-[#626B63] max-w-sm">
                  This is a demonstration form. No personal information is collected, stored or
                  submitted.
                </p>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
