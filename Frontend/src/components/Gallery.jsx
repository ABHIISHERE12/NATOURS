import React from 'react';

const Gallery = () => {
  return (
    <section id="gallery" className="destinations-section" aria-label="Destinations">
      <div className="destinations-header">
        <div className="label">Destinations</div>
        <div className="destinations-header-content">
          <h2 className="text-large destinations-title">
            A visual exploration<br />
            of the places<br />
            we explore.
          </h2>
          <p className="text-body destinations-desc">
            Every destination is carefully selected for its breathtaking scenery, unique culture, and unforgettable adventures.
          </p>
        </div>
      </div>

      {/* Full-width banner image — fills the white gap between header and grid */}
      <figure className="destinations-banner" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2400"
          alt="Dramatic Himalayan mountain range at dawn"
          loading="lazy"
        />
      </figure>

      <div className="destinations-grid" aria-label="Image Gallery">
        <figure className="dest-item dest-left-top group">
          <img src="https://images.unsplash.com/photo-1542401886-65d6c61de115?auto=format&fit=crop&q=80&w=1000" alt="Snow-capped mountain landscape" loading="lazy" />
          <div className="dest-overlay">
            <div className="dest-info">
              <span className="dest-location">Alaska, USA</span>
              <h3 className="dest-name">Glacier Bay</h3>
            </div>
            <span className="dest-link">View Tour &rarr;</span>
          </div>
        </figure>

        <figure className="dest-item dest-left-bottom group">
          <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1000" alt="Coastal cliffs at sunset" loading="lazy" />
          <div className="dest-overlay">
            <div className="dest-info">
              <span className="dest-location">Ireland</span>
              <h3 className="dest-name">Cliffs of Moher</h3>
            </div>
            <span className="dest-link">View Tour &rarr;</span>
          </div>
        </figure>

        <figure className="dest-item dest-center group">
          <img src="https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=80&w=1000" alt="Winding river through a valley" loading="lazy" />
          <div className="dest-overlay">
            <div className="dest-info">
              <span className="dest-location">Iceland</span>
              <h3 className="dest-name">Skógafoss</h3>
            </div>
            <span className="dest-link">View Tour &rarr;</span>
          </div>
        </figure>

        <figure className="dest-item dest-right-top group">
          <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1000" alt="Misty forest" loading="lazy" />
          <div className="dest-overlay">
            <div className="dest-info">
              <span className="dest-location">New Zealand</span>
              <h3 className="dest-name">Fiordland</h3>
            </div>
            <span className="dest-link">View Tour &rarr;</span>
          </div>
        </figure>

        <figure className="dest-item dest-right-bottom group">
          <img src="https://images.unsplash.com/photo-1455218873509-8097305ee378?auto=format&fit=crop&q=80&w=1000" alt="Mountain lake reflection" loading="lazy" />
          <div className="dest-overlay">
            <div className="dest-info">
              <span className="dest-location">Canada</span>
              <h3 className="dest-name">Banff</h3>
            </div>
            <span className="dest-link">View Tour &rarr;</span>
          </div>
        </figure>
      </div>
    </section>
  );
};

export default Gallery;
