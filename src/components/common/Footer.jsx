import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="cyber-footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3 className="footer-title cyber-glow">CONTACT INFO</h3>
          <div className="contact-item">
            <Phone size={16} />
            <span>+254706362780</span>
          </div>
          <div className="contact-item">
            <Mail size={16} />
            <span>brianmwita117@gmail.com</span>
          </div>
          <div className="contact-item">
            <MapPin size={16} />
            <span>Worldwide Shipping</span>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="footer-title cyber-glow">PRODUCTS</h3>
          <p>Paintings</p>
          <p>Art Pictures</p>
          <p>T-Shirts</p>
          <p>Trousers</p>
          <p>Jackets</p>
        </div>

        <div className="footer-section">
          <h3 className="footer-title cyber-glow">QUICK LINKS</h3>
          <p>Home</p>
          <p>Shop</p>
          <p>Cart</p>
          <p>Contact</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 Brian Mwita. All systems operational.</p>
      </div>
    </footer>
  );
};

export default Footer;
