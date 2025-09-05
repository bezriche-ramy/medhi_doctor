import React from 'react';
import './Services.css';
import { useLanguage } from '../context/LanguageContext.jsx';

const Services = () => {
  const { t } = useLanguage();

  const services = [
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 3c-2.2 0-4 1.8-4 4 0 1.5.8 2.8 2 3.5V12h4v-1.5c1.2-.7 2-2 2-3.5 0-2.2-1.8-4-4-4z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M8 14v3c0 2.2 1.8 4 4 4s4-1.8 4-4v-3H8z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M11 7h2M12 6v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M6 9c-2.2 0-4 1.8-4 4s1.8 4 4 4M18 9c2.2 0 4 1.8 4 4s-1.8 4-4 4" stroke="currentColor" strokeWidth="2"/>
        </svg>
      ),
      titleKey: 'checkups',
      descKey: 'checkupsDesc'
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M10 8l-2 2 2 2M14 8l2 2-2 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M9 16h6M12 13v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="2" fill="none"/>
        </svg>
      ),
      titleKey: 'vaccinations',
      descKey: 'vaccinationsDesc'
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4 4c2.5 2.5 5 5 5 5l-2 2s-2.5-2.5-5-5l2-2z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M20 20c-2.5-2.5-5-5-5-5l2-2s2.5 2.5 5 5l-2 2z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M9 9l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <path d="M12 3c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M10 12h4M12 10v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      titleKey: 'surgery',
      descKey: 'surgeryDesc'
    },
    {
      icon: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 3l4 4-4 4-4-4 4-4z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M12 17l4 4-4-4-4 4 4-4z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M3 12l4 4-4-4 4-4-4 4z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M21 12l-4 4 4-4-4-4 4 4z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M10 12h4M12 10v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
      ),
      titleKey: 'emergency',
      descKey: 'emergencyDesc'
    }
  ];

  return (
    <section className="services" id="services">
      <div className="services-container">
        <div className="services-header">
          <h2 className="services-title">{t('ourServices')}</h2>
          <p className="services-subtitle">{t('servicesSubtitle')}</p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{t(service.titleKey)}</h3>
              <p className="service-description">{t(service.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
