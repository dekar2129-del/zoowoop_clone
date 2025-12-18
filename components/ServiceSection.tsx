import React from 'react';
import { ServiceCardItem } from '../types';
import * as Icons from 'lucide-react';

interface ServiceSectionProps {
  title: string;
  image: string;
  services: ServiceCardItem[];
  imageOnLeft?: boolean;
}

const ServiceSection: React.FC<ServiceSectionProps> = ({ title, image, services, imageOnLeft = false }) => {
  return (
    <section className="py-20 max-w-[1440px] mx-auto px-6">
      <h1 className="text-4xl md:text-5xl font-bold text-[#1B365D] mb-12 max-w-2xl leading-tight">
        {title}
      </h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Services Grid Content */}
        <div className={`flex-1 ${imageOnLeft ? 'lg:order-2' : ''}`}>
           <h3 className="text-[#1B365D] font-bold text-xl mb-8">Our Services</h3>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
               {services.map((service, idx) => {
                   // @ts-ignore
                   const IconComponent = Icons[service.iconName] || Icons.HelpCircle;
                   return (
                       <div key={idx} className="bg-[#F3F4F6] rounded-xl p-6 flex flex-col items-center text-center h-full">
                           <div className="w-16 h-16 rounded-full border-2 border-gray-800 flex items-center justify-center mb-4">
                               <IconComponent className="w-8 h-8 text-gray-800 stroke-[1.5]" />
                           </div>
                           <h4 className="font-bold text-gray-900 text-lg mb-3">{service.title}</h4>
                           <p className="text-xs text-gray-500 leading-relaxed">
                               {service.description}
                           </p>
                           <button className="mt-auto pt-4 text-xs font-bold text-[#1B365D] uppercase tracking-wide">
                               {/* Button placeholder if needed, mostly implied by card interactivity */}
                           </button>
                       </div>
                   )
               })}
           </div>

           <div className="text-center lg:text-left">
                <button className="bg-primary hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition">
                    Grab 25% Discount on first order
                </button>
           </div>
        </div>

        {/* Lifestyle Image */}
        <div className={`lg:w-[500px] xl:w-[600px] shrink-0 ${imageOnLeft ? 'lg:order-1' : ''}`}>
             <div className="rounded-[2rem] overflow-hidden h-full min-h-[500px]">
                <img src={image} alt="Service Lifestyle" className="w-full h-full object-cover" />
             </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;