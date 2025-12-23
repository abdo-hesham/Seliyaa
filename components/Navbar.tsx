
import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-700 ${isScrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/5 py-3 md:py-4' : 'bg-transparent py-6 md:py-8'}`}>
      {/* Enhanced top gradient for legibility on transparent state */}
      {!isScrolled && (
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-transparent h-48 pointer-events-none -z-10"></div>
      )}
      
      <div className="max-w-full mx-auto px-4 md:px-16">
        <div className="flex justify-between items-center relative">
          
          {/* Left Section: Menu & Language */}
          <div className="flex items-center space-x-4 md:space-x-12 z-20">
            <button 
              onClick={onMenuClick}
              className="flex items-center space-x-3 md:space-x-6 px-1 md:px-2 group"
              aria-label="Open Menu"
            >
              <div className="flex flex-col space-y-1.5 md:space-y-2 items-end">
                <span className="w-6 md:w-8 h-[1px] bg-white group-hover:w-10 transition-all duration-500"></span>
                <span className="w-4 md:w-5 h-[1px] bg-white group-hover:w-10 transition-all duration-500"></span>
              </div>
              <span className="hidden sm:inline text-[9px] md:text-[10px] uppercase tracking-[0.5em] font-bold text-white group-hover:text-desert-sand transition-colors">Menu</span>
            </button>
            
            <div className="hidden lg:flex items-center space-x-6 text-[10px] uppercase tracking-[0.3em] font-bold text-white/30">
              <button className="hover:text-white transition-colors">AR</button>
              <span className="w-px h-3 bg-white/10"></span>
              <button className="text-white">EN</button>
            </div>
          </div>

          {/* Center: Brand Identity - Perfectly Centered */}
          <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
            <span className="font-serif text-xl sm:text-2xl md:text-5xl tracking-[0.1em] sm:tracking-[0.2em] md:tracking-[0.25em] italic text-white select-none transition-all">
              Seliyaa
            </span>
          </div>

          {/* Right: Booking */}
          <div className="flex items-center z-20">
            <button className="flex items-center space-x-2 sm:space-x-3 md:space-x-5 bg-white text-neutral-dark px-4 sm:px-6 md:px-10 py-2.5 sm:py-3 md:py-5 rounded-full hover:bg-desert-terracotta hover:text-white transition-all duration-500 group shadow-2xl">
              <span className="text-[8px] sm:text-[9px] md:text-[10px] uppercase tracking-[0.1em] sm:tracking-[0.2em] md:tracking-[0.3em] font-black">Reserve</span>
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1 hidden xs:block" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
