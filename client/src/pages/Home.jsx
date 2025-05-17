import React from 'react'
import Navbar from '../components/Navbar'
import Header from '../components/Header'
import Application from '../components/Application'
import Success from '../components/Success'
import Reviews from '../components/Reviews'
import Contact from '../components/Contact'
import Footer from '../components/Footer'


const Home = () => {
  return (
    <div className=' mx-auto'>
        
        <Header/>
        <Application/>
        <Success/>
        <Reviews/>
        <Contact/>
        <Footer/>
       
    </div>
  )
}

export default Home