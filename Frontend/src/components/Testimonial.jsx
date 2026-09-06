import React, { useState, useEffect } from 'react';

const testimonialsData = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1500',
    quote: '"The expedition to Patagonia fundamentally shifted my perspective on how we should interact with our planet. It was beautifully raw, challenging, and profoundly inspiring."',
    name: 'Sarah Jenkins',
    country: 'United Kingdom'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&q=80&w=1500',
    quote: '"Trekking through the Himalayas was a dream come true. The guides were incredible and the views were absolutely breathtaking. An unforgettable experience."',
    name: 'Marcus Thorne',
    country: 'United States'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&q=80&w=1500',
    quote: '"From start to finish, the journey was perfectly organized. I felt safe, challenged, and completely immersed in the local culture. Highly recommended!"',
    name: 'Elena Rodriguez',
    country: 'Spain'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1454372182658-c712e4c5a1db?auto=format&fit=crop&q=80&w=1500',
    quote: '"I\'ve traveled all over the world, but this tour was something special. The attention to detail and the sheer beauty of the locations we visited were unmatched."',
    name: 'David Chen',
    country: 'Canada'
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=1500',
    quote: '"This wasn\'t just a vacation, it was a transformative journey. The connections I made with nature and my fellow travelers will last a lifetime."',
    name: 'Anna Schmidt',
    country: 'Germany'
  }
];

const Testimonial = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false); // Start fading out
      
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
        setFade(true); // Fade back in with new content
      }, 500); // 500ms allows the fade-out CSS transition to complete
      
    }, 3000); // Trigger every 3 seconds

    return () => clearInterval(timer);
  }, []);

  const current = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className="grid-row" aria-label="Traveler Testimonial">
      <div className="col span-2 p-0">
        <figure className="testimonial-image-wrapper" style={{ transition: 'opacity 0.5s ease-in-out', opacity: fade ? 1 : 0 }}>
           <img 
            src={current.image} 
            alt={`Beautiful travel scenery for ${current.name}'s review`} 
            className="testimonial-image"
            loading="lazy" 
          />
        </figure>
      </div>
      <div className="col span-2 p-0">
        <div className="testimonial-content" style={{ transition: 'opacity 0.5s ease-in-out', opacity: fade ? 1 : 0 }}>
          <blockquote className="testimonial-quote">
            {current.quote}
          </blockquote>
          <div className="testimonial-author">
            <span className="author-name">{current.name}</span>
            <span className="author-country">{current.country}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
