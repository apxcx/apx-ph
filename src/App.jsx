import { useRef, useState } from 'react';
import { AppFrame, Icon, navigate } from './shared.jsx';

const fallbackProfileImage = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85';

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

function App({ user, profileUser = user }) {
  const [openService, setOpenService] = useState(null);
  const [activeReview, setActiveReview] = useState(0);
  const [connected, setConnected] = useState(false);
  const metadata = profileUser?.user_metadata || {};
  const displayName = metadata.display_name || profileUser?.email?.split('@')[0] || 'Member';
  const firstName = displayName.trim().split(/\s+/)[0] || 'Member';
  const role = metadata.role || 'Member';
  const phone = metadata.phone || 'Not provided';
  const location = metadata.location || 'Location not provided';
  const portfolio = metadata.portfolio || '';
  const bioParagraphs = (metadata.bio || 'A member of the APX.ph business network.').split(/\n+/).map((paragraph) => paragraph.trim()).filter(Boolean);
  const memberSince = profileUser?.created_at ? new Date(profileUser.created_at).getFullYear() : new Date().getFullYear();
  const updatedDate = profileUser?.updated_at ? new Date(profileUser.updated_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recently';
  const profileImage = metadata.avatar_url || fallbackProfileImage;
  const isOwnProfile = !profileUser?.id || profileUser.id === user?.id;
  const personalize = (text) => text.replaceAll('Karen', firstName);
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
    <AppFrame current="profile">
      <div className="site-shell" id="top">
      <main>
        <div className="profile-page-toolbar container">{isOwnProfile && <button className="profile-edit-button" type="button" onClick={() => navigate('/profile/edit')}><Icon name="edit" size={15} /> Edit Profile</button>}</div>
        <section className="container profile-grid" id="profile" aria-label="Member overview">
          <article className="profile-photo-card card-surface">
            <div className="photo-overlay" />
            <img src={profileImage} alt={`${displayName} profile portrait`} />
            <div className="verified-orb" aria-label="Verified member"><Icon name="check" size={15} /></div>
            <div className="member-badge">
              <span className="eyebrow">Member</span>
              <strong>{displayName}</strong>
            </div>
            <div className="photo-actions">
              <button className={`profile-connect-button ${connected ? 'is-connected' : ''}`} type="button" onClick={() => setConnected((value) => !value)}><Icon name={connected ? 'check' : 'plus'} size={14} /> {connected ? 'Connected' : 'Connect'}</button>
            </div>
          </article>

          <article className="info-card card-surface">
            <div className="card-heading-row">
              <div>
                <span className="section-kicker">01 / profile</span>
                <h1>{firstName}'s<br /><em>Information</em></h1>
              </div>
              <span className="micro-label">Updated<br />{updatedDate}</span>
            </div>
            <div className="verified-grid">
              {[
                { label: 'Identity', value: displayName, detail: role },
                { label: 'Email address', value: profileUser?.email || 'Not provided', detail: 'Verified account', link: profileUser?.email ? `mailto:${profileUser.email}` : '' },
                { label: 'Phone number', value: phone, detail: 'Contact detail' },
                { label: 'Location / portfolio', value: location, detail: portfolio ? 'Portfolio link ↗' : 'No portfolio link', link: portfolio }
              ].map((item) => {
                const tileContent = <><span className="check-badge"><Icon name="check" size={14} /></span><span className="verified-tile-copy"><span>{item.label}</span><strong title={item.value}>{item.value}</strong><small>{item.detail}</small></span></>;
                return item.link
                  ? <a className="verified-tile verified-tile--link" href={item.link} target="_blank" rel="noreferrer" key={item.label}>{tileContent}</a>
                  : <div className="verified-tile" key={item.label}>{tileContent}</div>;
              })}
            </div>
            <div className="info-footer"><span>Profile details saved to your APX.ph account.</span>{portfolio ? <a className="tiny-arrow" href={portfolio} target="_blank" rel="noreferrer" aria-label="Open portfolio">↗</a> : <span className="tiny-arrow">↗</span>}</div>
          </article>

          <article className="about-card card-surface">
            <div className="about-card-top">
              <span className="section-kicker">02 / introduction</span>
              <span className="circle-number">02</span>
            </div>
            <h2>About {firstName}</h2>
            <span className="location-pill"><span className="location-pin" /> {location}</span>
            <div className="about-copy">
              {bioParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="about-bottom"><span>Member since {memberSince}</span><span className="line-arrow">→</span></div>
          </article>
        </section>

        <section className="container services-section" id="services" aria-labelledby="services-title">
          <div className="section-topline">
            <div>
                <span className="section-kicker">03 / what {firstName} offers</span>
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
                        <p>{personalize(service.summary)}</p>
                      </div>
                      <span className="service-price">{service.price}</span>
                    </div>
                    <button className="service-toggle" type="button" onClick={() => setOpenService(isOpen ? null : index)} aria-expanded={isOpen}>
                      <span>{isOpen ? 'Close details' : 'View details'}</span>
                      <span className={`toggle-icon ${isOpen ? 'toggle-icon--open' : ''}`}><Icon name={isOpen ? 'close' : 'plus'} size={16} /></span>
                    </button>
                    <div className={`service-details ${isOpen ? 'service-details--open' : ''}`}>
                      <p>{personalize(service.detail)}</p>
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
                <h2 id="reviews-title">{firstName}'s Reviews<span className="title-dot">.</span></h2>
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
                    <p>“{personalize(review.quote)}”</p>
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

      </div>
    </AppFrame>
  );
}

export default App;
