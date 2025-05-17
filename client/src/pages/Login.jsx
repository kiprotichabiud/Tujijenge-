import React from 'react'
import { useContext, useState, useEffect } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContent } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {
  const navigate = useNavigate()
  const {backendUrl, setIsLoggedIn, getUserData} = useContext(AppContent)

  const [state, setState] = useState("Sign Up")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      setIsSubmitting(true);
      axios.defaults.withCredentials = true;
      
      if(state === "Sign Up") {
        const {data} = await axios.post(backendUrl + '/api/auth/register', {
          name,
          email,
          password
        })
        if(data.success) {
          setIsLoggedIn(true)
          getUserData()
          navigate("/")
        } else {
          toast.error(data.message)
        }
      } 
      else { // This is the login case
        const {data} = await axios.post(backendUrl + '/api/auth/login', {
          email,
          password
        })
        if(data.success) {
          setIsLoggedIn(true)
          getUserData()
          navigate("/")
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred")
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 sm:p-6 relative overflow-hidden'>
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-blue-200 opacity-20"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-indigo-300 opacity-20"></div>
        <div className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-purple-200 opacity-20"></div>
      </div>
      
      {/* Logo */}
      <div className='absolute left-5 sm:left-20 top-5 z-10 transition-transform duration-300 hover:scale-105'>
        <img 
          onClick={() => navigate("/")} 
          src={assets.logo} 
          alt="Logo" 
          className='w-28 sm:w-32 cursor-pointer shadow-md rounded-lg'
        />
      </div>
      
      {/* Main card container */}
      <div className='flex flex-col items-center justify-center bg-white backdrop-blur-sm bg-opacity-90 shadow-xl rounded-2xl p-8 sm:p-10 w-full sm:w-96 max-w-md z-10 border border-gray-100'>
        <h2 className='text-3xl sm:text-4xl font-bold mb-2 text-indigo-800 tracking-wide'>
          {state === "Sign Up" ? "Create Account" : "Welcome Back"}
        </h2>
        <p className='text-gray-600 mb-6 text-center'>
          {state === "Sign Up" ? "Join our community today" : "We're glad to see you again!"}
        </p>
        
        <form onSubmit={onSubmitHandler} className="w-full">
          {state === "Sign Up" && ( 
            <div className='flex items-center bg-white border border-gray-300 rounded-xl px-4 py-3 mb-4 transition-all hover:border-indigo-400 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200 shadow-sm'>  
              <img src={assets.person_icon} alt="" className="opacity-70 w-5 h-5" />
              <input 
                onChange={e => setName(e.target.value)} 
                value={name} 
                className='bg-transparent outline-none flex-1 ml-3 text-gray-700' 
                type="text" 
                placeholder='Your name' 
                required 
              />
            </div>
          )}
         
          <div className='flex items-center bg-white border border-gray-300 rounded-xl px-4 py-3 mb-4 transition-all hover:border-indigo-400 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200 shadow-sm'>  
            <img src={assets.mail_icon} alt="" className="opacity-70 w-5 h-5" />
            <input 
              onChange={e => setEmail(e.target.value)} 
              value={email}
              className='bg-transparent outline-none flex-1 ml-3 text-gray-700' 
              type="email" 
              placeholder='Your email' 
              required 
            />
          </div>
          
          <div className='flex items-center bg-white border border-gray-300 rounded-xl px-4 py-3 mb-4 transition-all hover:border-indigo-400 focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-200 shadow-sm'>  
            <img src={assets.lock_icon} alt="" className="opacity-70 w-5 h-5" />
            <input 
              onChange={e => setPassword(e.target.value)} 
              value={password}
              className='bg-transparent outline-none flex-1 ml-3 text-gray-700' 
              type="password" 
              placeholder='Your password' 
              required 
            />
          </div>
          
          {state === "Login" && (
            <p onClick={() => navigate("/reset-password")} className='text-right text-indigo-600 text-sm mb-6 cursor-pointer hover:text-indigo-800 transition-colors'>
              Forgot password?
            </p>
          )}
          
          <button 
            className={`w-full bg-gradient-to-r from-indigo-500 to-blue-600 text-white rounded-xl px-8 py-3 mb-6 hover:shadow-lg hover:opacity-95 transition-all font-medium ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`} 
            type='submit'
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center">
                <span className="animate-spin mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"></span>
                Processing...
              </span>
            ) : state}
          </button>
        </form>
        
        <div className="w-full border-t border-gray-200 my-2"></div>
        
        {state === "Sign Up" ? (
          <p className='text-gray-600 mt-4 text-center'>
            Already have an account?{' '}
            <span onClick={() => setState("Login")} className='text-indigo-600 font-medium cursor-pointer hover:text-indigo-800 transition-colors'>
              Login here
            </span>
          </p>
        ) : (
          <p className='text-gray-600 mt-4 text-center'>
            Don't have an account?{' '}
            <span onClick={() => setState('Sign Up')} className='text-indigo-600 font-medium cursor-pointer hover:text-indigo-800 transition-colors'>
              Sign Up
            </span>
          </p>
        )}
      </div>
      
      {/* Footer text */}
      <p className="text-gray-500 text-xs mt-8 text-center z-10">
        © {new Date().getFullYear()} • Secure login • All rights reserved
      </p>
    </div>
  )
}

export default Login