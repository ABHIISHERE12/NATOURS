import React, { useState, useEffect } from 'react';
import HeaderNavigation from './HeaderNavigation';

const SearchIcon = () => (
  <svg 
    className="hero-search-icon"
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

const Hero = ({ searchQuery, setSearchQuery }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [animState, setAnimState] = useState('typing');
  const [placeholder, setPlaceholder] = useState('');
  const [isNameFit, setIsNameFit] = useState(false);

  useEffect(() => {
    let isMounted = true;
    
    const runTypingAnimation = async () => {
      const text1 = "NATOURS";
      const text2 = "MADE BY ABHIGYAN";
      
      const typeText = (text, baseSpeed) => new Promise(resolve => {
        let i = 0;
        const typeNext = () => {
          if (!isMounted) return;
          setPlaceholder(text.substring(0, i + 1));
          i++;
          if (i < text.length) {
            // Add a slight randomization to typing speed for a smoother, human feel
            const nextSpeed = baseSpeed + (Math.random() * 40 - 20);
            setTimeout(typeNext, nextSpeed);
          } else {
            resolve();
          }
        };
        setTimeout(typeNext, baseSpeed);
      });
      
      const deleteText = (text, speed) => new Promise(resolve => {
        let i = text.length;
        const deleteNext = () => {
          if (!isMounted) return;
          setPlaceholder(text.substring(0, i - 1));
          i--;
          if (i > 0) {
            setTimeout(deleteNext, speed);
          } else {
            resolve();
          }
        };
        setTimeout(deleteNext, speed);
      });
      
      while (isMounted) {
        // Step 1: Start as search bar
        setAnimState('typing');
        setIsNameFit(false);
        setPlaceholder('');
        await new Promise(r => setTimeout(r, 600)); // wait for morph back
        if (!isMounted) break;

        // Step 2: Type NATOURS
        await typeText(text1, 120);
        if (!isMounted) break;
        await new Promise(r => setTimeout(r, 400)); 
        if (!isMounted) break;
        
        // Step 3: Morph to giant title
        setAnimState('ready');
        await new Promise(r => setTimeout(r, 2000)); // wait for morph + view time
        if (!isMounted) break;
        
        // Step 4: Delete NATOURS
        await deleteText(text1, 50); 
        if (!isMounted) break;
        
        // Step 5: Shrink font for longer text
        setIsNameFit(true);
        await new Promise(r => setTimeout(r, 400)); // allow css transition to smooth out
        if (!isMounted) break;
        
        // Step 6: Type MADE BY ABHIGYAN
        await typeText(text2, 90); 
        if (!isMounted) break;

        // Step 7: View time for second phrase
        await new Promise(r => setTimeout(r, 2500));
        if (!isMounted) break;

        // Step 8: Delete MADE BY ABHIGYAN to restart cycle
        await deleteText(text2, 35);
        if (!isMounted) break;
      }
    };
    
    runTypingAnimation();

    return () => {
      isMounted = false;
    };
  }, []);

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
        <div className={`hero-search-wrapper ${animState}`}>
          
          <div className="hero-dynamic-container">
            <SearchIcon />
            <input 
              type="text"
              className={`hero-dynamic-input ${isNameFit ? 'name-fit' : ''}`}
              placeholder={placeholder}
              value={searchQuery || ''}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search destinations"
            />
          </div>
          
        </div>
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
