import React from 'react';
import './Testimonials.css';
import { useLanguage } from '../context/LanguageContext.jsx';

const Testimonials = () => {
  const { t } = useLanguage();

  const testimonials = [
    {
      id: 1,
      nameKey: "clientYoucef",
      locationKey: "algiers",
      testimonialKey: "testimonial1",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80"
    },
    {
      id: 2,
      nameKey: "clientFatima",
      locationKey: "oran",
      testimonialKey: "testimonial2",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=688&q=80"
    },
    {
      id: 3,
      nameKey: "clientKarim",
      locationKey: "constantine",
      testimonialKey: "testimonial3",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80"
    }
  ];

  return (
    <section className="testimonials" id="reviews">
      <div className="testimonials-container">
        <div className="testimonials-header">
          <div className="section-badge">
            <span className="badge-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="currentColor"/>
              </svg>
            </span>
            <span>{t('clientReviews')}</span>
          </div>
          <h2 className="testimonials-title">{t('whatClientsSay')}</h2>
          <p className="testimonials-subtitle">{t('testimonialsSubtitle')}</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="quote-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" fill="currentColor"/>
                </svg>
              </div>
              
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="#FFD700"/>
                  </svg>
                ))}
              </div>
              
              <p className="testimonial-text">{t(testimonial.testimonialKey)}</p>
              
              <div className="testimonial-author">
                <img src={testimonial.avatar} alt={t(testimonial.nameKey)} className="author-avatar" />
                <div className="author-info">
                  <h4 className="author-name">{t(testimonial.nameKey)}</h4>
                  <p className="author-location">{t(testimonial.locationKey)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="testimonials-stats">
          <div className="stat-item">
            <div className="stat-number">4.9</div>
            <div className="stat-label">{t('averageRating')}</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">300+</div>
            <div className="stat-label">{t('reviewsCount')}</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">98%</div>
            <div className="stat-label">{t('recommendRate')}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
