import { useNavigate } from 'react-router-dom'
import React from 'react'
import { assets } from '../assets/assets'

const ResetPassword = () => {
  const navigate = useNavigate();
  return (
    <div className='flex flex-col items-center justify-center h-screen bg-gray-100 p-4 sm:p-6 relative'>
      <img 
                     onClick={() => navigate("/")} 
                     src={assets.logo} 
                     alt="" 
                     className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'
                   />
    </div>
  )
}

export default ResetPassword