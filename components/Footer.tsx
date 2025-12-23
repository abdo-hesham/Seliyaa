
import React from 'react';
import { Instagram, Facebook, Twitter, Mail, ArrowUpRight } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-dark text-white pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-8">
              <div className="w-8 h-8 border border-white rotate-45 flex items-center justify-center">
                <span className="-rotate-45 font-serif font-bold text-sm">S</span>
              </div>
              <span className="font-serif text-2xl tracking-widest uppercase">Seliyaa</span>
            </div>
            <h3 className="text-4xl md:text-5xl font-serif mb-12 max-w-md leading-tight">
              Ready to find your <br /> <span className="italic text-desert-sand">Desert Home?</span>
            </h3>
            <div className="space-y-4 text-white/60 font-sans text-sm">
              <p>Seliyaa Hotel, Siwa Oasis, Matrouh Governorate, Egypt</p>
              <p>+20 123 456 7890</p>
              <p>hello@seliyaa-hotel.com</p>
            </div>
          </div>

          <div>
            <h4 className="font-sans font-bold uppercase tracking-widest text-xs mb-8 text-desert-sand">Quick Links</h4>
            <ul className="space-y-4 font-sans text-sm text-white/60">
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2">Rooms & Suites <ArrowUpRight size={12} /></a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2">Safari Adventures <ArrowUpRight size={12} /></a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2">Hot Springs <ArrowUpRight size={12} /></a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2">Our Story <ArrowUpRight size={12} /></a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2">Contact Us <ArrowUpRight size={12} /></a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-bold uppercase tracking-widest text-xs mb-8 text-desert-sand">Newsletter</h4>
            <p className="text-white/60 text-sm mb-6 leading-relaxed">Join our inner circle for exclusive updates and desert stories.</p>
            <div className="flex border-b border-white/20 pb-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-transparent border-none outline-none text-sm w-full font-sans"
              />
              <button className="text-white/40 hover:text-white transition-colors">
                <ArrowUpRight size={20} />
              </button>
            </div>
            <div className="flex gap-6 mt-12">
              <a href="#" className="text-white/40 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-white/40 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-white/40 hover:text-white transition-colors"><Twitter size={20} /></a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-widest font-sans font-medium text-white/30">
          <p>© 2025 Abdo Hesham. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
