import React from 'react';
import Header from './Header';
import HowItWorksHero from './HowItWorksHero';
import HowItWorksSteps from './HowItWorksSteps';
import HowItWorksMembership from './HowItWorksMembership';
import HowItWorksServiceDetail from './HowItWorksServiceDetail';
import HowItWorksTestimonials from './HowItWorksTestimonials';
import HowItWorksPricing from './HowItWorksPricing';
import HowItWorksFinalBanner from './HowItWorksFinalBanner';
import Footer from './Footer';

interface HowItWorksPageProps {
  onNavigate: (page: 'home' | 'business' | 'services' | 'how-it-works' | 'contact') => void;
}

const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Header variant="orange" activeLink="How it works" onNavigate={onNavigate} />
      
      <HowItWorksHero />
      
      <HowItWorksSteps />
      
      <HowItWorksMembership />
      
      {/* Laundry Section */}
      <HowItWorksServiceDetail 
        title="Never do laundry again."
        subtext="Save 3+ hours per week with Zowoop for your clothes. Free pickup and delivery with no fees with all Zowoop Premium Plans."
        priceText="Plans start as low as"
        priceValue="$59/bag."
        image="https://picsum.photos/seed/duffelbag/600/300" 
      />
      
      <HowItWorksTestimonials />
      
      <HowItWorksPricing />
      
      {/* Cleaning Section */}
      <HowItWorksServiceDetail 
        title="Empower your Productivity with a Clean Space"
        subtext="Save 3+ hours per week with Zowoop Free Schedule a Service - with no fees with all Zowoop Premium Plans."
        priceText="Plans start as low as"
        priceValue="$99/Space."
        image="https://picsum.photos/seed/cleaningproducts/600/300"
        isCleaning={true}
      />
      
      <HowItWorksFinalBanner />
      
      <Footer hideTopBanner={true} />

    </div>
  );
};

export default HowItWorksPage;