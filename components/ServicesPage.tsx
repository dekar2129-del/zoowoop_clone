import React from 'react';
import Header from './Header';
import ServiceSection from './ServiceSection';
import ServicesHowItWorks from './ServicesHowItWorks';
import Pricing from './Pricing'; // Reusing existing Pricing component
import ServicesProcess from './ServicesProcess';
import ServicesFinalBanner from './ServicesFinalBanner';
import Footer from './Footer';
import { LAUNDRY_SERVICES, CLEANING_SERVICES } from '../constants';
import imoImage from '../images/imo.jpg';
import image7 from '../images/7.jpg';

interface ServicesPageProps {
  onNavigate: (page: 'home' | 'business' | 'services' | 'how-it-works' | 'contact') => void;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Header variant="orange" activeLink="Services & Pricing" onNavigate={onNavigate} />
      
      {/* Laundry Section */}
      <ServiceSection 
        title="Professional Laundry Delivered at Your Doorstep"
        image={imoImage}
        services={LAUNDRY_SERVICES}
      />

      {/* Cleaning Section */}
      <ServiceSection 
        title="Professional Home Cleaning Delivered at Your Doorstep."
        image={image7}
        services={CLEANING_SERVICES}
        imageOnLeft={false} 
      />

      <ServicesHowItWorks />

      <Pricing />

      <ServicesProcess />

      <ServicesFinalBanner />
      
      <Footer hideTopBanner={true} />
    </div>
  );
};

export default ServicesPage;