import React from 'react';
import { useState, useEffect } from 'react';
import { Globe, Users, Award, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

// Brand colors
const colors = {
  blue: '#004A91',
  orange: '#F36F21',
};

// Enhanced counting animation component with framer motion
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
  
  return <motion.span 
    className="font-mono"
    initial={{ scale: 0.5, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ type: "spring", stiffness: 100 }}
  >
    {count.toLocaleString()}
  </motion.span>;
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
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 12 }
    }
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -45 },
    visible: { 
      scale: 1, 
      rotate: 0,
      transition: { type: "spring", stiffness: 200, delay: 0.3 }
    },
    hover: { 
      scale: 1.2,
      rotate: 5,
      transition: { type: "spring", stiffness: 300, damping: 10 }
    }
  };

  const lineVariants = {
    hidden: { width: 0 },
    visible: { 
      width: "4rem",
      transition: { delay: 0.5 }
    },
    hover: {
      width: "6rem",
      backgroundColor: colors.blue,
      transition: { duration: 0.3 }
    }
  };

  return (
    <motion.div 
      className="bg-gray-50 py-20 px-4 sm:px-6 lg:px-8 font-primary"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div 
          className="text-center mb-16"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight font-primary" style={{ color: colors.black }}>
            Our Impact in Numbers
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto font-primary">
            Measurable results that demonstrate our commitment to digital education
          </p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {successMetrics.map((metric, index) => (
            <motion.div
              key={index}
              className="group text-center font-primary p-6 transition-shadow"
              variants={itemVariants}
              whileHover={{ y: -10, boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)" }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="flex flex-col items-center">
                <motion.div 
                  className="mb-4 transition-colors"
                  variants={iconVariants}
                  whileHover="hover"
                >
                  {metric.icon}
                </motion.div>
                
                <motion.div 
                  className="text-5xl font-bold mb-4 font-primary" 
                  style={{ color: colors.black }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <CountUp end={metric.number} duration={2500 + index * 100} />
                  {metric.suffix && (
                    <motion.span 
                      className="text-3xl"
                      initial={{ opacity: 0, x: -5 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.5 + index * 0.1 }}
                    >
                      {metric.suffix}
                    </motion.span>
                  )}
                </motion.div>
                
                <motion.div 
                  className="w-16 h-0.5 mb-4 group-hover:bg-gray-400 transition-colors" 
                  style={{ backgroundColor: colors.orange }}
                  variants={lineVariants}
                  whileHover="hover"
                ></motion.div>
                
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                >
                  <motion.h3 
                    className="text-xl font-semibold mb-2 font-primary" 
                    style={{ color: colors.black }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {metric.title}
                  </motion.h3>
                  <motion.p 
                    className="text-gray-600 text-base font-primary"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 + index * 0.1 }}
                  >
                    {metric.description}
                  </motion.p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}