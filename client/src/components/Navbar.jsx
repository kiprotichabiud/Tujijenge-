import React, { useContext, useState, useEffect } from 'react'
import { assets } from '../assets/assets'
import { useNavigate, Link } from 'react-router-dom'
import { AppContent } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Navbar = () => {
    const navigate = useNavigate()
    const {userData, backendUrl, setUserData, setIsLoggedIn} = useContext(AppContent)
    
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const [dropdownOpen, setDropdownOpen] = useState(false)
    const [coursesDropdownOpen, setCoursesDropdownOpen] = useState(false)

    // Handle scroll effect for navbar
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true)
            } else {
                setIsScrolled(false)
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Close mobile menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (mobileMenuOpen && !event.target.closest('.mobile-menu-container')) {
                setMobileMenuOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [mobileMenuOpen])

    const sendVerificationOtp = async () => {
        try {
            axios.defaults.withCredentials = true;
            const {data} = await axios.post(backendUrl + '/api/auth/send-verify-otp')
            if(data.success) {
                navigate('/email-verify')
                toast.success(data.message)
                setMobileMenuOpen(false)
            }
            else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    const logout = async () => {
        try {
            axios.defaults.withCredentials = true;
            const {data} = await axios.get(backendUrl + '/api/auth/logout')
            if (data.success) {
                setIsLoggedIn(false)
                setUserData(false)
                setMobileMenuOpen(false)
                navigate('/')
                toast.success('Logged out successfully')
            }
        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <div className={`w-full bg-gray-50 z-50 fixed p-2 top-0 transition-all duration-300 ${isScrolled ? 'shadow-md' : 'shadow-sm'}`}>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='flex justify-between items-center h-16'>
                    {/* Logo and brand */}
                    <div className='flex-shrink-0 flex items-center'>
                        <Link to="/" className='flex items-center'>
                            <img className='h-8 w-auto sm:h-10' src={assets.logo} alt="logo" />
                            <span className='ml-2 text-lg sm:text-xl font-bold font-primary text-black hidden sm:block'>Tujijenge Community Developers</span>
                            <span className='ml-2 text-lg font-primary text-black sm:hidden'>Tujijenge</span>
                        </Link>
                    </div>
                    
                    {/* Desktop Navigation */}
                    <div className='hidden md:flex items-center space-x-1 lg:space-x-2 font-primary'>
                        <Link 
                            to="/" 
                            className="text-black hover:text-orange-600 font-bold transition-colors px-3 py-2 rounded-md"
                        >
                            Home
                        </Link>
                        
                        {/* Courses dropdown */}
                        <div className="relative">
                            <button 
                                onClick={() => setCoursesDropdownOpen(!coursesDropdownOpen)}
                                className="text-black hover:text-orange-600 font-bold flex items-center px-3 py-2 rounded-md transition-colors"
                            >
                                Courses
                                <svg 
                                    xmlns="http://www.w3.org/2000/svg" 
                                    className={`h-4 w-4 ml-1 transition-transform ${coursesDropdownOpen ? 'transform rotate-180' : ''}`} 
                                    fill="none" 
                                    viewBox="0 0 24 24" 
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {coursesDropdownOpen && (
                                <div 
                                    className="absolute left-0 mt-4 w-64 bg-gray-100 z-50"
                                    onMouseLeave={() => setCoursesDropdownOpen(false)}
                                >
                                    <div className="py-1">
                                        <Link 
                                            to="/courses/tailoring" 
                                            className="block px-4 py-2 text-sm text-black hover:bg-orange-600"
                                            onClick={() => setCoursesDropdownOpen(false)}
                                        >
                                            Tailoring
                                        </Link>
                                        <Link 
                                            to="/courses/hairdressing" 
                                            className="block px-4 py-2 text-sm text-black hover:bg-orange-600"
                                            onClick={() => setCoursesDropdownOpen(false)}
                                        >
                                            Hairdressing
                                        </Link>
                                        <Link 
                                            to="/courses/computer-training" 
                                            className="block px-4 py-2 text-sm text-black hover:bg-orange-600"
                                            onClick={() => setCoursesDropdownOpen(false)}
                                        >
                                            Computer Training
                                        </Link>
                                        <div className="border-t border-gray-100"></div>
                                        <Link 
                                            to="/courses" 
                                            className="block px-4 py-2 text-sm text-black hover:bg-orange-600 font-primary"
                                            onClick={() => setCoursesDropdownOpen(false)}
                                        >
                                            View All Courses
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>
                        
                        <Link 
                            to="/about" 
                            className="text-black hover:text-orange-600 font-bold transition-colors px-3 py-2 rounded-md"
                        >
                            About
                        </Link>
                       
                        <Link 
                            to="/blog" 
                            className="text-black hover:text-orange-600 font-bold transition-colors px-3 py-2 rounded-md"
                        >
                            Blog
                        </Link>
                    </div>
                    
                    {/* Desktop User Profile / Login Button */}
                    <div className='hidden md:flex items-center'>
                        {userData ? 
                            <div className='relative'>
                                <button 
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    className='w-8 h-8 md:w-10 md:h-10 flex justify-center items-center rounded-full bg-black text-white font-primary focus:outline-none'
                                >
                                    {userData.name[0].toUpperCase()}
                                </button>
                                {dropdownOpen && (
                                    <div 
                                        className='absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50'
                                        onMouseLeave={() => setDropdownOpen(false)}
                                    >
                                        
                                        {!userData.isAccountVerified && 
                                            <button 
                                                onClick={() => {
                                                    sendVerificationOtp()
                                                    setDropdownOpen(false)
                                                }}
                                                className='block w-full text-left px-4 py-2 text-sm text-black hover:bg-gray-100'
                                            >
                                                Verify Email
                                            </button>
                                        }
                                        <button 
                                            onClick={() => {
                                                logout()
                                                setDropdownOpen(false)
                                            }}
                                            className='block w-full text-left px-4 py-2 text-sm text-black hover:bg-gray-100'
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                            : 
                            <button 
                                onClick={() => navigate('/login')}
                                className='flex items-center gap-2 border-1 bg-transparent rounded-full px-4 py-1 md:px-6 md:py-2 text-black hover:bg-gray-50 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                            >
                                <span className='text-sm font-bold font-primary md:text-base'>Login</span>
                                <img className='w-4 md:w-5' src={assets.arrow_icon} alt="login" />
                            </button>
                        }
                    </div>
                    
                    {/* Mobile menu button */}
                    <button 
                        className='md:hidden ml-4 inline-flex items-center justify-center p-2 rounded-md text-black hover:text-black hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500'
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-expanded={mobileMenuOpen}
                    >
                        <span className='sr-only'>Open main menu</span>
                        {mobileMenuOpen ? (
                            <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>
            
            {/* Mobile Navigation Menu */}
            <div className={`mobile-menu-container md:hidden ${mobileMenuOpen ? 'block' : 'hidden'}`}>
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
                    {userData ? (
                        <>
                            <div className="flex items-center px-3 py-4 border-b border-gray-200 font-primary">
                                <div className='w-10 h-10 flex justify-center items-center rounded-full bg-black text-white font-primary'>
                                    {userData.name[0].toUpperCase()}
                                </div>
                               
                            </div>
                            
                            <Link 
                                to="/" 
                                className="block px-3 py-2 rounded-md text-base font-primary text-black hover:text-orange-600 hover:bg-gray-50"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Home
                            </Link>
                            
                            <div>
                                <button 
                                    onClick={() => setCoursesDropdownOpen(!coursesDropdownOpen)}
                                    className="w-full flex justify-between items-center px-3 py-2 rounded-md text-base font-primary text-black hover:text-orange-600 hover:bg-gray-50"
                                >
                                    Courses
                                    <svg 
                                        xmlns="http://www.w3.org/2000/svg" 
                                        className={`h-5 w-5 ml-1 transition-transform ${coursesDropdownOpen ? 'transform rotate-180' : ''}`} 
                                        fill="none" 
                                        viewBox="0 0 24 24" 
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                <div 
                                    className={`${coursesDropdownOpen ? 'block' : 'hidden'} pl-4 mt-1 space-y-1`}
                                >
                                    <Link 
                                        to="/courses/tailoring" 
                                        className="block px-3 py-2 rounded-md text-base font-primary text-gray-600 hover:text-orange-600 hover:bg-gray-50"
                                        onClick={() => {
                                            setCoursesDropdownOpen(false)
                                            setMobileMenuOpen(false)
                                        }}
                                    >
                                        Tailoring
                                    </Link>
                                    <Link 
                                        to="/courses/hairdressing" 
                                        className="block px-3 py-2 rounded-md text-base font-primary text-gray-600 hover:text-orange-600 hover:bg-gray-50"
                                        onClick={() => {
                                            setCoursesDropdownOpen(false)
                                            setMobileMenuOpen(false)
                                        }}
                                    >
                                        Hairdressing
                                    </Link>
                                    <Link 
                                        to="/courses/computer-training" 
                                        className="block px-3 py-2 rounded-md text-base font-primary text-gray-600 hover:text-orange-600 hover:bg-gray-50"
                                        onClick={() => {
                                            setCoursesDropdownOpen(false)
                                            setMobileMenuOpen(false)
                                        }}
                                    >
                                        Computer Training
                                    </Link>
                                    <Link 
                                        to="/courses" 
                                        className="block px-3 py-2 rounded-md text-base font-primary text-orange-600 hover:text-blue-700 hover:bg-gray-50"
                                        onClick={() => {
                                            setCoursesDropdownOpen(false)
                                            setMobileMenuOpen(false)
                                        }}
                                    >
                                        View All Courses
                                    </Link>
                                </div>
                            </div>
                            
                            <Link 
                                to="/about" 
                                className="block px-3 py-2 rounded-md text-base font-primary text-black hover:text-orange-600 hover:bg-gray-50"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                About
                            </Link>
                            
                            <Link 
                                to="/blog" 
                                className="block px-3 py-2 rounded-md text-base font-primary text-black hover:text-orange-600 hover:bg-gray-50"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Blog
                            </Link>
                            
                            {!userData.isAccountVerified && (
                                <button 
                                    onClick={() => {
                                        sendVerificationOtp()
                                        setMobileMenuOpen(false)
                                    }}
                                    className="block w-full text-left px-3 py-2 rounded-md text-base font-primary text-black hover:text-orange-600 hover:bg-gray-50"
                                >
                                    Verify Email
                                </button>
                            )}
                            <button 
                                onClick={() => {
                                    logout()
                                    setMobileMenuOpen(false)
                                }}
                                className="block w-full text-center px-3 py-2 rounded-md text-base font-primary text-white bg-orange-600 hover:bg-orange-700 "
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link 
                                to="/" 
                                className="block px-3 py-2 rounded-md text-base font-primary text-black hover:text-orange-600"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Home
                            </Link>
                            
                            <div>
                                <button 
                                    onClick={() => setCoursesDropdownOpen(!coursesDropdownOpen)}
                                    className="w-full flex justify-between items-center px-3 py-2 rounded-md text-base font-primary text-black hover:text-orange-600 hover:bg-gray-50"
                                >
                                    Courses
                                    <svg 
                                        xmlns="http://www.w3.org/2000/svg" 
                                        className={`h-5 w-5 ml-1 transition-transform ${coursesDropdownOpen ? 'transform rotate-180' : ''}`} 
                                        fill="none" 
                                        viewBox="0 0 24 24" 
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>
                                <div 
                                    className={`${coursesDropdownOpen ? 'block' : 'hidden'} pl-4 mt-1 space-y-1`}
                                >
                                    <Link 
                                        to="/courses/tailoring" 
                                        className="block px-3 py-2 rounded-md text-base font-primary text-gray-600 hover:text-orange-600 hover:bg-gray-50"
                                        onClick={() => {
                                            setCoursesDropdownOpen(false)
                                            setMobileMenuOpen(false)
                                        }}
                                    >
                                        Tailoring
                                    </Link>
                                    <Link 
                                        to="/courses/hairdressing" 
                                        className="block px-3 py-2 rounded-md text-base font-primary text-gray-600 hover:text-orange-600 hover:bg-gray-50"
                                        onClick={() => {
                                            setCoursesDropdownOpen(false)
                                            setMobileMenuOpen(false)
                                        }}
                                    >
                                        Hairdressing
                                    </Link>
                                    <Link 
                                        to="/courses/computer-training" 
                                        className="block px-3 py-2 rounded-md text-base font-primary text-gray-600 hover:text-orange-600 hover:bg-gray-50"
                                        onClick={() => {
                                            setCoursesDropdownOpen(false)
                                            setMobileMenuOpen(false)
                                        }}
                                    >
                                        Computer Training
                                    </Link>
                                    <Link 
                                        to="/courses" 
                                        className="block px-3 py-2 rounded-md text-base font-primary text-orange-600 hover:text-blue-700 hover:bg-gray-50"
                                        onClick={() => {
                                            setCoursesDropdownOpen(false)
                                            setMobileMenuOpen(false)
                                        }}
                                    >
                                        View All Courses
                                    </Link>
                                </div>
                            </div>
                            
                            <Link 
                                to="/about" 
                                className="block px-3 py-2 rounded-md text-base font-primary text-black hover:text-orange-600 hover:bg-gray-50"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                About
                            </Link>
                           
                            <Link 
                                to="/blog" 
                                className="block px-3 py-2 rounded-md text-base font-primary text-black hover:text-orange-600 hover:bg-gray-50"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                Blog
                            </Link>
                            
                            <div className="pt-2">
                                <button 
                                    onClick={() => {
                                        navigate('/login')
                                        setMobileMenuOpen(false)
                                    }}
                                    className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-transparent rounded-md shadow-sm text-base font-primary text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
                                >
                                    Login
                                    <img className='w-4' src={assets.arrow_icon} alt="login" />
                                </button>
                               
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Navbar