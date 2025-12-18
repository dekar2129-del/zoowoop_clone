import React from 'react';
import { Shirt, Home, Truck, Check } from 'lucide-react';

interface ServiceDetailProps {
    title: string;
    subtext: string;
    priceText: string;
    priceValue: string;
    image: string;
    isCleaning?: boolean;
}

const HowItWorksServiceDetail: React.FC<ServiceDetailProps> = ({ 
    title, subtext, priceText, priceValue, image, isCleaning = false 
}) => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6">
        
        <div className="text-center mb-12">
            <h2 className={`text-4xl md:text-5xl font-bold mb-4 ${isCleaning ? 'text-[#0E4C6D]' : 'text-[#1B365D]'}`}>
                {title}
            </h2>
            
            <div className="text-[#1B365D] mb-4 text-sm font-medium">
                {subtext}
            </div>

            <div className="text-[#FF4F00] font-bold text-xl">
                {priceText} <span className="text-2xl">{priceValue}</span>
            </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center gap-12 relative">
            
            {/* Main Image */}
            <div className="relative w-full max-w-lg">
                <img src={image} alt="Service" className="w-full object-contain drop-shadow-2xl" />
            </div>

            {/* Vertical Sidebar Process */}
            <div className="md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 bg-white p-4 rounded-xl border border-gray-200 shadow-lg w-full md:w-32 flex flex-row md:flex-col items-center justify-between gap-8 md:gap-4 z-10">
                
                {/* Step 1 */}
                <div className="flex flex-col items-center gap-2 text-center">
                    <div className="w-10 h-10 bg-[#1B365D] rounded-full flex items-center justify-center text-white">
                         <Truck className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-[#1B365D]">We Collect</span>
                </div>

                {/* Connector */}
                <div className="w-full md:w-[1px] h-[1px] md:h-8 bg-gray-300"></div>

                {/* Step 2 */}
                <div className="flex flex-col items-center gap-2 text-center">
                    <div className="w-10 h-10 border-2 border-[#1B365D] rounded bg-white flex items-center justify-center text-[#1B365D]">
                         <div className="font-bold text-xs">000</div>
                    </div>
                    <span className="text-[10px] font-bold text-[#1B365D]">We Clean</span>
                </div>

                {/* Connector */}
                <div className="w-full md:w-[1px] h-[1px] md:h-8 bg-gray-300"></div>

                 {/* Step 3 */}
                 <div className="flex flex-col items-center gap-2 text-center">
                    <div className="w-10 h-10 border-2 border-[#1B365D] rounded bg-white flex items-center justify-center text-[#1B365D]">
                         <Shirt className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-[#1B365D] leading-tight">We Iron &<br/>Fold</span>
                </div>

                {/* Connector */}
                <div className="w-full md:w-[1px] h-[1px] md:h-8 bg-gray-300"></div>

                {/* Step 4 */}
                <div className="flex flex-col items-center gap-2 text-center">
                    <div className="w-10 h-10 bg-[#1B365D] rounded-full flex items-center justify-center text-white">
                         <Home className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-bold text-[#1B365D]">We Deliver</span>
                </div>

            </div>

        </div>

      </div>
    </section>
  );
};

export default HowItWorksServiceDetail;