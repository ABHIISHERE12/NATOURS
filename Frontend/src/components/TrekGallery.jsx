import React, { useEffect, useState } from 'react';

const TrekGallery = ({ trekName, images }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    setActiveIndex(null);
  }, [trekName]);

  useEffect(() => {
    if (activeIndex === null) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      }
      if (event.key === 'ArrowRight') {
        setActiveIndex((index) => (index + 1) % images.length);
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((index) => (index - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, images.length]);

  if (!images?.length) {
    return null;
  }

  const activeImage = activeIndex !== null ? images[activeIndex] : null;
  const fullSrc = (src) => src.replace('w=1400', 'w=2400');

  return (
    <>
      <section className="grid-row" aria-label="Gallery header">
        <div className="col">
          <div className="label">Gallery</div>
        </div>
        <div className="col mobile-hide"></div>
        <div className="col span-2">
          <h2 className="text-large" style={{ margin: 0 }}>
            Trail, camps, and the view from the top
          </h2>
        </div>
      </section>

      <section className="grid-row trek-gallery-grid" aria-label={`${trekName} photo gallery`}>
        {images.map((image, index) => (
          <article key={`${image.caption}-${index}`} className="col span-2 p-0">
            <button
              type="button"
              className="trek-gallery-item dest-item group"
              onClick={() => setActiveIndex(index)}
              aria-label={`View ${image.caption} photo`}
            >
              <img src={image.src} alt={`${image.caption}, ${trekName}`} loading="lazy" />
              <div className="dest-overlay">
                <div className="dest-info">
                  <span className="dest-location">{trekName}</span>
                  <h3 className="dest-name">{image.caption}</h3>
                </div>
                <span className="dest-link">View photo &rarr;</span>
              </div>
            </button>
          </article>
        ))}
      </section>

      {activeImage && (
        <div
          className="trek-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeImage.caption} from ${trekName}`}
          onClick={() => setActiveIndex(null)}
        >
          <button type="button" className="trek-lightbox-close menu-btn-minimal" aria-label="Close gallery">
            Close
          </button>
          <button
            type="button"
            className="trek-lightbox-nav trek-lightbox-prev"
            aria-label="Previous photo"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((index) => (index - 1 + images.length) % images.length);
            }}
          >
            &larr;
          </button>
          <figure className="trek-lightbox-figure" onClick={(event) => event.stopPropagation()}>
            <img src={fullSrc(activeImage.src)} alt={`${activeImage.caption}, ${trekName}`} />
            <figcaption>
              <span className="label" style={{ color: 'rgba(255,255,255,0.7)', marginBottom: 0 }}>
                {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
              <span className="trek-lightbox-caption">{activeImage.caption}</span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="trek-lightbox-nav trek-lightbox-next"
            aria-label="Next photo"
            onClick={(event) => {
              event.stopPropagation();
              setActiveIndex((index) => (index + 1) % images.length);
            }}
          >
            &rarr;
          </button>
        </div>
      )}
    </>
  );
};

export default TrekGallery;
