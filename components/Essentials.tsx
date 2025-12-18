import React from 'react';
import { Play } from 'lucide-react';

const Essentials: React.FC = () => {
  return (
    <section className="py-24 max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
      
      {/* Left Typography */}
      <div className="flex-1">
        <h2 className="text-6xl md:text-8xl font-serif text-[#0F3460] leading-tight">
            Your First<br />
            Pickup<br />
            <span className="text-[#87CEEB]">Essentials.</span>
        </h2>
      </div>

      {/* Right Content */}
      <div className="flex-1 space-y-12">
        <ul className="space-y-8 text-lg md:text-xl text-gray-800 leading-relaxed">
            <li className="flex gap-3">
                <span className="text-black text-2xl">•</span>
                <span>Your Valet will always arrive between 7pm and 10pm.</span>
            </li>
            <li className="flex gap-3">
                <span className="text-black text-2xl">•</span>
                <span>At 5:30pm, we’ll text you a 30-minute ETA window.</span>
            </li>
            <li className="flex gap-3">
                <span className="text-black text-2xl">•</span>
                <span>We’ll also send a link to track your Valet, and your order once it’s picked up.</span>
            </li>
            <li className="flex gap-3">
                <span className="text-black text-2xl">•</span>
                <span>Your Valet will bring your free, personalized Rinse bags. Just have your clothes ready by the door!</span>
            </li>
        </ul>

        {/* Highlight Box */}
        <div className="bg-[#F3EFE7] p-4 rounded border border-gray-200 flex items-center gap-6 shadow-sm w-full max-w-md">
            <div className="relative">
                <div className="bg-[#EF4444] rounded-full p-4 w-16 h-16 flex items-center justify-center relative overflow-visible">
                    <div className="border-2 border-white rounded p-1">
                        <Play className="w-4 h-4 text-white fill-white" />
                    </div>
                    {/* Stars decoration */}
                    <div className="absolute -top-1 -right-2 text-yellow-400 text-xs">✦</div>
                    <div className="absolute bottom-0 -right-2 text-yellow-400 text-xs">✦</div>
                </div>
            </div>
            <span className="font-bold text-lg text-black">what to expect in your first order</span>
        </div>
      </div>

    </section>
  );
};

export default Essentials;