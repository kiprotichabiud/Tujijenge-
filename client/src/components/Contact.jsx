import React, { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    // Here you would typically handle form submission
    console.log('Form submitted:', formData);
    // You could add form submission success handling here
  };

  return (
    <div className=" min-h-screen p-4 sm:p-6 md:p-8 font-primary">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black text-center mb-6 md:mb-12">Contact us</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {/* Left side - Contact details */}
          <div className="space-y-4 sm:space-y-6 md:space-y-8">
            {/* Phone contact */}
            <div className="bg-white rounded-lg shadow-md p-4 sm:p-6 flex items-start">
              <div className="bg-orange-600 rounded-lg p-2 sm:p-3 mr-3 sm:mr-4 flex-shrink-0">
                <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-50" />
              </div>
              <div className="flex-grow">
                <h3 className="text-black font-medium mb-1 text-sm sm:text-base">Call us</h3>
                <p className="text-black text-lg sm:text-xl font-medium break-words">+001 480 555-0103</p>
              </div>
            </div>
            
            {/* Email contact */}
            <div className="bg-white rounded-lg shadow-md p-6 flex items-start">
              <div className="bg-orange-600 rounded-lg p-3 mr-4">
                <Mail className="w-6 h-6 text-yellow-50" />
              </div>
              <div>
                <h3 className="text-black font-medium mb-1">Email us</h3>
                <p className="text-black text-xl font-medium">cateredplate@service.com</p>
              </div>
            </div>
            
            {/* Location contact */}
            <div className="bg-white rounded-lg shadow-md p-6 flex items-start">
              <div className="bg-orange-600 rounded-lg p-3 mr-4">
                <MapPin className="w-6 h-6 text-yellow-50" />
              </div>
              <div>
                <h3 className="text-black font-medium mb-1">Visit anytime</h3>
                <p className="text-black text-xl font-medium">66 broklyn street, New York</p>
              </div>
            </div>
          </div>
          
          {/* Right side - Contact form */}
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-bold text-black mb-6">Get in Touch With Us</h2>
           
            
            <div className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                {/* First Name */}
                <div>
                  <label className="block text-black mb-1">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    className="w-full border border-gray-300 rounded-md p-2"
                  />
                </div>
                
                {/* Last Name */}
                <div>
                  <label className="block text-black mb-1">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    className="w-full border border-gray-300 rounded-md p-2"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {/* Email */}
                <div>
                  <label className="block text-black mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="cateredplate@gmail.com"
                    className="w-full border border-gray-300 rounded-md p-2"
                  />
                </div>
                
                {/* Phone */}
                <div>
                  <label className="block text-black mb-1">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(+45) 8566 7644"
                    className="w-full border border-gray-300 rounded-md p-2"
                  />
                </div>
              </div>
              
              {/* Message */}
              <div>
                <label className="block text-black mb-1">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can we help hoy? fell free to ask us!"
                  rows="4"
                  className="w-full border border-gray-300 rounded-md p-2"
                />
              </div>
              
              {/* Submit button */}
              <div className="text-center mt-6">
                <button
                  onClick={handleSubmit}
                  className="bg-orange-600 text-white font-medium py-2 px-8 "
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}