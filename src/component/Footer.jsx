import React from 'react'

export default function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-section">
          <h3>LUXE</h3>
          <p>Premium luxury jewelry. Timeless elegance. Premium craftsmanship.</p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#products">Collections</a></li>
            <li><a href="#about">About Us</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#home">Home</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contact Info</h4>
          <p>Email: hello@opalandstone.com</p>
          <p>Phone: +1 (555) 777-9999</p>
          <p>Address: 123 Jewelry District, NY 10013</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 LUXE. All Rights Reserved. Timeless Elegance. Premium Craftsmanship.</p>
      </div>
    </footer>
  )
}

