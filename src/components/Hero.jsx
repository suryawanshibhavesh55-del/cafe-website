import React from 'react';
import { Compass } from 'lucide-react';

export default function Hero() {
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
    <header 
      id="home" 
      className="hero-sec"
      style={{ 
        backgroundImage: `url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1600&q=80')` 
      }}
    >
      <div className="hero-overlay"></div>
      
      <div className="hero-content">
        <span className="section-subtitle reveal-blur">Welcome to L'Élixir</span>
        <h1 className="hero-title reveal delay-1">
          Where Artistry Meets <span>Artisanal Roast</span>
        </h1>
        <p className="hero-subtitle reveal delay-2">
          Cozy Sanctuary & Premium Single-Origin Coffee House
        </p>
        
        <div className="hero-buttons reveal delay-3">
          <button className="btn btn-primary" onClick={() => scrollToSection('menu')}>
            Explore Menu
          </button>
          <button className="btn btn-secondary" onClick={() => scrollToSection('contact')}>
            Reserve Table
          </button>
        </div>
      </div>

      <div className="scroll-indicator reveal-blur delay-4" onClick={() => scrollToSection('about')}>
        <span>Scroll Down</span>
        <div className="scroll-mouse">
          <div className="scroll-wheel"></div>
        </div>
      </div>
    </header>
  );
}
