import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer shadow-2xl">
      <div className="container footer-container">
        <div className="footer-logo">
          M<span>S</span>.
        </div>
        <p className="footer-copy">
          © {new Date().getFullYear()} Monica Shailesh. Built with AI-first passion.
        </p>
        <div className="footer-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="mailto:monica@example.com">Contact</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
