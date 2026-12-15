import React from 'react';
import {
  Waves,
  Flower2,
  Utensils,
  Dumbbell,
  Wifi,
  ConciergeBell,
  Trees,
  Puzzle,
  CarFront,
  Sparkles,
  Coffee,
  Accessibility,
} from 'lucide-react';

const ICON_MAP = {
  Waves,
  Flower2,
  Utensils,
  Dumbbell,
  Wifi,
  ConciergeBell,
  Trees,
  Puzzle,
  CarFront,
  Sparkles,
  Coffee,
  Accessibility,
};

export default function AmenityItem({ title, description, icon, index = 0 }) {
  const IconComponent = ICON_MAP[icon] || Sparkles;

  return (
    <div
      data-aos="fade-up"
      data-aos-delay={Math.min((index % 4) * 70, 210)}
      className="py-5 border-b border-[#F9F7F2]/14 flex items-start gap-4"
    >
      <div className="pt-0.5 text-[#C5A46D] shrink-0" aria-hidden="true">
        <IconComponent className="w-5 h-5 stroke-[1.5]" />
      </div>
      <div>
        <h3 className="font-editorial text-[1.25rem] sm:text-[1.375rem] font-medium text-[#F9F7F2] leading-snug">
          {title}
        </h3>
        <p className="mt-1 text-[0.875rem] leading-relaxed text-[#F9F7F2]/72">
          {description}
        </p>
      </div>
    </div>
  );
}
