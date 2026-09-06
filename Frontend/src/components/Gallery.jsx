import React from 'react';

const destinationsData = [
  {
    id: 1,
    name: 'Glacier Bay',
    location: 'Alaska, USA',
    image: 'https://images.unsplash.com/photo-1542401886-65d6c61de115?auto=format&fit=crop&q=80&w=1000',
    className: 'dest-left-top'
  },
  {
    id: 2,
    name: 'Cliffs of Moher',
    location: 'Ireland',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1000',
    className: 'dest-left-bottom'
  },
  {
    id: 3,
    name: 'Skógafoss',
    location: 'Iceland',
    image: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&q=80&w=1000',
    className: 'dest-center'
  },
  {
    id: 4,
    name: 'Fiordland',
    location: 'New Zealand',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1000',
    className: 'dest-right-top'
  },
  {
    id: 5,
    name: 'Banff',
    location: 'Canada',
    image: 'https://images.unsplash.com/photo-1455218873509-8097305ee378?auto=format&fit=crop&q=80&w=1000',
    className: 'dest-right-bottom'
  }
];

const Gallery = ({ searchQuery }) => {
  const filtered = destinationsData.filter(d => {
    if (!searchQuery) return true;
    const lowerQuery = searchQuery.toLowerCase();
    return d.name.toLowerCase().includes(lowerQuery) || d.location.toLowerCase().includes(lowerQuery);
  });

  return (
    <>
      <section className="grid-row" aria-label="Image Gallery Header" style={{ borderBottom: 'none' }}>
        <div className="col">
          <div className="label">Image Gallery</div>
        </div>
        <div className="col mobile-hide"></div>
        <div className="col span-2">
          <h2 className="text-large">
            Discover some of the most breathtaking destinations around the globe.
          </h2>
        </div>
      </section>

      <section id="gallery" className="destinations-section" aria-label="Destinations" style={{ paddingTop: 'var(--space-lg)' }}>
        {/* Banner image aligned with the grid layout */}
        <figure className="destinations-banner" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2400"
            alt="Dramatic Himalayan mountain range at dawn"
            loading="lazy"
          />
        </figure>

      {filtered.length > 0 ? (
        <div className="destinations-grid" aria-label="Image Gallery">
          {filtered.map((dest) => (
            <figure key={dest.id} className={`dest-item ${searchQuery ? '' : dest.className} group`}>
              <img src={dest.image} alt={dest.name} loading="lazy" />
              <div className="dest-overlay">
                <div className="dest-info">
                  <span className="dest-location">{dest.location}</span>
                  <h3 className="dest-name">{dest.name}</h3>
                </div>
                <span className="dest-link">View Tour &rarr;</span>
              </div>
            </figure>
          ))}
        </div>
      ) : (
        <div style={{ padding: '6rem 0', textAlign: 'center', color: 'var(--text-light)', border: '1px dashed var(--border)' }}>
          <p className="text-large">No destinations found.</p>
          <p className="text-body">We couldn't find any locations matching "{searchQuery}".</p>
        </div>
      )}
    </section>
    </>
  );
};

export default Gallery;
