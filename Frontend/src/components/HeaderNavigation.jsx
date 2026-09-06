import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const HomeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
);
const MountainIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>
);
const CompassIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>
);
const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
);
const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="16" y2="12"/><line x1="12" x2="12.01" y1="8" y2="8"/></svg>
);
const ChevronDownIcon = ({ isOpen }) => (
  <svg 
    width="14" 
    height="14" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    style={{
      transition: 'transform 0.3s ease',
      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
    }}
  >
    <path d="m6 9 6 6 6-6"/>
  </svg>
);

const HeaderNavigation = ({ isOpen }) => {
  const { user, logout } = useAuth();
  const [expanded, setExpanded] = useState({
    treks: false,
    destinations: false,
    popular: false,
  });

  const toggleExpand = (section) => {
    setExpanded((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <nav className={`header-nav-inline ${isOpen ? 'is-open' : ''}`} aria-label="Main Navigation">
      <ul className="header-nav-list">
        <li>
          <a href="#" className="header-nav-item">
            <HomeIcon />
            <span>Home</span>
          </a>
        </li>

        <li className="header-nav-dropdown">
          <button 
            className="header-nav-item" 
            onClick={() => toggleExpand('treks')}
            onMouseEnter={() => toggleExpand('treks')}
            onMouseLeave={() => toggleExpand('treks')}
            aria-expanded={expanded.treks}
          >
            <MountainIcon />
            <span>Treks</span>
            <ChevronDownIcon isOpen={expanded.treks} />
          </button>
          <div className={`header-dropdown-menu ${expanded.treks ? 'is-expanded' : ''}`}>
            <ul>
              <li><a href="#tours">Torres del Paine Trek</a></li>
              <li><a href="#tours">Ancient Trails & Temples</a></li>
              <li><a href="#contact">Custom Expeditions</a></li>
            </ul>
          </div>
        </li>

        <li className="header-nav-dropdown">
          <button 
            className="header-nav-item" 
            onClick={() => toggleExpand('destinations')}
            onMouseEnter={() => toggleExpand('destinations')}
            onMouseLeave={() => toggleExpand('destinations')}
            aria-expanded={expanded.destinations}
          >
            <CompassIcon />
            <span>Destinations</span>
            <ChevronDownIcon isOpen={expanded.destinations} />
          </button>
          <div className={`header-dropdown-menu ${expanded.destinations ? 'is-expanded' : ''}`}>
            <ul>
              <li><a href="#gallery">Patagonia, Chile</a></li>
              <li><a href="#gallery">Kyoto, Japan</a></li>
              <li><a href="#gallery">Glacier Bay, Alaska</a></li>
              <li><a href="#gallery">Fiordland, New Zealand</a></li>
              <li><a href="#gallery">Banff, Canada</a></li>
            </ul>
          </div>
        </li>

        <li className="header-nav-dropdown">
          <button 
            className="header-nav-item" 
            onClick={() => toggleExpand('popular')}
            onMouseEnter={() => toggleExpand('popular')}
            onMouseLeave={() => toggleExpand('popular')}
            aria-expanded={expanded.popular}
          >
            <StarIcon />
            <span>Popular Treks</span>
            <ChevronDownIcon isOpen={expanded.popular} />
          </button>
          <div className={`header-dropdown-menu ${expanded.popular ? 'is-expanded' : ''}`}>
            <ul>
              <li><a href="#tours">Patagonia Expedition</a></li>
              <li><a href="#tours">Kyoto Trails</a></li>
              <li><a href="#gallery">Iceland Skógafoss</a></li>
            </ul>
          </div>
        </li>

        <li>
          <a href="#about" className="header-nav-item">
            <InfoIcon />
            <span>About</span>
          </a>
        </li>
        
        {/* Authentication Links */}
        {!user ? (
          <>
            <li>
              <Link to="/login" className="header-nav-item">
                <span>Login</span>
              </Link>
            </li>
            <li>
              <Link to="/signup" className="header-nav-item">
                <span>Signup</span>
              </Link>
            </li>
          </>
        ) : (
          <li>
            <button onClick={logout} className="header-nav-item" style={{ cursor: 'pointer' }}>
              <span>Logout ({user.name || user.email})</span>
            </button>
          </li>
        )}
      </ul>
    </nav>
  );
};

export default HeaderNavigation;
