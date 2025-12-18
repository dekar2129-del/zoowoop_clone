import React from 'react';

const BusinessFinalCTA: React.FC = () => {
  return (
    <div className="relative">
        {/* Banner Image */}
        <div className="relative h-[500px] w-full">
            <img 
                src="https://picsum.photos/seed/livingroom2/1920/600" 
                alt="Interior" 
                className="w-full h-full object-cover"
            />
            {/* Overlay Text */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                <h2 className="text-white font-bold text-4xl md:text-6xl text-center max-w-5xl drop-shadow-lg px-4">
                    You Live, We Clean — Zowoopers at Your Service.
                </h2>
            </div>
        </div>

        {/* Orange Strip */}
        <div className="bg-primary py-8 text-center relative z-10">
            <h3 className="text-white font-serif text-3xl font-bold">
                Grab 25% Discount on first order
            </h3>
        </div>
    </div>
  );
};

export default BusinessFinalCTA;