import React from 'react';
import { ArrowRight } from 'lucide-react';

const ServicesProcess: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-[#1B365D] mb-4">
            Delivered at Doorstep
        </h2>
        <p className="text-[#1B365D] text-lg mb-16 max-w-3xl font-medium">
             All pickups and deliveries are between 7pm and 10pm. At 5:30pm, we'll text you a 30-minute arrival window of your Serviceman.
        </p>

        <div className="flex flex-col md:flex-row justify-between items-start gap-8 relative">
            
            {/* Step 1 */}
            <div className="flex-1 flex flex-col items-start w-full">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    {/* Icon placeholder */}
                    <div className="w-6 h-6 bg-primary rounded-full"></div>
                </div>
                <h3 className="font-bold text-lg mb-2">Pickup with Care</h3>
                <p className="text-xs text-gray-500 leading-relaxed pr-8">
                    Zowooper arrives right at your doorstep — We collect your laundry or start your scheduled home cleaning with a quick quality check.
                </p>
            </div>

            {/* Arrow */}
            <div className="hidden md:block pt-4">
                <ArrowRight className="w-8 h-8 text-gray-400" />
            </div>

            {/* Step 2 */}
            <div className="flex-1 flex flex-col items-start w-full">
                 <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    {/* Icon placeholder */}
                    <div className="w-6 h-6 bg-primary rounded-full"></div>
                </div>
                <h3 className="font-bold text-lg mb-2">Clean, Wash & Refresh</h3>
                <p className="text-xs text-gray-500 leading-relaxed pr-8">
                    Our Zowoopers handle everything using eco-friendly supplies and gentle care. From stain treatment to spotless kitchens - All sorted.
                </p>
            </div>

            {/* Arrow */}
            <div className="hidden md:block pt-4">
                <ArrowRight className="w-8 h-8 text-gray-400" />
            </div>

             {/* Step 3 */}
            <div className="flex-1 flex flex-col items-start w-full">
                 <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    {/* Icon placeholder */}
                    <div className="w-6 h-6 bg-primary rounded-full"></div>
                </div>
                <h3 className="font-bold text-lg mb-2">Deliver & Delight</h3>
                <p className="text-xs text-gray-500 leading-relaxed pr-8">
                    We fold your Clothes and wrap it with love, delivered at your doorstep. We Refresh your home because we Clean and dust off like no one does.
                </p>
            </div>

        </div>

        {/* Banner Image */}
        <div className="mt-20 relative">
             <div className="h-64 md:h-80 w-full overflow-hidden rounded-xl">
                 <img src="https://picsum.photos/seed/basketsteps/1200/400" alt="Basket on Steps" className="w-full h-full object-cover" />
                 {/* Zowoop Bag Overlay Simulation */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black/60 text-white p-4 font-bold text-xl rounded">
                     ZOWOOP
                 </div>
             </div>
             <div className="text-center mt-12">
                <button className="bg-primary hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition">
                    Grab 25% Discount on first order
                </button>
             </div>
        </div>

      </div>
    </section>
  );
};

export default ServicesProcess;