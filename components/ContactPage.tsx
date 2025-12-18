import React from 'react';
import Header from './Header';
import Footer from './Footer';
import { Mail, Phone, MapPin } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: 'home' | 'business' | 'services' | 'how-it-works' | 'contact') => void;
}

const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Header variant="orange" activeLink="Contact" onNavigate={onNavigate} />

      {/* Hero / Intro */}
      <section className="bg-[#1B365D] text-white py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-6">We're here to help</h1>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed">
                Have a question about our services, pricing, or need support with an order? Reach out to our team and we'll get back to you shortly.
            </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              
              {/* Left Info */}
              <div className="space-y-12">
                  <div>
                      <h2 className="text-3xl font-bold text-[#1B365D] mb-6">Contact Information</h2>
                      <p className="text-gray-600 mb-8 leading-relaxed">
                          Fill out the form and our team will be in touch within 24 hours. We're dedicated to providing you with the best laundry and cleaning experience.
                      </p>
                  </div>

                  <div className="space-y-8">
                      <div className="flex items-start gap-5">
                          <div className="bg-[#FFF4E6] p-4 rounded-xl text-primary shrink-0">
                              <Phone className="w-6 h-6" />
                          </div>
                          <div>
                              <h3 className="font-bold text-gray-900 text-lg mb-1">Phone</h3>
                              <p className="text-gray-600 text-lg font-medium">+61 123 456 789</p>
                              <p className="text-sm text-gray-400 mt-1">Mon-Fri 8am-8pm AEST</p>
                          </div>
                      </div>

                      <div className="flex items-start gap-5">
                           <div className="bg-[#FFF4E6] p-4 rounded-xl text-primary shrink-0">
                              <Mail className="w-6 h-6" />
                          </div>
                          <div>
                              <h3 className="font-bold text-gray-900 text-lg mb-1">Email</h3>
                              <p className="text-gray-600 text-lg font-medium">support@zowoop.com.au</p>
                              <p className="text-sm text-gray-400 mt-1">Online support 24/7</p>
                          </div>
                      </div>

                      <div className="flex items-start gap-5">
                           <div className="bg-[#FFF4E6] p-4 rounded-xl text-primary shrink-0">
                              <MapPin className="w-6 h-6" />
                          </div>
                          <div>
                              <h3 className="font-bold text-gray-900 text-lg mb-1">Headquarters</h3>
                              <p className="text-gray-600 leading-relaxed">
                                  123 Gold Coast Hwy<br/>
                                  Surfers Paradise, QLD 4217<br/>
                                  Australia
                              </p>
                          </div>
                      </div>
                  </div>
              </div>

              {/* Right Form */}
              <div className="bg-[#F8FAFC] p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100">
                  <h3 className="text-2xl font-bold text-[#1B365D] mb-8">Send us a message</h3>
                  
                  <div className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                          <input type="text" placeholder="First name" className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 text-gray-700 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition" />
                          <input type="text" placeholder="Last name" className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 text-gray-700 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition" />
                      </div>
                      <input type="email" placeholder="Email address" className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 text-gray-700 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition" />
                      <input type="tel" placeholder="Phone number" className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 text-gray-700 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition" />
                      
                      <div className="relative">
                        <select className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 text-gray-700 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition appearance-none cursor-pointer">
                            <option>I'm interested in Laundry Service</option>
                            <option>I'm interested in Home Cleaning</option>
                            <option>Support with existing order</option>
                            <option>Partnership / Business</option>
                            <option>Other</option>
                        </select>
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><path d="M1 1L5 5L9 1"/></svg>
                        </div>
                      </div>

                      <textarea rows={4} placeholder="How can we help?" className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3.5 text-gray-700 outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 transition resize-none"></textarea>
                      
                      <button className="w-full bg-primary hover:bg-orange-600 text-white font-bold py-4 rounded-lg shadow-lg transition transform hover:-translate-y-0.5">
                          Send Message
                      </button>
                  </div>
              </div>
          </div>
      </section>
        
      {/* Help Center CTA */}
      <section className="bg-[#FFF4E6] py-20 text-center">
          <div className="max-w-4xl mx-auto px-6">
              <h2 className="text-3xl font-bold text-[#1B365D] mb-4">Frequently Asked Questions</h2>
              <p className="text-gray-600 mb-10 text-lg">Can't find what you're looking for? Check out our detailed help center for instant answers.</p>
              <button className="bg-white text-[#1B365D] border-2 border-[#1B365D] font-bold py-3.5 px-10 rounded-full hover:bg-[#1B365D] hover:text-white transition duration-300">
                  Visit Help Center
              </button>
          </div>
      </section>

      <Footer />
    </div>
  );
};

export default ContactPage;