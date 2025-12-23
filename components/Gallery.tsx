
import React from 'react';

const photos = [
  { url: 'https://picsum.photos/id/1041/600/800', size: 'tall' },
  { url: 'https://picsum.photos/id/1042/600/400', size: 'small' },
  { url: 'https://picsum.photos/id/1044/600/400', size: 'small' },
  { url: 'https://picsum.photos/id/1045/800/600', size: 'wide' },
  { url: 'https://picsum.photos/id/1047/600/800', size: 'tall' },
  { url: 'https://picsum.photos/id/1048/600/400', size: 'small' },
];

const Gallery: React.FC = () => {
  return (
    <section className="py-32 bg-desert-sand/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-desert-terracotta uppercase tracking-[0.4em] text-xs font-bold mb-4 block">Visual Journey</span>
          <h2 className="text-neutral-dark font-serif text-5xl md:text-7xl">The Vibe of Seliyaa</h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {photos.map((photo, i) => (
            <div key={i} className="relative overflow-hidden group cursor-pointer break-inside-avoid">
              <img 
                src={photo.url} 
                alt={`Seliyaa Gallery ${i}`} 
                className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-neutral-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                 <span className="text-white font-serif italic text-2xl">View Story</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
           <button className="px-12 py-5 border-2 border-neutral-dark text-neutral-dark font-sans uppercase tracking-widest text-sm font-bold hover:bg-neutral-dark hover:text-white transition-all">
             View Full Gallery
           </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
