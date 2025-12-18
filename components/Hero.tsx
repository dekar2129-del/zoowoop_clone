import React from 'react';
import { Search } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="bg-primary pt-16 pb-32 px-4 relative overflow-hidden">
      {/* Decorative Elements - Stars Left */}
      <div className="absolute left-10 top-20 text-yellow-300 opacity-80 hidden lg:block">
        <svg width="80" height="80" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M50 0L55 40L95 50L55 60L50 100L45 60L5 50L45 40L50 0Z" fill="none"/>
            <path d="M80 10L82 25L95 30L82 35L80 50L78 35L65 30L78 25L80 10Z" transform="translate(-10, 10)" fill="none"/>
        </svg>
      </div>

      {/* Decorative Elements - Clothes Right */}
       <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-10 hidden lg:block">
        <img src="https://picsum.photos/seed/clothes/300/300" alt="Folded Clothes" className="w-48 h-48 object-cover rounded-xl rotate-12 shadow-xl border-4 border-white/20" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight uppercase font-sans">
          Laundry & Home Cleaning<br />
          Delivered at Your Doorstep
        </h1>

        <div className="inline-block mb-10 relative">
          <span className="text-white text-lg md:text-xl font-medium border-b-2 border-white/50 pb-1">
            $20 Off On your first Order
          </span>
        </div>

        <div className="max-w-xl mx-auto relative">
          <input 
            type="email" 
            placeholder="Enter Email to get the App" 
            className="w-full py-4 pl-6 pr-16 rounded-full text-gray-700 outline-none shadow-lg text-lg placeholder:text-gray-400"
          />
          <button className="absolute right-2 top-2 bg-primary hover:bg-orange-600 text-white p-2.5 rounded-full transition shadow-md">
            <Search className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;