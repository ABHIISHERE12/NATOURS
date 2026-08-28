import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import MenuDrawer from './MenuDrawer';
import TrekGallery from './TrekGallery';
import { getTrekBySlug } from '../data/treks';

const iconProps = {
  width: 20,
  height: 20,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: '1.5',
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
};

const FactIcons = {
  location: () => (
    <svg {...iconProps}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
  ),
  duration: () => (
    <svg {...iconProps}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  ),
  altitude: () => (
    <svg {...iconProps}><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>
  ),
  difficulty: () => (
    <svg {...iconProps}><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
  ),
  distance: () => (
    <svg {...iconProps}><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L3 9.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>
  ),
  season: () => (
    <svg {...iconProps}><rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
  ),
  accommodation: () => (
    <svg {...iconProps}><path d="M3 20 12 4l9 16H3z"/><path d="M12 16v4"/></svg>
  ),
  group: () => (
    <svg {...iconProps}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  start: () => (
    <svg {...iconProps}><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>
  ),
  end: () => (
    <svg {...iconProps}><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/><circle cx="18" cy="20" r="2"/></svg>
  ),
};

const StarRating = ({ rating }) => {
  const filled = Math.min(5, Math.max(0, Math.round(rating)));
  return (
    <span className="trek-hero-stars" aria-hidden="true">
      {'★'.repeat(filled)}
      {'☆'.repeat(5 - filled)}
    </span>
  );
};

const TrekDetailPage = () => {
  const { slug } = useParams();
  const trek = getTrekBySlug(slug);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const heroImage = trek?.photo?.replace('w=1000', 'w=2000') || trek?.photo;

  return (
    <div className="treks-page-section">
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

      {!trek ? (
        <section className="grid-row" aria-label="Trek not found">
          <div className="col">
            <div className="label">Treks Catalog</div>
          </div>
          <div className="col mobile-hide"></div>
          <div className="col span-2">
            <h1 className="text-large" style={{ margin: 0 }}>
              This trek could not be found.
            </h1>
            <p className="text-body" style={{ marginTop: 'var(--space-sm)', marginBottom: 0 }}>
              It may have been removed or the link is incorrect.
            </p>
            <Link to="/treks" className="back-link" style={{ marginTop: 'var(--space-md)' }}>
              &larr; Back to Treks
            </Link>
          </div>
        </section>
      ) : (
        <>
          <section className="trek-hero" aria-label={`${trek.name} hero`}>
            <figure className="trek-hero-image">
              <img src={heroImage} alt={`${trek.name}, ${trek.location}`} />
            </figure>

            <div className="trek-hero-overlay">
              <Link to="/treks" className="back-link trek-hero-back">
                &larr; All Treks
              </Link>

              <p className="trek-hero-location">{trek.location}</p>
              <h1 className="trek-hero-title">{trek.name}</h1>
              <p className="trek-hero-tagline">{trek.tagline}</p>

              <p className="trek-hero-rating">
                <StarRating rating={trek.rating} />
                <span>{trek.rating.toFixed(1)}</span>
                <span className="trek-hero-reviews">
                  ({trek.reviews} reviews)
                </span>
              </p>

              <p className="trek-hero-meta">
                <span>{trek.difficulty}</span>
                <span className="tour-divider"></span>
                <span>{trek.duration}</span>
                <span className="tour-divider"></span>
                <span>{trek.distance}</span>
              </p>

              <p className="trek-hero-price">
                ₹{trek.budget.toLocaleString('en-IN')} onwards
              </p>

              <a className="trek-book-btn" href="#pricing">
                Book This Trek
              </a>
            </div>
          </section>

          {trek.facts && (
            <>
              <section className="grid-row" aria-label="Trek details header">
                <div className="col">
                  <div className="label">Trek Details</div>
                </div>
                <div className="col mobile-hide"></div>
                <div className="col span-2">
                  <div style={{ display: 'flex', gap: 'var(--space-md)', alignItems: 'flex-start' }}>
                    <div className="label" style={{ color: 'var(--accent)', margin: 0, flexShrink: 0, marginTop: '0.85rem', fontWeight: 600 }}>At a glance</div>
                    <h2 style={{ margin: 0, flex: 1, fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 400, lineHeight: 1.1, letterSpacing: '-0.03em' }}>
                      Key facts for<br />the trail
                    </h2>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: '0.85rem' }}>
                      <path d="m7 7 10 10"/><path d="M17 7v10H7"/>
                    </svg>
                  </div>
                </div>
              </section>

              <section className="grid-row trek-facts-grid" aria-label="Trek facts">
                {[
                  { key: 'location', label: 'Location', value: trek.location, Icon: FactIcons.location },
                  { key: 'duration', label: 'Duration', value: trek.duration, Icon: FactIcons.duration },
                  { key: 'altitude', label: 'Maximum altitude', value: trek.facts.altitude, Icon: FactIcons.altitude },
                  { key: 'difficulty', label: 'Difficulty', value: trek.difficulty, Icon: FactIcons.difficulty },
                  { key: 'distance', label: 'Trek distance', value: trek.distance, Icon: FactIcons.distance },
                  { key: 'season', label: 'Best season', value: trek.facts.season, Icon: FactIcons.season },
                  { key: 'accommodation', label: 'Accommodation', value: trek.facts.accommodation, Icon: FactIcons.accommodation },
                  { key: 'group', label: 'Maximum group size', value: trek.facts.groupSize, Icon: FactIcons.group },
                  { key: 'start', label: 'Starting point', value: trek.facts.startPoint, Icon: FactIcons.start },
                  { key: 'end', label: 'Ending point', value: trek.facts.endPoint, Icon: FactIcons.end },
                ].map(({ key, label, value, Icon }) => (
                  <article key={key} className="col trek-fact-card">
                    <div className="trek-fact-icon">
                      <Icon />
                    </div>
                    <div className="label" style={{ marginBottom: '0.35rem' }}>{label}</div>
                    <div className="trek-fact-value">{value}</div>
                  </article>
                ))}
              </section>
            </>
          )}

          {trek.about && (
            <>
              <section id="book" className="grid-row" aria-label="About this trek">
                <div className="col">
                  <div className="label">About This Trek</div>
                </div>
                <div className="col mobile-hide"></div>
                <div className="col span-2">
                  <h2 style={{ margin: 0, marginBottom: 'var(--space-md)', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 400, lineHeight: 1.1, letterSpacing: '-0.03em' }}>
                    {trek.name.replace(/ Trek$/, '')} in detail
                  </h2>
                  <p className="text-body" style={{ marginBottom: 0 }}>
                    {trek.about.detailedDescription}
                  </p>
                </div>
              </section>

              <section className="grid-row" aria-label="Why this trek is popular">
                <div className="col">
                  <div className="label">Why it is popular</div>
                </div>
                <div className="col mobile-hide"></div>
                <div className="col span-2">
                  <p className="text-body" style={{ marginBottom: 0 }}>
                    {trek.about.whyPopular}
                  </p>
                </div>
              </section>

              <section className="grid-row" aria-label="Terrain">
                <div className="col">
                  <div className="label">Terrain</div>
                </div>
                <div className="col mobile-hide"></div>
                <div className="col span-2">
                  <p className="text-body" style={{ marginBottom: 0 }}>
                    {trek.about.terrain}
                  </p>
                </div>
              </section>

              <section className="grid-row" aria-label="What trekkers can expect">
                <div className="col">
                  <div className="label">What to expect</div>
                </div>
                <div className="col mobile-hide"></div>
                <div className="col span-2">
                  <p className="text-body" style={{ marginBottom: 0 }}>
                    {trek.about.expect}
                  </p>
                </div>
              </section>

              <section className="grid-row" aria-label="Who this trek is suitable for">
                <div className="col">
                  <div className="label">Best suited for</div>
                </div>
                <div className="col mobile-hide"></div>
                <div className="col span-2">
                  <p className="text-body" style={{ marginBottom: 0 }}>
                    {trek.about.suitableFor}
                  </p>
                </div>
              </section>
            </>
          )}

          <TrekGallery trekName={trek.name} images={trek.gallery} />

          {trek.knowBefore && (
            <>
              <section className="grid-row" aria-label="Things to know header">
                <div className="col" style={{ paddingTop: 'var(--space-xl)', paddingBottom: 'var(--space-xl)' }}>
                  <div className="label">Before You Go</div>
                </div>
                <div className="col mobile-hide" style={{ paddingTop: 'var(--space-xl)', paddingBottom: 'var(--space-xl)' }}></div>
                <div className="col span-2" style={{ paddingTop: 'var(--space-xl)', paddingBottom: 'var(--space-xl)' }}>
                  <h2 style={{ margin: 0, fontSize: 'clamp(2.5rem, 4vw, 4rem)', fontWeight: 400, lineHeight: 1.1, letterSpacing: '-0.03em' }}>
                    Things to know before you go
                  </h2>
                </div>
              </section>

              <section className="grid-row trek-facts-grid" aria-label="Things to know before you go">
                {[
                  { key: 'fitness', label: 'Fitness requirements', value: trek.knowBefore.fitness, meta: trek.duration && trek.distance ? `${trek.duration} • ${trek.distance}` : null },
                  { key: 'difficulty', label: 'Difficulty explanation', value: trek.knowBefore.difficulty, meta: trek.difficulty },
                  { key: 'weather', label: 'Weather conditions', value: trek.knowBefore.weather, meta: trek.facts.season },
                  { key: 'experience', label: 'Recommended experience', value: trek.knowBefore.experience, meta: trek.facts.altitude ? `Max altitude: ${trek.facts.altitude}` : null },
                  { key: 'safety', label: 'Safety information', value: trek.knowBefore.safety },
                  { key: 'rules', label: 'Important rules', value: trek.knowBefore.rules },
                  { key: 'carry', label: 'What to carry', value: trek.knowBefore.carry },
                  { key: 'clothing', label: 'Clothing recommendations', value: trek.knowBefore.clothing },
                ].map(({ key, label, value, meta }) => (
                  <article key={key} className="col span-2 trek-know-card">
                    <div className="label">{label}</div>
                    {meta && <div className="trek-know-meta">{meta}</div>}
                    <p className="text-body" style={{ margin: 0 }}>{value}</p>
                  </article>
                ))}
              </section>
            </>
          )}

          <section id="pricing" className="grid-row" aria-label="Pricing">
            <div className="col">
              <div className="label">Price</div>
            </div>
            <div className="col mobile-hide"></div>
            <div className="col span-2">
              <p className="trek-pricing-amount">
                ₹{trek.budget.toLocaleString('en-IN')} onwards
              </p>
            </div>
          </section>

          <section className="grid-row" aria-label="Price inclusions and exclusions">
            <div className="col span-2">
              <div className="label">Price includes</div>
              <ul className="trek-about-list">
                {trek.priceIncludes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="col span-2">
              <div className="label">Price does not include</div>
              <ul className="trek-about-list">
                {trek.priceExcludes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>

          {trek.reviewData && (
            <>
              <section className="grid-row" aria-label="Reviews header">
                <div className="col">
                  <div className="label">Reviews</div>
                </div>
                <div className="col mobile-hide"></div>
                <div className="col span-2">
                  <h2 className="text-large" style={{ margin: 0 }}>
                    What trekkers say
                  </h2>
                </div>
              </section>

              <section className="grid-row" aria-label="Overall rating">
                <div className="col span-2">
                  <div className="label">Overall rating</div>
                  <p className="trek-pricing-amount" style={{ marginBottom: 'var(--space-xs)' }}>
                    {trek.rating.toFixed(1)}
                  </p>
                  <p className="trek-review-summary">
                    <StarRating rating={trek.rating} />
                    <span>{trek.reviews} reviews</span>
                  </p>
                </div>
                <div className="col span-2">
                  <div className="label">Rating breakdown</div>
                  <ul className="trek-rating-breakdown">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const count = trek.reviewData.breakdown[stars] || 0;
                      const percent = trek.reviews ? Math.round((count / trek.reviews) * 100) : 0;
                      return (
                        <li key={stars}>
                          <span className="trek-rating-star-label">{stars} star</span>
                          <span className="trek-rating-bar" aria-hidden="true">
                            <span className="trek-rating-bar-fill" style={{ width: `${percent}%` }} />
                          </span>
                          <span className="trek-rating-count">{count}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </section>

              <section className="grid-row" aria-label="Individual reviews">
                {trek.reviewData.items.map((review) => (
                  <article key={`${review.name}-${review.date}`} className="col span-2 trek-review-card">
                    <div className="trek-review-header">
                      {review.avatar && (
                        <img
                          src={review.avatar}
                          alt=""
                          className="trek-review-avatar"
                          width="48"
                          height="48"
                        />
                      )}
                      <div>
                        <div className="trek-review-name">{review.name}</div>
                        <div className="trek-review-meta">
                          <StarRating rating={review.rating} />
                          <span>{review.rating}/5 · {review.date}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-body trek-review-text">“{review.text}”</p>
                    <p className="trek-review-by">— {review.name}</p>
                  </article>
                ))}
              </section>
            </>
          )}
        </>
      )}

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
            <Link to="/treks">Treks</Link>
            <a href="#instagram">Instagram</a>
            <a href="#privacy">Privacy</a>
          </div>
        </nav>
      </footer>

      <MenuDrawer isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
};

export default TrekDetailPage;
