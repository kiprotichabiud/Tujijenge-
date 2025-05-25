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
      href: "https://www.facebook.com/tujijenge.community.developers" 
    },
    { 
      icon: <Twitter className="w-5 h-5 md:w-6 md:h-6" />, 
      href: "https://twitter.com/" 
    },
    { 
      icon: <Instagram className="w-5 h-5 md:w-6 md:h-6" />, 
      href: "https://instagram.com/" 
    },
    { 
      icon: <Linkedin className="w-5 h-5 md:w-6 md:h-6" />, 
      href: "https://www.linkedin.com/in/abigaelsongokphd" 
    }
  ];

  const quickLinks = [
    { 
      title: "Courses", 
      links: [
        { name: "Tailoring", href: "/courses/tailoring" },
        { name: "Hairdressing", href: "/courses/hairdressing" },
        { name: "Computer Training", href: "/courses/computer-training" }
      ]
    },
    { 
      title: "Quick Links", 
      links: [
        { name: "Home", href: "/" },
        { name: "Gallery", href: "/gallery" },
        { name: "About", href: "/about" }
      ]
    },
    { 
      title: "Support", 
      links: [
        { name: "FAQ", href: "/faq" },
        { name: "Privacy Policy", href: "/privacy-policy" },
        { name: "Terms of Service", href: "/terms-of-service" }
      ]
    }
  ];

  return (
    <footer className=" bg-blue-950 text-white mx-4 sm:mx-6 lg:mx-8 my-8 rounded-3xl shadow-lg font-primary">
      <div className="max-w-6xl mx-auto px-6 py-12 md:px-8 md:py-16">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand & Description */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start mb-6">
             
              <h2 className="text-xl md:text-2xl font-bold">Tujijenge Community Developers</h2>
            </div>
            <p className="text-white mb-6 text-sm md:text-base">
              Empowering communities through digital education and skill development. 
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
                        href={link.href} 
                        className="text-white hover:text-white transition-colors text-sm md:text-base"
                      >
                        {link.name}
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
          <div className="flex flex-col sm:flex-row flex-wrap justify-between gap-4 md:gap-6 text-sm md:text-base">
            <div className="flex items-center justify-center md:justify-start">
              <Mail className="mr-2 text-orange-600 w-4 h-4 md:w-5 md:h-5" />
              <span>info@tujijengecommunitydevelopers.org</span>
            </div>
            <div className="flex items-center justify-center md:justify-start">
              <Phone className="mr-2 text-orange-600 w-4 h-4 md:w-5 md:h-5" />
              <span>+254 712 909 192</span>
            </div>
            <div className="flex items-center justify-center md:justify-start">
              <MapPin className="mr-2 text-orange-600 w-4 h-4 md:w-5 md:h-5" />
              <span>Eldoret, Kenya</span>
            </div>
          </div>

          
        </div>

        {/* Copyright */}
        <div className="text-center mt-8 text-gray-50 text-sm md:text-base">
          <p>&copy; {new Date().getFullYear()} Tujijenge Community Developers. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}