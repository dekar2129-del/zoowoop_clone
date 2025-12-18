import React from 'react';
import { HIW_BENEFITS } from '../constants';
import * as Icons from 'lucide-react';

const HowItWorksMembership: React.FC = () => {
  return (
    <section className="bg-[#2C3E50] py-20 text-white">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Membership CTA Section */}
        <div className="text-center mb-24 pb-12 border-b border-gray-600/50">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
                Zowoop Premium Annual Membership
            </h2>
            <p className="text-gray-300 text-sm mb-12">
                Sign up today to get fresh, folded (or hung) laundry delivered right to your door!
            </p>

            <div className="bg-[#4E6685] rounded-xl p-6 md:p-8 max-w-lg mx-auto flex items-center gap-6 shadow-xl hover:scale-105 transition duration-300 cursor-pointer">
                <div className="bg-white rounded-lg p-3 w-20 h-20 flex items-center justify-center shrink-0">
                     <div className="text-[#FF4F00] font-black italic text-4xl">Z</div>
                </div>
                <div className="text-left">
                    <h3 className="font-bold text-xl mb-1">Download Zowoop Today!</h3>
                    <p className="text-sm text-gray-200">Free 14-day trial membership</p>
                </div>
            </div>
        </div>

        {/* Benefits Section */}
        <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
                When You Get Your Home Cleaned Every Week...
            </h2>
            <p className="text-gray-300 text-lg">
                You're not just cleaning your home — you're upgrading your life.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {HIW_BENEFITS.map((benefit, idx) => {
                 // @ts-ignore
                 const IconComponent = Icons[benefit.iconName] || Icons.Star;
                 return (
                    <div key={idx} className="flex flex-col items-center text-center group">
                        <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center mb-6 overflow-hidden border-4 border-[#E57373] shadow-lg group-hover:scale-110 transition">
                            {/* Using generic colored images to match screenshot vibes */}
                             <img src={`https://picsum.photos/seed/${benefit.iconName}/100/100`} alt="icon" className="w-full h-full object-cover opacity-90" />
                        </div>
                        <h3 className="font-bold text-lg mb-3 min-h-[3rem] flex items-center justify-center">{benefit.title}</h3>
                        <p className="text-sm text-gray-300 leading-relaxed">
                            {benefit.description}
                        </p>
                    </div>
                 );
            })}
        </div>

      </div>
    </section>
  );
};

export default HowItWorksMembership;