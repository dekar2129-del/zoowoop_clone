import React from 'react';

const ServicesFinalBanner: React.FC = () => {
  return (
    <>
        <section className="relative h-[600px] flex items-center justify-center px-4">
            {/* Background */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://picsum.photos/seed/bedroomclean/1600/900" 
                    alt="Clean Bedroom" 
                    className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-black/20"></div>
            </div>

            {/* Content Card */}
            <div className="relative z-10 w-full max-w-3xl text-center">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 drop-shadow-md font-serif">
                    Leave your Chores to the ZoWoopers and save 3+<br/>hours per week.
                </h2>

                {/* Tab Buttons */}
                <div className="flex justify-center mb-0">
                    <button className="bg-[#3D4855] text-white px-6 py-3 rounded-t-lg text-sm font-medium border-b-2 border-primary">
                        Get Laundry done
                    </button>
                    <button className="bg-[#3D4855]/70 text-gray-300 px-6 py-3 rounded-t-lg text-sm font-medium hover:bg-[#3D4855]">
                        Get Home Cleaning done
                    </button>
                </div>

                {/* Input Area */}
                <div className="bg-[#3D4855] p-6 rounded-b-lg rounded-tr-lg shadow-xl max-w-lg mx-auto backdrop-blur-sm bg-opacity-90">
                    <input 
                        type="email" 
                        placeholder="enter your email" 
                        className="w-full bg-transparent border border-gray-500 rounded px-4 py-3 text-white placeholder:text-gray-400 outline-none focus:border-white transition"
                    />
                </div>
            </div>
        </section>

        {/* Orange Strip */}
        <div className="bg-primary py-6 text-center">
            <h3 className="text-white font-bold text-2xl">
                Grab 25% Discount on first order
            </h3>
        </div>
    </>
  );
};

export default ServicesFinalBanner;