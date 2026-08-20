import React from 'react';

const About = () => {
  return (
    <article id="about" className="grid-row" aria-labelledby="about-heading">
      <div className="col span-2">
        <h2 id="about-heading" className="text-large" style={{ maxWidth: '800px', marginBottom: 'var(--space-md)' }}>
          We create unforgettable adventures in nature.
        </h2>
        <p className="text-body" style={{ maxWidth: '600px' }}>
          Natours was founded on a simple principle: to bring people closer to the raw, untamed beauty of the natural world. We believe that true luxury lies in the experience of wild places, untouched by mass tourism and preserved for generations to come.
        </p>
        <p className="text-body" style={{ maxWidth: '600px' }}>
          Our expeditions are meticulously designed by experts who understand the delicate balance of ecological preservation and human exploration. We partner with local communities and conservationists to ensure that every journey leaves a positive impact.
        </p>
        <p className="text-body" style={{ maxWidth: '600px' }}>
          From the soaring peaks of Patagonia to the silent ancient forests of Japan, we guide you through landscapes that will challenge your body, expand your mind, and restore your spirit. Welcome to the new standard of adventure.
        </p>
      </div>
      <aside className="col span-2 p-0" aria-label="Statistics">
        <div className="grid-row" style={{ borderBottom: 'none', height: '50%' }}>
          <div className="col span-2" style={{ borderBottom: '1px solid var(--border)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="label">Destinations</div>
            <div className="stats-value">15+</div>
            <div className="label" style={{ marginTop: '0.25rem' }}>Countries</div>
          </div>
          <div className="col span-2" style={{ borderBottom: '1px solid var(--border)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="label">Community</div>
            <div className="stats-value">5000+</div>
            <div className="label" style={{ marginTop: '0.25rem' }}>Travelers</div>
          </div>
        </div>
        <div className="grid-row" style={{ borderBottom: 'none', height: '50%' }}>
          <div className="col span-2" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="label">Experience</div>
            <div className="stats-value">4.9★</div>
            <div className="label" style={{ marginTop: '0.25rem' }}>Rating</div>
          </div>
          <div className="col span-2" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="label">Quality</div>
            <div className="stats-value">98%</div>
            <div className="label" style={{ marginTop: '0.25rem' }}>Satisfaction</div>
          </div>
        </div>
      </aside>
    </article>
  );
};

export default About;
