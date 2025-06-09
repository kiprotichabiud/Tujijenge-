import React from 'react';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ChevronRight, ArrowRight, Calendar, Clock, Award } from 'lucide-react';
import { motion } from 'framer-motion';

// Custom hook for intersection observer (react window functionality)
const useInView = (threshold = 0.1) => {
  const [inView, setInView] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [threshold]);

  return [ref, inView];
};

export default function Application() {
  const [activeStep, setActiveStep] = useState(1);
  const navigate = useNavigate();
  
  // React window hooks for each section
  const [headerRef, headerInView] = useInView(0.1);
  const [stepsRef, stepsInView] = useInView(0.1);
  const [coursesRef, coursesInView] = useInView(0.1);
  const [benefitsRef, benefitsInView] = useInView(0.1);
  
  // Brand colors
  const colors = {
    blue: '#004A91',
    orange: '#F36F21',
  };
  
  const applicationSteps = [
    { id: 1, title: "Personal Information" },
    { id: 2, title: "Course Selection" },
    { id: 3, title: "Prerequisites" },
    { id: 4, title: "Payment" }
  ];
  
  const courses = [
    {
      id: "hairdressing",
      title: "Hairdressing and Beauty",
      duration: "2 months",
      schedule: "Weekdays, 9am-3pm",
      certification: "Certificate of Completion",
      featured: true
    },
    {
      id: "tailoring",
      title: "Tailoring and Design",
      duration: "4 months",
      schedule: "Weekdays, 10am-4pm",
      certification: "Certificate of Completion"
    },
    {
      id: "computer-training",
      title: "Computer Skills Training",
      duration: "1 month",
      schedule: "Weekdays, 2pm-9pm",
      certification: "Certificate of Completion"
    }
  ];

  const handleCourseSelect = (courseId) => {
    navigate(`/courses/${courseId}`);
  };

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
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 300, damping: 24 }
    }
  };

  const cardHoverVariants = {
    hover: {
      y: -10,
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
      transition: { type: "spring", stiffness: 400, damping: 10 }
    }
  };

  const buttonVariants = {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 }
  };

  const benefitVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <motion.div 
      className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header - with react window */}
        <motion.div 
          ref={headerRef}
          className="text-center mb-12"
          initial={{ y: -20, opacity: 0 }}
          animate={headerInView ? { y: 0, opacity: 1 } : { y: -20, opacity: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight" style={{ color: colors.black, fontFamily: 'var(--font-primary, sans-serif)' }}>
            Start Your Application Today
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'var(--font-primary, sans-serif)' }}>
            Simple, streamlined process to begin your career transformation
          </p>
        </motion.div>
        
        {/* Application Process Steps - with react window */}
        <motion.div 
          ref={stepsRef}
          className="mb-12 bg-white rounded-xl shadow-sm p-6 border border-gray-200"
          variants={containerVariants}
          initial="hidden"
          animate={stepsInView ? "visible" : "hidden"}
        >
          <h3 className="text-xl sm:text-2xl font-semibold mb-6" style={{ color: colors.black, fontFamily: 'var(--font-primary, sans-serif)' }}>
            Application Process
          </h3>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            {applicationSteps.map((step, index) => (
              <React.Fragment key={step.id}>
                <motion.div 
                  className={`flex items-center mb-4 sm:mb-0 ${activeStep === step.id ? 'font-medium' : 'text-gray-500'}`}
                  style={{ fontFamily: 'var(--font-primary, sans-serif)' }}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setActiveStep(step.id)}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div 
                    className={`rounded-full w-8 h-8 flex items-center justify-center mr-3 text-white`}
                    style={{ 
                      backgroundColor: activeStep === step.id ? colors.orange : colors.black,
                      opacity: activeStep === step.id ? 1 : 0.7
                    }}
                    animate={{
                      backgroundColor: activeStep === step.id ? colors.orange : colors.black,
                      scale: activeStep === step.id ? [1, 1.2, 1] : 1
                    }}
                    transition={{ 
                      duration: 0.3,
                      times: [0, 0.5, 1]
                    }}
                  >
                    {step.id}
                  </motion.div>
                  <span className="text-sm sm:text-base">{step.title}</span>
                </motion.div>
                {index < applicationSteps.length - 1 && (
                  <ChevronRight className="hidden sm:block mx-1 text-gray-300" size={20} />
                )}
              </React.Fragment>
            ))}
          </div>
        </motion.div>
        
        {/* Featured Courses - with react window */}
        <motion.div 
          ref={coursesRef}
          className="bg-white rounded-xl shadow-sm p-6 mb-12 border border-gray-200"
          variants={containerVariants}
          initial="hidden"
          animate={coursesInView ? "visible" : "hidden"}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-xl sm:text-2xl font-semibold mb-6" style={{ color: colors.black, fontFamily: 'var(--font-primary, sans-serif)' }}>
            Our Courses
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <motion.div 
                key={index} 
                className={`rounded-lg p-6 transition-all ${course.featured ? 'border border-gray-200' : 'border border-gray-200'}`}
                variants={itemVariants}
                whileHover={cardHoverVariants.hover}
                transition={{ delay: index * 0.1 }}
              >
                <h4 className="text-lg sm:text-xl font-bold mb-4" style={{ color: colors.black, fontFamily: 'var(--font-primary, sans-serif)' }}>
                  {course.title}
                </h4>
                <motion.div 
                  className="flex items-start mb-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <Clock size={18} style={{ color: colors.orange }} className="mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm sm:text-base" style={{ fontFamily: 'var(--font-primary, sans-serif)' }}>{course.duration}</span>
                </motion.div>
                <motion.div 
                  className="flex items-start mb-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Calendar size={18} style={{ color: colors.orange }} className="mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm sm:text-base" style={{ fontFamily: 'var(--font-primary, sans-serif)' }}>{course.schedule}</span>
                </motion.div>
                <motion.div 
                  className="flex items-start mb-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  <Award size={18} style={{ color: colors.orange }} className="mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm sm:text-base" style={{ fontFamily: 'var(--font-primary, sans-serif)' }}>{course.certification}</span>
                </motion.div>
                <motion.button 
                  onClick={() => handleCourseSelect(course.id)}
                  className="w-full mt-2 py-2 px-4 rounded-md text-white transition-colors flex items-center justify-center text-sm sm:text-base"
                  style={{ backgroundColor: colors.orange, fontFamily: 'var(--font-primary, sans-serif)' }}
                  variants={buttonVariants}
                  whileHover="hover"
                  whileTap="tap"
                >
                  Select Course <motion.span whileHover={{ x: 5 }}><ArrowRight size={16} className="ml-2" /></motion.span>
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Benefits - with react window */}
        <motion.div 
          ref={benefitsRef}
          className="bg-white rounded-xl shadow-sm p-6 border border-gray-200"
          variants={containerVariants}
          initial="hidden"
          animate={benefitsInView ? "visible" : "hidden"}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-xl sm:text-2xl font-semibold mb-6" style={{ color: colors.black, fontFamily: 'var(--font-primary, sans-serif)' }}>
            Why Choose Our Courses
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
                "Practical training from successful local entrepreneurs",
  "Affordable payment plans with community support",
  "Access to a network of industry professionals",
  "Personalized mentorship throughout your journey",
  "Hands-on learning with professional-grade tools",
  "Flexible scheduling to fit your lifestyle",

            ].map((benefit, index) => (
              <motion.div 
                key={index} 
                className="flex items-start mb-4"
                variants={benefitVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.1 * index }}
                whileHover={{ x: 5 }}
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, delay: 0.2 + index * 0.1 }}
                >
                  <CheckCircle style={{ color: colors.orange }} className="mr-3 mt-0.5 flex-shrink-0" size={18} />
                </motion.div>
                <span className="text-gray-700 text-sm sm:text-base" style={{ fontFamily: 'var(--font-primary, sans-serif)' }}>{benefit}</span>
              </motion.div>
            ))}
          </div>
          <motion.div 
            className="mt-8 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, type: "spring" }}
          >
            <motion.button 
              className="bg-orange-500 text-white font-bold py-3 px-6 rounded-md shadow-lg transition-colors duration-300 hover:bg-orange-600"
              style={{ fontFamily: 'var(--font-primary, sans-serif)' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/apply')}
            >
              Start Your Application
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}