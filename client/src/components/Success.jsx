import React from 'react';
import { useState, useEffect } from 'react';
import { Globe, Users, Award, TrendingUp } from 'lucide-react';

// Brand colors
const colors = {
  blue: '#004A91',
  orange: '#F36F21',
};

// Enhanced counting animation component
const CountUp = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const increment = Math.max(1, Math.floor(end / 30));
    const timer = setInterval(() => {
      start += increment;
      if (start > end) {
        clearInterval(timer);
        start = end;
      }
      setCount(start);
    }, duration / 30);
    
    return () => clearInterval(timer);
  }, [end, duration]);
  
  return <span className="font-mono">{count.toLocaleString()}</span>;
};

export default function Success() {
  const successMetrics = [
    {
      icon: <Globe className="w-8 h-8" style={{ color: colors.orange }} />,
      number: 120,
      suffix: '+',
      title: "Countries Reached",
      description: "Global digital education spanning continents"
    },
    {
      icon: <Users className="w-8 h-8" style={{ color: colors.orange }} />,
      number: 15,
      suffix: '+',
      title: "Expert Instructors",
      description: "Highly skilled professionals driving learning"
    },
    {
      icon: <Award className="w-8 h-8" style={{ color: colors.orange }} />,
      number: 90,
      suffix: '%',
      title: "Career Success",
      description: "Graduates landing their dream tech roles"
    },
    {
      icon: <TrendingUp className="w-8 h-8" style={{ color: colors.orange }} />,
      number: 5000,
      suffix: '+',
      title: "Careers Transformed",
      description: "Lives changed through digital skills"
    }
  ];
  
  return (
    <div className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8 font-primary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight font-primary" style={{ color: colors.black }}>
            Our Impact in Numbers
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto font-primary">
            Measurable results that demonstrate our commitment to digital education
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {successMetrics.map((metric, index) => (
            <div
              key={index}
              className="group text-center font-primary p-6   transition-shadow"
            >
              <div className="flex flex-col items-center">
                <div className="mb-4 transition-colors">
                  {metric.icon}
                </div>
                
                <div className="text-5xl font-bold mb-4 font-primary" style={{ color: colors.black }}>
                  <CountUp end={metric.number} duration={2500} />
                  {metric.suffix && <span className="text-3xl">{metric.suffix}</span>}
                </div>
                
                <div className="w-16 h-0.5 mb-4 group-hover:bg-gray-400 transition-colors" style={{ backgroundColor: colors.orange }}></div>
                
                <div>
                  <h3 className="text-xl font-semibold mb-2 font-primary" style={{ color: colors.black }}>
                    {metric.title}
                  </h3>
                  <p className="text-gray-600 text-base font-primary">
                    {metric.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}