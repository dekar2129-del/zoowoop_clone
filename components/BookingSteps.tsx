import React from 'react';
import { CalendarDays, UserCheck, Star, CheckCircle } from 'lucide-react';

const BookingSteps: React.FC = () => {
  return (
    <section className="bg-[#02182B] text-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-4xl md:text-5xl font-serif mb-20 relative inline-block w-full">
          How to Book
           {/* Decorative purple icon from screenshot */}
           <div className="absolute top-8 left-1/2 ml-10 bg-purple-600/30 p-1 rounded">
             <span className="block w-4 h-4 bg-purple-500 rounded-sm"></span>
           </div>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center relative">
          
          {/* Step 1 */}
          <div className="flex flex-col items-center">
            <h3 className="text-2xl font-bold mb-8">Step 1</h3>
            <div className="mb-6 relative">
              <CalendarDays className="w-20 h-20 text-white stroke-[1.5]" />
              <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1">
                  <CheckCircle className="w-6 h-6 text-black fill-transparent" />
              </div>
            </div>
            
            <div className="bg-primary px-6 py-3 rounded-lg font-bold text-lg mb-6 w-full max-w-xs">
              Download & Choose<br/>a service
            </div>

            <p className="text-sm leading-relaxed text-gray-300 max-w-xs">
              Download the Zowoop app<br/>
              Select your service & Schedule<br/>
              (Laundry 🧺 or Home Cleaning 🏡)
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center">
            <h3 className="text-2xl font-bold mb-8">Step 2</h3>
            <div className="mb-6 relative">
               {/* Custom User Assigned Icon */}
               <div className="w-20 h-20 border-4 border-white rounded-lg flex items-center justify-center relative">
                    <UserCheck className="w-10 h-10 text-white" />
                    <div className="absolute -bottom-3 -left-3 bg-[#02182B] p-1">
                         <div className="border-2 border-white rounded-full p-1">
                             <CheckCircle className="w-4 h-4 text-white" />
                         </div>
                    </div>
               </div>
            </div>
            
            <div className="bg-primary px-6 py-3 rounded-lg font-bold text-lg mb-6 w-full max-w-xs">
              Zowooper Assigned
            </div>

            <div className="text-sm leading-relaxed text-gray-300 max-w-xs text-left pl-4">
              <p className="mb-2">A trusted Zowooper is instantly matched to your request.</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>Laundry: Zowooper collects, cleans, and delivers your items back fresh.</li>
                <li>Home Cleaning: Zowooper arrives at your place and completes the cleaning task.</li>
              </ul>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center">
            <h3 className="text-2xl font-bold mb-8">Step 3</h3>
            <div className="mb-6">
                {/* Star Icon Cluster */}
                <div className="relative w-20 h-20 flex items-center justify-center">
                    <Star className="w-6 h-6 absolute top-0 left-1/2 -translate-x-1/2 fill-white text-white" />
                    <Star className="w-4 h-4 absolute top-4 left-2 fill-white text-white" />
                    <Star className="w-4 h-4 absolute top-4 right-2 fill-white text-white" />
                    <div className="mt-6">
                         <svg width="40" height="40" viewBox="0 0 24 24" fill="white" className="w-10 h-10"><path d="M2 20h2c.55 0 1-.45 1-1v-9c0-.55-.45-1-1-1H2v11zm19.83-7.12c.11-.25.17-.52.17-.8V11c0-1.1-.9-2-2-2h-5.5l.92-4.65c.05-.22.02-.46-.08-.66-.23-.45-.52-.86-.88-1.22L14 2 7.59 8.41C7.21 8.79 7 9.3 7 9.84V19c0 1.1.9 2 2 2h6.31c.9 0 1.68-.59 1.98-1.4l1.54-5.35z"/></svg>
                    </div>
                </div>
            </div>
            
            <div className="bg-primary px-6 py-3 rounded-lg font-bold text-lg mb-6 w-full max-w-xs">
              Relax, Rate & Pay
            </div>

            <div className="flex gap-1 mb-2 text-yellow-400">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>

            <p className="text-sm leading-relaxed text-gray-300 max-w-xs">
              Rate your Zowooper and Enjoy your spotless life and Pay securely through the app.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BookingSteps;