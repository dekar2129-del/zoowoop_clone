import React from 'react';
import ContactForm from './ContactForm';

const BusinessHero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
            <img 
                src="https://picsum.photos/seed/interior/1920/1080" 
                alt="Modern Interior" 
                className="w-full h-full object-cover"
            />
            {/* Slight overlay for text readability if needed, though PDF suggests clear view */}
            <div className="absolute inset-0 bg-black/10"></div>
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
            {/* Left Text */}
            <div className="text-white drop-shadow-md">
                <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-8">
                    Partner with ZoWoop for all<br/>
                    your laundry and cleaning<br/>
                    needs.
                </h1>
                <p className="text-lg md:text-xl leading-relaxed max-w-2xl text-white font-medium">
                    We provide commercial laundry services for <span className="underline decoration-2 underline-offset-4">your business</span>, whether you run a residential building, gym, spa, hotel, restaurant, or other type of operation. From recurring service and scheduled pickups to on-demand solutions, we take care of everything from linens and towels to uniforms, specialty fabrics, and bulk laundry and Clean Space.
                </p>
                <div className="mt-8">
                    <p className="text-lg leading-relaxed text-white">
                        Get in touch today to learn how we can customize commercial laundry services for your business—based on your schedule, volume, and unique industry needs.
                    </p>
                </div>
            </div>

            {/* Right Form */}
            <div className="lg:pl-10">
                <ContactForm />
            </div>
        </div>
    </section>
  );
};

export default BusinessHero;