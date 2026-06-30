import React, { useState, useEffect } from 'react';
import { Coffee, Menu as MenuIcon, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Determine active section on scroll
      const sections = ['home', 'about', 'menu', 'gallery', 'quiz', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 70, // subtract header height offset
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#home" className="logo" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
          <Coffee size={24} className="nav-logo-icon" />
          L'Élixir<span>.</span>
        </a>

        {/* Mobile Toggle Button */}
        <button 
          className="nav-toggle" 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
        </button>

        {/* Menu Items */}
        <ul className={`nav-menu ${isMobileMenuOpen ? 'open' : ''}`}>
          <li>
            <a 
              href="#home" 
              className={`nav-link ${activeSection === 'home' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
            >
              Home
            </a>
          </li>
          <li>
            <a 
              href="#about" 
              className={`nav-link ${activeSection === 'about' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
            >
              Our Story
            </a>
          </li>
          <li>
            <a 
              href="#menu" 
              className={`nav-link ${activeSection === 'menu' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); scrollToSection('menu'); }}
            >
              Menu
            </a>
          </li>
          <li>
            <a 
              href="#gallery" 
              className={`nav-link ${activeSection === 'gallery' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }}
            >
              Gallery
            </a>
          </li>
          <li>
            <a 
              href="#quiz" 
              className={`nav-link ${activeSection === 'quiz' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); scrollToSection('quiz'); }}
            >
              Brew Finder
            </a>
          </li>
          <li>
            <a 
              href="#contact" 
              className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
            >
              Contact
            </a>
          </li>
          <li>
            <button 
              className="btn btn-primary nav-cta" 
              onClick={() => scrollToSection('contact')}
              style={{ padding: '10px 20px', fontSize: '12px' }}
            >
              Reserve Table
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}
