import React from 'react';
import { BUSINESS_FAQS } from '../constants';
import * as Icons from 'lucide-react';

const BusinessFAQ: React.FC = () => {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-16 text-[#1B365D] text-left">
          Frequently asked questions
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 mb-20">
            {BUSINESS_FAQS.map((faq, idx) => {
                 // @ts-ignore
                 const IconComponent = Icons[faq.iconName] || Icons.HelpCircle;
                 return (
                    <div key={idx} className="flex flex-col items-start">
                        <div className="mb-6 p-3 bg-white border border-gray-200 rounded-xl shadow-sm">
                            <IconComponent className="w-6 h-6 text-gray-600" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">{faq.question}</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            {faq.answer}
                        </p>
                    </div>
                 );
            })}
        </div>

        {/* Bottom Bar */}
        <div className="bg-white rounded-2xl p-8 flex flex-col md:flex-row justify-between items-center shadow-sm border border-gray-100">
            <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Still have questions?</h3>
                <p className="text-gray-600">
                    Get in touch with our Partnerships team. We will be happy to help.
                </p>
            </div>
            <button className="mt-4 md:mt-0 bg-[#E08C00] hover:bg-[#c77d00] text-white font-bold py-3 px-8 rounded-lg shadow transition">
                Get in touch
            </button>
        </div>
      </div>
    </section>
  );
};

export default BusinessFAQ;