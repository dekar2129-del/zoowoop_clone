import React from 'react';

const BusinessAppStrip: React.FC = () => {
  return (
    <section className="px-4 py-12">
      <div className="max-w-7xl mx-auto bg-[#0E4C6D] rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-center gap-12 text-white relative overflow-hidden shadow-2xl">
        
        {/* Left Illustration Box (Simulated with icon + Z logo) */}
        <div className="bg-white rounded-2xl p-6 w-48 h-48 flex items-center justify-center shrink-0 shadow-lg relative z-10">
            <div className="text-primary font-bold text-9xl leading-none italic font-serif -rotate-6">Z</div>
             {/* Decorative sparks */}
             <div className="absolute top-4 right-4 text-yellow-400 text-2xl">✦</div>
             <div className="absolute bottom-4 left-4 text-yellow-400 text-2xl">✦</div>
        </div>

        {/* Right Content */}
        <div className="flex-1 text-center md:text-left z-10">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Download the app & sign up - Book Your Service in Seconds
            </h3>
            <p className="text-blue-100 text-lg mb-8 leading-relaxed max-w-3xl">
                Download the Zowoop App (iOS or Android) and choose what you need — <span className="font-bold text-white">Laundry or Home Cleaning</span>.<br/>
                Pick your preferred date, time, and service frequency. Simple. Smart. Sorted.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                 {/* Google Play Button */}
                 <button className="bg-gray-800/50 hover:bg-gray-800 border border-gray-600 rounded-lg px-6 py-2 flex items-center gap-3 transition">
                    <div className="text-2xl">
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.3,12.5L17.38,15.69L15.12,13.43L17.38,11.17L20.3,14.36C20.5,14.5 20.5,14.85 20.3,15.12M16.81,8.88L14.54,11.15L6.05,2.66L16.81,8.88Z" /></svg>
                    </div>
                    <div className="text-left">
                        <div className="text-[10px] uppercase tracking-wider">Download on</div>
                        <div className="text-xl font-bold leading-none">Google Play</div>
                    </div>
                </button>

                 {/* App Store Button */}
                 <button className="bg-gray-800/50 hover:bg-gray-800 border border-gray-600 rounded-lg px-6 py-2 flex items-center gap-3 transition">
                    <div className="text-3xl">
                         <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8"><path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.37 12.36,4.26 13,3.5Z" /></svg>
                    </div>
                    <div className="text-left">
                        <div className="text-[10px] uppercase tracking-wider">Download on the</div>
                        <div className="text-xl font-bold leading-none">App Store</div>
                    </div>
                </button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessAppStrip;