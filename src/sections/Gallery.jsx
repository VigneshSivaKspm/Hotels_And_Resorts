import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import ResponsiveImage from '../components/ResponsiveImage';
import { GALLERY_ITEMS } from '../data/gallery';

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const closeBtnRef = useRef(null);
  const triggerRef = useRef(null);

  const isOpen = selectedIndex !== null;
  const activeItem = isOpen ? GALLERY_ITEMS[selectedIndex] : null;

  const openLightbox = (index, event) => {
    triggerRef.current = event.currentTarget;
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  const showPrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1));
  };

  const showNext = () => {
    setSelectedIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1));
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#F7F3EB] py-16 sm:py-24 lg:py-32"
    >
      <Container wide>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <SectionHeading
            eyebrow="AUREVIA IN PICTURES"
            title="A glimpse of the extraordinary."
            description="Explore the architecture, landscapes, interiors and experiences that define the Aurevia Retreats concept."
          />
          <p className="text-[0.75rem] tracking-[0.08em] uppercase text-[#626B63]">
            Select any photograph to inspect full view
          </p>
        </div>

        {/* Architectural Masonry-Inspired Layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <figure
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={Math.min((idx % 3) * 80, 160)}
              className="break-inside-avoid group relative overflow-hidden rounded-[4px] border border-[#D9D2C5] bg-[#EDE5D8]"
            >
              <button
                type="button"
                onClick={(e) => openLightbox(idx, e)}
                aria-label={`Open ${item.category}: ${item.caption}`}
                className="w-full text-left block relative cursor-pointer focus-visible:outline-[#183D35]"
              >
                <ResponsiveImage
                  src={item.image}
                  alt={item.alt}
                  aspectClass={item.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]'}
                  hoverZoom
                />

                {/* Subtle Editorial Hover Overlay */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#102923]/85 via-[#102923]/15 to-transparent opacity-80 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity duration-400 flex flex-col justify-between p-5"
                  aria-hidden="true"
                >
                  <div className="flex justify-end">
                    <span className="w-9 h-9 rounded-[4px] bg-[#F9F7F2]/15 backdrop-blur-xs border border-[#F9F7F2]/30 flex items-center justify-center text-[#F9F7F2]">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="text-[#F9F7F2]">
                    <p className="eyebrow-label text-[#C5A46D] text-[0.625rem]">{item.category}</p>
                    <p className="mt-1 font-editorial text-[1.2rem] leading-snug">{item.caption}</p>
                  </div>
                </div>
              </button>
            </figure>
          ))}
        </div>
      </Container>

      {/* Accessible Presentation Lightbox */}
      {isOpen && activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery preview: ${activeItem.category}`}
          className="fixed inset-0 z-50 bg-[#102923]/95 backdrop-blur-sm text-[#F9F7F2] flex flex-col justify-between p-4 sm:p-8"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="eyebrow-label text-[#C5A46D] text-[0.625rem]">
                {activeItem.category} · {selectedIndex + 1} / {GALLERY_ITEMS.length}
              </p>
              <p className="font-editorial text-lg sm:text-xl text-[#F9F7F2] mt-0.5">
                {activeItem.caption}
              </p>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="w-11 h-11 shrink-0 flex items-center justify-center border border-[#F9F7F2]/30 rounded-[4px] text-[#F9F7F2] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Center Image */}
          <div className="my-auto flex items-center justify-center gap-3 sm:gap-6 py-4 min-h-0">
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous gallery photograph"
              className="w-11 h-11 shrink-0 flex items-center justify-center border border-[#F9F7F2]/25 rounded-[4px] text-[#F9F7F2] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="max-w-4xl max-h-[72vh] flex items-center justify-center overflow-hidden rounded-[4px] border border-[#F9F7F2]/15 bg-[#183D35]/40">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next gallery photograph"
              className="w-11 h-11 shrink-0 flex items-center justify-center border border-[#F9F7F2]/25 rounded-[4px] text-[#F9F7F2] hover:border-[#C5A46D] hover:text-[#C5A46D] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Footer Hint */}
          <p className="text-center text-xs text-[#F9F7F2]/60 tracking-[0.06em]">
            Use left and right arrow keys to navigate · Press Escape to close
          </p>
        </div>
      )}
    </section>
  );
}
