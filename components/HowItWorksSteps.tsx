import React from 'react';
import { HIW_STEPS } from '../constants';

const HowItWorksSteps: React.FC = () => {
  return (
    <section className="bg-[#FFE4DC] py-20">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row items-center gap-8 mb-20">
            {/* Z Logo Icon */}
            <div className="bg-white rounded-3xl p-6 shadow-lg w-40 h-40 flex items-center justify-center shrink-0 border-4 border-white">
                 <div className="text-[#FF4F00] text-8xl font-black italic relative">
                    Z
                    <div className="absolute top-0 right-0 w-full h-1 bg-[#FF4F00] opacity-20"></div>
                    <div className="absolute bottom-2 left-0 w-2 h-2 rounded-full bg-yellow-400"></div>
                 </div>
            </div>

            <div>
                <h2 className="text-[#1B365D] font-bold text-2xl md:text-3xl mb-4 leading-tight">
                    Download the app & sign up - Book Your Service in Seconds
                </h2>
                <p className="text-[#1B365D]/80 text-sm mb-6 leading-relaxed">
                    Download the Zowoop App (iOS or Android) and choose what you need — Laundry or Home Cleaning. Pick your preferred date, time, and service frequency. Simple. Smart. Sorted.
                </p>
                <div className="flex gap-4">
                     {/* Google Play Button */}
                    <button className="bg-[#1B365D] text-white rounded px-4 py-2 flex items-center gap-2 hover:bg-[#112340] transition shadow-lg">
                        <div className="w-6 h-6"><svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full"><path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.3,12.5L17.38,15.69L15.12,13.43L17.38,11.17L20.3,14.36C20.5,14.5 20.5,14.85 20.3,15.12M16.81,8.88L14.54,11.15L6.05,2.66L16.81,8.88Z" /></svg></div>
                        <div className="text-left">
                            <div className="text-[9px] uppercase">Download on</div>
                            <div className="text-sm font-bold leading-none">Google Play</div>
                        </div>
                    </button>
                    {/* App Store Button */}
                    <button className="bg-[#1B365D] text-white rounded px-4 py-2 flex items-center gap-2 hover:bg-[#112340] transition shadow-lg">
                        <div className="w-6 h-6"><svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full"><path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.37 12.36,4.26 13,3.5Z" /></svg></div>
                        <div className="text-left">
                            <div className="text-[9px] uppercase">Download on</div>
                            <div className="text-sm font-bold leading-none">App Store</div>
                        </div>
                    </button>
                </div>
            </div>
        </div>

        {/* Vertical Steps */}
        <div className="space-y-12 relative">
             {/* Dotted Line */}
             <div className="absolute left-[39px] top-8 bottom-8 w-0 border-l-2 border-dashed border-[#1B365D]/30 hidden md:block"></div>

             {HIW_STEPS.map((step) => (
                 <div key={step.id} className="flex flex-col md:flex-row gap-6 relative z-10">
                     <div className="shrink-0">
                         <div className="w-20 h-20 rounded-full bg-[#1B365D] border-4 border-[#E57373] flex items-center justify-center shadow-lg mx-auto md:mx-0">
                            {/* Render different image/icon based on step for variety if strictly following visual */}
                            {step.id === 2 ? (
                                <img src="https://picsum.photos/seed/washingmachine/50/50" className="w-10 h-10 object-contain brightness-0 invert" alt="icon" />
                            ) : (
                                <img src="https://picsum.photos/seed/laundrypile/50/50" className="w-10 h-10 object-contain brightness-0 invert" alt="icon" />
                            )}
                         </div>
                     </div>
                     <div className="pt-2 text-center md:text-left">
                         <h3 className="text-[#1B365D] font-bold text-lg mb-2">
                             {step.id}. {step.title}
                         </h3>
                         <p className="text-[#1B365D]/80 text-sm leading-relaxed max-w-2xl">
                             {step.description}
                         </p>
                         {/* Highlight specific parts for laundry/cleaning if needed */}
                         {step.id === 3 && (
                            <div className="mt-2 text-xs font-bold text-[#1B365D]">
                                {/* Visual split handled in description text already */}
                            </div>
                         )}
                     </div>
                 </div>
             ))}
        </div>

        <div className="mt-12 pl-0 md:pl-24 text-center md:text-left">
            <button className="bg-[#455A64] text-white px-6 py-2 rounded text-sm font-bold hover:bg-[#37474F] transition">
                Read our FAQ
            </button>
        </div>

      </div>
    </section>
  );
};

export default HowItWorksSteps;