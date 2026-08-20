import React from 'react';

const Testimonial = () => {
  return (
    <section id="testimonials" className="grid-row" aria-label="Traveler Testimonial">
      <div className="col span-2 p-0">
        <figure className="testimonial-image-wrapper">
           <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=1500" 
            alt="Portrait of a traveler" 
            className="testimonial-image"
            loading="lazy" 
          />
        </figure>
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
  );
};

export default Testimonial;
