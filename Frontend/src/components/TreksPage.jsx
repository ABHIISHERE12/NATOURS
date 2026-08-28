import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MenuDrawer from './MenuDrawer';
import { treksData } from '../data/treks';

const TreksPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Scroll to top on page mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="treks-page-section">
      {/* Background grid lines — same pattern as Hero */}
      <div className="hero-grid-lines" aria-hidden="true">
        <div className="grid-line"></div>
        <div className="grid-line"></div>
        <div className="grid-line"></div>
        <div className="grid-line"></div>
      </div>

      {/* Navbar — same structure as Hero.jsx */}
      <header className="hero-nav">
        <Link to="/" className="logo" style={{ textDecoration: 'none', color: 'inherit' }}>
          NATOURS
        </Link>
        <button
          className="menu-btn-minimal"
          aria-label="Open menu"
          onClick={() => setIsMenuOpen(true)}
        >
          MENU
        </button>
      </header>

      {/* Page Header — same grid-row pattern as FeaturedTours */}
      <section className="grid-row" aria-label="Treks Catalog Header">
        <div className="col">
          <div className="label">Treks Catalog</div>
        </div>
        <div className="col mobile-hide"></div>
        <div className="col span-2">
          <h1 className="text-large" style={{ margin: 0 }}>
            Discover the raw, untamed beauty of India's greatest wilderness trails.
          </h1>
        </div>
      </section>

      {/* Treks Grid — same card markup as FeaturedTours.jsx */}
      <section className="grid-row treks-grid" aria-label="All Treks">
        {treksData.map((trek) => (
          <article
            key={trek.slug}
            className="col span-2"
            style={{ borderBottom: '1px solid var(--border)', paddingBottom: 'var(--space-md)' }}
          >
            <Link to={`/treks/${trek.slug}`} className="tour-card">
              <figure className="tour-image-container">
                <img
                  src={trek.photo}
                  alt={`${trek.name}, ${trek.location}`}
                  className="tour-image"
                  loading="lazy"
                />
              </figure>
              <div className="tour-content">
                <div className="tour-meta">
                  <span className="tour-location">{trek.location}</span>
                  <span className="tour-price">₹{trek.budget.toLocaleString('en-IN')}</span>
                </div>
                <h2 className="tour-title">{trek.name}</h2>
                <p className="text-body" style={{ margin: 0 }}>
                  {trek.description}
                </p>
                <div className="tour-footer">
                  <span>{trek.duration}</span>
                  <span className="tour-divider"></span>
                  <span>{trek.difficulty}</span>
                </div>
              </div>
            </Link>
          </article>
        ))}
      </section>

      {/* Footer — same pattern as the homepage Footer */}
      <footer className="grid-row footer-minimal" style={{ borderBottom: 'none' }}>
        <div className="col span-2" style={{ display: 'flex', alignItems: 'center' }}>
          <Link to="/" className="brand" style={{ textDecoration: 'none', color: 'inherit' }}>
            NATOURS
          </Link>
        </div>
        <nav
          className="col span-2"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}
          aria-label="Footer Navigation"
        >
          <div className="footer-links">
            <Link to="/">Home</Link>
            <a href="#instagram">Instagram</a>
            <a href="#github">GitHub</a>
            <a href="#privacy">Privacy</a>
          </div>
        </nav>
      </footer>

      {/* Reuse the existing MenuDrawer */}
      <MenuDrawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default TreksPage;
