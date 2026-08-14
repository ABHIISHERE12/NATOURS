import React from 'react';

const FeaturedTours = () => {
  return (
    <>
      <section className="grid-row" aria-label="Featured Tours Header">
        <div className="col">
          <div className="label">Featured Tours</div>
        </div>
        <div className="col mobile-hide"></div>
        <div className="col span-2">
          <h2 className="text-large">
            We design modern, forward-thinking journeys that harmonize beautifully with their natural environment.
          </h2>
        </div>
      </section>

      <section className="grid-row" aria-label="Featured Tours Grid">
        <article className="col span-2">
          <div className="tour-card group">
            <figure className="tour-image-container">
              <img 
                src="https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&q=80&w=2000" 
                alt="Patagonia, Chile" 
                className="tour-image"
                loading="lazy" 
              />
            </figure>
            <div className="tour-content">
              <div className="tour-meta">
                <span className="tour-location">Patagonia, Chile</span>
                <span className="tour-price">$2,499</span>
              </div>
              <h3 className="tour-title">Torres del Paine Trek</h3>
              <div className="tour-footer">
                <span>14 Days</span>
                <span className="tour-divider"></span>
                <span>Challenging</span>
              </div>
            </div>
          </div>
        </article>
        
        <article className="col span-2">
          <div className="tour-card group">
            <figure className="tour-image-container">
              <img 
                src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=2000" 
                alt="Kyoto, Japan" 
                className="tour-image"
                loading="lazy"
              />
            </figure>
            <div className="tour-content">
              <div className="tour-meta">
                <span className="tour-location">Kyoto, Japan</span>
                <span className="tour-price">$3,150</span>
              </div>
              <h3 className="tour-title">Ancient Trails & Temples</h3>
              <div className="tour-footer">
                <span>10 Days</span>
                <span className="tour-divider"></span>
                <span>Moderate</span>
              </div>
            </div>
          </div>
        </article>
      </section>
    </>
  );
};

export default FeaturedTours;
