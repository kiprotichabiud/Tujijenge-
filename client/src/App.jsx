import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import EmailVerify from './pages/EmailVerify'
import ResetPassword from './pages/ResetPassword'
import { ToastContainer, } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import About from './pages/About'
// import CoursesPage from './pages/CoursesPage'
import Hairdressing from './pages/Hairdressing'
import ComputerTraining from './pages/ComputerTraining'
import Tailoring from './pages/Tailoring'
import Apply from './pages/Apply'
import Gallery from './pages/Gallery'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <div >
      <ToastContainer/>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/email-verify" element={<EmailVerify/>} />
        <Route path="/reset-password" element={<ResetPassword/>} />
        <Route path="/about" element={<About/>} />
        {/* <Route path="/courses" element={<CoursesPage/>} /> */}
        <Route path="/courses/hairdressing" element={<Hairdressing/>} />
        <Route path="/courses/computer-training" element={<ComputerTraining/>} />
        <Route path="/courses/tailoring" element={<Tailoring/>} />
        <Route path="/apply" element={<Apply/>} />
        <Route path="/gallery" element={<Gallery/>} />





      </Routes>
    </div>
  )
}

export default App