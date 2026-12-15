import React from 'react';
import { ArrowRight, ConciergeBell, Trees, Sparkles } from 'lucide-react';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import ResponsiveImage from '../components/ResponsiveImage';
import Button from '../components/Button';
import { BrandMonogram } from '../components/Logo';

const KEY_VALUES = [
  {
    title: 'Thoughtful Hospitality',
    text: 'Attentive, unhurried care tailored to each guest.',
    icon: ConciergeBell,
  },
  {
    title: 'Inspired by Nature',
    text: 'Architecture shaped around hills, light and greenery.',
    icon: Trees,
  },
  {
    title: 'Refined Comfort',
    text: 'Natural materials crafted for genuine ease.',
    icon: Sparkles,
  },
];

export default function About() {
  return (
    <section
      id="our-story"
      aria-labelledby="about-heading"
      className="bg-[#F7F3EB] py-16 sm:py-24 lg:py-32"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Side: Asymmetric Layered Photography */}
          <div className="lg:col-span-6 relative">
            <div data-aos="fade-right" className="lg:pr-10">
              <ResponsiveImage
                src="/images/about-exterior.webp"
                alt="Contemporary boutique resort pavilion at Aurevia Retreats surrounded by lush South Indian hillside foliage"
                aspectClass="aspect-[3/4]"
                className="rounded-[4px] border border-[#D9D2C5]"
              />
            </div>

            {/* Smaller Overlapping Interior Photo */}
            <div
              data-aos="zoom-in"
              data-aos-delay="140"
              className="mt-5 sm:mt-0 sm:w-[58%] sm:ml-auto lg:w-[56%] lg:absolute lg:-bottom-10 lg:right-0 z-10 bg-[#F7F3EB] p-2 sm:p-2.5 border border-[#D9D2C5] rounded-[4px] shadow-[0_16px_40px_rgba(16,41,35,0.1)]"
            >
              <ResponsiveImage
                src="/images/about-interior.webp"
                alt="Sunlit luxury resort interior crafted with warm timber, carved stone and linen upholstery"
                aspectClass="aspect-[4/3]"
                className="rounded-[2px]"
              />
            </div>

            {/* Editorial Handwritten-Style Annotation */}
            <div
              data-aos="fade-up"
              className="hidden sm:flex items-center gap-3.5 mt-6 lg:mt-10 pl-1"
            >
              <span className="h-9 w-px bg-[#C5A46D]" aria-hidden="true" />
              <p className="font-editorial italic text-[1.15rem] text-[#626B63]">
                Crafted in natural stone, warm timber and hillside stillness.
              </p>
            </div>
          </div>

          {/* Right Side: Brand Philosophy & Editorial Copy */}
          <div data-aos="fade-left" className="lg:col-span-6 lg:pl-6">
            <div className="mb-6 flex items-center gap-3">
              <BrandMonogram variant="dark" className="w-8 h-8" />
              <span className="h-px w-10 bg-[#C5A46D]" aria-hidden="true" />
            </div>

            <SectionHeading
              eyebrow="OUR PHILOSOPHY"
              title={'A place to slow down.\nA reason to stay longer.'}
              aos=""
            />

            <div className="mt-6 space-y-4 text-[0.9375rem] sm:text-[1.0625rem] leading-[1.78] text-[#626B63]">
              <p>
                At Aurevia Retreats, luxury is found in the moments that matter. The gentle rhythm
                of nature, the warmth of personalised hospitality and the comfort of beautifully
                designed spaces come together to create a truly restorative escape.
              </p>
              <p>
                Inspired by the natural landscapes of South India, our resort concept blends
                contemporary architecture with timeless craftsmanship. Every space is imagined to
                offer a deeper connection with the surroundings, whether you are seeking adventure,
                celebration or simply a moment of peace.
              </p>
            </div>

            {/* Mission & Vision */}
            <div className="mt-8 pt-7 border-t border-[#D9D2C5] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="eyebrow-label text-[#987443] mb-2">Mission</p>
                <p className="text-[0.9rem] leading-[1.65] text-[#252B27]">
                  To create meaningful hospitality experiences that bring people closer to nature,
                  comfort and each other.
                </p>
              </div>
              <div>
                <p className="eyebrow-label text-[#987443] mb-2">Vision</p>
                <p className="text-[0.9rem] leading-[1.65] text-[#252B27]">
                  To redefine modern luxury through thoughtful design, authentic experiences and
                  memorable personal connections.
                </p>
              </div>
            </div>

            {/* Key Values */}
            <div className="mt-8 pt-7 border-t border-[#D9D2C5] grid grid-cols-1 sm:grid-cols-3 gap-5">
              {KEY_VALUES.map((val, index) => {
                const Icon = val.icon;
                return (
                  <div
                    key={val.title}
                    data-aos="fade-up"
                    data-aos-delay={index * 90}
                    className="flex flex-col gap-1.5"
                  >
                    <Icon className="w-4 h-4 text-[#987443] stroke-[1.6]" aria-hidden="true" />
                    <h3 className="font-editorial text-[1.15rem] font-semibold text-[#183D35]">
                      {val.title}
                    </h3>
                    <p className="text-[0.8125rem] leading-relaxed text-[#626B63]">{val.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-9">
              <Button href="#experiences" variant="primary" icon={ArrowRight}>
                Discover Our Experiences
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
