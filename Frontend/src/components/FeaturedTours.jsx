import React from 'react';
import { Link } from 'react-router-dom';
import { treksData } from '../data/treks';

const FeaturedTours = () => {
  // Retrieve the 2 popular treks from the shared dataset
  const popularTreks = [
    treksData.find(t => t.name === 'Kedarkantha Trek'),
    treksData.find(t => t.name === 'Valley of Flowers Trek')
  ].filter(Boolean);

  return (
    <>
      <section id="tours" className="grid-row" aria-label="Popular Treks Header">
        <div className="col">
          <div className="label">Popular Treks</div>
        </div>
        <div className="col mobile-hide"></div>
        <div className="col span-2">
          <h2 className="text-large">
            We design modern, forward-thinking treks that harmonize beautifully with their natural environment.
          </h2>
        </div>
      </section>

      <section className="grid-row" aria-label="Popular Treks Grid" style={{ borderBottom: 'none' }}>
        {popularTreks.map((trek) => (
          <article key={trek.slug} className="col span-2" style={{ borderBottom: '1px solid var(--border)', paddingBottom: 'var(--space-md)' }}>
            <Link to={`/treks/${trek.slug}`} className="tour-card group">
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
                <h3 className="tour-title">{trek.name}</h3>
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

      <div className="grid-row" style={{ borderBottom: '1px solid var(--border)' }}>
        <div className="col span-4" style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-md) 0 var(--space-lg) 0' }}>
          <Link to="/treks" className="show-more-link">
            Show More Treks &rarr;
          </Link>
        </div>
      </div>
    </>
  );
};

export default FeaturedTours;
