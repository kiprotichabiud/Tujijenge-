import React, { useContext, useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { assets } from '../assets/assets'
import { AppContent } from '../context/AppContext'
import { Link } from 'react-router-dom'

const Header = () => {
  const { userData } = useContext(AppContent)
  const [currentBgIndex, setCurrentBgIndex] = useState(0)
  const [imagesLoaded, setImagesLoaded] = useState(false)
  const bgTimerRef = useRef(null)
  
  const slides = [
    {
      image: assets.img1,
      title: "Build Your Future with Hands-On Training from Industry Experts",
      subtitle: "Empower yourself with practical skills for a successful career"
    },
    {
      image: assets.img2,
      title: "Build Amazing Practical Projects with Our Community",
      subtitle: "Collaborate with talented developers and create innovative solutions"
    },
    {
      image: assets.img3,
      title: "Learn, Grow, Achieve Your Goals with Our Support",
      subtitle: "Access resources, workshops, and mentorship to advance your skills"
    },
    {
      image: assets.img4,
      title: "Join Our Inclusive Community of Learners and Innovators",
      subtitle: "Be part of a diverse network supporting each other's growth"
    }
  ]
  
  // Simple image preloading
  useEffect(() => {
    const loadImages = async () => {
      const imagePromises = slides.map(slide => {
        return new Promise((resolve) => {
          if (!slide.image) {
            resolve()
            return
          }
          const img = new Image()
          img.src = slide.image
          img.onload = resolve
          img.onerror = resolve
        })
      })
      
      await Promise.all(imagePromises)
      setImagesLoaded(true)
    }
    
    loadImages()
  }, [])
  
  // Auto-advance slides
  useEffect(() => {
    if (!imagesLoaded) return
    
    bgTimerRef.current = setInterval(() => {
      setCurrentBgIndex(prev => (prev + 1) % slides.length)
    }, 20000) // Reduced duration for better demo
    
    return () => {
      if (bgTimerRef.current) {
        clearInterval(bgTimerRef.current)
      }
    }
  }, [imagesLoaded, slides.length])

  // Background transition variants - Fixed for smoother crossfade
  const backgroundVariants = {
    enter: { 
      opacity: 0,
      scale: 1.05
    },
    center: { 
      opacity: 1,
      scale: 1,
      transition: {
        duration: 2,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    },
    exit: {
      opacity: 0,
      scale: 0.95,
      transition: {
        duration: 1.5,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  }

  // Text animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.3
      }
    }
  }

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.33, 1, 0.68, 1]
      }
    }
  }

  // Split text into words for animation
  const splitWords = (text) => {
    return text.split(" ").map((word, i) => (
      <motion.span 
        key={i} 
        className="inline-block mr-2 whitespace-nowrap"
        variants={wordVariants}
      >
        {word}
      </motion.span>
    ))
  }

  return (
    <div className="relative h-screen w-full overflow-hidden font-primary">
      {/* Background Images with smooth crossfade */}
      <div className="absolute inset-0">
        <AnimatePresence>
          {slides.map((slide, index) => (
            index === currentBgIndex && (
              <motion.div
                key={index}
                className="absolute inset-0"
                initial="enter"
                animate="center"
                exit="exit"
                variants={backgroundVariants}
              >
                <div 
                  className="h-full w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
              </motion.div>
            )
          ))}
        </AnimatePresence>
      </div>
      
      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-5xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentBgIndex}
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="text-white drop-shadow-lg"
              >
                {/* Title with word-by-word animation */}
                <motion.h1 
                  className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 leading-tight text-shadow-lg"
                  style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}
                >
                  {splitWords(slides[currentBgIndex].title)}
                </motion.h1>
                
                {/* Subtitle */}
                <motion.p 
                  className="text-lg md:text-xl lg:text-2xl mb-12 text-gray-100 max-w-3xl leading-relaxed"
                  style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.8)' }}
                  variants={containerVariants}
                >
                  {splitWords(slides[currentBgIndex].subtitle)}
                </motion.p>
                
                {/* Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  <Link to="/login">
                    <motion.button 
                      className="bg-white/10 backdrop-blur-sm text-white border border-white/30 font-semibold px-8 py-4 text-lg flex items-center gap-3 "
                      whileHover={{ 
                        scale: 1.05,
                        backgroundColor: "rgba(255,255,255,0.2)",
                        borderColor: "rgba(255,255,255,0.5)"
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Get Started
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </motion.button>
                  </Link>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      
      {/* Slide Dots */}
      <div className="absolute bottom-8 left-6 lg:left-12 z-20 flex gap-3">
        {slides.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setCurrentBgIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${ 
              currentBgIndex === index ? 'bg-white shadow-lg' : 'bg-white/40'
            }`}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>
    </div>
  )
}

export default Header