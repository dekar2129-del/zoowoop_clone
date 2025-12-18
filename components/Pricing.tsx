import React from 'react';
import { PRICING_PLANS } from '../constants';
import { Feather, Flower, Sun } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col lg:flex-row gap-16">
        
        {/* Left Content */}
        <div className="lg:w-1/3 pt-10">
            <h2 className="text-4xl md:text-5xl font-serif text-[#1B365D] font-bold mb-6">
                Pricing That Fits<br />Your Needs
            </h2>
            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
                Forget about laundry OR Home cleaning and <span className="text-blue-400">save up to 55%</span> with <span className="text-blue-400">Zowoop Comfort Plus</span>, or try Zowoop with Pay-As-You-Go.
            </p>
            <button className="bg-primary hover:bg-orange-600 text-white font-bold py-4 px-12 rounded-full text-lg shadow-lg transition transform hover:-translate-y-1">
                See Pricing
            </button>
        </div>

        {/* Right Cards */}
        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICING_PLANS.map((plan, idx) => {
                const isMiddle = idx === 1;
                // Icons based on plan name
                const Icon = idx === 0 ? Feather : idx === 1 ? Flower : Sun;
                const iconColor = idx === 0 ? 'text-red-300' : idx === 1 ? 'text-yellow-200' : 'text-yellow-400';

                return (
                    <div key={idx} className={`rounded-xl p-6 flex flex-col h-full text-white ${isMiddle ? 'bg-gray-500' : 'bg-gray-700'}`}>
                        <div className="flex items-center gap-2 mb-4">
                            <Icon className={`w-5 h-5 ${iconColor} fill-current`} />
                            <h3 className="font-bold text-lg">{plan.name}</h3>
                        </div>
                        
                        <div className="text-3xl font-bold mb-8">
                            ${plan.price} <span className="text-sm font-normal text-gray-300">/ month</span>
                        </div>

                        <ul className="space-y-4 text-xs leading-relaxed opacity-90">
                            {plan.features.map((feat, i) => (
                                <li key={i}>{feat}</li>
                            ))}
                        </ul>
                    </div>
                );
            })}
        </div>

      </div>
    </section>
  );
};

export default Pricing;