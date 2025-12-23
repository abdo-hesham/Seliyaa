
import React from 'react';
import { Play } from 'lucide-react';

const Safari: React.FC = () => {
  return (
    <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden bg-neutral-dark">
      {/* Background with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/1029/1920/1080" 
          alt="Sahara Desert Dunes" 
          className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-dark to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-block px-4 py-1 bg-oasis-orange text-white text-[10px] uppercase tracking-[0.3em] font-bold mb-6">
            Bucket List Experience
          </span>
          <h2 className="text-white font-serif text-5xl md:text-7xl mb-8 leading-tight">
            Embark on an <br /> <span className="italic">Unforgettable Safari</span>
          </h2>
          <p className="text-white/80 text-lg mb-12 font-sans max-w-lg leading-relaxed">
            From the mystical White Desert to the rolling dunes of the Great Sand Sea, our private expeditions offer a glimpse into the heart of the Sahara like never before.
          </p>
          <div className="flex items-center gap-8">
            <button className="group flex items-center gap-4">
              <span className="w-16 h-16 rounded-full border border-white flex items-center justify-center group-hover:bg-white group-hover:text-neutral-dark transition-all duration-500">
                <Play size={20} fill="currentColor" />
              </span>
              <span className="text-white uppercase tracking-widest text-sm font-semibold border-b border-transparent group-hover:border-white transition-all">Watch the Journey</span>
            </button>
            <button className="px-8 py-4 bg-desert-terracotta text-white uppercase tracking-widest text-xs font-bold hover:shadow-[0_0_30px_rgba(193,112,84,0.4)] transition-all">
              Book Adventure
            </button>
          </div>
        </div>

        <div className="hidden lg:grid grid-cols-2 gap-6 relative">
          <div className="space-y-6 translate-y-12">
            <div className="h-64 rounded-sm overflow-hidden border border-white/10 group">
              <img src="https://picsum.photos/id/1031/500/500" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt="Jeep Safari" />
            </div>
            <div className="h-48 rounded-sm overflow-hidden border border-white/10 group">
              <img src="https://picsum.photos/id/1033/500/500" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt="Camping under stars" />
            </div>
          </div>
          <div className="space-y-6">
            <div className="h-48 rounded-sm overflow-hidden border border-white/10 group">
              <img src="https://picsum.photos/id/1035/500/500" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt="Desert landscape" />
            </div>
            <div className="h-64 rounded-sm overflow-hidden border border-white/10 group">
              <img src="https://picsum.photos/id/1038/500/500" className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700" alt="Dinner in dunes" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Safari;
