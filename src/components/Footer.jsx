import React, { useState } from 'react';
import { Coffee, ArrowRight } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 70,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Col */}
          <div className="footer-col-about">
            <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
              <Coffee size={24} style={{ color: 'var(--accent-gold)' }} />
              L'Élixir<span>.</span>
            </a>
            <p>
              An aesthetic sanctuary for artisanal coffee, handcrafted pastries, and quiet reflections. Sourced ethically, roasted locally, and poured with pure passion.
            </p>
            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer-social-btn" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-links">
              <li>
                <span className="footer-link" onClick={() => scrollToSection('home')}>Home</span>
              </li>
              <li>
                <span className="footer-link" onClick={() => scrollToSection('about')}>Our Story</span>
              </li>
              <li>
                <span className="footer-link" onClick={() => scrollToSection('menu')}>Menu</span>
              </li>
              <li>
                <span className="footer-link" onClick={() => scrollToSection('gallery')}>Gallery</span>
              </li>
              <li>
                <span className="footer-link" onClick={() => scrollToSection('quiz')}>Brew Finder</span>
              </li>
            </ul>
          </div>

          {/* Contact Links */}
          <div>
            <h4 className="footer-col-title">Contact</h4>
            <ul className="footer-links">
              <li>
                <span className="footer-link" onClick={() => scrollToSection('contact')}>Find Us</span>
              </li>
              <li>
                <a href="tel:+15557627828" className="footer-link">+1 (555) 762-7828</a>
              </li>
              <li>
                <a href="mailto:hello@lelixircafe.com" className="footer-link">hello@lelixircafe.com</a>
              </li>
              <li>
                <span className="footer-link" onClick={() => scrollToSection('contact')}>Book Table</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Col */}
          <div className="footer-col-news">
            <h4 className="footer-col-title">The Brew Journal</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              Subscribe to get seasonal coffee release updates, recipe guides, and exclusive reservation passes.
            </p>

            {subscribed ? (
              <p style={{ color: 'var(--accent-gold)', fontSize: '13px', fontWeight: '500' }}>
                ✓ Thank you for subscribing!
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="news-form">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="news-input" 
                  placeholder="Your email address" 
                  required
                />
                <button type="submit" className="btn btn-primary news-btn" aria-label="Subscribe">
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} L'Élixir Café. All rights reserved.</p>
          <p>Designed with passion & aesthetics.</p>
        </div>
      </div>
    </footer>
  );
}
