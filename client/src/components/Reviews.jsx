import React, { useState, useEffect, useRef } from 'react';

export default function Testimonials() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [scrollPosition, setScrollPosition] = useState(0);
  const scrollContainerRef = useRef(null);
  
  // Brand colors
  const colors = {
    blue: '#004A91',
    orange: '#F36F21',
  };
  
  const testimonials = [
    {
      quote: "We were struggling to make an impact in the digital world until we partnered with Stoa. Their personalized solutions and outstanding support have propelled our brand forward. Our social media engagement has increased by 78%, and we're seeing a 3x return on our investment.",
      name: "Emily Turner",
      role: "Founder of EcoLiving Essentials",
      image: "/api/placeholder/64/64",
      company: "EcoLiving"
    },
    {
      quote: "Stoa's digital marketing expertise has been a game-changer for our business. Their tailored strategies increased our online visibility by 200%, and we've seen a 45% boost in conversions. They're more than an agency; they're our trusted growth partner!",
      name: "Sarah Williams",
      role: "CEO of TechPro Innovations",
      image: "/api/placeholder/64/64",
      company: "TechPro"
    },
    {
      quote: "Stoa understands our unique industry needs and has consistently delivered exceptional results. Thanks to their data-driven approach, we've achieved a 50% increase in web traffic and a 32% boost in qualified leads. Choosing Stoa was one of the best decisions we've made!",
      name: "John Anderson",
      role: "Marketing Director at Health Solutions",
      image: "/api/placeholder/64/64",
      company: "Health Solutions"
    },
    {
      quote: "The team at Stoa completely transformed our online presence. Their strategic approach to content marketing has significantly improved our brand visibility and customer engagement. Within six months, we saw a 65% increase in organic traffic.",
      name: "Michael Chen",
      role: "CMO at Infinity Software",
      image: "/api/placeholder/64/64",
      company: "Infinity"
    },
    {
      quote: "Working with Stoa has been transformative for our startup. Their comprehensive digital marketing strategy helped us establish market presence quickly. Our customer acquisition costs dropped by 40% while conversion rates doubled.",
      name: "Aisha Patel",
      role: "Founder of NutriWell",
      image: "/api/placeholder/64/64",
      company: "NutriWell"
    },
    {
      quote: "As a small business owner, finding the right marketing partner was crucial. Stoa delivered beyond expectations with personalized strategies that fit our budget. Our ROI increased by 85% in just three months. I couldn't be happier with the results!",
      name: "David Rodriguez",
      role: "Owner of Artisan Crafts",
      image: "/api/placeholder/64/64",
      company: "Artisan"
    }
  ];

  

  // Auto-scroll functionality
  useEffect(() => {
    const scrollInterval = setInterval(() => {
      if (scrollContainerRef.current) {
        const containerWidth = scrollContainerRef.current.scrollWidth;
        const viewWidth = scrollContainerRef.current.clientWidth;
        
        // Reset scroll position when reaching end
        if (scrollPosition >= containerWidth - viewWidth) {
          setScrollPosition(0);
        } else {
          setScrollPosition(prev => prev + 1);
        }
        
        scrollContainerRef.current.scrollLeft = scrollPosition;
      }
    }, 30);
    
    return () => clearInterval(scrollInterval);
  }, [scrollPosition]);

  



  return (
    <div className="bg-gradient-to-b from-white to-gray-50 py-20 px-4 sm:px-6 lg:px-8 font-primary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
         
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 font-primary" style={{ color: colors.black }}>
            Transforming Community<br className="hidden sm:block" /> with Skills
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto font-primary">
            See how our clients achieved remarkable growth through our data-driven strategies and tailored solutions.
          </p>
        </div>

        

        {/* Static Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-3 mb-16">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={`static-${index}`}
              className="relative overflow-hidden"
              onMouseEnter={() => setHoveredIndex(`static-${index}`)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div 
                className={`bg-white p-8 rounded-xl shadow-sm border border-gray-100 h-full transform transition-all duration-300 ${
                  hoveredIndex === `static-${index}` ? "scale-105 shadow-lg" : ""
                }`}
              >
                {/* Quote icon */}
                <div className="mb-4" style={{ color: `${colors.orange}25` }}>
                  <svg width="45" height="36" viewBox="0 0 45 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.6 36L0 22.4V0H24V22.4H10.4L13.6 36ZM34.6 36L21 22.4V0H45V22.4H31.4L34.6 36Z" fill="currentColor" />
                  </svg>
                </div>
                
                <blockquote className="text-lg text-gray-700 mb-6 relative z-10 font-primary">
                  "{testimonial.quote}"
                </blockquote>
                
                <div className="flex items-center">
                  <div className="flex-shrink-0 mr-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="h-12 w-12 rounded-full object-cover border-2" 
                      style={{ borderColor: colors.orange }}
                    />
                  </div>
                  <div className="font-primary">
                    <p className="font-semibold" style={{ color: colors.blue }}>{testimonial.name}</p>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
                
                {/* Subtle company logo/name at bottom */}
                <div className="absolute bottom-4 right-4 opacity-10 font-bold text-2xl font-primary" style={{ color: colors.blue }}>
                  {testimonial.company}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center rounded-2xl p-10 shadow-xl relative overflow-hidden font-primary bg-gray-100" >
          {/* Background pattern */}
          
          
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-black mb-6 font-primary">
              Ready to transform your digital presence?
            </h2>
            <p className="text-lg text-gray-900 mb-8 font-primary">
              Join the ranks of successful businesses that have partnered with us.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button 
                className="hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-300 shadow-md font-primary text-sm sm:text-base"
                style={{ backgroundColor: colors.orange, color: 'white' }}
              >
              Apply Now
              </button>
              
            </div>
           
          </div>
        </div>
        
       
      </div>
    </div>
  );
}