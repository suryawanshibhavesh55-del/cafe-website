import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
    title: 'The Perfect Pour',
    caption: 'Our double-shot espresso being layered with velvety microfoam.'
  },
  {
    src: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=800&q=80',
    title: 'Warm Nook',
    caption: 'A cozy corner designed for reading, conversations, and hot brews.'
  },
  {
    src: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    title: 'Extraction Science',
    caption: 'Meticulously measuring flow, weight, and temperature for every shot.'
  },
  {
    src: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    title: 'House-Baked Pastries',
    caption: 'Golden-brown pastries baked fresh in-house every morning.'
  },
  {
    src: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    title: 'Kyoto-Style Drip',
    caption: 'Slow-dripping single-origin elixir brewing for over 12 hours.'
  },
  {
    src: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=800&q=80',
    title: 'Sanctuary Interior',
    caption: 'Minimalist wood and stone finishes designed for pure relaxation.'
  }
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header reveal">
          <span className="section-subtitle">Visual Journey</span>
          <h2 className="section-title">Aesthetic Moments</h2>
          <p className="section-desc">
            Take a visual tour through our warm interiors, freshly roasted beans, and mouth-watering specialty drinks.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid reveal-scale delay-1">
          {GALLERY_IMAGES.map((img, index) => (
            <div 
              key={index} 
              className="gallery-item"
              onClick={() => setSelectedImage(img)}
            >
              <img src={img.src} alt={img.title} loading="lazy" />
              <div className="gallery-overlay">
                <Maximize2 className="gallery-overlay-icon" size={24} />
                <h4 className="gallery-item-title">{img.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <div 
        className={`lightbox ${selectedImage ? 'open' : ''}`}
        onClick={() => setSelectedImage(null)}
      >
        {selectedImage && (
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="lightbox-close" 
              onClick={() => setSelectedImage(null)}
              aria-label="Close lightbox"
            >
              <X size={30} />
            </button>
            <img 
              src={selectedImage.src} 
              alt={selectedImage.title} 
              className="lightbox-image" 
            />
            <h4 className="lightbox-caption">{selectedImage.title}</h4>
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '14px', marginTop: '5px' }}>
              {selectedImage.caption}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
