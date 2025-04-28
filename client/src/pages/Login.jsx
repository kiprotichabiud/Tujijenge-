import React from 'react'
import { useContext, useState } from 'react'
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

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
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
    }
  }

  return (
    <div className='flex flex-col items-center justify-center h-screen bg-gray-100 p-4 sm:p-6 relative'>
      <img 
        onClick={() => navigate("/")} 
        src={assets.logo} 
        alt="" 
        className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'
      />
      <div className='flex flex-col items-center justify-center bg-white shadow-lg rounded-lg p-6 sm:p-8 w-full sm:w-96'>
        <h2 className='text-3xl sm:text-5xl font-semibold mb-4'>
          {state === "Sign Up" ? "create account" : "login !"}
        </h2>
        <p className='text-gray-600 mb-4'>
          {state === "Sign Up" ? "create your account" : "login to your account!"}
        </p>
        <form onSubmit={onSubmitHandler}>
          {state === "Sign Up" && ( 
            <div className='flex items-center bg-blue-200 gap-2 border border-gray-500 rounded-full px-4 py-2.5 mb-4'>  
              <img src={assets.person_icon} alt="" />
              <input 
                onChange={e => setName(e.target.value)} 
                value={name} 
                className='bg-transparent outline-none' 
                type="text" 
                placeholder='name' 
                required 
              />
            </div>
          )}
         
          <div className='flex items-center bg-blue-200 gap-2 border border-gray-500 rounded-full px-4 py-2.5 mb-4'>  
            <img src={assets.mail_icon} alt="" />
            <input 
              onChange={e => setEmail(e.target.value)} 
              value={email}
              className='bg-transparent outline-none' 
              type="email" 
              placeholder='Email' 
              required 
            />
          </div>
          <div className='flex items-center bg-blue-200 gap-2 border border-gray-500 rounded-full px-4 py-2.5 mb-4'>  
            <img src={assets.lock_icon} alt="" />
            <input 
              onChange={e => setPassword(e.target.value)} 
              value={password}
              className='bg-transparent outline-none' 
              type="password" 
              placeholder='Password' 
              required 
            />
          </div>
          {state === "Login" && (
            <p onClick={() => navigate("/reset-password")} className='text-gray-600 mb-4 cursor-pointer'>
              Forgot password ?
            </p>
          )}
          <button 
            className='bg-blue-500 text-white rounded-full px-8 py-2.5 mb-4 hover:bg-blue-600 transition-all' 
            type='submit'
          >
            {state}
          </button>
        </form>
        {state === "Sign Up" ? (
          <p className='text-gray-600'>
            Already have an account?{' '}
            <span onClick={() => setState("Login")} className='text-blue-500 cursor-pointer'>
              Login here
            </span>
          </p>
        ) : (
          <p className='text-gray-600'>
            Don't have an account?{' '}
            <span onClick={() => setState('Sign Up')} className='text-blue-500 cursor-pointer'>
              Sign Up
            </span>
          </p>
        )}
      </div>
    </div>
  )
}

export default Login