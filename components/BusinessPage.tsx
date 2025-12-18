import React from 'react';
import Header from './Header';
import BusinessHero from './BusinessHero';
import BusinessTypes from './BusinessTypes';
import BusinessAppStrip from './BusinessAppStrip';
import BusinessReasons from './BusinessReasons';
import BusinessTouch from './BusinessTouch';
import BusinessFAQ from './BusinessFAQ';
import BusinessBlog from './BusinessBlog';
import BusinessMetro from './BusinessMetro';
import BusinessFinalCTA from './BusinessFinalCTA';
import Footer from './Footer';

interface BusinessPageProps {
  onNavigate: (page: 'home' | 'business' | 'services' | 'how-it-works' | 'contact') => void;
}

const BusinessPage: React.FC<BusinessPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-white">
      <Header transparent={true} activeLink="For Business" onNavigate={onNavigate} />
      <BusinessHero />
      <BusinessTypes />
      <BusinessAppStrip />
      <BusinessReasons />
      <BusinessTouch />
      <BusinessFAQ />
      <BusinessBlog />
      <BusinessMetro />
      <BusinessFinalCTA />
      {/* Hide the default home page top banner in footer since we use BusinessFinalCTA */}
      <Footer hideTopBanner={true} />
    </div>
  );
};

export default BusinessPage;