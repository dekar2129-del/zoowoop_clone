import React from 'react';
import { Sparkles, MessageSquare, MapPin, Layers } from 'lucide-react';
import imoImage from '../images/imo.jpg';

const BusinessReasons: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Image */}
        <div className="relative h-[800px] w-full hidden lg:block rounded-r-3xl overflow-hidden">
            <img 
                src={imoImage} 
                alt="Living Room" 
                className="w-full h-full object-cover"
            />
            {/* Small floating icon overlay example from PDF */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-purple-100 p-2 rounded-lg shadow-lg">
                <MessageSquare className="w-6 h-6 text-purple-600" />
            </div>
        </div>

        {/* Right Content */}
        <div>
            <h2 className="text-4xl md:text-5xl font-serif text-[#1B365D] font-bold mb-16">
                Reasons to partner with ZoWoop:
            </h2>

            <div className="space-y-12">
                
                {/* Item 1 */}
                <div className="flex gap-6">
                    <div className="shrink-0">
                        <div className="w-16 h-16 rounded-full bg-cyan-50 flex items-center justify-center border border-cyan-100">
                             <Sparkles className="w-8 h-8 text-cyan-600" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Best-in-class cleaning</h3>
                        <p className="text-gray-600 leading-relaxed">
                            High-quality laundry and dry cleaning services with on-time delivery, provided by the leading national brand in the industry, ensuring your items are cleaned to the highest standards.
                        </p>
                    </div>
                </div>

                {/* Item 2 */}
                <div className="flex gap-6">
                    <div className="shrink-0">
                        <div className="w-16 h-16 rounded-full bg-cyan-50 flex items-center justify-center border border-cyan-100">
                             <MessageSquare className="w-8 h-8 text-cyan-600" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Proactive Communication</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Stay informed with real-time communication from a dedicated account manager, ensuring you never miss a detail or deadline for your business laundry needs.
                        </p>
                    </div>
                </div>

                {/* Item 3 */}
                <div className="flex gap-6">
                    <div className="shrink-0">
                        <div className="w-16 h-16 rounded-full bg-cyan-50 flex items-center justify-center border border-cyan-100">
                             <MapPin className="w-8 h-8 text-cyan-600" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Multi-location Service</h3>
                        <p className="text-gray-600 leading-relaxed">
                            One dedicated point of contact to streamline your cleaning management across multiple locations, no matter how many you need serviced, providing convenient laundry solutions for all your sites.
                        </p>
                    </div>
                </div>

                 {/* Item 4 */}
                 <div className="flex gap-6">
                    <div className="shrink-0">
                        <div className="w-16 h-16 rounded-full bg-cyan-50 flex items-center justify-center border border-cyan-100">
                             <Layers className="w-8 h-8 text-cyan-600" />
                        </div>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Advanced Technology</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Access cutting-edge tools and expert cleaning data to help you efficiently manage all your commercial laundry needs and ensure timely service.
                        </p>
                    </div>
                </div>

            </div>
        </div>

      </div>
    </section>
  );
};

export default BusinessReasons;