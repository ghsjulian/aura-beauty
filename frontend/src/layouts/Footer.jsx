import React from 'react'

const Footer = () => {
  return (
    <footer>
    <div className="footer-grid">
      <div>
        <h4>Aura Beauty Studio</h4>
        <p>Elegance • Confidence • Radiance</p>
      </div>
      <div>
        <h4>Explore</h4>
        <ul style={{listStyle:"none", lineHeight:"2.2"}}>
          <li>
          <a href="home">Home</a>
          </li>
          <li><a href="services">Services</a></li>
          <li><a href="about">About</a></li>
          <li><a href="contact">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4>Get in Touch</h4>
        <p>Email: hello@aurabeauty.studio<br/>
           Phone: +880 1712 345 678<br/>
           Sylhet, Bangladesh</p>
      </div>
    </div>
    <div className="footer-bottom">
      © 2026 Aura Beauty Studio — Crafted with care & elegance
    </div>
  </footer>
  )
}

export default Footer