import React, { useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { ChevronRight, Users, Lightbulb, Heart, Globe, Star, ArrowRight, Award, Target, CheckCircle, Briefcase } from "lucide-react";

const AboutUs = () => {
  // Animation control with intersection observer
  const useInViewAnimation = (threshold = 0.1) => {
    const [ref, setRef] = useState(null);
    const [inView, setInView] = useState(false);
    
    useEffect(() => {
      if (!ref) return;
      
      const observer = new IntersectionObserver(
        ([entry]) => {
          setInView(entry.isIntersecting);
        },
        { threshold }
      );
      
      observer.observe(ref);
      
      return () => {
        if (ref) observer.unobserve(ref);
      };
    }, [ref, threshold]);
    
    return [setRef, inView];
  };

  // Team members data
  const teamMembers = [
    {
      name: "Abigael Songok",
      role: "Founder & CEO",
      image: assets.team1,
      
    },
    {
      name: "Christopher Cheruiyot",
      role: "Secretary & CTO",
      image: assets.team2,
      
    },
    {
      name: "Isaac Songok",
      role: "Treasurer & COO",
      image: assets.team3,
      
    },
   
  ];

  const values = [
    { 
      name: "Excellence", 
      icon: <Award className="w-8 h-8 text-white" />,
      description: "We strive for the highest standards in everything we do"
    },
    { 
      name: "Integrity", 
      icon: <CheckCircle className="w-8 h-8 text-white" />,
      description: "We uphold honesty and transparency in all our interactions"
    },
    { 
      name: "Innovation", 
      icon: <Lightbulb className="w-8 h-8 text-white" />,
      description: "We constantly evolve our methods to stay ahead of industry trends"
    },
    { 
      name: "Partnership", 
      icon: <Briefcase className="w-8 h-8 text-white" />,
      description: "We build lasting relationships with clients and candidates alike"
    }
  ];

  // Stats
  const stats = [
   { value: "300+", label: "youth trained " },
  { value: "3+", label: "years of excellence" },
  { value: "8+", label: "experienced instructors" },
  { value: "300+", label: "lives transformed" }
  ];

  const [heroRef, heroInView] = useInViewAnimation(0.1);
  const [storyRef, storyInView] = useInViewAnimation(0.1);
  const [visionRef, visionInView] = useInViewAnimation(0.1);
  const [valuesRef, valuesInView] = useInViewAnimation(0.1);
  const [purposeRef, purposeInView] = useInViewAnimation(0.1);
  const [teamRef, teamInView] = useInViewAnimation(0.1);
  const [statsRef, statsInView] = useInViewAnimation(0.1);

  return (
    <div className="bg-white min-h-screen text-gray-800 overflow-hidden mt-12 font-primary">
      {/* Hero Section */}
      <div 
        ref={heroRef}
        className={`relative pt-20 pb-24 px-6 lg:px-12 transition-opacity duration-1000 ${heroInView ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="absolute inset-0 bg-gray-50 shadow-sm z-0"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-10">
           
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 text-orange-600">
              Who we are
            </h1>
            <p className="text-xl lg:text-2xl text-gray-900 max-w-3xl mx-auto">
               We are a community-driven organization empowering youth and young adults with 
    practical training, entrepreneurial skills, and business opportunities
            </p>
          </div>
          
          
        </div>
      </div>

      {/* Our Story Section */}
      <section 
        ref={storyRef}
        className={`py-20 px-6 lg:px-12 relative bg-gray-50 transition-all duration-1000 ${storyInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg- rounded-full filter blur-3xl opacity-10"></div>
        
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-6 relative z-10">
              <h2 className="text-3xl lg:text-4xl font-bold text-orange-600">
                Our Story
              </h2>
              <div className="w-24 h-1 bg-orange-600"></div>
              <p className="text-xl leading-relaxed text-gray-700">
                Founded in 2023, Tujijenge Community Developers began as a community-driven initiative. What started with a few trainees has grown into a movement impacting hundreds annually.
              </p>
              <p className="text-lg leading-relaxed text-gray-600">
                Our goal is to empower youth and young adults with practical training, entrepreneurial skills, and business opportunities. We believe in the potential of every individual to create positive change in their lives and communities.
              </p>
            </div>
            
            <div className="w-full lg:w-1/2 relative mt-12 lg:mt-0">
              <div className="aspect-square relative z-10 rounded-2xl overflow-hidden shadow-2xl transform   transition-all duration-500">
                <div className="absolute inset-0  opacity-90"></div>
                <img 
                  src="https://scontent.fnbo15-1.fna.fbcdn.net/v/t39.30808-6/485381793_4067583706819192_6552606714511235134_n.jpg?stp=dst-jpg_s720x720_tt6&_nc_cat=109&ccb=1-7&_nc_sid=833d8c&_nc_ohc=O3H6UByzN4YQ7kNvwH-LYay&_nc_oc=AdkfHHHtC14Vbcfi79aFt_AFYAaRYFG_f-ZzrJser094MgplO-6MeUYoAxpL-u86lwU&_nc_zt=23&_nc_ht=scontent.fnbo15-1.fna&_nc_gid=swBuxPrVOZAABSxFXy3mGw&oh=00_AfIL7rijwoyhe0_98eG-2Pb168G_uWHpBfmwL6LLHx-NFA&oe=682FE6D7" 
                  alt="" 
                  className="w-full h-full object-cover mix-blend-overlay" 
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                  <p className="text-2xl font-bold text-white">Building Excellence</p>
                 
                </div>
              </div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-blue-300 filter blur-2xl opacity-20 z-0"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section 
        ref={statsRef}
        className={`py-16 px-6 lg:px-12 bg-blue-900 relative transition-all duration-1000 ${statsInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl lg:text-6xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-teal-200 text-sm lg:text-base">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section 
        ref={visionRef}
        className={`py-20 px-6 lg:px-12 bg-white relative transition-all duration-1000 ${visionInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-300 rounded-full filter blur-3xl opacity-10"></div>
        
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-orange-600">
              Vision & Mission
            </h2>
            <div className="w-24 h-1 bg-gray-00 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-10">
            <div className="p-10 rounded-2xl border border-blue-100 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 duration-300">
              <div className="rounded-full bg-blue-900p-4 inline-flex mb-6">
                <Globe className="w-8 h-8 text-orange-600 " />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-blue-900">Our Vision</h3>
              <p className="text-lg leading-relaxed text-gray-700">
                To be a leading force in transforming communities through 
                innovative training and development programs that empower youth 
                to become skilled, confident, and socially responsible leaders.
              </p>
            </div>
            
            <div className=" to-teal-50 p-10 rounded-2xl border border-blue-100 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 duration-300">
              <div className="rounded-full  p-4 inline-flex mb-6">
                <Target className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-blue-700">Our Mission</h3>
              <p className="text-lg leading-relaxed text-gray-700">
                To empower youth and young adults through practical training, 
                entrepreneurial skills, and business opportunities, fostering 
                self-reliance and sustainable development in our communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section 
        ref={valuesRef}
        className={`py-20 px-6 lg:px-12 bg-gradient-to-br from-gray-50 to-white relative transition-all duration-1000 ${valuesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-teal-300 rounded-full filter blur-3xl opacity-10"></div>
        
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-orange-600">
              Our Core Values
            </h2>
            <div className="w-24 h-1 bg-orange-50 mx-auto"></div>
            <p className="text-xl mt-6 max-w-2xl mx-auto text-gray-600">
              Our core values define who we are and guide our actions as we work towards our mission.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-xl bg-white border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-800 to-blue-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10 p-8 flex flex-col items-center text-center h-full">
                  <div className="rounded-full bg-gradient-to-br from-orange-500 to-orange-600 p-4 mb-6 transition-all duration-300 group-hover:scale-110">
                    {value.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-white transition-colors">
                    {value.name}
                  </h3>
                  <p className="text-gray-600 group-hover:text-gray-100 transition-colors">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Purpose Section */}
      <section 
        ref={purposeRef}
        className={`py-20 px-6 lg:px-12 bg-white relative transition-all duration-1000 ${purposeInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-orange-600">
            Our Purpose
          </h2>
          <div className="w-24 h-1 bg-gray-800 mx-auto mb-12"></div>
          <p className="text-2xl lg:text-3xl font-light max-w-4xl mx-auto leading-relaxed text-gray-700">
               To connect <span className="font-medium text-blue-900">community members with training resources,</span> 
  entrepreneurial skills, and market opportunities that transform potential into prosperity.

          </p>
        </div>
      </section>

      {/* Team Section */}
      <section 
        ref={teamRef}
        className={`py-20 px-6 lg:px-12 bg-gradient-to-br from-gray-50 to-white relative transition-all duration-1000 ${teamInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
      >
        <div className="absolute top-1/3 left-0 w-96 h-96 bg-blue-300 rounded-full filter blur-3xl opacity-10"></div>
        
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-2xl lg:text-3xl font-bold mb-6 text-orange-600">
              Meet Our Team
            </h2>
            <div className="w-24 h-1 bg-gray-800 mx-auto"></div>
          </div>
          
        <div className="max-w-6xl mx-auto py-8">
     
      <div className="mb-12 overflow-hidden rounded-lg shadow-md">
        <img 
          src={assets.team}
          alt="Team Group Photo" 
          className="w-full object-cover"
        />
      </div>
      
     
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {teamMembers.map((member, index) => (
          <div 
            key={index}
            className="flex flex-col items-center"
          >
            <div className="h-80 w-80 mb-3 overflow-hidden rounded-b-lg  rounded-t-full ">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="text-lg font-bold text-center">{member.name}</h3>
            <p className="text-sm text-gray-600 text-center">{member.role}</p>
          </div>
        ))}
      </div>
    </div>
         
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 m-8 px-6 lg:px-12 bg-blue-900 relative  rounded-3xl">
        <div className="max-w-4xl mx-auto text-center text-white">
          <div className="mb-8">
            <Star className="w-12 h-12 text-orange-600 mx-auto" />
          </div>
          <blockquote className="text-2xl lg:text-3xl font-light mb-10">
           "Tujijenge transformed our community. The personalized training and commitment to empowering youth through skill development helped us nurture talent that’s now driving real change and growth in our area."
          </blockquote>
          <div className="flex items-center justify-center">
            <img 
              src={assets.team1}
              alt="Testimonial"
              className="w-16 h-16 rounded-full border"  
            />
            <div className="pl-3 text-left">
              <p className="font-bold">Abigael Songok</p>
              <p className="text-orange-600">CEO, Tujijenge</p>
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default AboutUs;