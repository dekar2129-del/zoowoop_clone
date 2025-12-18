import React from 'react';
import premiumPhoto from '../images/premium_photo-1664910246383-5fa0068c6e6a-2048x1365.jpg';
import image7 from '../images/7.jpg';

const ServicesHowItWorks: React.FC = () => {
  return (
    <section className="bg-gradient-to-r from-black via-gray-900 to-black text-white py-12 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
        
        <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">How it Works</h2>
            <p className="text-gray-300 text-lg leading-relaxed max-w-xl">
                Our Professional ZoWoopers will pick up your laundry, clean it according to best practices and your preferences, and deliver it back neatly folded—right to your door.
            </p>
        </div>

        <div className="md:w-1/2 flex justify-center md:justify-end relative">
            {/* Phone Mockups Visualization */}
            <div className="relative w-[300px] h-[300px] md:h-[250px]">
                 <img 
                    src={premiumPhoto} 
                    alt="Mobile App Screen" 
                    className="absolute right-12 top-0 w-40 rounded-xl shadow-2xl border-4 border-gray-800 rotate-[-10deg] z-10"
                 />
                 <img 
                    src={image7} 
                    alt="Mobile App Screen 2" 
                    className="absolute right-0 top-10 w-40 rounded-xl shadow-2xl border-4 border-gray-800 rotate-[5deg] z-20"
                 />
            </div>
        </div>

      </div>
    </section>
  );
};

export default ServicesHowItWorks;