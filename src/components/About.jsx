import React from 'react';
import { Award, Flame } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section">
      {/* Decorative Glow */}
      <div className="bg-glow" style={{ top: '10%', left: '-10%' }}></div>
      <div className="bg-glow" style={{ bottom: '10%', right: '-10%' }}></div>

      <div className="container">
        <div className="about-grid">
          {/* Images Layout */}
          <div className="about-images reveal-left">
            <div className="about-img-frame about-img-main">
              <img 
                src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=800&q=80" 
                alt="Artisanal coffee beans roasting" 
                loading="lazy"
              />
            </div>
            <div className="about-img-frame about-img-sub">
              <img 
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80" 
                alt="Brewing pour over coffee" 
                loading="lazy"
              />
            </div>
            
            {/* established floating badge */}
            <div className="about-badge">
              <span className="badge-num">2018</span>
              <span className="badge-text">Est. Year</span>
            </div>
          </div>

          {/* Text Content */}
          <div className="about-text reveal-right">
            <span className="section-subtitle">Our Heritage</span>
            <h3>Brewed with Passion, Crafted for the Soul</h3>
            <p>
              At L'Élixir, we believe coffee is more than just a quick morning pick-me-up; it is a sensory ritual that marks the chapters of your day. Founded in 2018, we set out to create a sanctuary where time slows down, conversations flow, and coffee is celebrated as a high art.
            </p>
            <p>
              We source our single-origin, certified organic beans directly from ethical family micro-farms in the highlands of Ethiopia, Colombia, and Sumatra. By roasting locally in micro-batches, we highlight the unique terroir, floral sweetness, and chocolatey complexity of every bean.
            </p>

            {/* Feature grids */}
            <div className="about-features">
              <div className="about-feat-item">
                <Flame className="about-feat-icon" size={28} />
                <div>
                  <h4 className="about-feat-title">Micro-Batch Roasts</h4>
                  <p className="about-feat-desc">Each batch is hand-crafted and profiled to lock in sweet, vibrant flavor notes.</p>
                </div>
              </div>
              
              <div className="about-feat-item">
                <Award className="about-feat-icon" size={28} />
                <div>
                  <h4 className="about-feat-title">SCA Baristas</h4>
                  <p className="about-feat-desc">Our certified baristas understand the delicate balance of temperature and pressure.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
