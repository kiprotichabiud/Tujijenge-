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
  quote: "Before Tujijenge, I had no skills or income. After completing their tailoring program, I started my own business and now employ three other women from my community. This training changed my life completely.",
  name: "Grace ",
  role: "Tailoring Graduate",
  image: "/api/placeholder/64/64",
},
{
  quote: "The business skills I learned at Tujijenge helped me turn my small hairdressing stall into a proper salon. I now have a steady income and can support my family. The mentorship was invaluable.",
  name: "James ",
  role: "Hairdressing Graduate", 
  image: "/api/placeholder/64/64",
},
{
  quote: "As a single mother, Tujijenge gave me hope. Their computer training helped me get a job at a cyber cafe, and now I'm saving to open my own business. The mentorship offerd is top-notch.",
  name: "Naomy",
  role: "ICT Program Graduate",
  image: "/api/placeholder/64/64",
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
            Discover how Tujijenge is empowering individuals through skill development and training.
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
               
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center rounded-2xl p-10 shadow-xl relative overflow-hidden font-primary bg-gray-100" >
          {/* Background pattern */}
          
          
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-black mb-6 font-primary">
              Join Us in Making a Difference
            </h2>
            <p className="text-lg text-gray-900 mb-8 font-primary">
              Be part of our mission to empower individuals through skill development and training.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="/apply" className="bg-orange-600 text-white hover:bg-orange-700 font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300">
              Apply Now
            </a>
              
            </div>
           
          </div>
        </div>
        
       
      </div>
    </div>
  );
}