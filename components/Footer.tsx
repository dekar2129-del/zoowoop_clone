import React from 'react';
import { Star } from 'lucide-react';

interface FooterProps {
  hideTopBanner?: boolean;
}

const Footer: React.FC<FooterProps> = ({ hideTopBanner = false }) => {
  return (
    <footer>
      {!hideTopBanner && (
        <>
          {/* Skyline Image Area */}
          <div className="h-64 md:h-96 w-full relative">
            <img 
                src="https://picsum.photos/seed/sydney/1600/600" 
                alt="City Skyline" 
                className="w-full h-full object-cover object-top"
            />
          </div>

          {/* CTA Bar */}
          <div className="bg-primary py-6 text-center">
            <h2 className="text-white font-serif text-3xl font-bold">Grab 25% Discount on first order</h2>
          </div>
        </>
      )}

      {/* Main Footer Content */}
      <div className="bg-black text-white py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
            
            <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16 border-b border-gray-800 pb-12">
                <div>
                    <h3 className="text-2xl font-bold mb-4">The ZoWoop Guarantee.</h3>
                </div>
                
                <div className="max-w-md text-right md:text-left">
                     <div className="flex text-yellow-400 mb-2 justify-end md:justify-start">
                        {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed">
                        Every order is backed by our industry-leading guarantee. If you're not satisfied with the cleaning of your Service we will re-clean them — free of charge.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                
                {/* Column 1 */}
                <div className="space-y-4">
                    <h4 className="text-lg font-medium">Company</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><a href="#" className="hover:text-white">About</a></li>
                        <li><a href="#" className="hover:text-white">FAQ's</a></li>
                        <li><a href="#" className="hover:text-white">Privacy</a></li>
                    </ul>
                </div>

                 {/* Column 2 */}
                 <div className="space-y-4">
                    <h4 className="text-lg font-medium">Connect</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><a href="#" className="hover:text-white">Contact</a></li>
                        <li><a href="#" className="hover:text-white">Instagram</a></li>
                        <li><a href="#" className="hover:text-white">Facebook</a></li>
                        <li><a href="#" className="hover:text-white">Youtube</a></li>
                    </ul>
                </div>

                 {/* Column 3 */}
                 <div className="space-y-4">
                    <h4 className="text-lg font-medium">More</h4>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><a href="#" className="hover:text-white">How it works</a></li>
                        <li><a href="#" className="hover:text-white">ZoWoop Guarantee</a></li>
                        <li><a href="#" className="hover:text-white">Refer Friends</a></li>
                        <li><a href="#" className="hover:text-white">Gift Cards</a></li>
                        <li><a href="#" className="hover:text-white">Limit Use of Sensitive Information</a></li>
                    </ul>
                </div>

                 {/* Column 4 - App Download */}
                 <div className="space-y-4">
                    <h4 className="text-lg font-medium">Download ZoWoop app</h4>
                    <p className="text-sm text-gray-400">
                        The <span className="text-primary underline">ZoWoop mobile app</span> is the most reliable way to enjoy all ZoWoop Services.
                    </p>
                    <div className="flex gap-4 pt-4">
                        {/* Fake Store Buttons */}
                        <div className="border border-white/30 rounded px-2 py-1 flex items-center gap-2 cursor-pointer hover:bg-white/10">
                            <div className="w-4 h-6 border border-white rounded-sm"></div>
                            <div className="text-[10px] leading-tight">
                                <div>Download on the</div>
                                <div className="font-bold text-xs">App Store</div>
                            </div>
                        </div>
                        <div className="border border-white/30 rounded px-2 py-1 flex items-center gap-2 cursor-pointer hover:bg-white/10">
                            <div className="w-4 h-6 border border-white rounded-sm bg-white"></div>
                            <div className="text-[10px] leading-tight">
                                <div>GET IT ON</div>
                                <div className="font-bold text-xs">Google Play</div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;