import React from 'react';
import image21 from '../images/21.jpg';
import image22 from '../images/22.jpg';
import image23 from '../images/23.jpg';

const Highlights: React.FC = () => {
  return (
    <section className="relative -mt-20 px-4 mb-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Card 1 */}
        <div className="bg-white rounded-xl p-8 text-center shadow-sm flex flex-col items-center">
            <div className="h-40 flex items-end justify-center mb-6">
                 {/* Illustration placeholder using standard imgs for exact visual match request */}
                <img src={image21} alt="Laundry" className="max-h-full object-contain" />
            </div>
            <h3 className="text-primary font-bold text-lg mb-3">Get your Laundry Done</h3>
            <p className="text-xs text-gray-800 font-medium leading-relaxed max-w-xs mx-auto">
                Washed, Folded, and Fresh, Next-Day Turnaround – within 24 hours. Doorstep Pickup & Delivery – we come to you.
            </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl p-8 text-center shadow-sm flex flex-col items-center">
            <div className="h-40 flex items-end justify-center mb-6">
                <img src={image22} alt="Cleaning" className="max-h-full object-contain" />
            </div>
            <h3 className="text-primary font-bold text-lg mb-3">Get Home Cleaning Done</h3>
            <p className="text-xs text-gray-800 font-medium leading-relaxed max-w-xs mx-auto">
                Sparkling Clean Every Time, Fully Vetted Professionals, Customisable - One-time, weekly, or deep cleans
            </p>
        </div>

         {/* Card 3 */}
         <div className="bg-white rounded-xl p-8 text-center shadow-sm flex flex-col items-center">
            <div className="h-40 flex items-end justify-center mb-6 relative">
                 <img src={image23} alt="Zowooper" className="max-h-full object-contain" />
                 {/* Decorative elements from screenshot */}
                 <div className="absolute -right-10 -top-5">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#FDB022" strokeWidth="2"><path d="M12 2L15 9L22 9L17 14L19 21L12 17L5 21L7 14L2 9L9 9Z" /></svg>
                 </div>
            </div>
            <h3 className="text-primary font-bold text-lg mb-3">Become a ZoWooper</h3>
            <p className="text-xs text-gray-800 font-medium leading-relaxed max-w-xs mx-auto">
                Washed, Folded, and Fresh, Next-Day Turnaround – within 24 hours. Doorstep Pickup & Delivery – we come to you.
            </p>
        </div>

      </div>
    </section>
  );
};

export default Highlights;