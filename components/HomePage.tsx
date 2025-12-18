import React from 'react';
import Header from './Header';
import Hero from './Hero';
import Highlights from './Highlights';
import LessMess from './LessMess';
import BookingSteps from './BookingSteps';
import Essentials from './Essentials';
import WhyChoose from './WhyChoose';
import Pricing from './Pricing';
import PopularServices from './PopularServices';
import Testimonials from './Testimonials';
import Footer from './Footer';

interface HomePageProps {
  onNavigate: (page: 'home' | 'business' | 'services' | 'how-it-works' | 'contact') => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-white">
      <Header onNavigate={onNavigate} />
      <Hero />
      <Highlights />
      <LessMess />
      <BookingSteps />
      <Essentials />
      <WhyChoose />
      <Pricing />
      <PopularServices />
      <Testimonials />
      <Footer />
    </div>
  );
};

export default HomePage;