import React from 'react';
import ContactForm from './ContactForm';
import img86 from '../images/img86.jpg';

const BusinessTouch: React.FC = () => {
  return (
    <section className="relative h-[800px] w-full flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
             <img 
                src={img86} 
                alt="Folding Clothes" 
                className="w-full h-full object-cover"
            />
            {/* Gradient overlay for text/form readability on left */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto w-full px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="flex flex-col justify-center">
                 <h2 className="text-white font-serif text-5xl mb-8">Get in Touch</h2>
                 
                 {/* Form Container */}
                 <div className="w-full max-w-lg">
                    <ContactForm />
                 </div>
            </div>
            {/* Right side is clear to show the image */}
            <div></div>
        </div>
    </section>
  );
};

export default BusinessTouch;