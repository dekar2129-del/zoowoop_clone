import React from 'react';
import { Archive } from 'lucide-react';

const HowItWorksPricing: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row gap-16">
        
        {/* Left Text */}
        <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-[#0E4C6D] mb-4">
                Choose your<br/>perfect plan
            </h2>
            <h3 className="text-xl font-medium text-[#0E4C6D] mb-6">
                If it fits in the bag, we take care of it.
            </h3>
            <p className="text-[#0E4C6D] text-sm mb-4">
                All Zowoop Premium plans include:
            </p>
            <ul className="space-y-2 text-sm text-[#0E4C6D] mb-8">
                <li>$9.95 Free Pickup & Delivery</li>
                <li>$9.95 Free Pickup & Delivery</li>
                <li>$9.95 Free Pickup & Delivery</li>
                <li>Unlimited rollover of bags and pounds</li>
            </ul>
            <button className="bg-[#0E4C6D] text-white font-bold py-3 px-8 rounded-full shadow hover:bg-[#09354d]">
                Download the App
            </button>
        </div>

        {/* Right Cards */}
        <div className="lg:w-1/2 space-y-4">
            
            {/* Card 1 */}
            <div className="border border-gray-300 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="text-orange-500"><Archive className="w-8 h-8" /></div>
                    <div>
                        <div className="font-bold text-[#0E4C6D] text-lg">1 Bag / month</div>
                        <div className="text-[10px] text-green-600">Ideal for one person's needs</div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="font-bold text-[#0E4C6D] text-lg">$75/bag</div>
                    <div className="text-[10px] text-gray-500">$75/Month</div>
                </div>
            </div>

            {/* Card 2 Highlighted */}
            <div className="border-2 border-gray-400 rounded-lg p-4 flex items-center justify-between relative shadow-lg bg-white z-10">
                <div className="flex items-center gap-4">
                    <div className="text-orange-500"><Archive className="w-8 h-8" /></div>
                    <div>
                        <div className="font-bold text-[#0E4C6D] text-lg">1 Bag / month</div>
                        <div className="text-[10px] text-green-600">Ideal for Couples</div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="font-bold text-[#0E4C6D] text-lg">$72/bag</div>
                    <div className="text-[10px] text-gray-500">$144/Month</div>
                    <div className="bg-[#FF4F00] text-white text-[10px] px-2 py-0.5 rounded-full inline-block mt-1">Choose</div>
                </div>
            </div>

            {/* Card 3 */}
            <div className="border border-gray-300 rounded-lg p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="text-orange-500"><Archive className="w-8 h-8" /></div>
                    <div>
                        <div className="font-bold text-[#0E4C6D] text-lg">1 Bag / month</div>
                        <div className="text-[10px] text-green-600">Ideal for family and kids</div>
                    </div>
                </div>
                <div className="text-right">
                    <div className="font-bold text-[#0E4C6D] text-lg">$85/bag</div>
                    <div className="text-[10px] text-gray-500">$280/Month</div>
                </div>
            </div>

        </div>

      </div>
    </section>
  );
};

export default HowItWorksPricing;