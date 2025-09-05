import React from 'react';
import './About.css';
import { useLanguage } from '../context/LanguageContext.jsx';

const About = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.5 2c-1.4 0-2.7.6-3.6 1.5L12 4.4l-.9-.9C10.2 2.6 8.9 2 7.5 2 4.4 2 2 4.4 2 7.5c0 3.8 3.4 6.9 8.6 11.5l1.4 1.3 1.4-1.3c5.2-4.6 8.6-7.7 8.6-11.5C22 4.4 19.6 2 16.5 2z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M12 8v4M10 10h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      titleKey: 'expertCare',
      descKey: 'expertCareDesc'
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M8.5 7c.3-1.1 1.3-2 2.5-2s2.2.9 2.5 2M6 11h3m6 0h3M6 15h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="12" cy="11" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      ),
      titleKey: 'modernEquipment',
      descKey: 'modernEquipmentDesc'
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4.5 17.5c1.4-4.3 5.2-7 9.5-7s8.1 2.7 9.5 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M12 10.5v-3M10.5 9h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M7 8a2 2 0 100-4 2 2 0 000 4zM17 8a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10z" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      ),
      titleKey: 'personalizedCare',
      descKey: 'personalizedCareDesc'
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 10l4-4 4 4M16 10l4-4-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M12 3v12M10 13h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M19 14.5c0 3.5-3 6.5-7 6.5s-7-3-7-6.5" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      ),
      titleKey: 'happyPets',
      descKey: 'happyPetsDesc'
    }
  ];

  return (
    <section className="about" id="about">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="about-title">{t('ourStory')}</h2>
            <p className="about-description">{t('aboutDescription')}</p>
            
            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number">15+</div>
                <div className="stat-label">{t('yearsExperience')}</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">5000+</div>
                <div className="stat-label">{t('treatedAnimalsLabel')}</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">8</div>
                <div className="stat-label">{t('specialistsLabel')}</div>
              </div>
            </div>
            
            <button className="about-btn">
              <span className="btn-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 5v14l11-7z" fill="currentColor"/>
                </svg>
              </span>
              {t('learnMore')}
            </button>
          </div>
          
          <div className="about-image">
            <img 
              src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
              alt="Veterinary clinic"
              className="about-img"
            />
          </div>
        </div>
        
        <div className="about-features">
          <h3 className="features-title">{t('whyChooseUs')}</h3>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h4 className="feature-title">{t(feature.titleKey)}</h4>
                <p className="feature-desc">{t(feature.descKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
