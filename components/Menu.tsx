
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { X, ArrowRight, Instagram, Facebook, Youtube } from 'lucide-react';

interface MenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const navLinks = [
  { label: 'Accommodations', href: '#' },
  { label: 'Experiences', href: '#' },
  { label: 'Siwa Oasis', href: '#' },
  { label: 'Our Story', href: '#' },
  { label: 'Concierge', href: '#' },
  { label: 'Contact', href: '#' }
];

const Menu: React.FC<MenuProps> = ({ isOpen, onClose }) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const tl = gsap.timeline();

      tl.to(menuRef.current, { visibility: 'visible', duration: 0 });
      tl.to(overlayRef.current, { opacity: 1, duration: 0.8, ease: 'power2.out' }, 0);
      tl.to(panelRef.current, { x: 0, duration: 1.2, ease: 'expo.out' }, 0);
      
      tl.from('.menu-link', {
        x: -40,
        opacity: 0,
        stagger: 0.08,
        duration: 1,
        ease: 'power3.out'
      }, 0.3);

      tl.from('.menu-footer', {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
      }, 0.8);
    } else {
      document.body.style.overflow = 'unset';
      const tl = gsap.timeline();
      
      tl.to(panelRef.current, { x: '-100%', duration: 0.8, ease: 'expo.in' });
      tl.to(overlayRef.current, { opacity: 0, duration: 0.8, ease: 'power2.in' }, 0);
      tl.to(menuRef.current, { visibility: 'hidden', duration: 0 });
    }
  }, [isOpen]);

  return (
    <div 
      ref={menuRef} 
      className="fixed inset-0 z-[200] invisible"
    >
      {/* Dimmed Overlay */}
      <div 
        ref={overlayRef}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-md opacity-0 transition-opacity cursor-pointer"
      ></div>

      {/* Main Panel */}
      <div 
        ref={panelRef}
        className="absolute top-0 left-0 w-full md:w-[450px] lg:w-[550px] h-full bg-[#0a0a0a] border-r border-white/5 shadow-2xl translate-x-[-100%] flex flex-col justify-between"
      >
        {/* Header */}
        <div className="p-10 flex justify-between items-center border-b border-white/5">
          <span className="font-serif text-2xl italic text-white tracking-widest">Seliyaa</span>
          <button 
            onClick={onClose}
            className="group flex items-center space-x-4 text-white/40 hover:text-white transition-colors"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-black">Close</span>
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:rotate-90 transition-transform duration-500">
              <X size={18} />
            </div>
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-grow flex flex-col justify-center px-10 md:px-20 space-y-8 md:space-y-12">
          {navLinks.map((link, idx) => (
            <a 
              key={link.label}
              href={link.href}
              className="menu-link group block relative overflow-hidden"
              onClick={onClose}
            >
              <div className="flex items-center space-x-8">
                <span className="text-desert-sand/20 font-serif italic text-xl md:text-2xl">0{idx + 1}</span>
                <span className="text-white font-serif text-4xl md:text-6xl lg:text-7xl leading-none tracking-tighter group-hover:italic group-hover:text-desert-sand transition-all duration-500">
                  {link.label}
                </span>
                <ArrowRight 
                  size={32} 
                  className="text-desert-sand opacity-0 -translate-x-10 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-700" 
                />
              </div>
            </a>
          ))}
        </nav>

        {/* Footer */}
        <div className="menu-footer p-10 md:p-20 border-t border-white/5">
          <div className="grid grid-cols-2 gap-10">
            <div>
              <span className="block text-white/20 text-[10px] uppercase tracking-[0.4em] font-black mb-6">Inquiries</span>
              <p className="text-white/60 font-sans text-sm hover:text-white transition-colors cursor-pointer">concierge@seliyaa.com</p>
              <p className="text-white/60 font-sans text-sm mt-2 hover:text-white transition-colors cursor-pointer">+20 123 456 7890</p>
            </div>
            <div className="flex flex-col justify-end items-end space-y-6">
              <span className="block text-white/20 text-[10px] uppercase tracking-[0.4em] font-black">Follow Us</span>
              <div className="flex space-x-8">
                <Instagram size={18} className="text-white/40 hover:text-white transition-colors cursor-pointer" />
                <Facebook size={18} className="text-white/40 hover:text-white transition-colors cursor-pointer" />
                <Youtube size={18} className="text-white/40 hover:text-white transition-colors cursor-pointer" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
