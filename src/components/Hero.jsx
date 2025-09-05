import React from 'react';
import './Hero.css';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';

const Hero = () => {
  const { language, t, forceUpdate } = useLanguage();
  const navigate = useNavigate();

  // Debug log to check if component re-renders
  console.log('Hero component rendering with language:', language, 'forceUpdate:', forceUpdate);

  const handleBookAppointment = () => {
    navigate('/appointment');
  };

  const handleCallNow = () => {
    window.location.href = 'tel:+213562972788';
  };

  return (
    <section className="hero" id="home" key={`hero-${language}-${forceUpdate}`}>
      {/* Background Pattern */}
      <div className="hero-pattern"></div>
      
      <div className="hero-container">
        {/* Hero Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="currentColor"/>
              </svg>
            </span>
            <span className="badge-text">{t('trustedVet')}</span>
          </div>
          
          <h1 className="hero-title">
            <span className="title-highlight">{t('heroTitlePart1')}</span>
            <br />
            {t('heroTitlePart2')}
          </h1>
          
          <p className="hero-description">
            {t('heroDescription')}
          </p>

          {/* Features List */}
          <div className="hero-features">
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor"/>
                </svg>
              </div>
              <span>{t('feature1')}</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor"/>
                </svg>
              </div>
              <span>{t('feature2')}</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor"/>
                </svg>
              </div>
              <span>{t('feature3')}</span>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="hero-actions">
            <button className="btn-modern btn-primary" onClick={handleBookAppointment}>
              <span className="btn-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" fill="currentColor"/>
                </svg>
              </span>
              {t('bookAppointment')}
            </button>
            <button className="btn-modern btn-outline" onClick={handleCallNow}>
              <span className="btn-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="currentColor"/>
                </svg>
              </span>
              {t('callNow')}
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="trust-indicators">
            <div className="trust-item">
              <div className="trust-number">500+</div>
              <div className="trust-label">{t('happyPatients')}</div>
            </div>
            <div className="trust-item">
              <div className="trust-number">24/7</div>
              <div className="trust-label">{t('emergency')}</div>
            </div>
            <div className="trust-item">
              <div className="trust-number">10+</div>
              <div className="trust-label">{t('yearsExperience')}</div>
            </div>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="hero-visual">
          <div className="visual-card">
            <div className="card-header">
              <div className="card-avatar">
                <img src="/image.png" alt="VetCare" />
              </div>
              <div className="card-info">
                <h4>Dr. VetCare</h4>
                <p>{t('onlineNow')}</p>
              </div>
              <div className="card-status online"></div>
            </div>
            
            <div className="card-image">
              <img 
                src="https://rare-gallery.com/uploads/posts/828223-vet-Dogs-White-background-Brown-haired-Border-Collie.jpg" 
                alt="Veterinary Care - Border Collie" 
              />
            </div>
            
            <div className="card-content">
              <p>{t('recentCheckup')}</p>
              <div className="card-actions">
                <button className="card-btn">{t('viewDetails')}</button>
                <button className="card-btn secondary" onClick={handleBookAppointment}>{t('schedule')}</button>
              </div>
            </div>
          </div>

          {/* Floating Elements */}
          <div className="floating-element element-1">
            <div className="element-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="#3182ce"/>
              </svg>
            </div>
            <div className="element-text">
              <strong>24/7</strong>
              <span>{t('emergency')}</span>
            </div>
          </div>
          
          <div className="floating-element element-2">
            <div className="element-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="#3182ce"/>
              </svg>
            </div>
            <div className="element-text">
              <strong>4.9/5</strong>
              <span>{t('rating')}</span>
            </div>
          </div>
          
          <div className="floating-element element-3">
            <div className="element-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="#3182ce"/>
              </svg>
            </div>
            <div className="element-text">
              <strong>100%</strong>
              <span>{t('satisfaction')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
