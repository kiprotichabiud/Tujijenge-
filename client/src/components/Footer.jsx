import React from 'react';
import { 
    Facebook, Twitter, Instagram, Linkedin, 
    Mail, Phone, MapPin, 
    Award, Code, Computer 
} from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { 
      icon: <Facebook className="w-5 h-5 md:w-6 md:h-6" />, 
      href: "https://facebook.com/gomycode" 
    },
    { 
      icon: <Twitter className="w-5 h-5 md:w-6 md:h-6" />, 
      href: "https://twitter.com/gomycode" 
    },
    { 
      icon: <Instagram className="w-5 h-5 md:w-6 md:h-6" />, 
      href: "https://instagram.com/gomycode" 
    },
    { 
      icon: <Linkedin className="w-5 h-5 md:w-6 md:h-6" />, 
      href: "https://linkedin.com/company/gomycode" 
    }
  ];

  const quickLinks = [
    { 
      title: "Courses", 
      links: [
        "Tailoring",
        "Hairdressing",
        "Computer Training"
      ]
    },
    { 
      title: "Quick Links", 
      links: [
        "Home",
        "Courses",
        "About"
        
      ]
    },
    { 
      title: "Support", 
      links: [
        "FAQ",
        "Privacy Policy",
        "Terms of Service"
      ]
    }
  ];

  return (
    <footer className="bg-orange-50 text-black mx-4 sm:mx-6 lg:mx-8 my-8 rounded-3xl shadow-lg font-primary">
      <div className="max-w-6xl mx-auto px-6 py-12 md:px-8 md:py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand & Description */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start mb-6">
             
              <h2 className="text-xl md:text-2xl font-bold">Tujijenge Community Developers</h2>
            </div>
            <p className="text-black mb-6 text-sm md:text-base">
              Transforming lives through digital skills and innovative tech education across Africa and the Middle East.
            </p>
            
            {/* Social Links */}
            <div className="flex justify-center md:justify-start space-x-4">
              {socialLinks.map((social, index) => (
                <a 
                  key={index} 
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-orange-600 hover:text-white transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links - Stack on mobile, grid on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-3 md:col-span-2 gap-8">
            {quickLinks.map((section, index) => (
              <div key={index} className="text-center sm:text-left">
                <h3 className="font-bold mb-4 text-orange-600 text-sm md:text-base">
                  {section.title}
                </h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a 
                        href="#" 
                        className="text-black hover:text-white transition-colors text-sm md:text-base"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Bottom Section - Stack on mobile, flex on desktop */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Contact Info - Stack on mobile, flex on desktop */}
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 md:gap-6 text-sm md:text-base">
            <div className="flex items-center justify-center md:justify-start">
              <Mail className="mr-2 text-orange-600 w-4 h-4 md:w-5 md:h-5" />
              <span>support@gomycode.com</span>
            </div>
            <div className="flex items-center justify-center md:justify-start">
              <Phone className="mr-2 text-orange-600 w-4 h-4 md:w-5 md:h-5" />
              <span>+254 700 123 456</span>
            </div>
            <div className="flex items-center justify-center md:justify-start">
              <MapPin className="mr-2 text-orange-600 w-4 h-4 md:w-5 md:h-5" />
              <span>Nairobi, Kenya</span>
            </div>
          </div>

          {/* Legal Links - Center on mobile, right on desktop */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-sm md:text-base text-black">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white">
              Cookies
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center mt-8 text-gray-700 text-sm md:text-base">
          <p>&copy; {new Date().getFullYear()} Tujijenge Community Developers. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}