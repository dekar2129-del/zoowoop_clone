import React from 'react';
import { METRO_AREAS } from '../constants';

const BusinessMetro: React.FC = () => {
  return (
    <section className="py-24 bg-white">
       <div className="max-w-7xl mx-auto px-6">
         <h2 className="text-4xl md:text-5xl font-bold mb-16 text-[#1B365D]">
           <span className="bg-purple-100 px-2">ZoWoop serves these metro areas:</span>
         </h2>

         <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {METRO_AREAS.map((area, idx) => (
                <div key={idx} className="group cursor-pointer">
                    <div className="rounded-xl overflow-hidden mb-4 shadow-sm aspect-video">
                        <img 
                            src={area.image} 
                            alt={area.name} 
                            className="w-full h-full object-cover transition duration-300 group-hover:scale-105" 
                        />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">{area.name}</h3>
                </div>
            ))}
         </div>
       </div>
    </section>
  );
};

export default BusinessMetro;