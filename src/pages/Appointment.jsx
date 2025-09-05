import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext.jsx';
import './Pages.css';

const Appointment = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const [formData, setFormData] = useState({
    // Pet Details
    petName: '',
    petType: '',
    petAge: '',
    petBreed: '',
    // Owner Details
    ownerName: '',
    ownerEmail: '',
    ownerPhone: '',
    // Appointment Details
    appointmentDate: '',
    appointmentTime: '',
    serviceType: '',
    reasonForVisit: '',
    additionalNotes: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Appointment data:', formData);
    // Here you would typically send the data to your backend
    alert('Rendez-vous confirmé! Nous vous contacterons bientôt.');
    navigate('/');
  };

  const serviceTypes = [
    { value: 'checkup', label: t('checkups') },
    { value: 'vaccination', label: t('vaccinations') },
    { value: 'surgery', label: t('surgery') },
    { value: 'emergency', label: t('emergency') }
  ];

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00'
  ];

  return (
    <section className="appointment-section">
      <div className="appointment-pattern"></div>
      
      <div className="appointment-container">
        <div className="appointment-header">
          <button 
            className="back-button"
            onClick={() => navigate('/')}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {t('backToHome')}
          </button>
          
          <div className="appointment-hero">
            <h1 className="appointment-title">
              <span className="title-highlight">{t('appointmentTitle')}</span>
            </h1>
            <p className="appointment-subtitle">{t('appointmentSubtitle')}</p>
          </div>
        </div>

        <form className="appointment-form" onSubmit={handleSubmit}>
          {/* Pet Details Section */}
          <div className="form-section">
            <h3 className="section-title">
              <span className="section-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H9V3H7V9C7 11.2 8.8 13 11 13V15C11 16.1 11.9 17 13 17H15C16.1 17 17 16.1 17 15V13C19.2 13 21 11.2 21 9Z" fill="currentColor"/>
                </svg>
              </span>
              {t('petDetails')}
            </h3>
            
            <div className="form-grid">
              <div className="form-group">
                <label>{t('petName')}</label>
                <input
                  type="text"
                  name="petName"
                  value={formData.petName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>{t('petType')}</label>
                <select
                  name="petType"
                  value={formData.petType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Sélectionnez</option>
                  <option value="dog">Chien</option>
                  <option value="cat">Chat</option>
                  <option value="bird">Oiseau</option>
                  <option value="rabbit">Lapin</option>
                  <option value="other">Autre</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>{t('petAge')}</label>
                <input
                  type="text"
                  name="petAge"
                  value={formData.petAge}
                  onChange={handleInputChange}
                  placeholder="ex: 2 ans"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>{t('petBreed')}</label>
                <input
                  type="text"
                  name="petBreed"
                  value={formData.petBreed}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>

          {/* Owner Details Section */}
          <div className="form-section">
            <h3 className="section-title">
              <span className="section-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="currentColor"/>
                </svg>
              </span>
              {t('ownerDetails')}
            </h3>
            
            <div className="form-grid">
              <div className="form-group">
                <label>{t('ownerName')}</label>
                <input
                  type="text"
                  name="ownerName"
                  value={formData.ownerName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>{t('ownerEmail')}</label>
                <input
                  type="email"
                  name="ownerEmail"
                  value={formData.ownerEmail}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>{t('ownerPhone')}</label>
                <input
                  type="tel"
                  name="ownerPhone"
                  value={formData.ownerPhone}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Appointment Details Section */}
          <div className="form-section">
            <h3 className="section-title">
              <span className="section-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" fill="currentColor"/>
                </svg>
              </span>
              {t('appointmentDetails')}
            </h3>
            
            <div className="form-grid">
              <div className="form-group">
                <label>{t('appointmentDate')}</label>
                <input
                  type="date"
                  name="appointmentDate"
                  value={formData.appointmentDate}
                  onChange={handleInputChange}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              
              <div className="form-group">
                <label>{t('appointmentTime')}</label>
                <select
                  name="appointmentTime"
                  value={formData.appointmentTime}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">{t('selectTime')}</option>
                  {timeSlots.map(time => (
                    <option key={time} value={time}>{time}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group">
                <label>{t('serviceType')}</label>
                <select
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">{t('selectServiceType')}</option>
                  {serviceTypes.map(service => (
                    <option key={service.value} value={service.value}>
                      {service.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="form-group full-width">
                <label>{t('reasonForVisit')}</label>
                <textarea
                  name="reasonForVisit"
                  value={formData.reasonForVisit}
                  onChange={handleInputChange}
                  rows="3"
                  required
                />
              </div>
              
              <div className="form-group full-width">
                <label>{t('additionalNotes')}</label>
                <textarea
                  name="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={handleInputChange}
                  rows="2"
                  placeholder="Informations supplémentaires (optionnel)"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="form-submit">
            <button type="submit" className="btn-modern btn-primary submit-btn">
              <span className="btn-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="currentColor"/>
                </svg>
              </span>
              {t('submitAppointment')}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Appointment;