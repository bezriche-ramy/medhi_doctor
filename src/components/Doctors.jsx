import React from 'react';
import './Doctors.css';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';

const Doctors = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleBookAppointment = () => {
    navigate('/appointment');
  };

  const doctors = [
    {
      id: 1,
      image: "/public/Generated Image September 05, 2025 - 7_35PM.jpeg",
      nameKey: "drBezriche",
      specialtyKey: "drBezricheSpecialty",
      experienceKey: "experience8",
      rating: "4.9"
    }
  ];

  return (
    <section className="doctors" id="doctors">
      <div className="doctors-container">
        <div className="doctors-header">
          <div className="section-badge">
            <span className="badge-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
              </svg>
            </span>
            <span>{t('meetOurTeam')}</span>
          </div>
          <h2 className="doctors-title">{t('expertDoctors')}</h2>
          <p className="doctors-subtitle">{t('doctorsSubtitle')}</p>
        </div>

        <div className="doctors-grid">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="doctor-card">
              <div className="doctor-image">
                <img src={doctor.image} alt={t(doctor.nameKey)} />
                <div className="doctor-overlay">
                  <div className="social-links">
                    <a href="#" className="social-link">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" fill="currentColor"/>
                      </svg>
                    </a>
                    <a href="#" className="social-link">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="doctor-info">
                <h3 className="doctor-name">{t(doctor.nameKey)}</h3>
                <p className="doctor-specialty">{t(doctor.specialtyKey)}</p>
                <p className="doctor-experience">{t(doctor.experienceKey)}</p>
                
                <div className="doctor-rating">
                  <div className="rating-stars">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="#FFD700"/>
                      </svg>
                    ))}
                  </div>
                  <span className="rating-number">{doctor.rating}</span>
                </div>
                
                <button className="appointment-btn" onClick={handleBookAppointment}>
                  <span className="btn-icon">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" fill="currentColor"/>
                    </svg>
                  </span>
                  {t('bookAppointment')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Doctors;
