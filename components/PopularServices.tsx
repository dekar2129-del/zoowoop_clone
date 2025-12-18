import React from 'react';

const PopularServices: React.FC = () => {
  return (
    <section className="bg-[#02182B] py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-4xl md:text-5xl font-serif text-white mb-16">
            Popular Service in October
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="bg-white rounded-2xl p-6 min-h-[200px] flex items-center justify-between relative overflow-hidden">
                <div className="z-10 w-1/2">
                    <h3 className="text-primary font-bold text-lg leading-tight mb-2">Cleaning of the Down Jacket</h3>
                    <p className="text-xs text-red-400">Perfect cleanliness after the winter season</p>
                </div>
                <div className="absolute right-0 bottom-0 h-full w-1/2">
                    <img src="https://picsum.photos/seed/jacket/200/200" alt="Jacket" className="h-full w-full object-contain object-bottom" />
                </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl p-6 min-h-[200px] flex flex-col justify-end items-center">
                 <h3 className="text-primary font-bold text-lg">Cleaning</h3>
            </div>

            {/* Card 3 */}
             <div className="bg-white rounded-2xl p-6 min-h-[200px] flex flex-col justify-center items-center text-center">
                 <img src="https://picsum.photos/seed/isometric/150/150" alt="Apartment" className="w-24 h-24 mb-4 object-contain" />
                 <h3 className="text-primary font-bold text-lg">Apartment Cleaning</h3>
            </div>
            
             {/* Card 4 - Placeholder */}
             <div className="bg-white rounded-2xl p-6 min-h-[200px]"></div>

             {/* Row 2 - Placeholders */}
             <div className="bg-white rounded-2xl p-6 min-h-[200px]"></div>
             <div className="bg-white rounded-2xl p-6 min-h-[200px]"></div>
             <div className="bg-white rounded-2xl p-6 min-h-[200px]"></div>
             <div className="bg-white rounded-2xl p-6 min-h-[200px]"></div>

        </div>
      </div>
    </section>
  );
};

export default PopularServices;