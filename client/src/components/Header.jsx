import React, { useContext, useState, useEffect, useRef } from 'react'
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
  const [textComplete, setTextComplete] = useState(false)
  const bgTimerRef = useRef(null)
  
  // Background images with corresponding content
  const slides = [
    {
      image: assets.img1,
      title: "Build Your Future with Hands-On Training programs",
      subtitle: "Empower yourself with practical skills for a successful career in future"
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
  
  // Preload images with higher quality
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
  
  // Reset text animation when slide changes
  useEffect(() => {
    setTextComplete(false)
    const timer = setTimeout(() => {
      setTextComplete(true)
    }, 3000) // Allow enough time for text animation to complete
    
    return () => clearTimeout(timer)
  }, [currentBgIndex])
  
  // Change background every 20 seconds, but only after text animation completes
  useEffect(() => {
    if (!imagesLoaded || !textComplete) return
    
    // Clear any existing timer when dependencies change
    if (bgTimerRef.current) {
      clearTimeout(bgTimerRef.current)
    }
    
    bgTimerRef.current = setTimeout(() => {
      if (!isHovering && !isAnimating) {
        setIsAnimating(true)
        setCurrentBgIndex(prevIndex => (prevIndex + 1) % backgrounds.length)
        
        // Reset animation lock after transition completes
        setTimeout(() => setIsAnimating(false), 3000)
      }
    }, 20000) // 20 seconds
    
    return () => {
      if (bgTimerRef.current) {
        clearTimeout(bgTimerRef.current)
      }
    }
  }, [imagesLoaded, isHovering, isAnimating, backgrounds.length, textComplete])

  // Text animation variants for letter-by-letter effect
  const letterVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: { 
        delay: custom * 0.03, // Stagger each letter
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1]
      }
    })
  }

  // Background transition with longer overlap for smoother effect
  const backgroundTransition = {
    initial: { opacity: 0, scale: 1.05 },
    animate: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 3.0, 
        ease: [0.16, 1, 0.3, 1] 
      }
    },
    exit: { 
      opacity: 0, 
      scale: 1.02,
      transition: { 
        duration: 2.5, 
        ease: [0.7, 0, 0.84, 0] 
      }
    }
  }

  // Subtitle animation with slight delay
  const subtitleVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        delay: 1.5, // Start after title animation is mostly complete
        duration: 1.2,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.8 }
    }
  }

  // Button animation
  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        delay: 2.0, // Show after subtitle
        duration: 0.8,
        ease: "easeOut"
      }
    },
    hover: {
      scale: 1.05,
      backgroundColor: 'rgba(255,255,255,0.15)',
      boxShadow: '0px 0px 15px rgba(255,255,255,0.3)',
      transition: { duration: 0.3 }
    },
    tap: { scale: 0.98 }
  }
  
  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Fallback gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black"></div>
      
      {/* Animated background images */}
      <AnimatePresence mode='wait'>
        {backgrounds[currentBgIndex] && imagesLoaded && (
          <motion.div
            key={`bg-${currentBgIndex}`}
            className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: `url(${backgrounds[currentBgIndex]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              willChange: 'opacity, transform'
            }}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={backgroundTransition}
          >
            {/* Darker overlay for better text contrast with slight blur */}
            <div className="absolute inset-0 bg-black/65 backdrop-blur-[1px]"></div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Content container */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
        <div className="text-start max-w-5xl font-primary  px-4 sm:px-6 lg:px-8">
          {/* Dynamic title with letter-by-letter animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${currentBgIndex}`}
              className="mb-12"
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="text-4xl sm:text-5xl md:text-6xl max-w-5xllg:text-7xl font-bold mb-6 text-white leading-tight overflow-hidden">
                {slides[currentBgIndex].title.split('').map((char, index) => (
                  <motion.span
                    key={`${char}-${index}`}
                    custom={index}
                    variants={letterVariants}
                    className="inline-block"
                    style={{ willChange: 'opacity, transform' }}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </div>
              
              {/* Subtitle with fade in animation */}
              <motion.p 
                className="text-lg  sm:text-xl md:text-2xl mb-12 text-gray-200 max-w-3xl  leading-relaxed font-medium  text-start"
                variants={subtitleVariants}
              >
                {slides[currentBgIndex].subtitle}
              </motion.p>
            </motion.div>
          </AnimatePresence>
          
          {/* Get Started Button with enhanced animation */}
          <motion.div 
            initial="hidden"
            animate="visible"
            className="relative z-20"
          >
            <Link to="/login">
              <motion.button 
                className="relative bg-transparent border border-white/30  text-white font-bold py-3 px-12 sm:py-4 sm:px-16 shadow-xl overflow-hidden group text-lg sm:text-xl transition-all"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Get Started
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </span>
                
                {/* Button glow effect */}
                <motion.div
                  className="absolute inset-0 -z-10 bg-gradient-to-r from-white/20 to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Header