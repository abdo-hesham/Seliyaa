
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const UVP: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const innerImageRef = useRef<HTMLImageElement>(null);
  const finalTitleRef = useRef<HTMLDivElement>(null);

  const paragraphText = "Nestled in the heart of the dunes, Seliyaa Hotel is a modern retreat where adventure and luxury exist in perfect harmony. Inspired by the spirit of exploration, the hotel offers a seamless blend of sleek design, breathtaking oasis landscapes, and world-class comfort.";
  
  const emphasizedWords = ["Seliyaa", "Hotel", "modern", "retreat", "spirit", "exploration,", "oasis", "landscapes,", "world-class", "comfort."];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger);

      const words = gsap.utils.toArray<HTMLElement>('.uvp-word');
      
      // Initial State Setup
      gsap.set(words, { opacity: 0.1, y: 15, filter: 'blur(8px)' });
      gsap.set(imageWrapperRef.current, { 
        opacity: 0, 
        scale: 0.8, 
        y: 300,
        width: "480px", 
        height: "320px",
        borderRadius: "160px",
        position: 'absolute',
        top: '55%',
        left: '50%',
        xPercent: -50,
        yPercent: -50,
        rotateX: 15,
        transformPerspective: 1000
      });
      gsap.set(innerImageRef.current, { scale: 1.8 });

      // Main Pinned Scrollytelling Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top', 
          end: '+=900%', 
          scrub: 2, // Increased for smoother "inertia"
          pin: true,
          anticipatePin: 1,
        }
      });

      // 1. Word-by-Word Highlight Reveal
      tl.to(words, {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        stagger: 0.15,
        duration: 4,
        ease: 'power2.out',
      });

      tl.to({}, { duration: 1.5 }); // Extra beat of silence

      // 2. Elegant Text Dissolve & Move
      tl.to(textContainerRef.current, {
        y: -100,
        opacity: 0,
        filter: 'blur(40px)',
        duration: 2.5,
        ease: 'power3.inOut'
      });

      // 3. Immersive Image Takeover (Transition from small pill to full viewport)
      tl.to(imageWrapperRef.current, {
        opacity: 1,
        y: 0,
        width: '100vw',
        height: '100vh',
        scale: 1,
        rotateX: 0,
        borderRadius: '0px',
        duration: 5,
        ease: 'power3.inOut' // Smoother than expo for scroll
      }, "-=1.5");

      tl.to(innerImageRef.current, {
        scale: 1.02,
        duration: 5,
        ease: 'power3.inOut'
      }, "<");

      // 4. Final Cinematic Overlay Title Reveal
      tl.fromTo(finalTitleRef.current, 
        { opacity: 0, y: 80, filter: 'blur(30px)', scale: 1.1 },
        { opacity: 1, y: 0, filter: 'blur(0px)', scale: 1, duration: 3, ease: 'power4.out' },
        "-=2.5"
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  const wordList = paragraphText.split(' ');

  return (
    <section 
      ref={containerRef} 
      className="relative w-full h-screen bg-[#040404] overflow-hidden flex flex-col items-center justify-start"
    >
      {/* Background Atmosphere Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20 -z-10">
        <div className="absolute top-[10%] left-[5%] w-[60vw] h-[60vw] bg-desert-terracotta/5 blur-[200px] rounded-full"></div>
        <div className="absolute bottom-[10%] right-[5%] w-[60vw] h-[60vw] bg-oasis-blue/5 blur-[200px] rounded-full"></div>
      </div>

      <div className="relative w-full h-full flex flex-col items-center justify-start z-10 px-6 sm:px-10">
        
        {/* Main Text Content */}
        <div 
          ref={textContainerRef} 
          className="max-w-[1300px] px-2 sm:px-6 md:px-20 text-center z-10 pt-[30vh] md:pt-[42vh]"
        >
          <p className="font-serif text-3xl md:text-3xl lg:text-[46px] leading-[1.2] md:leading-[1.35] flex flex-wrap justify-center gap-x-[0.2em] md:gap-x-[0.3em] gap-y-3 md:gap-y-8">
            {wordList.map((word, i) => {
              const isEmphasized = emphasizedWords.some(emp => word.includes(emp));
              return (
                <span 
                  key={i} 
                  className={`uvp-word inline-block will-change-transform ${
                    isEmphasized ? 'font-medium text-white italic' : 'text-white/60'
                  }`}
                >
                  {word}
                </span>
              );
            })}
          </p>
        </div>

        {/* Expanding Cinematic Image Layer */}
        <div 
          ref={imageWrapperRef}
          className="overflow-hidden z-20 shadow-[0_150px_300px_rgba(0,0,0,1)] border border-white/5 will-change-transform"
        >
          <div className="absolute inset-0 z-20 pointer-events-none opacity-[0.2] mix-blend-overlay">
            <div className="w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat"></div>
          </div>

          <img 
            ref={innerImageRef}
            src="https://images.unsplash.com/photo-1544161513-0179fe746fd5?q=80&w=2070&auto=format&fit=crop" 
            alt="The Seliyaa Experience" 
            className="w-full h-full object-cover block will-change-transform"
          />
          
          <div className="absolute inset-0 bg-black/50 z-30 flex flex-col items-center justify-center">
             <div ref={finalTitleRef} className="text-center opacity-0 transform px-8">
                <span className="text-white/40 font-sans text-[10px] md:text-xs uppercase tracking-[2em] mb-12 block font-black">Escape to your</span>
                <h4 className="text-white font-serif italic text-6xl md:text-[11rem] tracking-tighter leading-none select-none">Sanctuary</h4>
                <div className="mt-28 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24 opacity-20">
                  <div className="w-24 md:w-56 h-px bg-white"></div>
                  <span className="text-[10px] md:text-[12px] uppercase tracking-[1.2em] text-white font-bold whitespace-nowrap">Siwa Oasis, Egypt</span>
                  <div className="w-24 md:w-56 h-px bg-white"></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UVP;
