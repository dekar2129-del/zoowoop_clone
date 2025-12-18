import React from 'react';
import { Shirt, BedDouble, Bath, MessageSquare } from 'lucide-react';
import shirtIcon from '../images/shirt.png';
import premiumPhoto from '../images/premium_photo-1664910246383-5fa0068c6e6a-2048x1365.jpg';

const LessMess: React.FC = () => {
  return (
    <section className="py-20 max-w-6xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-4xl font-sans text-black">
          Less mess, less stress - <span className="font-bold font-serif">Zowoop</span> it away
        </h2>
      </div>

      <div className="space-y-24">
        
        {/* Row 1: Wash & Fold */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* Left Column */}
            <div className="flex flex-col items-start gap-4">
                <div className="w-16 h-16 text-blue-500">
                    <img src={shirtIcon} alt="Shirt icon" className="w-full h-full object-contain" />
                </div>
                <h3 className="text-primary font-bold text-2xl">Wash & Fold</h3>
                <p className="text-gray-500 max-w-xs">
                    Convenient pickup and delivery to save you time. High-quality cleaning to keep you looking your best.
                </p>
            </div>

            {/* Right Column */}
            <div className="space-y-12">
                <div>
                    <div className="rounded-2xl overflow-hidden mb-6 relative h-64">
                        <img src={premiumPhoto} alt="Woman doing laundry" className="w-full h-full object-cover" />
                        <div className="absolute top-4 right-4 bg-white p-2 rounded-lg shadow-lg">
                            <MessageSquare className="w-5 h-5 text-purple-600" />
                        </div>
                    </div>

                    <div className="pl-4 space-y-8">
                         {/* Bed & Bath */}
                        <div className="flex gap-4">
                            <div className="shrink-0 pt-1">
                                 <div className="w-10 h-10 border-2 border-gray-800 rounded-lg flex items-center justify-center">
                                    <BedDouble className="w-6 h-6 text-purple-600" />
                                 </div>
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-gray-900 mb-1">Bed & Bath</h4>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
                                </p>
                            </div>
                        </div>

                        {/* Daily Wear */}
                        <div className="flex gap-4">
                            <div className="shrink-0 pt-1">
                                 <div className="w-10 h-10 border-2 border-gray-800 rounded-lg flex items-center justify-center">
                                    <Shirt className="w-6 h-6 text-gray-800" />
                                 </div>
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-gray-900 mb-1">Daily Wear</h4>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Row 2: Clean My Space */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* Left Column */}
             <div className="flex flex-col items-start gap-4">
                <div className="w-16 h-16 text-blue-500">
                     <img src={shirtIcon} alt="Shirt icon" className="w-full h-full object-contain" />
                </div>
                <h3 className="text-primary font-bold text-2xl">Clean My Space</h3>
                <p className="text-gray-500 max-w-xs">
                    Convenient pickup and delivery to save you time. High-quality cleaning to keep you looking your best.
                </p>
            </div>

            {/* Right Column */}
            <div className="space-y-12">
                 <div>
                    <div className="rounded-2xl overflow-hidden mb-6 relative h-64">
                        <img src={premiumPhoto} alt="Woman cleaning" className="w-full h-full object-cover" />
                        <div className="absolute top-1/2 right-1/4 bg-white p-2 rounded-lg shadow-lg">
                             <MessageSquare className="w-5 h-5 text-purple-600" />
                        </div>
                    </div>

                    <div className="pl-4 space-y-8">
                         {/* Bedroom */}
                        <div className="flex gap-4">
                            <div className="shrink-0 pt-1">
                                 <div className="w-10 h-10 border-2 border-gray-800 rounded-lg flex items-center justify-center">
                                    <BedDouble className="w-6 h-6 text-gray-800" />
                                 </div>
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-gray-900 mb-1">Bedroom</h4>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.
                                </p>
                            </div>
                        </div>

                        {/* Bathroom */}
                        <div className="flex gap-4">
                            <div className="shrink-0 pt-1">
                                 <div className="w-10 h-10 border-2 border-gray-800 rounded-lg flex items-center justify-center">
                                    <Bath className="w-6 h-6 text-gray-800" />
                                 </div>
                            </div>
                            <div>
                                <h4 className="font-bold text-lg text-gray-900 mb-1">Bathroom</h4>
                                <p className="text-gray-500 text-sm leading-relaxed">
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

      </div>
    </section>
  );
};

export default LessMess;