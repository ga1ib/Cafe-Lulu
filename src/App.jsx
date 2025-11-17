import React from 'react'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Services from './components/Services'
import AppBanner from './components/AppBanner'
import WhereToBuy from './components/WhereToBuy'
import Footer from './components/Footer'


const App = () => {
  return (
    <div className='overflow-x-hidden'>
      <Hero />
      <Services />
      <AppBanner />
      <WhereToBuy />
      <Footer />
      
    </div>
  )
}

export default App
