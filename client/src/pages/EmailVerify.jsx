import React, { useContext, useEffect } from 'react'
import { assets } from '../assets/assets'
import { AppContent } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const EmailVerify = () => {
  axios.defaults.withCredentials = true;
  const {backendUrl, isLoggedIn, userData, getUserData } = useContext(AppContent)
  const navigate = useNavigate()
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

const onSubmitHandler = async (e) => {
  try {
    e.preventDefault();
    const otpArray = inputRefs.current.map(e => e.value);
    const otp = otpArray.join('');
    const {data} = await axios.post(backendUrl + '/api/auth/verify-account', {
      otp
    })
    if(data.success){
      toast.success(data.message)
      getUserData()
      navigate("/")
    }
    else{
      toast.error(data.message)
    }
    
  } catch (error) {
    toast.error(error.message)
  }
}
useEffect(() => {
   isLoggedIn && userData  && userData.isAccountVerified && navigate("/")
}, [isLoggedIn, userData])

  return (
    <div  className='flex flex-col items-center justify-center h-screen bg-gray-100 p-4 sm:p-6 relative'>
        <img 
               onClick={() => navigate("/")} 
               src={assets.logo} 
               alt="" 
               className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'
             />
             <form onSubmit={onSubmitHandler} className=' bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm '>
              <h1 className=' text-white text-2xl font-semibold text-center mb-4'>Email Verify Otp</h1>
              <p className=' text-center mb-6 text-indigo-300'>Enter the 6-digit code sent to your email id.</p>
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
                Verify Email
              </button>
             </form>
    </div>
  )
}

export default EmailVerify