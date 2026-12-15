import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { ArrowUp } from 'lucide-react';
import UtilityBar from './sections/UtilityBar';
import Header from './sections/Header';
import Hero from './sections/Hero';
import StayPreview from './sections/StayPreview';
import ResortHighlights from './sections/ResortHighlights';
import About from './sections/About';
import Accommodation from './sections/Accommodation';
import Amenities from './sections/Amenities';
import Dining from './sections/Dining';
import Wellness from './sections/Wellness';
import Experiences from './sections/Experiences';
import Celebrations from './sections/Celebrations';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import CallToAction from './sections/CallToAction';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import { NAV_LINKS } from './data/navigation';
import { useScrollPosition } from './hooks/useScrollPosition';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const { scrollY } = useScrollPosition(40);
  const showScrollTop = scrollY > 640;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      offset: 60,
      delay: 0,
      once: true,
      mirror: false,
      disable: prefersReducedMotion,
    });
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0.01,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3EB] text-[#252B27]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <UtilityBar />
      <Header activeSection={activeSection} />

      <main id="main-content" className="flex-1">
        <Hero />
        <StayPreview />
        <ResortHighlights />
        <About />
        <Accommodation />
        <Amenities />
        <Dining />
        <Wellness />
        <Experiences />
        <Celebrations />
        <Gallery />
        <Testimonials />
        <FAQ />
        <CallToAction />
        <Contact />
      </main>

      <Footer />

      {/* Discreet Scroll-to-Top Control */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className={`fixed bottom-6 right-6 z-30 w-11 h-11 rounded-[4px] bg-[#183D35] text-[#F9F7F2] border border-[#C5A46D]/60 shadow-lg flex items-center justify-center hover:bg-[#102923] transition-all duration-300 cursor-pointer ${
          showScrollTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );
}
