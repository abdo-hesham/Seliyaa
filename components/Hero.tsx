
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, Globe } from 'lucide-react';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const bookingBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });

      tl.from('.hero-title-part', {
        y: 80,
        opacity: 0,
        duration: 2,
        stagger: 0.2,
        filter: 'blur(15px)',
      }, 0.5);

      tl.from(bookingBarRef.current, {
        y: 40,
        opacity: 0,
        duration: 1.8,
      }, 1.2);

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#060606]">
      
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0 scale-105">
        <img 
          src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=2076&auto=format&fit=crop" 
          alt="Majestic Sahara Dunes" 
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30"></div>
      </div>

      {/* Central Content */}
      <div ref={contentRef} className="relative z-20 text-center px-4 md:px-6 pt-10 md:pt-20">
        <h1 className="text-white font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[11rem] leading-[0.85] tracking-tighter">
          <span className="hero-title-part block italic font-extralight opacity-80 mb-2 md:mb-4">Sanctuary</span>
          <span className="hero-title-part block uppercase font-medium tracking-tight">Sahara</span>
        </h1>
        <div className="hero-title-part mt-10 md:mt-16 flex flex-col items-center">
            <div className="w-12 md:w-20 h-px bg-desert-sand/30 mb-6 md:mb-8"></div>
            <p className="text-white/60 font-sans uppercase tracking-[0.4em] md:tracking-[0.6em] text-[8px] md:text-[10px] font-bold">The Great Sand Sea — Siwa Oasis</p>
        </div>
      </div>

      {/* Bottom Booking Bar / CTA */}
      <div className="absolute bottom-8 md:bottom-16 left-0 w-full px-4 md:px-16 z-40 flex justify-center">
        <div 
          ref={bookingBarRef}
          className="glass-panel w-full max-w-[1400px] flex flex-col md:flex-row items-center justify-between py-6 md:py-8 px-6 md:px-20 rounded-3xl md:rounded-full group cursor-pointer hover:border-white/20 transition-all duration-700 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden"
        >
          <div className="flex items-center space-x-4 md:space-x-10 mb-6 md:mb-0 w-full md:w-auto">
            <div className="hidden sm:flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/10 relative group-hover:border-white/30 transition-all duration-500 shrink-0">
               <Globe size={18} className="md:size-[22px] text-desert-sand absolute group-hover:scale-150 group-hover:opacity-0 transition-all duration-700" />
               <ArrowRight size={18} className="md:size-[22px] text-white absolute translate-x-[-150%] group-hover:translate-x-0 transition-all duration-500" />
            </div>
            
            <div className="text-left relative h-12 md:h-14 overflow-hidden flex-grow md:min-w-[340px]">
              <div className="transition-transform duration-700 ease-expo group-hover:-translate-y-full">
                <span className="block text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-desert-sand mb-1 md:mb-2 font-bold">Current Expedition</span>
                <p className="text-white text-lg md:text-2xl font-serif italic tracking-wide truncate">
                  Across The Hidden Oasis
                </p>
              </div>
              <div className="absolute top-0 left-0 transition-transform duration-700 ease-expo translate-y-full group-hover:translate-y-0 w-full">
                <span className="block text-[8px] md:text-[10px] uppercase tracking-[0.3em] md:tracking-[0.4em] text-oasis-orange mb-1 md:mb-2 font-bold">Live Availability</span>
                <p className="text-white text-lg md:text-2xl font-serif tracking-tight truncate">
                  Start Your <span className="italic">Bespoke Story</span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between md:justify-end space-x-4 md:space-x-12 w-full md:w-auto">
            <div className="hidden xl:block text-right pr-12 border-r border-white/10">
              <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30 mb-2 font-bold">Curated Suites</span>
              <span className="text-white font-serif text-3xl">From <span className="italic text-desert-sand">$240</span></span>
            </div>
            
            <button className="flex-grow md:flex-grow-0 relative flex items-center justify-center md:justify-start space-x-3 md:space-x-6 bg-white text-neutral-dark px-6 md:px-14 py-4 md:py-6 rounded-full font-sans uppercase tracking-[0.2em] md:tracking-[0.3em] text-[9px] md:text-[11px] font-black transition-all duration-500 hover:bg-desert-terracotta hover:text-white group/btn">
              <span className="relative z-10">Reserve Journey</span>
              <ArrowRight size={16} className="relative z-10 group-hover/btn:translate-x-2 transition-transform duration-500" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
