import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import AppBanner from './components/AppBanner'
import WhereToBuy from './components/WhereToBuy'
import Contact from './components/Contact'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='overflow-x-hidden'>
      <Hero />
      <About />
      <Services />
      <AppBanner />
      <WhereToBuy />
      <Contact />
      <Footer />
    </div>
  )
}

export default App