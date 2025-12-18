import React from 'react';
import { BadgeCheck } from 'lucide-react';
import image6 from '../images/6.jpg';
import image7 from '../images/7.jpg';
import image4 from '../images/4.jpg';
import image5 from '../images/5.jpg';

const WhyChoose: React.FC = () => {
  return (
    <section className="py-20 bg-[#FDFBF7]">
      <div className="text-center mb-16 flex items-center justify-center gap-4">
        <h2 className="text-4xl md:text-5xl font-serif text-[#1B365D]">Why Choose Zowoop</h2>
        <div className="bg-yellow-400 rounded-full p-1">
            <BadgeCheck className="w-8 h-8 text-white fill-transparent stroke-2" />
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Card 1 */}
        <div className="group">
            <div className="rounded-2xl overflow-hidden mb-6 h-64 shadow-lg">
                <img src={image6} alt="Professional" className="w-full h-full object-cover transition group-hover:scale-105" />
            </div>
            <h3 className="text-[#1B365D] font-bold text-lg mb-2 text-center">Trusted Professionals</h3>
            <p className="text-[#1B365D]/70 text-sm text-center px-4">
                ID Verified, Trusted & INsure Professionals
            </p>
        </div>

        {/* Card 2 */}
        <div className="group">
            <div className="rounded-2xl overflow-hidden mb-6 h-64 shadow-lg">
                <img src={image7} alt="Clothes" className="w-full h-full object-cover transition group-hover:scale-105" />
            </div>
            <h3 className="text-[#1B365D] font-bold text-lg mb-2 text-center">Clean clothes at your fingertips</h3>
            <p className="text-[#1B365D]/70 text-sm text-center px-4">
                Sustainable laundry and Home Cleaning
            </p>
        </div>

        {/* Card 3 */}
        <div className="group">
            <div className="rounded-2xl overflow-hidden mb-6 h-64 shadow-lg">
                <img src={image4} alt="App" className="w-full h-full object-cover transition group-hover:scale-105" />
            </div>
            <h3 className="text-[#1B365D] font-bold text-lg mb-2 text-center">Convenient & On-Demand</h3>
            <p className="text-[#1B365D]/70 text-sm text-center px-4">
                Book laundry or home cleaning in minutes — whenever and wherever you need it.
            </p>
        </div>

        {/* Card 4 */}
        <div className="group">
            <div className="rounded-2xl overflow-hidden mb-6 h-64 shadow-lg">
                <img src={image5} alt="Sustainable" className="w-full h-full object-cover transition group-hover:scale-105" />
            </div>
            <h3 className="text-[#1B365D] font-bold text-lg mb-2 text-center">Clean clothes at your door</h3>
            <p className="text-[#1B365D]/70 text-sm text-center px-4">
                Sustainable laundry and eco-friendly
            </p>
        </div>

      </div>
    </section>
  );
};

export default WhyChoose;