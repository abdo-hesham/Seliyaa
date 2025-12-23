
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const experienceImages = [
  {
    url: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2050&auto=format&fit=crop',
    title: 'Morning Rituals',
    parallaxSpeed: -80,
    className: 'w-[180px] h-[240px] sm:w-[280px] sm:h-[380px] md:w-[350px] md:h-[480px] top-[10%] left-[2%] sm:left-[5%]'
  },
  {
    url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=2080&auto=format&fit=crop',
    title: 'Sun-Drenched Spaces',
    parallaxSpeed: 100,
    className: 'w-[150px] h-[200px] sm:w-[220px] sm:h-[300px] md:w-[320px] md:h-[420px] top-[12%] right-[2%] sm:right-[8%]'
  },
  {
    url: 'https://images.unsplash.com/photo-1544161513-0179fe746fd5?q=80&w=2070&auto=format&fit=crop',
    title: 'The Infinite Horizon',
    parallaxSpeed: -160,
    className: 'w-[220px] h-[140px] sm:w-[300px] sm:h-[200px] md:w-[450px] md:h-[300px] bottom-[15%] left-[5%] sm:left-[12%]'
  },
  {
    url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070&auto=format&fit=crop',
    title: 'Architectural Silences',
    parallaxSpeed: 60,
    className: 'w-[160px] h-[220px] sm:w-[250px] sm:h-[350px] md:w-[380px] md:h-[520px] bottom-[10%] right-[2%] sm:right-[15%]'
  },
  {
    url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2070&auto=format&fit=crop',
    title: 'Nocturnal Whispers',
    parallaxSpeed: -40,
    className: 'w-[120px] h-[160px] sm:w-[180px] sm:h-[240px] md:w-[240px] md:h-[320px] top-[50%] left-[35%] sm:left-[40%]'
  }
];

const Rooms: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const images = gsap.utils.toArray('.exp-image-wrapper');
      
      images.forEach((img: any) => {
        const speed = parseFloat(img.getAttribute('data-speed') || '0');
        
        gsap.to(img, {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          }
        });

        gsap.from(img, {
          opacity: 0,
          scale: 0.8,
          y: 60,
          duration: 2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: img,
            start: 'top 95%',
          }
        });
      });

      gsap.from('.exp-heading', {
        y: 80,
        opacity: 0,
        duration: 2.5,
        ease: 'expo.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.exp-heading',
          start: 'top 85%',
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      className="relative min-h-[140vh] sm:min-h-[160vh] md:min-h-[200vh] bg-[#080808] overflow-hidden py-24 md:py-32 flex flex-col items-center"
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      </div>

      <div className="relative z-10 text-center max-w-7xl px-6 mt-20 md:mt-40">
        <div className="overflow-hidden mb-4">
          <span className="exp-heading block text-desert-sand/40 text-[10px] md:text-xs uppercase tracking-[0.8em] font-black">
            Seliyaa HEIGHT HOTEL
          </span>
        </div>
        
        <h2 className="exp-heading font-serif text-5xl md:text-8xl lg:text-[10rem] text-white leading-[0.9] tracking-tighter">
          More than <br /> 
          <span className="italic font-extralight text-white/80">a stay —</span> 
          <br className="md:hidden" />
          <span className="md:ml-4">an experience.</span>
        </h2>
      </div>

      {/* Responsive Collage Grid - Using pointer-events-auto for children on mobile */}
      <div className="absolute inset-0 z-0 pointer-events-none sm:pointer-events-auto">
        {experienceImages.map((img, idx) => (
          <div
            key={idx}
            data-speed={img.parallaxSpeed}
            className={`exp-image-wrapper absolute group cursor-pointer pointer-events-auto overflow-hidden rounded-sm transition-shadow duration-700 hover:shadow-[0_40px_80px_rgba(0,0,0,0.8)] ${img.className}`}
            onClick={() => setSelectedImg(img.url)}
          >
            <div className="relative w-full h-full overflow-hidden">
                <img
                  src={img.url}
                  alt={img.title}
                  className="w-full h-full object-cover transform transition-transform duration-[1.5s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-700"></div>
                
                <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  <p className="text-white font-serif italic text-sm sm:text-lg tracking-wide">{img.title}</p>
                </div>
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 md:p-12"
          >
            <div 
              className="absolute inset-0 bg-black/95 backdrop-blur-3xl"
              onClick={() => setSelectedImg(null)}
            ></div>
            
            <motion.button
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              className="absolute top-6 right-6 sm:top-10 sm:right-10 text-white/50 hover:text-white transition-colors z-[210]"
              onClick={() => setSelectedImg(null)}
            >
              {/* Fix: removed invalid md:size prop and used responsive tailwind classes instead */}
              <X strokeWidth={1} className="w-8 h-8 md:w-10 md:h-10" />
            </motion.button>

            <motion.div 
              layoutId={selectedImg}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              className="relative w-full h-full max-w-6xl max-h-[85vh] z-[210] overflow-hidden rounded-sm shadow-2xl"
            >
              <img
                src={selectedImg}
                alt="Selected Experience"
                className="w-full h-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Rooms;
