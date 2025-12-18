import React from 'react';
import { Star } from 'lucide-react';

const HowItWorksTestimonials: React.FC = () => {
  return (
    <section className="bg-white pb-20 pt-10 px-6">
       <h2 className="text-center text-3xl font-bold text-[#0E4C6D] mb-12">
            Our Zowoopers are Game Changers
       </h2>
       
       <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {[1, 2, 3, 4].map((item) => (
               <div key={item} className="border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition">
                   <div className="flex items-center gap-2 mb-4">
                       <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-500">
                           <div className="w-6 h-6 bg-blue-400 rounded-full"></div>
                       </div>
                       <div className="flex text-yellow-400 text-xs">
                           {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                       </div>
                   </div>
                   <p className="text-xs text-gray-600 leading-relaxed">
                       Honestly the best ever! Everything is clean and well-folded. The washr did an amazing job, and I am so grateful for the care and attention to detail.
                   </p>
               </div>
           ))}
       </div>
    </section>
  );
};

export default HowItWorksTestimonials;