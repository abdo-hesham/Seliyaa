
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

const activities = [
  {
    title: 'Hot Spring Sanctuary',
    desc: 'Ancient thermal waters rich in minerals for deep healing. Immerse yourself in the healing properties of our natural springs, where the warmth of the earth meets the cool desert air.',
    img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop',
    number: '01'
  },
  {
    title: 'Sahara Expedition',
    desc: 'Private 4x4 journeys across the Great Sand Sea led by local Bedouin guides. Discover hidden caves, ancient fossils, and the breathtaking silence of the world\'s most iconic dunes.',
    img: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?q=80&w=2070&auto=format&fit=crop',
    number: '02'
  },
  {
    title: 'Berber Gastronomy',
    desc: 'Authentic Siwan flavors served under the stars. Our chefs combine traditional fire-cooking techniques with organic oasis-grown ingredients for an unparalleled dining experience.',
    img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2070&auto=format&fit=crop',
    number: '03'
  },
  {
    title: 'Salt Lake Wellness',
    desc: 'Detoxify in our unique salt spa or float in the buoyant crystal waters. A sanctuary designed to harmonize your body with the natural minerals of the Sahara.',
    img: 'https://images.unsplash.com/photo-1544161515-4af6b1d462c2?q=80&w=2070&auto=format&fit=crop',
    number: '04'
  }
];

const Amenities: React.FC = () => {
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Centered Header Animation
      gsap.from(headerRef.current, {
        y: 80,
        opacity: 0,
        duration: 2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 85%',
        }
      });

      // 2. Horizontal Scroll Setup
      const slides = gsap.utils.toArray('.activity-slide');
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scrollWrapperRef.current,
          pin: true,
          scrub: 1.5, // Smoother damping for horizontal motion
          start: 'top top',
          end: () => `+=${horizontalRef.current?.scrollWidth}`,
          invalidateOnRefresh: true,
        }
      });

      tl.to(horizontalRef.current, {
        x: () => -(horizontalRef.current!.scrollWidth - window.innerWidth),
        ease: "none",
      });

      // 3. Slide Content Animations
      slides.forEach((slide: any) => {
        const img = slide.querySelector('.slide-image');
        const content = slide.querySelector('.slide-content');
        
        gsap.fromTo(img, 
          { scale: 1.15, x: '8%' },
          { 
            scale: 1, 
            x: '-8%',
            scrollTrigger: {
              trigger: slide,
              containerAnimation: tl,
              start: 'left right',
              end: 'right left',
              scrub: true,
            }
          }
        );

        gsap.fromTo(content,
          { opacity: 0, x: 50 },
          { 
            opacity: 1, 
            x: 0, 
            duration: 1.5,
            scrollTrigger: {
              trigger: slide,
              containerAnimation: tl,
              start: 'left 90%',
              end: 'left 40%',
              scrub: true,
            }
          }
        );
      });

    }, scrollWrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#0a0a0a] relative">
      <div ref={headerRef} className="h-[75vh] flex flex-col items-center justify-start pt-48 text-center px-6">
        <span className="text-white/40 text-[10px] md:text-[12px] uppercase tracking-[0.6em] font-black mb-6 block">Activities</span>
        <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-[0.9] tracking-tighter mb-12">
          Everything <br /> <span className="italic font-extralight opacity-80">You Need.</span>
        </h2>
        <div className="w-px h-16 bg-gradient-to-b from-desert-terracotta to-transparent opacity-50"></div>
      </div>

      <div ref={scrollWrapperRef} className="h-screen overflow-hidden flex items-center">
        <div ref={horizontalRef} className="flex flex-nowrap h-full w-fit items-center">
          {activities.map((item, index) => (
            <section 
              key={index} 
              className="activity-slide w-screen h-screen flex-shrink-0 flex items-center justify-center px-4 md:px-8 lg:px-12"
            >
              <div className="flex flex-col lg:flex-row w-full max-w-[1500px] h-[75vh] lg:h-[70vh] overflow-hidden rounded-3xl border border-white/5 shadow-2xl bg-[#0d0d0d]">
                <div className="relative h-1/2 lg:h-full lg:w-1/2 overflow-hidden bg-neutral-900 lg:border-r border-white/5">
                  <div className="absolute inset-0 bg-black/20 z-10"></div>
                  <img 
                    src={item.img} 
                    alt={item.title} 
                    className="slide-image w-full h-full object-cover will-change-transform"
                  />
                  <div className="absolute top-8 left-8 lg:top-12 lg:left-12 z-20">
                    <span className="font-serif italic text-white/10 text-6xl md:text-8xl lg:text-[10rem] tracking-tighter leading-none select-none">
                      {item.number}
                    </span>
                  </div>
                </div>

                <div className="slide-content h-1/2 lg:h-full lg:w-1/2 flex flex-col justify-center px-8 md:px-20 lg:px-24 bg-[#0d0d0d]">
                  <div className="space-y-6 lg:space-y-12">
                    <div className="flex items-center space-x-6">
                      <div className="w-12 h-px bg-desert-terracotta"></div>
                      <span className="text-desert-sand uppercase tracking-[0.5em] text-[10px] lg:text-[11px] font-black">Experience {item.number}</span>
                    </div>
                    
                    <h3 className="text-white font-serif text-3xl md:text-5xl lg:text-6xl leading-[1] tracking-tighter">
                      {item.title}
                    </h3>
                    
                    <p className="text-white/40 text-sm md:text-lg lg:text-xl font-sans leading-relaxed italic border-l border-white/10 pl-8">
                      {item.desc}
                    </p>
                    
                    <div className="pt-4 lg:pt-10">
                      <button className="group relative flex items-center space-x-10 text-white border border-white/10 px-8 py-4 lg:px-12 lg:py-6 rounded-full hover:bg-white hover:text-black transition-all duration-700">
                        <span className="text-[10px] lg:text-[11px] uppercase tracking-[0.4em] font-black">
                          Explore Experience
                        </span>
                        <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full border border-current flex items-center justify-center">
                          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Amenities;
