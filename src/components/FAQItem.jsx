import React from 'react';
import { Plus, Minus } from 'lucide-react';

export default function FAQItem({ item, isOpen, onToggle }) {
  const panelId = `${item.id}-panel`;
  const buttonId = `${item.id}-button`;

  return (
    <div className="border-b border-[#D9D2C5]">
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left min-h-[52px] group cursor-pointer"
        >
          <span className="font-editorial text-[1.25rem] sm:text-[1.45rem] font-medium text-[#252B27] group-hover:text-[#183D35] transition-colors duration-200 leading-snug">
            {item.question}
          </span>
          <span
            className={`w-8 h-8 shrink-0 flex items-center justify-center border rounded-[4px] transition-colors duration-300 ${
              isOpen
                ? 'border-[#183D35] bg-[#183D35] text-[#F9F7F2]'
                : 'border-[#D9D2C5] text-[#183D35] group-hover:border-[#183D35]'
            }`}
            aria-hidden="true"
          >
            {isOpen ? (
              <Minus className="w-4 h-4 stroke-[1.75]" />
            ) : (
              <Plus className="w-4 h-4 stroke-[1.75]" />
            )}
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className="accordion-panel"
        data-open={isOpen ? 'true' : 'false'}
      >
        <div className="accordion-inner">
          <p className="pb-6 pr-8 text-[0.9375rem] sm:text-[1rem] leading-[1.75] text-[#626B63]">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
