import {  useNavigate } from 'react-router-dom'
import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { toast } from 'react-toastify'

import { AppContent } from '../context/AppContext'
import axios from 'axios'
import { useContext } from 'react'





const ResetPassword = () => {
  const {backendUrl} = useContext(AppContent)
  axios.defaults.withCredentials = true;
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const [isEmailSent, setIsEmailSent] = useState('');  
  const [otp, setOtp] = useState(0);
  const [isOtpSubmitted, setIsOtpSubmitted] = useState(false);

  const inputRefs = React.useRef([]);
  const handleInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
  
      inputRefs.current[index + 1].focus();
    }
  }
  const handleKeyDown = (e, index) => {
    if (e.key === 'Backspace' && e.target.value === '' && index  > 0) {
      inputRefs.current[index - 1].focus();
    }
  }
  const handlePaste = (e) => {
    const paste = e.clipboardData.getData('text');
    const pasteArray = paste.split('');
    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
  }
   
 const onSubmitEmail = async (e) => {
  e.preventDefault();
  try {
    const {data} = await axios.post(backendUrl + '/api/auth/send-reset-otp', {email}) 
    data.success ? toast.success(data.message) : toast.error(data.message)
    data.success && setIsEmailSent(true)
  } catch (error) {
    toast.error(error.message)
  }
  
 }
 const onSubmitOtp = async (e) => {
  e.preventDefault();
  try {
    const otpArray = inputRefs.current.map(e => e.value);
    setOtp(otpArray.join(''));
    setIsOtpSubmitted(true)
    
  } catch (error) {
    toast.error(error.message)
  }

 }

  const onSubmitNewPassword = async (e) => {
    e.preventDefault();
    try {
      const {data} = await axios.post(backendUrl + '/api/auth/reset-password', {
        email,
        otp,
        newPassword
      })
      data.success ? toast.success(data.message) : toast.error(data.message)
     data.success && navigate("/login")
      }
     catch (error) {
      toast.error(error.message)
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

{
  !isEmailSent && 
  <form onSubmit={onSubmitEmail} className='  bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm' >
                   <h1 className=' text-white text-2xl font-semibold text-center mb-4'>Reset Password</h1>
                   <p className=' text-center mb-6 text-indigo-300'>Enter your registered email address.</p>
                   <div className=' flex mb-4 items-center gap-3  px-5 py-2.5 bg-slate-800 rounded-full'>
                    <img src={assets.mail_icon} alt=""  className=' w-3 h-3'/>
                    <input type="email" placeholder='Email Id'  className=' bg-transparent outline-none text-cyan-50 ' value={email} onChange={e => setEmail(e.target.value)} required/>
                   </div>
                   
                   <button className=' w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition-all'>
                    Submit
                   </button>
                   </form>
}


{
  !isOtpSubmitted && isEmailSent && 
  <form onSubmit={onSubmitOtp} className='  bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm' >
  <h1 className=' text-white text-2xl font-semibold text-center mb-4'>Reset Password</h1>
  <p className=' text-center mb-6 text-indigo-300'>Enter your registered email address.</p>
  <div className=' flex justify-between mb-8' onPaste={handlePaste}>
                {Array(6).fill(0).map((_, index) => (
                  <input 
                  
                    key={index}
                    type="text" 
                    maxLength={1} 
                    className=' w-12 h-12 text-center text-2xl font-semibold border border-gray-500 rounded-lg bg-slate-800 text-white placeholder:text-gray-500 focus:outline-none focus:border-indigo-500 focus:ring focus:ring-indigo-200' 
                    required
                    ref={e => inputRefs.current[index] = e}
                    onInput={(e)=> handleInput(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    
                  />
                ))}

              </div>
  
  <button className=' w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition-all'>
   Submit
  </button>
  </form>
}
                  

{
  isOtpSubmitted && isEmailSent &&
  <form onSubmit={onSubmitNewPassword} className='  bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>
  <h1 className=' text-white text-2xl font-semibold text-center mb-4'>New Password</h1>
  <p className=' text-center mb-6 text-indigo-300'>Enter the new Password below.</p>
  <div className=' flex mb-4 items-center gap-3  px-5 py-2.5 bg-slate-800 rounded-full'>
   <img src={assets.lock_icon} alt=""  className=' w-3 h-3'/>
   <input type="password" placeholder='Password'  className=' bg-transparent outline-none text-cyan-50 ' value={newPassword} onChange={e => setNewPassword(e.target.value)} required/>
  </div>
  <button className=' w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition-all'>
   Submit
  </button>
  </form>
}
                   
            
            
                   
    </div>
  )
}

export default ResetPassword