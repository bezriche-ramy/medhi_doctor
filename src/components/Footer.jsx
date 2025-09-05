import React from 'react';
import './Footer.css';
import { useLanguage } from '../context/LanguageContext.jsx';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Logo and Description */}
          <div className="footer-section">
            <div className="footer-logo">
              <img src="/image.png" alt="VetCare" className="footer-logo-img" />
              <h3 className="footer-logo-text">VetCare</h3>
            </div>
            <p className="footer-description">{t('footerDescription')}</p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.017 0C8.396 0 7.989.016 6.756.071 5.525.126 4.658.355 3.887.673 3.084 1.002 2.397 1.437 1.71 2.123 1.024 2.808.589 3.495.26 4.298-.058 5.069-.287 5.936-.342 7.167-.395 8.4-.411 8.807-.411 12.428c0 3.621.016 4.028.071 5.261.055 1.231.284 2.098.602 2.869.331.803.766 1.49 1.452 2.176.686.686 1.373 1.121 2.176 1.452.771.318 1.638.547 2.869.602 1.233.055 1.64.071 5.261.071 3.621 0 4.028-.016 5.261-.071 1.231-.055 2.098-.284 2.869-.602.803-.331 1.49-.766 2.176-1.452.686-.686 1.121-1.373 1.452-2.176.318-.771.547-1.638.602-2.869.055-1.233.071-1.64.071-5.261 0-3.621-.016-4.028-.071-5.261-.055-1.231-.284-2.098-.602-2.869-.331-.803-.766-1.49-1.452-2.176C19.764 1.747 19.077 1.312 18.274.981c-.771-.318-1.638-.547-2.869-.602C14.172.016 13.765 0 10.144 0h1.873zm-1.889 1.667h2.01c3.582 0 4.011.016 5.206.071 1.256.057 1.938.27 2.392.447.601.234 1.029.514 1.479.964.45.45.73.878.964 1.479.177.454.39 1.136.447 2.392.055 1.195.071 1.624.071 5.206 0 3.582-.016 4.011-.071 5.206-.057 1.256-.27 1.938-.447 2.392a3.979 3.979 0 01-.964 1.479c-.45.45-.878.73-1.479.964-.454.177-1.136.39-2.392.447-1.195.055-1.624.071-5.206.071-3.582 0-4.011-.016-5.206-.071-1.256-.057-1.938-.27-2.392-.447a3.979 3.979 0 01-1.479-.964 3.979 3.979 0 01-.964-1.479c-.177-.454-.39-1.136-.447-2.392-.055-1.195-.071-1.624-.071-5.206 0-3.582.016-4.011.071-5.206.057-1.256.27-1.938.447-2.392.234-.601.514-1.029.964-1.479.45-.45.878-.73 1.479-.964.454-.177 1.136-.39 2.392-.447 1.195-.055 1.624-.071 5.206-.071z" fill="currentColor"/>
                  <path d="M12.02 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12.02 16a4 4 0 110-8 4 4 0 010 8z" fill="currentColor"/>
                  <circle cx="18.406" cy="5.594" r="1.44" fill="currentColor"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-section-title">{t('quickLinks')}</h4>
            <ul className="footer-links">
              <li><a href="#home" className="footer-link">{t('home')}</a></li>
              <li><a href="#services" className="footer-link">{t('services')}</a></li>
              <li><a href="#about" className="footer-link">{t('about')}</a></li>
              <li><a href="#doctors" className="footer-link">{t('doctors')}</a></li>
              <li><a href="#reviews" className="footer-link">{t('reviews')}</a></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h4 className="footer-section-title">{t('services')}</h4>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">{t('generalCheckup')}</a></li>
              <li><a href="#" className="footer-link">{t('vaccinations')}</a></li>
              <li><a href="#" className="footer-link">{t('surgery')}</a></li>
              <li><a href="#" className="footer-link">{t('emergency')}</a></li>
              <li><a href="#" className="footer-link">{t('petGrooming')}</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h4 className="footer-section-title">{t('contactInfo')}</h4>
            <div className="contact-info">
              <div className="contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
                </svg>
                <span>{t('address')}</span>
              </div>
              <div className="contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="currentColor"/>
                </svg>
                <span>{t('phoneNumber')}</span>
              </div>
              <div className="contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>
                </svg>
                <span>{t('email')}</span>
              </div>
              <div className="contact-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" fill="currentColor"/>
                  <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" fill="currentColor"/>
                </svg>
                <span>{t('openingHours')}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">{t('copyright')}</p>
            <div className="footer-legal">
              <a href="#" className="legal-link">{t('privacyPolicy')}</a>
              <a href="#" className="legal-link">{t('termsOfService')}</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
