import React from 'react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-[80vh] w-full overflow-hidden bg-stone-50">
      {/* Background Image: Light, elegant, wedding theme with gold accents */}
      <img 
        src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=2070&auto=format&fit=crop" 
        alt="Golden wedding cake and stationery" 
        className="absolute inset-0 w-full h-full object-cover opacity-100"
      />
      
      {/* Light gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-stone-50/95 via-stone-50/60 to-transparent" />
      
      <div className="absolute inset-0 flex flex-col items-start justify-center px-8 md:px-20 max-w-7xl mx-auto animate-fade-in-up">
        <span className="text-amber-600 uppercase tracking-[0.3em] text-xs md:text-sm mb-6 bg-white/80 backdrop-blur-md px-6 py-2 rounded-sm border-l-4 border-amber-400 shadow-sm">
          Jay's Creations Exclusive
        </span>
        <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-stone-800 mb-6 leading-tight">
          Love in Every <br/> 
          <span className="text-amber-500 italic drop-shadow-sm">Golden Detail</span>
        </h2>
        <p className="text-stone-600 max-w-lg mb-10 font-light text-lg md:text-xl leading-relaxed">
           Discover our collection of bespoke cards, golden wrapped cake boxes, and elegant keepsakes arranged beautifully for your special day.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-stone-900 text-white px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-rose-400 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
            Shop Stationery
          </button>
          <button className="bg-white/80 backdrop-blur text-stone-900 border border-stone-300 px-10 py-4 uppercase tracking-widest text-xs font-bold hover:bg-amber-50 hover:border-amber-300 hover:text-amber-800 transition-all duration-300">
            View Cake Boxes
          </button>
        </div>
      </div>
    </div>
  );
};