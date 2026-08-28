import React, { useState } from 'react';
import HeaderNavigation from './HeaderNavigation';

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <section className="hero-section" aria-label="Introduction">

      <header className="hero-nav">
        <div className="logo">NATOURS</div>
        
        <HeaderNavigation isOpen={isMenuOpen} />

        <button 
          className="menu-btn-minimal" 
          aria-label="Toggle menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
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
    </section>
  );
};

export default Hero;
