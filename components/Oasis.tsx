
import React from 'react';
import { MapPin } from 'lucide-react';

const Oasis: React.FC = () => {
  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-desert-beige/50 -z-0"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="order-2 lg:order-1">
            <div className="relative group cursor-crosshair">
              <div className="aspect-[3/4] overflow-hidden rounded-sm">
                 <img 
                  src="https://picsum.photos/id/1040/800/1000" 
                  alt="Ancient Siwa" 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-white font-sans text-xs uppercase tracking-widest bg-neutral-dark/40 px-4 py-2 backdrop-blur-sm">View Location</span>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-3 text-oasis-blue mb-6">
              <MapPin size={20} />
              <span className="uppercase tracking-[0.3em] font-sans text-sm font-semibold">Siwa, Egypt</span>
            </div>
            <h2 className="text-neutral-dark font-serif text-5xl md:text-7xl mb-10 leading-tight">
              A History Written <br /> in <span className="text-desert-terracotta italic">Salt and Stars</span>
            </h2>
            <div className="space-y-6 text-neutral-medium text-lg font-sans leading-relaxed">
              <p>
                Siwa is not just a destination; it's a living myth. Home to the Temple of the Oracle where Alexander the Great sought confirmation of his divinity, this oasis has remained isolated for centuries, preserving a unique culture and language.
              </p>
              <p>
                Seliyaa is located just minutes away from the Shali Fortress, an 11th-century mud-brick citadel that overlooks the town. Our guests are encouraged to explore the narrow lanes and discover the secrets of this desert stronghold.
              </p>
            </div>
            
            <div className="mt-12 flex items-center gap-12">
               <div>
                 <span className="block text-3xl font-serif text-neutral-dark mb-1">300km</span>
                 <span className="text-xs uppercase tracking-widest text-neutral-medium">From Nearest City</span>
               </div>
               <div className="w-px h-12 bg-neutral-dark/10"></div>
               <div>
                 <span className="block text-3xl font-serif text-neutral-dark mb-1">2000+</span>
                 <span className="text-xs uppercase tracking-widest text-neutral-medium">Years of History</span>
               </div>
            </div>
            
            <button className="mt-16 px-10 py-5 bg-oasis-blue text-white uppercase tracking-widest text-xs font-bold hover:bg-neutral-dark transition-all">
              Discover the Oasis
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Oasis;
