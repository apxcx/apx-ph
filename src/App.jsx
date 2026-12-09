import { useRef, useState } from 'react';

const profileImage = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85';

const services = [
  {
    title: 'Creative direction',
    category: 'Strategy',
    price: 'From $240',
    rating: '4.9',
    accent: 'lilac',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80',
    summary: 'A clear point of view for the next version of your brand.',
    detail: 'A collaborative working session that turns early ideas into a calm, focused creative direction your team can use immediately.',
    deliverables: ['90-minute working session', 'Direction board + references', 'One-page next steps']
  },
  {
    title: 'Portfolio review',
    category: 'Mentorship',
    price: 'From $95',
    rating: '5.0',
    accent: 'sage',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80',
    summary: 'A thoughtful second pair of eyes for work you care about.',
    detail: 'Bring a project, a question, or a new direction. Karen will help you edit the signal, name the opportunity, and choose the next move.',
    deliverables: ['45-minute portfolio call', 'Written notes within 48h', 'Curated reference list']
  },
  {
    title: 'Launch support',
    category: 'Production',
    price: 'From $420',
    rating: '4.8',
    accent: 'butter',
    image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=900&q=80',
    summary: 'A steady partner for the final stretch before launch.',
    detail: 'A focused sprint for the details that make a launch feel intentional: messaging, touchpoints, and a simple plan for what happens next.',
    deliverables: ['Two planning sessions', 'Launch checklist', 'Async review of key assets']
  },
  {
    title: 'Small team workshop',
    category: 'Workshop',
    price: 'From $680',
    rating: '4.9',
    accent: 'rose',
    image: 'https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&w=900&q=80',
    summary: 'A practical reset for teams ready to make something clearer.',
    detail: 'A half-day, lightly facilitated workshop built around your team’s real decisions. The format stays warm, visual, and easy to pick up.',
    deliverables: ['Half-day facilitation', 'Shared workshop board', 'Decision recap for the team']
  }
];

