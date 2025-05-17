import React, { useContext, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { assets } from '../assets/assets'
import { AppContent } from '../context/AppContext'
import { Link } from 'react-router-dom'

const Header = () => {
  const { userData } = useContext(AppContent)
  const [currentBgIndex, setCurrentBgIndex] = useState(0)
  const [imagesLoaded, setImagesLoaded] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  
  // Background images with corresponding content
  const slides = [
    {
      image: assets.img1,
      title: "Tujijenge Community Developers",
      subtitle: "Let's start with a quick product tour and we will have you up and running in no time"
    },
    {
      image: assets.img2,
      title: "Build Amazing Projects Together",
      subtitle: "Collaborate with talented developers and create innovative solutions"
    },
    {
      image: assets.img3,
      title: "Learn, Grow, and Achieve Together",
      subtitle: "Access resources, workshops, and mentorship to take your skills to the next level"
    },
    {
      image: assets.img4,
      title: "Join Our Inclusive Tech Community",
      subtitle: "Be part of a diverse network of developers supporting each other's growth"
    }
  ]
  
  // Get backgrounds array from slides
  const backgrounds = slides.map(slide => slide.image)
  
  // Preload images
  useEffect(() => {
    const loadImages = async () => {
      try {
        const imagePromises = backgrounds.map(src => {
          return new Promise((resolve, reject) => {
            if (!src) {
              reject(new Error('Image source is undefined'))
              return
            }
            
            const img = new Image()
            img.src = src
            img.onload = resolve
            img.onerror = reject
          })
        })
        
        await Promise.all(imagePromises)
        setImagesLoaded(true)
      } catch (err) {
        console.error('Failed to load one or more images:', err)
        setImagesLoaded(true) // Continue even if some images fail to load
      }
    }
    
    loadImages()
  }, [backgrounds])
  
  // Change background every 30 seconds
  useEffect(() => {
    if (!imagesLoaded) return
    
    const interval = setInterval(() => {
      if (!isHovering && !isAnimating) {
        setIsAnimating(true)
        setCurrentBgIndex(prevIndex => (prevIndex + 1) % backgrounds.length)
        
        // Reset animation lock after transition completes
        setTimeout(() => setIsAnimating(false), 2000)
      }
    }, 20000) // 20 seconds
    
    return () => clearInterval(interval)
  }, [imagesLoaded, isHovering, isAnimating, backgrounds.length])

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 1.2, 
        ease: [0.16, 1, 0.3, 1] 
      }
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { 
        duration: 0.8, 
        ease: [0.7, 0, 0.84, 0] 
      }
    }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.4
      }
    }
  }

  const backgroundTransition = {
    initial: { opacity: 0, scale: 1.05 },
    animate: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 2.5, 
        ease: [0.16, 1, 0.3, 1] 
      }
    },
    exit: { 
      opacity: 0, 
      scale: 1.05,
      transition: { 
        duration: 1.8, 
        ease: [0.7, 0, 0.84, 0] 
      }
    }
  }
  
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Fallback gradient background */}
      <div className="absolute inset-0 "></div>
      
      {/* Animated background images */}
      <AnimatePresence mode='wait'>
        {backgrounds[currentBgIndex] && (
          <motion.div
            key={currentBgIndex}
            className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: `url(${backgrounds[currentBgIndex]})`
            }}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={backgroundTransition}
          >
            {/* Darker overlay for better text contrast */}
            <div className="absolute inset-0 bg-black/70 backdrop-blur-[1px]"></div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Content container */}
      <motion.div 
        className="relative z-10 h-full flex flex-col items-center justify-center px-4"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        <div className="text-center max-w-4xl font-primary mx-auto px-4 sm:px-6 lg:px-8">
          {/* Dynamic title and subtitle */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`title-${currentBgIndex}`}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="mb-12"
            >
              <motion.h1 
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white leading-tight"
                variants={fadeIn}
              >
                {slides[currentBgIndex].title}
              </motion.h1>
              
              <motion.p 
                className="text-lg sm:text-xl md:text-2xl mb-12 text-gray-200 max-w-3xl mx-auto leading-relaxed font-medium"
                variants={fadeIn}
              >
                {slides[currentBgIndex].subtitle}
              </motion.p>
            </motion.div>
          </AnimatePresence>
          
          {/* Get Started Button */}
          <motion.div 
            variants={fadeIn}
            className="relative z-20"
          >
            <Link to="/login">
              <motion.button 
                className="relative bg-transparent border-1 text-white font-bold py-3 px-12 sm:py-4 sm:px-16  shadow-2xl overflow-hidden group text-lg sm:text-xl transition-all duration-300"
                whileHover={{ 
                  scale: 1.05,
                  backgroundColor: 'rgba(255,255,255,0.1)'
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Get Started
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </span>
              </motion.button>
            </Link>
          </motion.div>
        </div>
        
       
        
      </motion.div>
    </div>
  )
}

export default Header