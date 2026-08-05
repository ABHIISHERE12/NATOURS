import React from 'react';
import './index.css';

function Asterisk() {
  return (
    <div className="asterisk">
      <div className="asterisk-line"></div>
      <div className="asterisk-line"></div>
      <div className="asterisk-line"></div>
      <div className="asterisk-line"></div>
    </div>
  );
}

function App() {
  return (
    <>
      <section className="hero-section">
        <header className="hero-nav">
          <div className="logo">NATOURS</div>
          <button className="menu-btn-minimal">MENU</button>
        </header>

        <div className="hero-text-container">
          <h1 className="hero-title">NATOURS</h1>
          <p className="hero-subtitle">Explore the world's most breathtaking adventures.</p>
        </div>

        <div className="hero-image-full">
          <img src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&q=80&w=2940&ixlib=rb-4.0.3" alt="Nature landscape" />
          <div className="scroll-indicator">
            <span className="scroll-text">SCROLL</span>
            <div className="scroll-line"></div>
          </div>
        </div>
      </section>

      <div className="wrapper">

      {/* About Section - Row 1 */}
      <section className="grid-row">
        <div className="col">
          <div className="label">ABOUT</div>
        </div>
        <div className="col span-3">
          <h2 className="text-large">
            We create unforgettable adventures in nature.
          </h2>
        </div>
      </section>

      {/* About Section - Row 2 */}
      <section className="grid-row">
        <div className="col mobile-hide"></div>
        <div className="col mobile-hide"></div>
        <div className="col span-2">
          <p className="text-body">
            Natours is an award-winning eco-travel studio based in Portland, Oregon. With over a decade of experience, we focus primarily on modern sustainable travel — journeys that are immersive, respectful, and built to inspire.
          </p>
          <p className="text-body">
            Our intimate team gives every expedition personal attention, from the first itinerary draft to the final departure. We believe good travel isn't about rushing through landmarks, but about creating connections that truly serve the people who explore and the places they visit.
          </p>
          <p className="text-body">
            For us, a journey never stands alone: every adventure begins with the destination itself. Culture, wildlife, local traditions, and natural environments all shape the outcome — resulting in experiences that don't dominate their surroundings, but enrich them.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid-row">
        <div className="col">
          <div className="label">Countries</div>
          <div className="stats-value">15+</div>
        </div>
        <div className="col">
          <div className="label">Travelers</div>
          <div className="stats-value">5000+</div>
        </div>
        <div className="col">
          <div className="label">Rating</div>
          <div className="stats-value">4.9★</div>
        </div>
        <div className="col">
          <div className="label">Satisfaction</div>
          <div className="stats-value">98%</div>
        </div>
      </section>

      {/* Works / Tours Header */}
      <section className="grid-row">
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

      {/* Tours Grid */}
      <section className="grid-row">
        <div className="col span-2">
          <div className="tour-card group">
            <div className="tour-image-container">
              <img src="https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&q=80&w=2000" alt="Patagonia, Chile" className="tour-image" />
            </div>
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
        </div>
        <div className="col span-2">
          <div className="tour-card group">
            <div className="tour-image-container">
              <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=2000" alt="Kyoto, Japan" className="tour-image" />
            </div>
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
        </div>
      </section>

      {/* Gallery Section Header */}
      <section className="grid-row" style={{ borderBottom: 'none' }}>
        <div className="col">
          <div className="label">Destinations</div>
        </div>
        <div className="col span-3">
          <h2 className="text-large">
            A visual exploration of the places we explore.
          </h2>
        </div>
      </section>

      {/* Masonry Gallery */}
      <section className="masonry-layout">
        <div className="masonry-item">
          <img src="https://images.unsplash.com/photo-1542401886-65d6c61de115?auto=format&fit=crop&q=80&w=1000" alt="Landscape 1" />
        </div>
        <div className="masonry-item">
          <img src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1000" alt="Landscape 2" />
        </div>
        <div className="masonry-item">
          <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1000" alt="Landscape 3" />
        </div>
        <div className="masonry-item">
          <img src="https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=80&w=1000" alt="Landscape 4" />
        </div>
        <div className="masonry-item">
          <img src="https://images.unsplash.com/photo-1455218873509-8097305ee378?auto=format&fit=crop&q=80&w=1000" alt="Landscape 5" />
        </div>
        <div className="masonry-item">
          <img src="https://images.unsplash.com/photo-1418065460487-3e41a6c84dc5?auto=format&fit=crop&q=80&w=1000" alt="Landscape 6" />
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="grid-row">
        <div className="col span-2 p-0">
          <div className="testimonial-image-wrapper">
             <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1500" alt="Traveler" className="testimonial-image" />
          </div>
        </div>
        <div className="col span-2 p-0">
          <div className="testimonial-content">
            <blockquote className="testimonial-quote">
              "The expedition to Patagonia fundamentally shifted my perspective on how we should interact with our planet. It was beautifully raw, challenging, and profoundly inspiring."
            </blockquote>
            <div className="testimonial-author">
              <span className="author-name">Sarah Jenkins</span>
              <span className="author-country">United Kingdom</span>
            </div>
          </div>
        </div>
      </section>

      {/* Blog / Journal Header */}
      <section className="grid-row">
        <div className="col">
          <div className="label">Journal</div>
        </div>
        <div className="col mobile-hide"></div>
        <div className="col span-2">
          <h2 className="text-large">
            Notes from our practice about mindful travel, honest cultures, and journeys built to be remembered.
          </h2>
        </div>
      </section>

      {/* Contact Section Header */}
      <section className="grid-row">
        <div className="col">
          <div className="label">CONTACT</div>
        </div>
        <div className="col mobile-hide"></div>
        <div className="col span-2">
          <h2 className="text-large">
            Ready for your next adventure?
          </h2>
        </div>
      </section>

      {/* Contact Section Content */}
      <section className="grid-row" style={{ borderBottom: 'none' }}>
        <div className="col span-2 p-0">
          <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1500" alt="Mountain Landscape" className="contact-image" />
        </div>
        <div className="col span-2 p-0">
          <div className="contact-content">
            <div className="contact-details">
              <div>
                <div className="label">Office</div>
                <p className="text-body" style={{ margin: 0 }}>1244 Explorer Way<br/>Portland, Oregon 97205</p>
              </div>
              <div>
                <div className="label">Inquiries</div>
                <p className="text-body" style={{ margin: 0 }}>hello@natours.studio<br/>+1 (555) 019-2838</p>
              </div>
            </div>

            <div className="map-placeholder">
              Interactive Map
            </div>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="grid-row footer-minimal" style={{ borderBottom: 'none' }}>
        <div className="col span-2" style={{ display: 'flex', alignItems: 'center' }}>
          <div className="brand">NATOURS</div>
        </div>
        <div className="col span-2" style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <div className="footer-links">
            <a href="#instagram">Instagram</a>
            <a href="#github">GitHub</a>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#newsletter">Newsletter</a>
          </div>
        </div>
      </footer>
      
    </div>
    </>
  );
}

export default App;
