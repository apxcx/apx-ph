import { useRef, useState } from 'react';
import { AppFrame, Icon, navigate } from './shared.jsx';
import { storedSuppliers, supplierSeed } from './Suppliers.jsx';
import { opportunitySeed } from './Opportunities.jsx';
import { supabase } from './supabase.js';

function storedOpportunitiesLocal() {
  try {
    const value = JSON.parse(window.localStorage.getItem('apx-user-opportunities') || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}
const cityOf = (supplier) => String(supplier.location || '').split(',')[0].trim();

const fallbackProfileImage = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=85';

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
  const [activeReview, setActiveReview] = useState(0);
  const [connected, setConnected] = useState(false);
  const metadata = profileUser?.user_metadata || {};
  const displayName = metadata.display_name || profileUser?.email?.split('@')[0] || 'Member';
  const firstName = displayName.trim().split(/\s+/)[0] || 'Member';
  const role = metadata.role || 'Member';
  const phone = metadata.phone || 'Not provided';
  const location = metadata.location || 'Location not provided';
  const portfolio = metadata.portfolio || '';
  const bioParagraphs = (metadata.bio || 'A member of the APX.ph B2B platform.').split(/\n+/).map((paragraph) => paragraph.trim()).filter(Boolean);
  const memberSince = profileUser?.created_at ? new Date(profileUser.created_at).getFullYear() : new Date().getFullYear();
  const updatedDate = profileUser?.updated_at ? new Date(profileUser.updated_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recently';
  const profileImage = metadata.avatar_url || fallbackProfileImage;
  const isOwnProfile = !profileUser?.id || profileUser.id === user?.id;
  const personalize = (text) => text.replaceAll('Karen', firstName);
  const profileId = profileUser?.id;
  const memberOpportunities = [...storedOpportunitiesLocal(), ...opportunitySeed];
  const memberSupplies = [...storedSuppliers(), ...supplierSeed];
  const myOpportunities = profileId ? memberOpportunities.filter((post) => post.ownerId === profileId) : [];
  const mySupplies = profileId ? memberSupplies.filter((supplier) => supplier.ownerId === profileId) : [];
  const reviewsRail = useRef(null);
  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    navigate('/login');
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
        <div className="profile-page-toolbar container">{isOwnProfile && <div className="profile-toolbar-actions"><button className="profile-edit-button" type="button" onClick={() => navigate('/profile/edit')}><Icon name="edit" size={15} /> Edit Profile</button><button className="profile-utility-button" type="button" onClick={() => navigate('/notifications')}><Icon name="bell" size={15} /> Notifications</button><button className="profile-utility-button" type="button" onClick={() => navigate('/help')}><Icon name="help" size={15} /> Help</button><button className="profile-utility-button profile-utility-button--logout" type="button" onClick={handleLogout}><Icon name="login" size={15} /> Logout</button></div>}</div>
        <section className="container profile-grid" id="profile" aria-label="Member overview">
          <article className="profile-photo-card card-surface">
            <div className="photo-overlay" />
            <img src={profileImage} alt={`${displayName} profile portrait`} />
            <span className="verified-badge" aria-label="Verified member"><Icon name="check" size={13} /> Verified</span>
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

        <section className="container profile-listings" id="supplies" aria-labelledby="supplies-title">
          <div className="section-topline">
            <div>
              <span className="section-kicker">03 / supplies</span>
              <h2 id="supplies-title">{isOwnProfile ? 'My supplies' : `${firstName}'s supplies`}<span className="title-dot">.</span></h2>
            </div>
            {isOwnProfile && <button className="profile-list-action" type="button" onClick={() => navigate('/suppliers/new')}><Icon name="plus" size={14} /> Add new supply</button>}
          </div>
          {mySupplies.length === 0 ? (
            <div className="profile-list-empty"><span>✦</span><p>{isOwnProfile ? 'List an item for sale to show it here and in the suppliers directory.' : `${firstName} has not listed any supplies yet.`}</p>{isOwnProfile && <button type="button" onClick={() => navigate('/suppliers/new')}>Add new supply</button>}</div>
          ) : (
            <div className="profile-feed-list">
              {mySupplies.map((supplier) => {
                const item = supplier.items?.[0];
                return <button className="profile-feed-row" type="button" key={supplier.id} onClick={() => navigate(`/suppliers?open=${supplier.id}`)}><span className="profile-feed-main"><strong>{supplier.name}</strong><small>{item ? `${item.name}${item.price ? ` · ${item.price}` : ''}` : supplier.category}</small></span><span className="profile-feed-cell">{supplier.category}</span><span className="profile-feed-cell">{cityOf(supplier)}</span><span className="profile-feed-view">View ↗</span></button>;
              })}
            </div>
          )}
        </section>

        <section className="container profile-listings profile-listings--alt" id="opportunities" aria-labelledby="opportunities-title">
          <div className="section-topline">
            <div>
              <span className="section-kicker">04 / opportunities</span>
              <h2 id="opportunities-title">{isOwnProfile ? 'My opportunities' : `${firstName}'s opportunities`}<span className="title-dot">.</span></h2>
            </div>
            {isOwnProfile && <button className="profile-list-action" type="button" onClick={() => navigate('/opportunities/new')}><Icon name="plus" size={14} /> Add new opportunity</button>}
          </div>
          {myOpportunities.length === 0 ? (
            <div className="profile-list-empty"><span>✦</span><p>{isOwnProfile ? 'Post a quote request to show it here and on the opportunities feed.' : `${firstName} has not posted any quote requests yet.`}</p>{isOwnProfile && <button type="button" onClick={() => navigate('/opportunities/new')}>Add new opportunity</button>}</div>
          ) : (
            <div className="profile-feed-list">
              {myOpportunities.map((post) => <button className="profile-feed-row" type="button" key={post.id} onClick={() => navigate(`/opportunities/${post.id}`)}><span className="profile-feed-main"><strong>{post.title}</strong><small>{post.posted || 'Just now'}</small></span><span className="profile-feed-cell">{post.category}</span><span className="profile-feed-cell">{post.budget}</span><span className="profile-feed-view">View ↗</span></button>)}
            </div>
          )}
        </section>

        <section className="reviews-section" id="reviews" aria-labelledby="reviews-title">
          <div className="container reviews-inner">
            <div className="section-topline reviews-heading">
              <div>
                <span className="section-kicker">05 / community notes</span>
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
