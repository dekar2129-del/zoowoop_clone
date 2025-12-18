import React from 'react';
import { BUSINESS_TYPES } from '../constants';
import * as Icons from 'lucide-react';

const BusinessTypes: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-4xl md:text-5xl font-bold mb-16 text-black">
          We Partner with <span className="text-blue-600">All Business Types</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
            {BUSINESS_TYPES.map((type, idx) => {
                // Dynamic icon rendering
                // @ts-ignore
                const IconComponent = Icons[type.iconName] || Icons.HelpCircle;

                return (
                    <div key={idx} className="flex gap-6 items-start">
                        <div className="bg-blue-50 p-4 rounded-xl shrink-0">
                            <IconComponent className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">{type.title}</h3>
                            <p className="text-gray-600 leading-relaxed text-sm">
                                {type.description}
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>
      </div>
    </section>
  );
};

export default BusinessTypes;