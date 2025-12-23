
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  const meshRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtle float for the terrain mesh
      gsap.to(meshRef.current, {
        y: -20,
        x: 10,
        duration: 8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      // Entrance animation for content
      gsap.from('.contact-animate', {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 70%',
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-screen bg-[#080808] flex flex-col lg:flex-row overflow-hidden border-t border-white/5"
    >
      {/* Left Column: Information & Form */}
      <div className="w-full lg:w-[45%] p-8 md:p-16 lg:p-24 flex flex-col justify-between min-h-screen relative z-10">
        
        {/* Brand Logo */}
        <div className="mb-20 contact-animate">
          <h2 className="font-serif italic text-white text-7xl md:text-9xl tracking-tight leading-none select-none">
            Seliyaa
          </h2>
        </div>

        {/* Contact Details */}
        <div className="space-y-12 mb-20">
          <div className="contact-animate">
            <span className="block text-white/30 text-[10px] uppercase tracking-[0.4em] font-black mb-4">Location</span>
            <p className="text-white/80 font-sans text-lg">Siwa Oasis, Western Desert, Egypt</p>
          </div>

          <div className="contact-animate">
            <span className="block text-white/30 text-[10px] uppercase tracking-[0.4em] font-black mb-4">Phone Number</span>
            <p className="text-white/80 font-sans text-lg">+20 (0) 12 456 7890</p>
          </div>

          <div className="contact-animate">
            <span className="block text-white/30 text-[10px] uppercase tracking-[0.4em] font-black mb-4">E-mail</span>
            <p className="text-white/80 font-sans text-lg">concierge@seliyaa-hotel.com</p>
          </div>
        </div>

        {/* Lead Form */}
        <div className="contact-animate">
          <span className="block text-white/30 text-[10px] uppercase tracking-[0.4em] font-black mb-8">Get in touch</span>
          <div className="flex items-center space-x-6 group border-b border-white/10 pb-4 max-w-md">
            <input 
              type="text" 
              placeholder="Enter your name" 
              className="bg-transparent border-none outline-none text-white font-sans text-lg w-full placeholder:text-white/10"
            />
            <button className="flex items-center space-x-4 text-white hover:text-desert-sand transition-colors">
              <span className="text-[10px] uppercase tracking-[0.3em] font-black whitespace-nowrap">Next</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Legal Bottom */}
        <div className="mt-20 contact-animate">
          <p className="text-white/20 text-[10px] uppercase tracking-[0.4em] font-bold">
            © 2025 Abdo Hesham. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Right Column: Topography Mesh & Interactive Location */}
      <div className="hidden lg:flex w-full lg:w-[55%] relative items-center justify-center bg-[#0a0a0a]">
        
        {/* Terrain Mesh (Simulated with SVG Pattern) */}
        <div 
          ref={meshRef}
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 100 C 20 0, 50 0, 100 100' stroke='%23ffffff' fill='none' stroke-opacity='0.2'/%3E%3C/svg%3E")`,
            backgroundSize: '150px 150px',
            maskImage: 'radial-gradient(circle at center, black, transparent 80%)'
          }}
        ></div>

        {/* Decorative Light Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-white/5 blur-[120px] rounded-full pointer-events-none"></div>

        {/* Location Circle Button */}
        <div className="relative z-20 group cursor-pointer contact-animate">
          <div className="w-48 h-48 rounded-full border border-white/10 flex items-center justify-center relative transition-all duration-700 group-hover:border-white/40 group-hover:scale-110">
            {/* Animated Ring */}
            <div className="absolute inset-0 rounded-full border border-white/5 animate-ping opacity-20"></div>
            
            <div className="flex items-center space-x-4 text-white">
              <span className="text-[10px] uppercase tracking-[0.4em] font-black">Location</span>
              <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-500" />
            </div>
          </div>
        </div>

        {/* Socials Bottom Right */}
        <div className="absolute bottom-16 right-16 flex items-center space-x-12 contact-animate">
          {['Instagram', 'Facebook', 'Youtube'].map((social) => (
            <a 
              key={social} 
              href="#" 
              className="text-white/30 text-[10px] uppercase tracking-[0.3em] font-black hover:text-white transition-colors"
            >
              {social}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
