// import React, { useState } from "react";
// import { motion } from "framer-motion";

// const CoursePage = () => {
//   const [activeTab, setActiveTab] = useState("all");

//   const courses = [
//     {
//       id: 1,
//       title: "Professional Hairdressing",
//       description: "Master cutting-edge salon techniques, color theory, and customer service skills for a successful career in hairdressing.",
//       duration: "6 months",
//       level: "Beginner to Advanced",
//       image: "/images/hairdressing.jpg",
//       category: "hairdressing",
//       features: [
//         "Modern styling techniques",
//         "Chemical treatments",
//         "Salon management",
//         "Client consultation"
//       ]
//     },
//     {
//       id: 2,
//       title: "Tailoring & Fashion Design",
//       description: "Learn garment construction, pattern making, and professional finishing techniques from industry experts.",
//       duration: "8 months",
//       level: "Beginner to Intermediate",
//       image: "/images/tailoring.jpg",
//       category: "tailoring",
//       features: [
//         "Sewing machine operation",
//         "Fabric selection",
//         "Custom measurements",
//         "Business skills"
//       ]
//     },
//     {
//       id: 3,
//       title: "Computer Fundamentals",
//       description: "Essential digital literacy training covering office software, internet basics, and computer maintenance.",
//       duration: "3 months",
//       level: "Beginner",
//       image: "/images/computer.jpg",
//       category: "computer",
//       features: [
//         "Microsoft Office Suite",
//         "Internet & Email",
//         "Basic troubleshooting",
//         "File management"
//       ]
//     },
//     {
//       id: 4,
//       title: "Advanced Hair Coloring",
//       description: "Specialized training in advanced coloring techniques, balayage, ombre, and corrective color.",
//       duration: "2 months",
//       level: "Intermediate",
//       image: "/images/hair-coloring.jpg",
//       category: "hairdressing",
//       features: [
//         "Color theory",
//         "Application techniques",
//         "Product knowledge",
//         "Client consultation"
//       ]
//     },
//     {
//       id: 5,
//       title: "Bespoke Tailoring",
//       description: "Master the art of custom tailoring for men's and women's formal wear with precision techniques.",
//       duration: "4 months",
//       level: "Intermediate",
//       image: "/images/bespoke.jpg",
//       category: "tailoring",
//       features: [
//         "Pattern drafting",
//         "Fitting adjustments",
//         "Luxury fabrics",
//         "Hand stitching"
//       ]
//     },
//     {
//       id: 6,
//       title: "Digital Marketing Basics",
//       description: "Introduction to online marketing tools including social media, email marketing, and content creation.",
//       duration: "3 months",
//       level: "Beginner",
//       image: "/images/digital-marketing.jpg",
//       category: "computer",
//       features: [
//         "Social media management",
//         "Content creation",
//         "Analytics basics",
//         "SEO fundamentals"
//       ]
//     }
//   ];

//   const filteredCourses = activeTab === "all" 
//     ? courses 
//     : courses.filter(course => course.category === activeTab);

//   return (
//     <div className="min-h-screen bg-gray-50">
//       {/* Hero Section */}
//       <section className="relative bg-gradient-to-r from-yellow-400 to-yellow-600 py-24 px-6 text-center">
//         <div className="absolute inset-0 bg-black opacity-20"></div>
//         <div className="relative max-w-4xl mx-auto">
//           <motion.h1 
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6 }}
//             className="text-4xl md:text-5xl font-bold text-white mb-6"
//           >
//             Transform Your Future With Our Courses
//           </motion.h1>
//           <motion.p 
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//             className="text-xl text-white mb-8"
//           >
//             Practical, market-ready skills in Hairdressing, Tailoring, and Computer Training
//           </motion.p>
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.6, delay: 0.4 }}
//           >
//             <button className="bg-white text-yellow-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300 mr-4">
//               Browse Courses
//             </button>
//             <button className="bg-transparent hover:bg-yellow-700 border-2 border-white text-white font-semibold py-3 px-8 rounded-full transition duration-300">
//               Apply Now
//             </button>
//           </motion.div>
//         </div>
//       </section>

