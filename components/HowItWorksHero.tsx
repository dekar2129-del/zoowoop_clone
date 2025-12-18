import React from 'react';

const HowItWorksHero: React.FC = () => {
  return (
    <section className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-16">
        
        {/* Left Visual - Red Door & Basket */}
        <div className="relative">
             {/* Red Door Simulation */}
             <div className="w-48 h-80 bg-[#FF3333] border-4 border-[#D32F2F] relative shadow-lg">
                 {/* Door Panels */}
                 <div className="absolute top-4 left-4 right-4 h-32 border-2 border-[#B71C1C] bg-[#FF5252]"></div>
                 <div className="absolute bottom-4 left-4 right-4 h-32 border-2 border-[#B71C1C] bg-[#FF5252]"></div>
                 {/* Handle */}
                 <div className="absolute top-1/2 right-4 w-3 h-3 bg-yellow-400 rounded-full shadow-sm"></div>
             </div>
             
             {/* Basket Simulation */}
             <div className="absolute -bottom-2 -right-12 w-32">
                 <img src="https://picsum.photos/seed/laundrybasket/200/200" alt="Basket" className="w-full object-contain drop-shadow-xl" />
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black text-white text-[10px] px-1 font-bold">ZOWOOP</div>
             </div>
        </div>

        {/* Right Content */}
        <div className="text-center md:text-left pt-10 md:pt-0">
          <h1 className="text-5xl md:text-6xl font-bold text-[#333] mb-4 tracking-tight">
            How Zowoop Works
          </h1>
          <p className="text-xl text-gray-600 font-medium">
            Less mess, less stress - ZoWoop it away
          </p>
        </div>

      </div>
    </section>
  );
};

export default HowItWorksHero;