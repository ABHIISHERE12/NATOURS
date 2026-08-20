import React, { useState } from 'react';
import MenuDrawer from './MenuDrawer';

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <section className="hero-section" aria-label="Introduction">
      {/* Background grid lines */}
      <div className="hero-grid-lines" aria-hidden="true">
        <div className="grid-line"></div>
        <div className="grid-line"></div>
        <div className="grid-line"></div>
        <div className="grid-line"></div>
      </div>

      <header className="hero-nav">
        <div className="logo">NATOURS</div>
        <button 
          className="menu-btn-minimal" 
          aria-label="Open menu"
          onClick={() => setIsMenuOpen(true)}
        >
          MENU
        </button>
      </header>
      <div className="hero-text-container">
        <h1 className="hero-title">NATOURS</h1>
        <p className="hero-subtitle">Explore the world's most breathtaking adventures.</p>
      </div>
      <figure className="hero-image-full">
        <img 
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=2500" 
          alt="Breathtaking canyon landscape" 
          fetchpriority="high"
        />
        <div className="scroll-indicator">
          <span className="scroll-text">Scroll</span>
          <div className="scroll-line"></div>
        </div>
      </figure>

      <MenuDrawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </section>
  );
};

export default Hero;
