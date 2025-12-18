import React from 'react';
import { Menu } from 'lucide-react';

interface HeaderProps {
  transparent?: boolean;
  activeLink?: string;
  onNavigate?: (page: 'home' | 'business' | 'services' | 'how-it-works' | 'contact') => void;
  variant?: 'default' | 'transparent' | 'orange';
}

const Header: React.FC<HeaderProps> = ({ 
  transparent = false, 
  activeLink = '', 
  onNavigate = (_: 'home' | 'business' | 'services' | 'how-it-works' | 'contact') => {},
  variant = 'default' 
}) => {
  // Determine styles based on variant (or legacy transparent prop)
  const isTransparent = transparent || variant === 'transparent';
  const isOrange = variant === 'orange';

  let bgClass = 'bg-primary';
  let textClass = 'text-white';
  let buttonClass = 'bg-white text-primary px-6 py-2.5 rounded-full font-bold text-sm shadow-md hover:bg-gray-100';
  let logoClass = 'text-yellow-300';
  let activeLinkClass = 'border-white';
  let topBarClass = 'bg-black text-white';

  if (isTransparent) {
    bgClass = 'bg-transparent';
    textClass = 'text-primary'; // Business page uses primary text
    buttonClass = 'text-primary font-bold hover:opacity-80';
    logoClass = 'text-primary';
    activeLinkClass = 'border-primary';
    topBarClass = 'bg-transparent text-primary';
  } else if (isOrange) {
    bgClass = 'bg-primary';
    textClass = 'text-white';
    buttonClass = 'bg-white text-primary px-6 py-2.5 rounded-full font-bold text-sm shadow-md hover:bg-gray-100';
    logoClass = 'text-white';
    activeLinkClass = 'border-white';
    // No top bar text for this variant in screenshot, but we keep structure
    topBarClass = 'hidden'; 
  }

  // Helper for nav links
  const getLinkClass = (name: string) => {
    const base = "hover:opacity-75 transition cursor-pointer";
    if (name === activeLink) {
        return `${base} font-bold border-b-2 ${activeLinkClass}`;
    }
    return base;
  };

  return (
    <>
      {/* Announcement Bar - Conditional Visibility */}
      {!isOrange && (
        <div className={`${isTransparent ? 'absolute top-0 w-full z-50' : ''} ${topBarClass} text-xs py-2 text-center font-medium tracking-wide`}>
            ZoWoop is officially live in Gold Coast, Australia 🇦🇺
        </div>
      )}

      {/* Main Header */}
      <header className={`${bgClass} ${textClass} ${isTransparent ? 'absolute top-8' : 'relative'} w-full z-40 py-4 px-6 md:px-12 flex justify-between items-center transition-colors duration-300`}>
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
          {/* Logo Recreation */}
          <div className="flex items-center gap-1 font-bold text-2xl tracking-tight">
             <span className={`${logoClass} font-serif italic text-3xl transform -rotate-6`}>Z</span>
             <span>ZoWoop</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold">
          <a onClick={() => onNavigate('services')} className={getLinkClass('Services & Pricing')}>Services & Pricing</a>
          <a onClick={() => onNavigate('how-it-works')} className={getLinkClass('How it works')}>How it works</a>
          <a onClick={() => onNavigate('business')} className={getLinkClass('For Business')}>For Business</a>
          <a onClick={() => onNavigate('contact')} className={getLinkClass('Contact')}>Contact</a>
        </nav>

        {/* CTA Button */}
        <button className={`${buttonClass} transition hidden md:block`}>
          Become a Zowooper
        </button>

        {/* Mobile Menu Icon */}
        <button className="md:hidden">
          <Menu className="w-6 h-6" />
        </button>
      </header>
    </>
  );
};

export default Header;