//       {/* Course Filter */}
//       <section className="max-w-6xl mx-auto px-6 py-12">
//         <div className="flex flex-wrap justify-center gap-4 mb-12">
//           <button 
//             onClick={() => setActiveTab("all")}
//             className={`px-6 py-2 rounded-full font-medium ${activeTab === "all" ? 'bg-yellow-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
//           >
//             All Courses
//           </button>
//           <button 
//             onClick={() => setActiveTab("hairdressing")}
//             className={`px-6 py-2 rounded-full font-medium ${activeTab === "hairdressing" ? 'bg-yellow-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
//           >
//             Hairdressing
//           </button>
//           <button 
//             onClick={() => setActiveTab("tailoring")}
//             className={`px-6 py-2 rounded-full font-medium ${activeTab === "tailoring" ? 'bg-yellow-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
//           >
//             Tailoring
//           </button>
//           <button 
//             onClick={() => setActiveTab("computer")}
//             className={`px-6 py-2 rounded-full font-medium ${activeTab === "computer" ? 'bg-yellow-500 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
//           >
//             Computer Training
//           </button>
//         </div>

//         {/* Courses Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {filteredCourses.map((course) => (
//             <motion.div 
//               key={course.id}
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5 }}
//               whileHover={{ y: -5 }}
//               className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
//             >
//               <div className="relative h-48">
//                 <img 
//                   src={course.image} 
//                   alt={course.title} 
//                   className="w-full h-full object-cover"
//                 />
//                 <div className="absolute bottom-4 right-4 bg-yellow-500 text-white text-sm font-medium px-3 py-1 rounded-full">
//                   {course.duration}
//                 </div>
//               </div>
//               <div className="p-6">
//                 <div className="flex justify-between items-start mb-2">
//                   <h3 className="text-xl font-bold text-gray-800">{course.title}</h3>
//                   <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded">
//                     {course.level}
//                   </span>
//                 </div>
//                 <p className="text-gray-600 mb-4">{course.description}</p>
                
//                 <div className="mb-6">
//                   <h4 className="font-semibold mb-2">Course Features:</h4>
//                   <ul className="space-y-1 text-gray-600">
//                     {course.features.map((feature, index) => (
//                       <li key={index} className="flex items-center">
//                         <svg className="w-4 h-4 mr-2 text-yellow-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
//                           <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//                         </svg>
//                         {feature}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
                
//                 <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-medium py-2 px-4 rounded-lg transition duration-300 flex items-center justify-center">
//                   Learn More
//                   <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
//                   </svg>
//                 </button>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section className="bg-gray-100 py-16 px-6">
//         <div className="max-w-4xl mx-auto text-center mb-12">
//           <h2 className="text-3xl font-bold text-gray-800 mb-4">What Our Students Say</h2>
//           <p className="text-gray-600">Hear from graduates who transformed their lives through our programs</p>
//         </div>
        
//         <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
//           {[1, 2, 3].map((item) => (
//             <motion.div 
//               key={item}
//               initial={{ opacity: 0, y: 20 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: item * 0.1 }}
//               viewport={{ once: true }}
//               className="bg-white p-8 rounded-xl shadow-md"
//             >
//               <div className="flex items-center mb-4">
//                 <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
//                   <span className="text-yellow-600 font-bold">JS</span>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold">Jane Smith</h4>
//                   <p className="text-sm text-gray-500">Hairdressing Graduate</p>
//                 </div>
//               </div>
//               <div className="flex mb-3 text-yellow-400">
//                 {[1, 2, 3, 4, 5].map((star) => (
//                   <svg key={star} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
//                     <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                   </svg>
//                 ))}
//               </div>
//               <p className="text-gray-600 italic">
//                 "The hairdressing course gave me the skills and confidence to open my own salon. The hands-on training was exceptional and the instructors were incredibly supportive."
//               </p>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="bg-yellow-500 py-16 px-6 text-center">
//         <div className="max-w-4xl mx-auto">
//           <h2 className="text-3xl font-bold text-white mb-6">Ready to Start Your Journey?</h2>
//           <p className="text-white text-xl mb-8">
//             Join hundreds of students who have transformed their lives through our practical training programs.
//           </p>
//           <div className="flex flex-wrap justify-center gap-4">
//             <button className="bg-white text-yellow-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-full shadow-lg transition duration-300">
//               Apply Now
//             </button>
//             <button className="bg-transparent hover:bg-yellow-600 border-2 border-white text-white font-semibold py-3 px-8 rounded-full transition duration-300">
//               Contact Us
//             </button>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default CoursePage;