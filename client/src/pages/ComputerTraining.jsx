import React from "react";
import { motion } from "framer-motion";

const ComputerTraining = () => {
  const courseDetails = {
    title: "Professional Computer Training ",
    description: "Master essential digital skills through our comprehensive hands-on program designed to boost your career in today's technology-driven world.",
    duration: "1 month",
    schedule: "Monday-Friday, 2pm-6pm",
    certification: "Certificate of Completion",
    price: "2000",
    startDates: ["July 5", "August 12", "September 7"],
    features: [
      "Microsoft Office Suite mastery",
      "Excel data analysis and visualization",  
      "Digital communication tools",
      "Data management and analysis",
      "PowerPoint presentation skills",
      "Access database management",
    ],
    testimonials: [
      {
        name: "Timon ",
        role: "Administrative Assistant",
        text: "This course transformed my career prospects. The Excel skills I gained helped me secure a higher-paying position within weeks of completion.",
        rating: 5
      },
      {
        name: "Kiprotich",
        role: "Web Developer",
        text: "The hands-on approach and real-world projects made learning engaging and practical. I now feel confident in my web development skills.",
        rating: 4
       
      }
    ],
    instructors: [
      {
        name: "Robert",
        specialty: "IT & Digital Marketing",
        experience: "6 years in corporate IT training"
      },
      {
        name: "Cheruiyot",
        specialty: "cyber services and digital marketing",
        experience: "10 years in digital marketing"
       
      }
    ]
  };

  return (
    <div className="min-h-screen mt-12 font-primary">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            {courseDetails.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl mb-8"
          >
            {courseDetails.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a href="/apply" className="bg-orange-600 text-white hover:bg-orange-700 font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300">
              Apply Now
            </a>
          </motion.div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          
             <motion.div
              className="rounded-sm shadow-lg w-full h-[60vh] overflow-hidden"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source 
                  src="https://videos.pexels.com/video-files/8276003/8276003-hd_1920_1080_30fps.mp4" 
                  type="video/mp4" 
                />
                Your browser does not support the video tag.
              </video>
            </motion.div>
          
          <div>
            <h2 className="text-3xl font-bold mb-6">Course Overview</h2>
            <p className="text-lg text-gray-700 mb-6">
              Our comprehensive program combines theoretical knowledge with extensive practical training in modern computer lab environments. 
              
            </p>
            
            <div className="border-l-4 border-blue-900 p-4 mb-6">
              <h3 className="font-bold text-lg mb-2">Key Information</h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-blue-900 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                  </svg>
                  <span><strong>Duration:</strong> {courseDetails.duration}</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-blue-900 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838l-2.727 1.166 1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3z" />
                  </svg>
                  <span><strong>Certification:</strong> {courseDetails.certification}</span>
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 text-blue-900 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  <span><strong>Fee:</strong> {courseDetails.price}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Course Features */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">What You'll Learn</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {courseDetails.features.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-start"
              >
                <div className="p-2 rounded-full mr-4">
                  <svg className="w-5 h-5 text-blue-900" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1">{feature}</h3>
                  <p className="text-gray-600">Comprehensive training with hands-on practice and industry-standard applications</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Instructors */}
      <section className="bg-gray-100 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Meet Your Instructors</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {courseDetails.instructors.map((instructor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-xl shadow-sm"
              >
                <div className="flex items-start">
                  <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mr-4">
                    <svg className="w-10 h-10 text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{instructor.name}</h3>
                    <p className="text-blue-900 font-medium mb-2">{instructor.specialty}</p>
                    <p className="text-gray-600">{instructor.experience}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6 font-primary">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Student Success Stories</h2>
          
          <div className="space-y-8">
            {courseDetails.testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-xl shadow-md"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-yellow-600 font-bold">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-4 text-yellow-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-600 italic">"{testimonial.text}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-900 py-16 px-6 text-center font-primary">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-6">Launch Your Digital Career Today</h2>
          <p className="text-white text-xl mb-8">
            Limited seats available for our next intake starting <strong>{courseDetails.startDates[0]}</strong>
          </p>
          <div className="flex flex-wrap justify-center gap-4">
             <a href="/apply" className="bg-orange-600 text-white hover:bg-orange-700 font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300">
              Apply Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ComputerTraining;