const reviews = [
  { name: 'Markus L.', date: 'Aug 2026', score: '4.9', quote: 'Karen made the fuzzy part feel manageable. We left with a direction we could actually use.', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' },
  { name: 'Richard J.', date: 'Jul 2026', score: '4.8', quote: 'Clear, generous, and wonderfully practical. The notes alone gave our small team a new rhythm.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' },
  { name: 'Nina K.', date: 'Jun 2026', score: '5.0', quote: 'It felt like talking with someone who could see both the detail and the bigger picture.', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' },
  { name: 'Jules A.', date: 'May 2026', score: '4.9', quote: 'The workshop was calm, energising, and exactly the reset we needed before shipping.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80' },
  { name: 'Sofia M.', date: 'Apr 2026', score: '4.8', quote: 'Thoughtful feedback, no ego, and a beautiful instinct for what to leave out.', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80' }
];

function Icon({ name, size = 18, strokeWidth = 1.8 }) {
  const paths = {
    arrowLeft: <path d="M14.5 5 8 11.5 14.5 18M8.5 11.5H21" />,
    arrowRight: <path d="m9.5 5 6.5 6.5L9.5 18M15.5 11.5H3" />,
    check: <path d="m5 12 4.2 4.2L19.5 6" />,
    globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.8 12h16.4M12 3.5c2.1 2.2 3.2 5 3.2 8.5s-1.1 6.3-3.2 8.5c-2.1-2.2-3.2-5-3.2-8.5S9.9 5.7 12 3.5Z" /></>,
    sparkle: <><path d="m12 3 1.25 4.75L18 9l-4.75 1.25L12 15l-1.25-4.75L6 9l4.75-1.25L12 3Z" /><path d="m19 15 .6 2.4L22 18l-2.4.6L19 21l-.6-2.4L16 18l2.4-.6L19 15Z" /></>,
    menu: <><path d="M4 7.5h16M4 12h16M4 16.5h16" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    chevron: <path d="m7 9 5 5 5-5" />,
    star: <path d="m12 3 2.78 5.63 6.22.9-4.5 4.38 1.06 6.2L12 17.18 6.44 20.1l1.06-6.2L3 9.53l6.22-.9L12 3Z" fill="currentColor" stroke="none" />,
    arrowUp: <path d="m5 14 7-7 7 7" />,
    instagram: <><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.5" /><path d="M17.4 6.7h.01" /></>,
    dribbble: <><circle cx="12" cy="12" r="8.5" /><path d="M5.2 8.1c4.2 2.5 8.6 2.7 13.5 1.3M7.1 18.1c2.9-3 7-4.4 12.3-3.9M9.1 3.9c2.8 3.4 4.5 7.7 5.1 12.8" /></>,
    linkedin: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 10v6M8 7.5v.01M11.5 16v-3.2a2.2 2.2 0 0 1 4.4 0V16M11.5 10v6" /></>
  };

  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Brand({ light = false }) {
  return (
    <a className={`brand ${light ? 'brand--light' : ''}`} href="#top" aria-label="APX.ph home">
      <span className="brand-mark"><span /></span>
      <span className="brand-name">APX<span>.ph</span></span>
    </a>
  );
}

function RailControls({ onPrev, onNext, label }) {
  return (
    <div className="rail-controls" aria-label={label}>
      <button className="icon-button icon-button--light" type="button" onClick={onPrev} aria-label="Previous">
        <Icon name="arrowLeft" size={17} />
      </button>
      <button className="icon-button icon-button--dark" type="button" onClick={onNext} aria-label="Next">
        <Icon name="arrowRight" size={17} />
      </button>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openService, setOpenService] = useState(null);
  const [activeReview, setActiveReview] = useState(0);
  const servicesRail = useRef(null);
  const reviewsRail = useRef(null);

  const slideServices = (direction) => {
    servicesRail.current?.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  const slideReviews = (direction) => {
    const nextIndex = Math.max(0, Math.min(reviews.length - 1, activeReview + direction));
    setActiveReview(nextIndex);
    reviewsRail.current?.scrollBy({ left: direction * 360, behavior: 'smooth' });
  };

  return (
    <div className="site-shell" id="top">
      <header className="topbar">
        <div className="container topbar-inner">
          <Brand />
          <div className="topbar-actions">
            <button className="utility-button" type="button" aria-label="Change language"><Icon name="globe" size={17} /></button>
            <button className="utility-button utility-button--spark" type="button" aria-label="View highlights"><Icon name="sparkle" size={17} /></button>
            <button className="login-button" type="button">Login</button>
            <button className="menu-button" type="button" onClick={() => setMenuOpen((value) => !value)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>
              <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="mobile-menu container">
            <a href="#profile" onClick={() => setMenuOpen(false)}>Profile</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>
            <a href="#footer" onClick={() => setMenuOpen(false)}>About APX</a>
          </div>
        )}
      </header>

      <main>
        <section className="container profile-grid" id="profile" aria-label="Member overview">
          <article className="profile-photo-card card-surface">
            <div className="photo-overlay" />
            <img src={profileImage} alt="Placeholder portrait for Karen" />
            <div className="verified-orb" aria-label="Verified member"><Icon name="check" size={15} /></div>
            <div className="member-badge">
              <span className="eyebrow">Member</span>
              <strong>Karen</strong>
            </div>
            <div className="photo-caption">Available for select collaborations <span className="status-dot" /></div>
          </article>

          <article className="info-card card-surface">
            <div className="card-heading-row">
              <div>
                <span className="section-kicker">01 / profile</span>
                <h1>Karen's<br /><em>Information</em></h1>
              </div>
              <span className="micro-label">Updated<br />recently</span>
            </div>
            <div className="verified-grid">
              {['Identity', 'Email address', 'Phone number', 'Location / portfolio'].map((item) => (
                <div className="verified-tile" key={item}>
                  <span className="check-badge"><Icon name="check" size={14} /></span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <div className="info-footer"><span>All details are placeholder content.</span><span className="tiny-arrow">↗</span></div>
          </article>

          <article className="about-card card-surface">
            <div className="about-card-top">
              <span className="section-kicker">02 / introduction</span>
              <span className="circle-number">02</span>
            </div>
            <h2>About Karen</h2>
            <span className="location-pill"><span className="location-pin" /> Somewhere, Philippines</span>
            <div className="about-copy">
              <p>Karen is a placeholder member with a thoughtful eye for the details that help good ideas find their shape.</p>
              <p>She likes warm conversations, clear next steps, and making the complicated feel a little more human.</p>
            </div>
            <div className="about-bottom"><span>Member since 2024</span><span className="line-arrow">→</span></div>
          </article>
        </section>

        <section className="container services-section" id="services" aria-labelledby="services-title">
          <div className="section-topline">
            <div>
              <span className="section-kicker">03 / what Karen offers</span>
              <h2 id="services-title">Services<span className="title-dot">.</span></h2>
            </div>
            <div className="section-actions">
              <span className="rail-note">Scroll to explore</span>
              <RailControls label="Service navigation" onPrev={() => slideServices(-1)} onNext={() => slideServices(1)} />
            </div>
          </div>

          <div className="services-rail" ref={servicesRail}>
            {services.map((service, index) => {
              const isOpen = openService === index;
              return (
                <article className={`service-card ${isOpen ? 'service-card--open' : ''}`} key={service.title}>
                  <div className="service-media" style={{ backgroundImage: `url(${service.image})` }} role="img" aria-label={`${service.title} placeholder image`}>
                    <div className="service-media-shade" />
                    <span className="service-tag">{service.category}</span>
                    <span className="service-rating"><Icon name="star" size={12} /> {service.rating}</span>
                    <span className="service-index">0{index + 1}</span>
                  </div>
                  <div className="service-card-body">
                    <div className="service-card-heading">
                      <div>
                        <h3>{service.title}</h3>
                        <p>{service.summary}</p>
                      </div>
                      <span className="service-price">{service.price}</span>
                    </div>
                    <button className="service-toggle" type="button" onClick={() => setOpenService(isOpen ? null : index)} aria-expanded={isOpen}>
                      <span>{isOpen ? 'Close details' : 'View details'}</span>
                      <span className={`toggle-icon ${isOpen ? 'toggle-icon--open' : ''}`}><Icon name={isOpen ? 'close' : 'plus'} size={16} /></span>
                    </button>
                    <div className={`service-details ${isOpen ? 'service-details--open' : ''}`}>
                      <p>{service.detail}</p>
                      <span className="deliverables-label">Includes</span>
                      <ul>{service.deliverables.map((item) => <li key={item}><Icon name="check" size={13} />{item}</li>)}</ul>
                      <button className="cta-button" type="button">Ask about this service <Icon name="arrowRight" size={15} /></button>
                    </div>
                  </div>
                </article>
              );
            })}
            <div className="rail-spacer" aria-hidden="true" />
          </div>
          <div className="section-footnote"><span><span className="footnote-dot" /> Placeholder imagery and service details for prototype review</span><span className="footnote-count">04 services</span></div>
        </section>

        <section className="reviews-section" id="reviews" aria-labelledby="reviews-title">
          <div className="container reviews-inner">
            <div className="section-topline reviews-heading">
              <div>
                <span className="section-kicker">04 / community notes</span>
                <h2 id="reviews-title">Karen's Reviews<span className="title-dot">.</span></h2>
                <p className="review-subtitle">In total 256 placeholder reviews</p>
              </div>
              <div className="section-actions review-actions">
                <span className="review-count"><strong>{String(activeReview + 1).padStart(2, '0')}</strong> / 05</span>
                <RailControls label="Review navigation" onPrev={() => slideReviews(-1)} onNext={() => slideReviews(1)} />
              </div>
            </div>
            <div className="reviews-row">
              <div className="reviews-rail" ref={reviewsRail}>
                {reviews.map((review) => (
                  <article className="review-card" key={review.name}>
                    <div className="review-card-top">
                      <div className="reviewer">
                        <img src={review.image} alt={`${review.name} placeholder avatar`} />
                        <div><strong>{review.name}</strong><span>{review.date}</span></div>
                      </div>
                      <div className="score"><span className="stars">★★★★★</span><strong>{review.score}</strong></div>
                    </div>
                    <p>“{review.quote}”</p>
                    <div className="review-card-bottom"><span>Community review</span><span>↗</span></div>
                  </article>
                ))}
              </div>
              <button className="show-all-button" type="button"><span>Show all</span><Icon name="arrowUp" size={15} /></button>
            </div>
            <div className="reviews-footnote"><span className="footnote-dot" /> Reviews are placeholder content for layout exploration.</div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="footer">
        <div className="container footer-inner">
          <Brand light />
          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#profile">Profile</a>
            <a href="#services">Services</a>
            <a href="#reviews">Reviews</a>
            <a href="#top">Back to top ↑</a>
          </nav>
          <div className="footer-meta">
            <span>© 2026 APX.ph</span>
            <div className="social-links">
              <a href="#footer" aria-label="Instagram"><Icon name="instagram" size={16} /></a>
              <a href="#footer" aria-label="Dribbble"><Icon name="dribbble" size={16} /></a>
              <a href="#footer" aria-label="LinkedIn"><Icon name="linkedin" size={16} /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
