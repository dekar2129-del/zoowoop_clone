import React from 'react';

interface ContactFormProps {
  className?: string;
}

const ContactForm: React.FC<ContactFormProps> = ({ className = '' }) => {
  return (
    <div className={`bg-white/90 backdrop-blur-sm p-6 md:p-8 rounded-3xl shadow-xl ${className}`}>
      <div className="space-y-4">
        {/* Company Name */}
        <div>
           <input 
             type="text" 
             placeholder="Company name" 
             className="w-full bg-gray-100 rounded-lg px-4 py-3.5 text-gray-700 outline-none focus:ring-2 focus:ring-primary/50"
           />
        </div>

        {/* First & Last Name Row */}
        <div className="grid grid-cols-2 gap-4">
           <input 
             type="text" 
             placeholder="First name" 
             className="w-full bg-gray-100 rounded-lg px-4 py-3.5 text-gray-700 outline-none focus:ring-2 focus:ring-primary/50"
           />
           <input 
             type="text" 
             placeholder="Last name" 
             className="w-full bg-gray-100 rounded-lg px-4 py-3.5 text-gray-700 outline-none focus:ring-2 focus:ring-primary/50"
           />
        </div>

        {/* Email & Phone Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           <input 
             type="email" 
             placeholder="Your email" 
             className="w-full bg-gray-100 rounded-lg px-4 py-3.5 text-gray-700 outline-none focus:ring-2 focus:ring-primary/50"
           />
           <input 
             type="tel" 
             placeholder="Phone number (optional)" 
             className="w-full bg-gray-100 rounded-lg px-4 py-3.5 text-gray-700 outline-none focus:ring-2 focus:ring-primary/50"
           />
        </div>

        {/* Location */}
        <div>
           <input 
             type="text" 
             placeholder="Location" 
             className="w-full bg-gray-100 rounded-lg px-4 py-3.5 text-gray-700 outline-none focus:ring-2 focus:ring-primary/50"
           />
        </div>

        {/* Text Area */}
        <div>
           <textarea 
             placeholder="Tell us about your cleaning needs" 
             rows={4}
             className="w-full bg-gray-100 rounded-lg px-4 py-3.5 text-gray-700 outline-none focus:ring-2 focus:ring-primary/50 resize-none"
           ></textarea>
        </div>

        {/* CTA Button */}
        <div className="flex items-center gap-4 pt-2">
            <button className="bg-[#E08C00] hover:bg-[#c77d00] text-white font-bold py-3.5 px-8 rounded-lg shadow transition w-48">
                Get in touch
            </button>
            <div className="flex items-center gap-3 text-xs text-gray-500 leading-tight">
                <img src="https://picsum.photos/seed/manface/50/50" alt="Support" className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm" />
                <p>A member of our team will reach out. We<br/>look forward to working with you!</p>
            </div>
        </div>

      </div>
    </div>
  );
};

export default ContactForm;