import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#F8FAFC] overflow-hidden">
      <h2 className="text-center text-3xl md:text-5xl font-serif text-[#1B365D] mb-16 px-4">
        See what happy customers are saying about ZoWoop
      </h2>

      <div className="relative">
        {/* Left Hand Illustration (Abstract representation) */}
        <div className="absolute left-0 bottom-0 z-10 hidden xl:block">
             <div className="w-64 h-64 bg-orange-300 rounded-tr-full opacity-50 transform translate-y-1/2 -translate-x-10"></div>
             {/* This would be an SVG of the hand holding phone in a real app */}
        </div>

        <div className="flex gap-6 overflow-x-auto px-6 md:px-20 pb-10 snap-x scrollbar-hide">
            {TESTIMONIALS.map((t, idx) => (
                <div key={idx} className="flex-none w-80 bg-white rounded-2xl p-6 shadow-md snap-center border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                        <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                        <div>
                            <div className="font-bold text-gray-900">{t.name}</div>
                            <div className="text-xs text-gray-500">from <br/><span className="font-semibold text-black">{t.location}</span></div>
                        </div>
                    </div>
                    
                    <div className="flex text-primary mb-4">
                        {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>

                    <p className="text-sm text-gray-600 leading-relaxed">
                        {t.text}
                    </p>
                </div>
            ))}
             {/* Duplicate for visual length */}
             {TESTIMONIALS.map((t, idx) => (
                <div key={`dup-${idx}`} className="flex-none w-80 bg-white rounded-2xl p-6 shadow-md snap-center border border-gray-100">
                    <div className="flex items-center gap-4 mb-4">
                        <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                        <div>
                            <div className="font-bold text-gray-900">{t.name}</div>
                            <div className="text-xs text-gray-500">from <br/><span className="font-semibold text-black">{t.location}</span></div>
                        </div>
                    </div>
                    
                    <div className="flex text-primary mb-4">
                        {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>

                    <p className="text-sm text-gray-600 leading-relaxed">
                        {t.text}
                    </p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;