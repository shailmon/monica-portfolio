import React, { useEffect, useState } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Experience from './components/Experience'
import Skills from './components/Skills'
import AILab from './components/AILab'
import Footer from './components/Footer'
import './App.css'

function App() {
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-quad',
    })
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="app">
      <div className="radial-bg"></div>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <Experience />
      <Skills />
      <AILab />
      <Footer />
    </div>
  )
}

export default App
