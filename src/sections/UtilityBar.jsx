import React from 'react';
import { MapPin } from 'lucide-react';
import { BRAND } from '../data/brand';

export default function UtilityBar() {
  return (
    <div className="bg-[#102923] text-[#F9F7F2] border-b border-[#F9F7F2]/10">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16 xl:px-20 h-9 flex items-center justify-between text-[0.75rem] tracking-[0.03em]">
        {/* Left: Location & Fictional Concept Notice */}
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex items-center gap-1.5 text-[#F9F7F2]/90 truncate">
            <MapPin className="w-3.5 h-3.5 text-[#C5A46D] shrink-0" aria-hidden="true" />
            <span className="truncate">{BRAND.utilityLocation}</span>
          </span>
          <span
            className="hidden lg:inline-block h-3 w-px bg-[#F9F7F2]/20 shrink-0"
            aria-hidden="true"
          />
          <span className="hidden lg:inline-block text-[#C5A46D] font-medium tracking-[0.06em]">
            {BRAND.conceptNotice}
          </span>
        </div>

        {/* Right: Hospitality labels & decorative language */}
        <div className="hidden md:flex items-center gap-3.5 text-[#F9F7F2]/80 shrink-0">
          <span>Personalised Hospitality</span>
          <span className="h-3 w-px bg-[#F9F7F2]/20" aria-hidden="true" />
          <a
            href="#contact"
            className="hover:text-[#C5A46D] transition-colors duration-200"
          >
            Resort Enquiry
          </a>
          <span className="h-3 w-px bg-[#F9F7F2]/20" aria-hidden="true" />
          <span className="text-[#F9F7F2]/60" aria-label="Language: English (decorative)">
            English
          </span>
        </div>

        {/* Mobile discreet concept pill */}
        <span className="md:hidden text-[0.625rem] uppercase tracking-[0.12em] text-[#C5A46D] shrink-0 ml-2">
          Concept Demo
        </span>
      </div>
    </div>
  );
}
