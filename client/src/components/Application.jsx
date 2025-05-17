import React from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ChevronRight, ArrowRight, Calendar, Clock, Award } from 'lucide-react';

export default function Application() {
  const [activeStep, setActiveStep] = useState(1);
  const navigate = useNavigate();
  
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
      title: "Professional Hairdressing",
      duration: "6 months",
      schedule: "Weekdays, 9am-3pm",
      certification: "Industry-Recognized Certificate",
      featured: true
    },
    {
      id: "tailoring",
      title: "Advanced Tailoring",
      duration: "8 months",
      schedule: "Weekdays, 10am-4pm",
      certification: "Professional Qualification"
    },
    {
      id: "computer-training",
      title: "Computer Skills Masterclass",
      duration: "3 months",
      schedule: "Evenings, 6pm-9pm",
      certification: "Digital Skills Certificate"
    }
  ];

  const handleCourseSelect = (courseId) => {
    navigate(`/courses/${courseId}`);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight" style={{ color: colors.black, fontFamily: 'var(--font-primary, sans-serif)' }}>
            Start Your Application Today
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto" style={{ fontFamily: 'var(--font-primary, sans-serif)' }}>
            Simple, streamlined process to begin your career transformation
          </p>
        </div>
        
        {/* Application Process Steps */}
        <div className="mb-12 bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h3 className="text-xl sm:text-2xl font-semibold mb-6" style={{ color: colors.black, fontFamily: 'var(--font-primary, sans-serif)' }}>
            Application Process
          </h3>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            {applicationSteps.map((step, index) => (
              <React.Fragment key={step.id}>
                <div 
                  className={`flex items-center mb-4 sm:mb-0 ${activeStep === step.id ? 'font-medium' : 'text-gray-500'}`}
                  style={{ fontFamily: 'var(--font-primary, sans-serif)' }}
                >
                  <div 
                    className={`rounded-full w-8 h-8 flex items-center justify-center mr-3 text-white`}
                    style={{ 
                      backgroundColor: activeStep === step.id ? colors.orange : colors.black,
                      opacity: activeStep === step.id ? 1 : 0.7
                    }}
                  >
                    {step.id}
                  </div>
                  <span className="text-sm sm:text-base">{step.title}</span>
                </div>
                {index < applicationSteps.length - 1 && (
                  <ChevronRight className="hidden sm:block mx-1 text-gray-300" size={20} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
        
        {/* Featured Courses */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-12 border border-gray-200">
          <h3 className="text-xl sm:text-2xl font-semibold mb-6" style={{ color: colors.black, fontFamily: 'var(--font-primary, sans-serif)' }}>
            Our Courses
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <div 
                key={index} 
                className={`rounded-lg p-6 transition-all hover:shadow-md ${course.featured ? 'border-gray-200' : 'border border-gray-200'}`}
                style={{ borderColor: course.featured ? colors.orange : '' }}
              >
                <h4 className="text-lg sm:text-xl font-bold mb-4" style={{ color: colors.black, fontFamily: 'var(--font-primary, sans-serif)' }}>
                  {course.title}
                </h4>
                <div className="flex items-start mb-3">
                  <Clock size={18} style={{ color: colors.orange }} className="mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm sm:text-base" style={{ fontFamily: 'var(--font-primary, sans-serif)' }}>{course.duration}</span>
                </div>
                <div className="flex items-start mb-3">
                  <Calendar size={18} style={{ color: colors.orange }} className="mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm sm:text-base" style={{ fontFamily: 'var(--font-primary, sans-serif)' }}>{course.schedule}</span>
                </div>
                <div className="flex items-start mb-4">
                  <Award size={18} style={{ color: colors.orange }} className="mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm sm:text-base" style={{ fontFamily: 'var(--font-primary, sans-serif)' }}>{course.certification}</span>
                </div>
                <button 
                  onClick={() => handleCourseSelect(course.id)}
                  className="w-full mt-2 py-2 px-4 rounded-md text-white transition-colors flex items-center justify-center text-sm sm:text-base"
                  style={{ backgroundColor: colors.orange, fontFamily: 'var(--font-primary, sans-serif)' }}
                >
                  Select Course <ArrowRight size={16} className="ml-2" />
                </button>
              </div>
            ))}
          </div>
        </div>
        
        {/* Benefits */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
          <h3 className="text-xl sm:text-2xl font-semibold mb-6" style={{ color: colors.black, fontFamily: 'var(--font-primary, sans-serif)' }}>
            Why Choose Our Courses
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "Industry expert instructors with real-world experience",
              "Flexible payment options with installment plans",
              "Job placement assistance after successful completion",
              "Small class sizes for personalized attention",
              "Modern facilities with industry-standard equipment",
              "Networking opportunities with industry professionals"
            ].map((benefit, index) => (
              <div key={index} className="flex items-start mb-4">
                <CheckCircle style={{ color: colors.orange }} className="mr-3 mt-0.5 flex-shrink-0" size={18} />
                <span className="text-gray-700 text-sm sm:text-base" style={{ fontFamily: 'var(--font-primary, sans-serif)' }}>{benefit}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <button 
              onClick={() => setActiveStep(1)}
              className="py-2 px-6 sm:py-3 sm:px-8 rounded-md text-base sm:text-lg text-white transition-colors"
              style={{ backgroundColor: colors.orange, fontFamily: 'var(--font-primary, sans-serif)' }}
            >
              Begin Your Application
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}