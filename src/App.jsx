import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import CoffeeQuiz from './components/CoffeeQuiz';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';
import './App.css';

function App() {
  // Activate scroll-triggered fade/slide animations
  useScrollReveal();

  return (
    <>
      {/* Floating Sticky Header */}
      <Navbar />

      <main>
        {/* Hero Banner Section */}
        <Hero />

        {/* Brand Narrative Section */}
        <About />

        {/* Digital Food & Drink Menu Section */}
        <Menu />

        {/* Image Grid / Modal Lightbox Section */}
        <Gallery />

        {/* Coffee Finder Matching Quiz Section */}
        <CoffeeQuiz />

        {/* Location Hours & Reservation Form */}
        <Contact />
      </main>

      {/* Footer Branding & Newsletter */}
      <Footer />
    </>
  );
}

export default App;
