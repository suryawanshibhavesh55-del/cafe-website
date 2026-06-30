import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Calendar, Check } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    guests: '2',
    date: '',
    time: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API reservation request
    setTimeout(() => {
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        guests: '2',
        date: '',
        time: '',
        message: ''
      });
    }, 600);
  };

  return (
    <section id="contact" className="section">
      <div className="bg-glow" style={{ top: '10%', left: '40%' }}></div>
      
      <div className="container">
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-subtitle">Reservations & Location</span>
          <h2 className="section-title">Visit the Sanctuary</h2>
          <p className="section-desc">
            Reserve a table in our cozy lounge, or visit us directly to indulge in fresh roasts and pastries.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Details & Hours */}
          <div className="contact-info reveal-left delay-1">
            {/* Info Card */}
            <div className="contact-info-card glass-panel">
              <h3 className="about-feat-title" style={{ fontSize: '24px', marginBottom: '20px' }}>Contact Details</h3>
              <div className="contact-details">
                <div className="contact-item">
                  <MapPin className="contact-item-icon" size={20} />
                  <div>
                    <h4 className="contact-item-title">Location</h4>
                    <p className="contact-item-text">425 Velvet Boulevard, Suite 100, Coffee District, NY 10012</p>
                  </div>
                </div>

                <div className="contact-item">
                  <Phone className="contact-item-icon" size={20} />
                  <div>
                    <h4 className="contact-item-title">Reservations & Orders</h4>
                    <p className="contact-item-text">+1 (555) 762-7828 (ROAST-UB)</p>
                  </div>
                </div>

                <div className="contact-item">
                  <Mail className="contact-item-icon" size={20} />
                  <div>
                    <h4 className="contact-item-title">General Inquiries</h4>
                    <p className="contact-item-text">hello@lelixircafe.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours Card */}
            <div className="contact-info-card glass-panel">
              <h3 className="about-feat-title" style={{ fontSize: '24px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={20} className="contact-item-icon" /> Operating Hours
              </h3>
              <div className="hours-grid">
                <div className="hours-row">
                  <span className="hours-day">Monday – Thursday</span>
                  <span className="hours-time">07:00 AM – 08:00 PM</span>
                </div>
                <div className="hours-row">
                  <span className="hours-day">Friday</span>
                  <span className="hours-time">07:00 AM – 10:00 PM</span>
                </div>
                <div className="hours-row">
                  <span className="hours-day">Saturday</span>
                  <span className="hours-time">08:00 AM – 10:00 PM</span>
                </div>
                <div className="hours-row">
                  <span className="hours-day">Sunday</span>
                  <span className="hours-time">08:00 AM – 07:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Reservation Form */}
          <div className="booking-form-card glass-panel reveal-right delay-1">
            <h3 className="booking-title">Book a Table</h3>
            <p className="booking-desc">Secure your premium cozy spot in our sensory lounge. Walk-ins are always welcome.</p>

            {isSubmitted ? (
              <div className="alert-success">
                <Check size={24} style={{ margin: '0 auto 10px', display: 'block' }} />
                <strong>Reservation Confirmed!</strong> <br />
                Your table has been reserved. A confirmation text & email containing your digital pass has been sent. We look forward to hosting you.
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setIsSubmitted(false)}
                  style={{ display: 'block', margin: '20px auto 0', padding: '8px 16px', fontSize: '12px' }}
                >
                  Book Another Table
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="form-control" 
                      placeholder="e.g. Bhavesh Shah"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="form-control" 
                      placeholder="e.g. bhavesh@domain.com"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-control" 
                      placeholder="e.g. +1 (555) 000-0000"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="guests">Number of Guests</label>
                    <select 
                      id="guests" 
                      name="guests" 
                      value={formData.guests}
                      onChange={handleChange}
                      className="form-control"
                    >
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="3">3 People</option>
                      <option value="4">4 People</option>
                      <option value="5">5+ People</option>
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="date">Date</label>
                    <input 
                      type="date" 
                      id="date" 
                      name="date" 
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="form-control" 
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="time">Preferred Time</label>
                    <input 
                      type="time" 
                      id="time" 
                      name="time" 
                      required
                      value={formData.time}
                      onChange={handleChange}
                      className="form-control" 
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Special Requests / Preferences</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    value={formData.message}
                    onChange={handleChange}
                    className="form-control" 
                    placeholder="Let us know if you prefer window seats, corner alcove, or have dietary requirements..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Submit Booking
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
