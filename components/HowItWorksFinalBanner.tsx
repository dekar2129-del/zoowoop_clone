import React from 'react';

const HowItWorksFinalBanner: React.FC = () => {
  return (
    <>
        <section className="relative h-[500px] w-full">
            <img 
                src="https://picsum.photos/seed/modernliving/1600/600" 
                alt="Living Room" 
                className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/30"></div>

            <div className="absolute inset-0 flex flex-col justify-center items-center px-6 text-center">
                 <h2 className="text-white font-serif text-4xl md:text-5xl font-bold mb-8 max-w-3xl drop-shadow-md">
                    You Live, We Clean —<br/>Zowoopers at Your<br/>Service.
                 </h2>

                 <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl w-full max-w-xl border border-white/20">
                     <div className="flex justify-between text-white text-sm mb-4 font-medium">
                         <span>Get Laundry done</span>
                         <span>Get Home Cleaning done</span>
                     </div>
                     <input 
                        type="email" 
                        placeholder="enter your email" 
                        className="w-full bg-transparent border border-gray-300 rounded px-4 py-2 text-white placeholder:text-gray-300 outline-none mb-0" 
                     />
                 </div>
            </div>
        </section>

        {/* Orange Strip */}
        <div className="bg-[#FF4F00] py-6 text-center">
             <h3 className="text-white font-bold text-2xl">
                 Grab 25% Discount on first order
             </h3>
        </div>
    </>
  );
};

export default HowItWorksFinalBanner;