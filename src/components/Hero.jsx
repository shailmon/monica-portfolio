import React from 'react'
import { Linkedin, Github, ChevronDown } from 'lucide-react'
import avatar from '../assets/avatar.png'
import './Hero.css'

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content" data-aos="fade-right">
          <h2 className="hero-subtitle">Senior QA Automation Engineer | SDET</h2>
          <h1 className="hero-title">
            Monica <span>Shailesh</span>
          </h1>
          <p className="hero-description">
            Over 9 years of expertise in high-stakes financial and retail software environments. 
            Specialized in building scalable automation frameworks and now pivoting towards 
            <span> AI-first development</span>.
          </p>
          <div className="hero-cta">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="cta-button primary">
              <Linkedin size={18} /> LinkedIn
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="cta-button secondary">
              <Github size={18} /> GitHub
            </a>
          </div>
        </div>

        <div className="hero-visual" data-aos="fade-left">
          <div className="avatar-wrapper">
            <div className="rotating-ring"></div>
            <div className="pulsing-halo"></div>
            <img src={avatar} alt="Monica Shailesh" className="avatar-img" />
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator" onClick={() => document.getElementById('experience').scrollIntoView({behavior: 'smooth'})}>
        <ChevronDown size={32} />
      </div>
    </section>
  )
}

export default Hero
