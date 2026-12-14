import { useEffect, useRef, useState } from 'react';
import { AppFrame, Icon, navigate } from './shared.jsx';
import { defaultServices } from './profileData.js';

const starterCompanies = [
  { id: 'northstar', name: 'Northstar Studio', type: 'Design & digital products', location: 'Manila, Philippines', initials: 'NS', tone: 'lilac', note: 'A small product studio helping practical businesses turn ideas into clear digital experiences.' },
  { id: 'common-ground', name: 'Common Ground Partners', type: 'Strategy & consulting', location: 'Singapore', initials: 'CG', tone: 'sage', note: 'Independent advisors for partnerships, growth planning, and thoughtful market entry.' },
  { id: 'field-notes', name: 'Field Notes Co.', type: 'Marketing & communications', location: 'Cebu, Philippines', initials: 'FN', tone: 'butter', note: 'A focused communications team creating useful stories, campaigns, and brand systems.' },
  { id: 'atlas-works', name: 'Atlas Works', type: 'Technology services', location: 'Remote / APAC', initials: 'AW', tone: 'rose', note: 'Builders of dependable tools for distributed teams and growing communities.' }
];

const companyReviews = [
  { name: 'Markus L.', date: 'Aug 2026', score: '4.9', quote: 'A clear, thoughtful partner. The team made a complicated brief feel practical and easy to act on.', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' },
  { name: 'Richard J.', date: 'Jul 2026', score: '4.8', quote: 'Clear communication, useful thinking, and a process that kept our team moving forward.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' },
  { name: 'Nina K.', date: 'Jun 2026', score: '5.0', quote: 'It felt like working with people who could see both the detail and the bigger picture.', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' },
  { name: 'Jules A.', date: 'May 2026', score: '4.9', quote: 'Calm, responsive, and exactly the kind of practical support we needed before launch.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80' },
  { name: 'Sofia M.', date: 'Apr 2026', score: '4.8', quote: 'Thoughtful feedback, no ego, and a beautiful instinct for what to leave out.', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80' }
];

function CompanyMark({ company }) {
  return company.logo
    ? <img className="company-mark company-mark--image" src={company.logo} alt={`${company.name} logo`} />
    : <span className={`company-mark company-mark--${company.tone}`}>{company.initials}</span>;
}

function CompanyCard({ company, followed, onToggle }) {
  return <article className="company-card">
    <button className="company-card-link" type="button" onClick={() => navigate(`/network/companies/${company.id}`)}>
      <div className="company-card-top"><CompanyMark company={company} /><span className="company-card-index">{String(company.id.length).padStart(2, '0')} / COMPANY</span></div>
      <div className="company-card-copy"><h3>{company.name}</h3><span className="company-type">{company.type}</span><span className="company-location"><Icon name="globe" size={14} /> {company.location}</span><p>{company.note}</p></div>
    </button>
    <button className={`company-follow ${followed ? 'is-following' : ''}`} type="button" onClick={() => onToggle(company.id)}>{followed ? <><Icon name="check" size={15} /> Following</> : <><Icon name="plus" size={15} /> Follow</>}</button>
  </article>;
}

function RailControls({ onPrev, onNext, label }) {
  return <div className="rail-controls" aria-label={label}>
    <button className="icon-button icon-button--light" type="button" onClick={onPrev} aria-label="Previous"><Icon name="arrowLeft" size={17} /></button>
    <button className="icon-button icon-button--dark" type="button" onClick={onNext} aria-label="Next"><Icon name="arrowRight" size={17} /></button>
  </div>;
}

export default function CompaniesPage() {
  const [companies, setCompanies] = useState(() => { try { return JSON.parse(window.localStorage.getItem('apx-companies') || 'null') || starterCompanies; } catch { return starterCompanies; } });
  const [following, setFollowing] = useState(() => { try { return JSON.parse(window.localStorage.getItem('apx-following') || '{}'); } catch { return {}; } });
  const [notice, setNotice] = useState(() => window.localStorage.getItem('apx-company-notice') || '');
  const [filter, setFilter] = useState('All');
  const [managedIds] = useState(() => { try { return JSON.parse(window.localStorage.getItem('apx-managed-companies') || '[]'); } catch { return []; } });

  useEffect(() => window.localStorage.setItem('apx-following', JSON.stringify(following)), [following]);
  useEffect(() => window.localStorage.setItem('apx-companies', JSON.stringify(companies)), [companies]);
  useEffect(() => { if (notice) { window.localStorage.removeItem('apx-company-notice'); const timer = window.setTimeout(() => setNotice(''), 4500); return () => window.clearTimeout(timer); } }, [notice]);

  const toggleFollow = (id) => setFollowing((current) => ({ ...current, [id]: !current[id] }));
  const followedCount = companies.filter((company) => following[company.id]).length;
  const visibleCompanies = filter === 'Following' ? companies.filter((company) => following[company.id]) : companies;
  const managedCompanies = companies.filter((company) => managedIds.includes(company.id));

  return <AppFrame current="companies"><div className="site-shell companies-page" id="top"><main className="container companies-main">
    <header className="companies-header"><div><span className="section-kicker">06 / business directory</span><h1>Find <em>businesses</em><span className="title-dot">.</span></h1><p>Discover companies, studios, and partners shaping useful work across the APX.ph network.</p></div><button className="network-invite-button" type="button" onClick={() => navigate('/network/companies/new')}><Icon name="plus" size={16} /> Create a Company</button></header>
    {notice && <div className="network-notice" role="status"><Icon name="checkCircle" size={15} />{notice}</div>}
    <div className="network-layout companies-layout">
      <section className="network-content">
        {filter === 'All' && <section className="managed-pages" aria-labelledby="managed-pages-title">
          <div className="network-section-heading"><div><span className="section-kicker">Your pages</span><h2 id="managed-pages-title">Pages you manage</h2></div><span>{managedCompanies.length ? `${managedCompanies.length} page${managedCompanies.length === 1 ? '' : 's'}` : 'No pages yet'}</span></div>
          {managedCompanies.length ? <div className="managed-pages-grid">{managedCompanies.map((company) => <article className="managed-page-card" key={company.id}><CompanyMark company={company} /><div className="managed-page-copy"><strong>{company.name}</strong><span>{company.type}</span></div><div className="managed-page-actions"><button type="button" onClick={() => navigate(`/network/companies/${company.id}`)}>View page</button><button type="button" onClick={() => navigate(`/network/companies/${company.id}/edit`)}><Icon name="edit" size={14} /> Edit page</button></div></article>)}</div> : <p className="managed-pages-empty">Company pages you create will appear here.</p>}
        </section>}
        <div className="network-tabs" role="tablist">{['All', 'Following'].map((item) => <button key={item} className={filter === item ? 'is-active' : ''} type="button" onClick={() => setFilter(item)}>{item === 'All' ? 'All companies' : 'Following'}<span>{item === 'All' ? companies.length : followedCount}</span></button>)}</div>
        <div className="network-section-heading"><div><span className="section-kicker">APX.ph directory</span><h2>{filter === 'Following' ? 'Companies you follow' : 'Discover Companies'}</h2></div><span>Click a card to view the profile</span></div>
        <div className="companies-grid">{visibleCompanies.length ? visibleCompanies.map((company) => <CompanyCard key={company.id} company={company} followed={Boolean(following[company.id])} onToggle={toggleFollow} />) : <div className="network-empty"><Icon name="briefcase" size={28} /><h2>No companies followed yet.</h2><p>Follow a business from the directory to keep it close.</p></div>}</div>
      </section>
      <aside className="network-aside"><div className="network-aside-card network-aside-card--dark"><span className="section-kicker">Your directory</span><strong>{followedCount}</strong><p>Businesses you follow, kept close for the next useful conversation.</p><button type="button" onClick={() => setFilter('Following')}>View following <Icon name="arrowRight" size={15} /></button></div><div className="network-aside-card"><span className="section-kicker">Directory note</span><h3>Good collaborations start with clarity.</h3><p>Say what your business does, who it serves, and the kind of partner it is looking for.</p></div></aside>
    </div>
  </main></div></AppFrame>;
}

export function CompanyProfilePage({ companyId }) {
  const [company, setCompany] = useState(null);
  const [followed, setFollowed] = useState(false);
  const [openService, setOpenService] = useState(null);
  const [activeReview, setActiveReview] = useState(0);
  const servicesRail = useRef(null);
  const reviewsRail = useRef(null);

  useEffect(() => {
    let companies = [];
    try { companies = JSON.parse(window.localStorage.getItem('apx-companies') || 'null') || starterCompanies; } catch { companies = starterCompanies; }
    const match = companies.find((item) => item.id === companyId);
    setCompany(match || null);
    try { setFollowed(Boolean(JSON.parse(window.localStorage.getItem('apx-following') || '{}')[companyId])); } catch { setFollowed(false); }
  }, [companyId]);

  if (!company) return <AppFrame current="companies"><main className="company-profile-missing"><Icon name="briefcase" size={28} /><h1>Company not found</h1><button className="company-submit" type="button" onClick={() => navigate('/network/companies')}><Icon name="arrowLeft" size={16} /> Back to companies</button></main></AppFrame>;

  const setFollow = () => { const next = !followed; let current = {}; try { current = JSON.parse(window.localStorage.getItem('apx-following') || '{}'); } catch { current = {}; } window.localStorage.setItem('apx-following', JSON.stringify({ ...current, [company.id]: next })); setFollowed(next); };
  const slideServices = (direction) => servicesRail.current?.scrollBy({ left: direction * 340, behavior: 'smooth' });
  const slideReviews = (direction) => { const nextIndex = Math.max(0, Math.min(companyReviews.length - 1, activeReview + direction)); setActiveReview(nextIndex); reviewsRail.current?.scrollBy({ left: direction * 360, behavior: 'smooth' }); };
  const website = company.website || '';
  const email = company.email || '';
  const capabilities = [
    { number: '01', title: company.type, copy: 'Focused work shaped around practical goals, clear decisions, and useful outcomes.' },
    { number: '02', title: 'Partnerships', copy: 'Open to thoughtful conversations with teams and professionals doing meaningful work.' },
    { number: '03', title: 'Ways to work', copy: 'Remote-friendly collaboration with a calm, direct, and dependable process.' }
  ];
  const savedServices = Array.isArray(company.services) ? company.services.filter((service) => service && service.title) : [];
  const companyServices = savedServices.length
    ? savedServices.map((service, index) => ({ ...defaultServices[index % defaultServices.length], ...service, category: service.category || company.type, summary: service.summary || `A focused way to work with ${company.name}.`, detail: service.detail || company.note, deliverables: service.deliverables && service.deliverables.length ? service.deliverables : ['Clear scope and next steps'], rating: service.rating || '5.0' }))
    : defaultServices.map((service, index) => ({ ...service, category: index === 0 ? company.type : service.category, summary: index === 0 ? `A focused way to work with ${company.name}.` : service.summary, detail: index === 0 ? company.note : service.detail }));

  return <AppFrame current="companies"><div className="site-shell company-profile-page" id="top"><main>
    <div className="profile-page-toolbar container"><button className="profile-edit-button" type="button" onClick={() => navigate('/network/companies')}><Icon name="arrowLeft" size={15} /> Back to companies</button><button className="profile-edit-button" type="button" onClick={() => navigate(`/network/companies/${company.id}/edit`)}><Icon name="edit" size={15} /> Edit Company</button></div>
    <section className="container profile-grid" aria-label="Company overview"><article className="profile-photo-card card-surface company-profile-photo"><div className="photo-overlay" /><div className={`company-profile-mark company-mark--${company.tone}`}>{company.logo ? <img src={company.logo} alt={`${company.name} logo`} /> : company.initials}</div><div className="verified-orb" aria-label="Company profile"><Icon name="check" size={15} /></div><div className="member-badge"><span className="eyebrow">Company</span><strong>{company.name}</strong></div><div className="photo-actions"><button className={`profile-connect-button ${followed ? 'is-connected' : ''}`} type="button" onClick={setFollow}><Icon name={followed ? 'check' : 'plus'} size={14} /> {followed ? 'Following' : 'Follow'}</button></div></article><article className="info-card card-surface"><div className="card-heading-row"><div><span className="section-kicker">01 / company</span><h1>{company.name}<br /><em>Information</em></h1></div><span className="micro-label">Directory<br />Profile</span></div><div className="verified-grid">{[{ label: 'Company type', value: company.type, detail: 'Business category' }, { label: 'Location', value: company.location, detail: 'Operating location' }, { label: 'Website', value: website || 'Not provided', detail: website ? 'Open website' : 'No website link', link: website }, { label: 'Contact email', value: email || 'Not provided', detail: email ? 'Email company' : 'No email listed', link: email ? `mailto:${email}` : '' }].map((item) => { const content = <><span className="check-badge"><Icon name="check" size={14} /></span><span className="verified-tile-copy"><span>{item.label}</span><strong title={item.value}>{item.value}</strong><small>{item.detail}</small></span></>; return item.link ? <a className="verified-tile verified-tile--link" href={item.link} target="_blank" rel="noreferrer" key={item.label}>{content}</a> : <div className="verified-tile" key={item.label}>{content}</div>; })}</div><div className="info-footer"><span>Company details from the APX.ph directory.</span><span className="tiny-arrow">↗</span></div></article><article className="about-card card-surface"><div className="about-card-top"><span className="section-kicker">02 / introduction</span><span className="circle-number">02</span></div><h2>About {company.name}</h2><span className="location-pill"><span className="location-pin" /> {company.location}</span><div className="about-copy"><p>{company.note}</p><p>Connect with {company.name} to explore a useful next conversation.</p></div><div className="about-bottom"><span>APX.ph company directory</span><span className="line-arrow">→</span></div></article></section>

    <section className="container services-section company-capabilities" id="services" aria-labelledby="company-services-title"><div className="section-topline"><div><span className="section-kicker">03 / what {company.name} offers</span><h2 id="company-services-title">Services<span className="title-dot">.</span></h2></div><div className="section-actions"><span className="rail-note">Scroll to explore</span><RailControls label="Service navigation" onPrev={() => slideServices(-1)} onNext={() => slideServices(1)} /></div></div><div className="services-rail" ref={servicesRail}>{companyServices.map((service, index) => { const isOpen = openService === index; return <article className={`service-card ${isOpen ? 'service-card--open' : ''}`} key={service.title}><div className="service-media" style={{ backgroundImage: `url(${service.image})` }} role="img" aria-label={`${service.title} placeholder image`}><div className="service-media-shade" /><span className="service-tag">{service.category}</span><span className="service-rating"><Icon name="star" size={12} /> {service.rating}</span><span className="service-index">0{index + 1}</span></div><div className="service-card-body"><div className="service-card-heading"><div><h3>{service.title}</h3><p>{service.summary}</p></div><span className="service-price">{service.price}</span></div><button className="service-toggle" type="button" onClick={() => setOpenService(isOpen ? null : index)} aria-expanded={isOpen}><span>{isOpen ? 'Close details' : 'View details'}</span><span className={`toggle-icon ${isOpen ? 'toggle-icon--open' : ''}`}><Icon name={isOpen ? 'close' : 'plus'} size={16} /></span></button><div className={`service-details ${isOpen ? 'service-details--open' : ''}`}><p>{service.detail}</p><span className="deliverables-label">Includes</span><ul>{service.deliverables.map((item) => <li key={item}><Icon name="check" size={13} />{item}</li>)}</ul><button className="cta-button" type="button" onClick={() => email && (window.location.href = `mailto:${email}`)}>Ask about this service <Icon name="arrowRight" size={15} /></button></div></div></article>; })}<div className="rail-spacer" aria-hidden="true" /></div><div className="section-footnote"><span><span className="footnote-dot" /> Services and details are managed by {company.name}</span><span className="footnote-count">{companyServices.length} services</span></div></section>

    <section className="reviews-section" id="reviews" aria-labelledby="company-reviews-title"><div className="container reviews-inner"><div className="section-topline reviews-heading"><div><span className="section-kicker">04 / community notes</span><h2 id="company-reviews-title">{company.name}'s Reviews<span className="title-dot">.</span></h2><p className="review-subtitle">In total 256 placeholder reviews</p></div><div className="section-actions review-actions"><span className="review-count"><strong>{String(activeReview + 1).padStart(2, '0')}</strong> / 05</span><RailControls label="Review navigation" onPrev={() => slideReviews(-1)} onNext={() => slideReviews(1)} /></div></div><div className="reviews-row"><div className="reviews-rail" ref={reviewsRail}>{companyReviews.map((review) => <article className="review-card" key={review.name}><div className="review-card-top"><div className="reviewer"><img src={review.image} alt={`${review.name} placeholder avatar`} /><div><strong>{review.name}</strong><span>{review.date}</span></div></div><div className="score"><span className="stars">★★★★★</span><strong>{review.score}</strong></div></div><p>“{review.quote}”</p><div className="review-card-bottom"><span>Community review</span><span>↗</span></div></article>)}</div><button className="show-all-button" type="button"><span>Show all</span><Icon name="arrowUp" size={15} /></button></div><div className="reviews-footnote"><span className="footnote-dot" /> Reviews are placeholder content for layout exploration.</div></div></section>

    <section className="container services-section company-capabilities" aria-labelledby="company-capabilities-title"><div className="section-topline"><div><span className="section-kicker">05 / how {company.name} works</span><h2 id="company-capabilities-title">Capabilities<span className="title-dot">.</span></h2></div><span className="rail-note">Company profile</span></div><div className="company-capability-grid">{capabilities.map((item) => <article className="company-capability-card" key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.copy}</p></article>)}</div></section>
  </main></div></AppFrame>;
}

const emptyService = { title: '', category: '', price: '', summary: '', detail: '', deliverables: [] };

const cleanServices = (services) => services
  .map((service) => ({ ...service, title: service.title.trim(), category: service.category.trim(), price: service.price.trim(), summary: service.summary.trim(), detail: service.detail.trim(), deliverables: (service.deliverables || []).map((item) => item.trim()).filter(Boolean) }))
  .filter((service) => service.title);

function ServiceEditor({ services, onChange }) {
  const update = (index, field, value) => onChange(services.map((service, serviceIndex) => serviceIndex === index ? { ...service, [field]: value } : service));
  const add = () => onChange([...services, { ...emptyService }]);
  const remove = (index) => onChange(services.filter((_, serviceIndex) => serviceIndex !== index));
  return <div className="onboarding-wide service-editor"><div className="service-editor-heading"><div><span className="onboarding-upload-label">Services<span>Add the offers you want people to see on your company page.</span></span></div><button className="onboarding-upload-button" type="button" onClick={add}><Icon name="plus" size={14} /> Add service</button></div><div className="service-editor-list">{services.map((service, index) => <fieldset className="service-editor-card" key={`service-${index}`}><div className="service-editor-card-top"><strong>Service {String(index + 1).padStart(2, '0')}</strong>{services.length > 1 && <button type="button" className="service-remove-button" onClick={() => remove(index)}>Remove</button>}</div><div className="service-editor-grid"><label>Service name<input value={service.title} onChange={(event) => update(index, 'title', event.target.value)} placeholder="e.g. Brand strategy" /></label><label>Category<input value={service.category} onChange={(event) => update(index, 'category', event.target.value)} placeholder="Strategy, design, consulting…" /></label><label>Price / rate<input value={service.price} onChange={(event) => update(index, 'price', event.target.value)} placeholder="From $250" /></label><label>Short summary<input value={service.summary} onChange={(event) => update(index, 'summary', event.target.value)} placeholder="What does this service help with?" /></label><label className="service-editor-wide">Details<textarea rows="3" value={service.detail} onChange={(event) => update(index, 'detail', event.target.value)} placeholder="Describe the service and what a client can expect." /></label><label className="service-editor-wide">Deliverables<input value={(service.deliverables || []).join(', ')} onChange={(event) => update(index, 'deliverables', event.target.value.split(','))} placeholder="Working session, notes, next steps" /></label></div></fieldset>)}{services.length === 0 && <p className="service-editor-empty">No services yet. Add one so clients know what you offer.</p>}</div></div>;
}

export function CreateCompanyPage() {
  const [form, setForm] = useState({ name: '', type: '', location: '', website: '', email: '', note: '' });
  const [services, setServices] = useState(() => [{ ...emptyService }]);
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const handleLogoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { setError('Choose a JPG, PNG, or WebP company logo.'); return; }
    if (file.size > 3 * 1024 * 1024) { setError('Company logos must be 3 MB or smaller.'); return; }
    setError('');
    if (logoPreview.startsWith('blob:')) URL.revokeObjectURL(logoPreview);
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
  };
  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.name.trim() || !form.type.trim() || !form.location.trim() || !form.note.trim()) { setError('Complete the company name, category, location, and introduction.'); return; }
    setSaving(true);
    let logo = '';
    if (logoFile) logo = await new Promise((resolve) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.readAsDataURL(logoFile); });
    const id = `${form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}-${Date.now()}`;
    const company = { id, name: form.name.trim(), type: form.type.trim(), location: form.location.trim(), website: form.website.trim(), email: form.email.trim(), initials: form.name.trim().split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(), tone: 'lilac', logo, note: form.note.trim(), services: cleanServices(services) };
    let companies = [];
    try { companies = JSON.parse(window.localStorage.getItem('apx-companies') || 'null') || starterCompanies; } catch { companies = starterCompanies; }
    window.localStorage.setItem('apx-companies', JSON.stringify([company, ...companies]));
    let managed = [];
    try { managed = JSON.parse(window.localStorage.getItem('apx-managed-companies') || '[]'); } catch { managed = []; }
    window.localStorage.setItem('apx-managed-companies', JSON.stringify([company.id, ...managed.filter((item) => item !== company.id)]));
    window.localStorage.setItem('apx-company-notice', 'Company created and added to the directory.');
    setSaving(false);
    navigate('/network/companies');
  };
  return <AppFrame current="companies"><main className="onboarding-page company-create-page"><section className="onboarding-card"><div className="onboarding-heading"><button className="onboarding-back-button" type="button" onClick={() => navigate('/network/companies')}><Icon name="arrowLeft" size={15} /> Back to companies</button><span className="login-index">Company setup</span></div><h1>Make your company<br /><em>easy to find</em><span className="title-dot">.</span></h1><p className="onboarding-intro">Add a few clear details so professionals across APX.ph understand what your business does and where a useful partnership can begin.</p><form className="onboarding-form" onSubmit={submit}><div className="onboarding-image-field"><div className={`onboarding-image-preview company-logo-preview ${logoPreview ? 'has-image' : ''}`}>{logoPreview ? <img src={logoPreview} alt="Company logo preview" /> : <Icon name="briefcase" size={25} />}</div><div><label className="onboarding-upload-label" htmlFor="company-logo">Company logo<span>JPG, PNG, or WebP · max 3 MB</span></label><input id="company-logo" className="onboarding-file-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleLogoChange} /><label className="onboarding-upload-button" htmlFor="company-logo">{logoFile ? 'Change logo' : 'Upload logo'} <Icon name="arrowRight" size={14} /></label></div></div><div className="onboarding-form-grid"><label>Company name<input value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="e.g. Northstar Studio" required /></label><label>Category / type<input value={form.type} onChange={(event) => update('type', event.target.value)} placeholder="Design, consulting, technology…" required /></label><label>Location<input value={form.location} onChange={(event) => update('location', event.target.value)} placeholder="City, country or remote" required /></label><label>Website<input type="url" value={form.website} onChange={(event) => update('website', event.target.value)} placeholder="https://example.com" /></label><label>Contact email<input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="hello@company.com" /></label><label className="onboarding-wide">About the company<textarea rows="5" value={form.note} onChange={(event) => update('note', event.target.value)} placeholder="Describe what your company does and the work it is looking to grow." required /></label><ServiceEditor services={services} onChange={setServices} /></div>{error && <p className="login-error" role="alert">{error}</p>}<div className="onboarding-actions"><span><Icon name="checkCircle" size={15} /> Visible in the APX.ph company directory</span><div className="onboarding-action-buttons"><button className="onboarding-cancel-button" type="button" onClick={() => navigate('/network/companies')}>Cancel</button><button className="login-submit" type="submit" disabled={saving}>{saving ? 'Creating company…' : 'Create company'} <Icon name="arrowRight" size={16} /></button></div></div></form></section></main></AppFrame>;
}

