import React, { useState } from 'react';
import './Navbar.css';
import { useLanguage } from '../context/LanguageContext.jsx';

const Navbar = () => {
  const { language, changeLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo">
          <img src="/image.png" alt="Vet Clinic Logo" className="logo-img" />
          <span className="logo-text">VetCare</span>
        </div>

        {/* Navigation Links */}
                  <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li className="nav-item">
              <a href="#home" className="nav-link" onClick={closeMenu}>{t('home')}</a>
            </li>
            <li className="nav-item">
              <a href="#services" className="nav-link" onClick={closeMenu}>{t('services')}</a>
            </li>
            <li className="nav-item">
              <a href="#about" className="nav-link" onClick={closeMenu}>{t('about')}</a>
            </li>
            <li className="nav-item">
              <a href="#doctors" className="nav-link" onClick={closeMenu}>{t('doctors')}</a>
            </li>
            <li className="nav-item">
              <a href="#reviews" className="nav-link" onClick={closeMenu}>{t('reviews')}</a>
            </li>
          </ul>

        {/* Language Switcher */}
        <div className="language-switcher">
          <button
            className={`lang-btn ${language === 'fr' ? 'active' : ''}`}
            onClick={() => changeLanguage('fr')}
          >
            FR
          </button>
          <button
            className={`lang-btn ${language === 'ar' ? 'active' : ''}`}
            onClick={() => changeLanguage('ar')}
          >
            AR
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="mobile-menu-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
