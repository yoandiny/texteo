import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Problems from './components/Problems'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Pricing from './components/Pricing'
import Philosophy from './components/Philosophy'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#fbfbf8] text-[#111816]">
      <Navbar />
      <Hero />
      <Stats />
      <Problems />
      <Features />
      <HowItWorks />
      <Pricing />
      <Philosophy />
      <Contact />
      <Footer />
    </div>
  )
}