export function EditCompanyPage({ companyId }) {
  const [form, setForm] = useState(null);
  const [logoFile, setLogoFile] = useState(null);
  const [logoPreview, setLogoPreview] = useState('');
  const [services, setServices] = useState([]);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let companies = [];
    try { companies = JSON.parse(window.localStorage.getItem('apx-companies') || 'null') || starterCompanies; } catch { companies = starterCompanies; }
    const company = companies.find((item) => item.id === companyId);
    if (company) { setForm({ name: company.name || '', type: company.type || '', location: company.location || '', website: company.website || '', email: company.email || '', note: company.note || '' }); setLogoPreview(company.logo || ''); setServices(Array.isArray(company.services) ? company.services : []); }
  }, [companyId]);

  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const handleLogoChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { setError('Choose a JPG, PNG, or WebP company logo.'); return; }
    if (file.size > 3 * 1024 * 1024) { setError('Company logos must be 3 MB or smaller.'); return; }
    setError('');
    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));
  };
  const submit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.type.trim() || !form.location.trim() || !form.note.trim()) { setError('Complete the company name, category, location, and introduction.'); return; }
    setSaving(true);
    let logo = logoPreview;
    if (logoFile) logo = await new Promise((resolve) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.readAsDataURL(logoFile); });
    let companies = [];
    try { companies = JSON.parse(window.localStorage.getItem('apx-companies') || 'null') || starterCompanies; } catch { companies = starterCompanies; }
    const existing = companies.find((item) => item.id === companyId);
    if (!existing) { setError('Company not found.'); setSaving(false); return; }
    const updated = { ...existing, name: form.name.trim(), type: form.type.trim(), location: form.location.trim(), website: form.website.trim(), email: form.email.trim(), note: form.note.trim(), initials: form.name.trim().split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(), logo, services: cleanServices(services) };
    window.localStorage.setItem('apx-companies', JSON.stringify(companies.map((item) => item.id === companyId ? updated : item)));
    window.localStorage.setItem('apx-company-notice', 'Company profile updated.');
    setSaving(false);
    navigate(`/network/companies/${companyId}`);
  };

  if (!form) return <AppFrame current="companies"><div className="auth-loading">Loading company profile…</div></AppFrame>;
  return <AppFrame current="companies"><main className="onboarding-page company-create-page"><section className="onboarding-card"><div className="onboarding-heading"><button className="onboarding-back-button" type="button" onClick={() => navigate(`/network/companies/${companyId}`)}><Icon name="arrowLeft" size={15} /> Back to company</button><span className="login-index">Company profile</span></div><h1>Keep your company<br /><em>up to date</em><span className="title-dot">.</span></h1><p className="onboarding-intro">Update the details professionals see when they discover your company on APX.ph.</p><form className="onboarding-form" onSubmit={submit}><div className="onboarding-image-field"><div className={`onboarding-image-preview company-logo-preview ${logoPreview ? 'has-image' : ''}`}>{logoPreview ? <img src={logoPreview} alt="Company logo preview" /> : <Icon name="briefcase" size={25} />}</div><div><label className="onboarding-upload-label" htmlFor="edit-company-logo">Company logo<span>JPG, PNG, or WebP · max 3 MB</span></label><input id="edit-company-logo" className="onboarding-file-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleLogoChange} /><label className="onboarding-upload-button" htmlFor="edit-company-logo">{logoFile ? 'Change logo' : 'Replace logo'} <Icon name="arrowRight" size={14} /></label></div></div><div className="onboarding-form-grid"><label>Company name<input value={form.name} onChange={(event) => update('name', event.target.value)} required /></label><label>Category / type<input value={form.type} onChange={(event) => update('type', event.target.value)} required /></label><label>Location<input value={form.location} onChange={(event) => update('location', event.target.value)} required /></label><label>Website<input type="url" value={form.website} onChange={(event) => update('website', event.target.value)} /></label><label>Contact email<input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} /></label><label className="onboarding-wide">About the company<textarea rows="5" value={form.note} onChange={(event) => update('note', event.target.value)} required /></label><ServiceEditor services={services} onChange={setServices} /></div>{error && <p className="login-error" role="alert">{error}</p>}<div className="onboarding-actions"><span><Icon name="checkCircle" size={15} /> Changes save to your APX.ph company profile</span><div className="onboarding-action-buttons"><button className="onboarding-cancel-button" type="button" onClick={() => navigate(`/network/companies/${companyId}`)}>Cancel</button><button className="login-submit" type="submit" disabled={saving}>{saving ? 'Saving changes…' : 'Save company profile'} <Icon name="arrowRight" size={16} /></button></div></div></form></section></main></AppFrame>;
}
