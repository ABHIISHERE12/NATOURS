import React, { useState, useEffect } from 'react';

// Inline Minimal SVG Icons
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
const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
);
const HeartIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
);
const UserIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);
const LogInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/></svg>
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
    className={`chevron-icon ${isOpen ? 'is-rotated' : ''}`}
  >
    <path d="m6 9 6 6 6-6"/>
  </svg>
);

const MenuDrawer = ({ isOpen, onClose }) => {
  const [expanded, setExpanded] = useState({
    treks: false,
    destinations: false,
    popular: false,
  });

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Reset expansion states when menu closes
  useEffect(() => {
    if (!isOpen) {
      setExpanded({ treks: false, destinations: false, popular: false });
    }
  }, [isOpen]);

  const toggleExpand = (section) => {
    setExpanded((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`menu-backdrop ${isOpen ? 'is-open' : ''}`} 
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <nav 
        className={`menu-drawer ${isOpen ? 'is-open' : ''}`}
        aria-label="Main Navigation"
        aria-hidden={!isOpen}
      >
        <div className="menu-header">
          <div className="logo">NATOURS</div>
          <button 
            className="menu-btn-minimal" 
            onClick={onClose}
            aria-label="Close menu"
          >
            Close
          </button>
        </div>

        <div className="menu-body">
          {/* Section 1: Explore & Bookings */}
          <div className="menu-group">
            <div className="menu-group-title">Explore</div>
            <ul className="menu-list">
              <li>
                <a href="#" className="menu-item" onClick={onClose}>
                  <HomeIcon />
                  <span>Home</span>
                </a>
              </li>

              {/* Treks Expandable Accordion */}
              <li>
                <button 
                  className="menu-item menu-item-trigger" 
                  onClick={() => toggleExpand('treks')}
                  aria-expanded={expanded.treks}
                >
                  <div className="menu-item-left">
                    <MountainIcon />
                    <span>Treks</span>
                  </div>
                  <ChevronDownIcon isOpen={expanded.treks} />
                </button>
                <div className={`submenu-wrapper ${expanded.treks ? 'is-expanded' : ''}`}>
                  <div className="submenu-inner">
                    <ul className="submenu-list">
                      <li><a href="#tours" onClick={onClose}>Torres del Paine Trek</a></li>
                      <li><a href="#tours" onClick={onClose}>Ancient Trails & Temples</a></li>
                      <li><a href="#contact" onClick={onClose}>Custom Expeditions</a></li>
                    </ul>
                  </div>
                </div>
              </li>

              {/* Destinations Expandable Accordion */}
              <li>
                <button 
                  className="menu-item menu-item-trigger" 
                  onClick={() => toggleExpand('destinations')}
                  aria-expanded={expanded.destinations}
                >
                  <div className="menu-item-left">
                    <CompassIcon />
                    <span>Destinations</span>
                  </div>
                  <ChevronDownIcon isOpen={expanded.destinations} />
                </button>
                <div className={`submenu-wrapper ${expanded.destinations ? 'is-expanded' : ''}`}>
                  <div className="submenu-inner">
                    <ul className="submenu-list">
                      <li><a href="#gallery" onClick={onClose}>Patagonia, Chile</a></li>
                      <li><a href="#gallery" onClick={onClose}>Kyoto, Japan</a></li>
                      <li><a href="#gallery" onClick={onClose}>Glacier Bay, Alaska</a></li>
                      <li><a href="#gallery" onClick={onClose}>Fiordland, New Zealand</a></li>
                      <li><a href="#gallery" onClick={onClose}>Banff, Canada</a></li>
                    </ul>
                  </div>
                </div>
              </li>

              {/* Popular Treks Expandable Accordion */}
              <li>
                <button 
                  className="menu-item menu-item-trigger" 
                  onClick={() => toggleExpand('popular')}
                  aria-expanded={expanded.popular}
                >
                  <div className="menu-item-left">
                    <StarIcon />
                    <span>Popular Treks</span>
                  </div>
                  <ChevronDownIcon isOpen={expanded.popular} />
                </button>
                <div className={`submenu-wrapper ${expanded.popular ? 'is-expanded' : ''}`}>
                  <div className="submenu-inner">
                    <ul className="submenu-list">
                      <li><a href="#tours" onClick={onClose}>Patagonia Expedition</a></li>
                      <li><a href="#tours" onClick={onClose}>Kyoto Trails</a></li>
                      <li><a href="#gallery" onClick={onClose}>Iceland Skógafoss</a></li>
                    </ul>
                  </div>
                </div>
              </li>

              <li>
                <a href="#about" className="menu-item" onClick={onClose}>
                  <InfoIcon />
                  <span>About</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="menu-divider" />

          {/* Section 2: User Profile Portal */}
          <div className="menu-group menu-user-portal">
            <div className="menu-group-title">Traveler Hub</div>
            <ul className="menu-list">
              <li>
                <a href="#bookings" className="menu-item" onClick={onClose}>
                  <CalendarIcon />
                  <span>My Bookings</span>
                </a>
              </li>
              <li>
                <a href="#wishlist" className="menu-item" onClick={onClose}>
                  <HeartIcon />
                  <span>Wishlist</span>
                </a>
              </li>
              <li>
                <a href="#profile" className="menu-item" onClick={onClose}>
                  <UserIcon />
                  <span>Profile</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Section 3: Call To Action Footer */}
        <div className="menu-footer">
          <div className="menu-auth-section">
            <a href="#login" className="menu-auth-btn" onClick={onClose}>
              <LogInIcon />
              <span>Login / Sign Up</span>
            </a>
          </div>
          <div className="menu-footer-bottom">
            <div className="menu-footer-socials">
              <a href="#instagram" onClick={onClose}>Instagram</a>
              <a href="#github" onClick={onClose}>GitHub</a>
            </div>
            <div className="menu-footer-copy">
              &copy; {new Date().getFullYear()} Natours. All rights reserved.
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default MenuDrawer;
