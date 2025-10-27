import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Youtube, MapPin, Mail, Phone } from "lucide-react";
import "./FooterStyles.css";

const Footer = () => {
  return (
    <footer className="imperial-footer">
      {/* Logo Section */}
      <div className="footer-logo-section">
        <div className="footer-logo">
          
          <h2 className="logo-title">THE Hotel</h2>
          <p className="logo-subtitle">New Delhi</p>
        </div>
      </div>

     

      {/* Main Footer Content */}
      <div className="footer-content">
        {/* Explore More Section */}
        <div className="footer-column">
          <h3 className="footer-heading">Explore More</h3>
          <ul className="footer-links">
            <li><Link to="/about">ABOUT THE HOTEL</Link></li>
            <li><Link to="/press">PRESS</Link></li>
            <li><Link to="/awards">AWARDS & ACCOLADES</Link></li>
            <li><Link to="/library">DIGITAL LIBRARY</Link></li>
            <li><Link to="/careers">CAREERS</Link></li>
            <li><Link to="/contact">CONTACT US</Link></li>
            <li><Link to="/location">LOCATION</Link></li>
            <li><Link to="/terms">TERMS & CONDITIONS</Link></li>
            <li><Link to="/privacy">PRIVACY POLICY</Link></li>
          </ul>
        </div>

        {/* Contact Details Section */}
        <div className="footer-column">
          <h3 className="footer-heading">Contact Details</h3>
          <div className="contact-info">
            <div className="contact-item">
              <MapPin size={20} className="contact-icon" />
              <p>Janpath, New Delhi - 110001, India</p>
            </div>
            <div className="contact-item">
              <Mail size={20} className="contact-icon" />
              <div>
                <p className="contact-label">For Reservations</p>
                <a href="mailto:sales@theimperialindia.com">sales@thehotel.com</a>
              </div>
            </div>
            <div className="contact-item">
              <Mail size={20} className="contact-icon" />
              <div>
                <p className="contact-label">For PR & Marketing</p>
                <a href="mailto:rjain@theimperialindia.com">pr@thehotel.com</a>
              </div>
            </div>
            <div className="contact-item">
              <Phone size={20} className="contact-icon" />
              <div>
                <a href="tel:+911123341234">+91 11 2334 1234</a>
                <span>, </span>
                <a href="tel:+911141501234">+91 11 4150 1234</a>
              </div>
            </div>
          </div>
        </div>

        {/* Follow Us Section */}
        <div className="footer-column">
          <h3 className="footer-heading">Follow Us</h3>
          <div className="social-icons">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook size={24} />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <Youtube size={24} />
            </a>
          </div>
          
         
        </div>
      </div>
    </footer>
  );
};

export default Footer;