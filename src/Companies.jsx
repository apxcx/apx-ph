import { useEffect, useState } from 'react';
import { AppFrame, Icon } from './shared.jsx';

const starterCompanies = [
  { id: 'northstar', name: 'Northstar Studio', type: 'Design & digital products', location: 'Manila, Philippines', initials: 'NS', tone: 'lilac', note: 'A small product studio helping practical businesses turn ideas into clear digital experiences.' },
  { id: 'common-ground', name: 'Common Ground Partners', type: 'Strategy & consulting', location: 'Singapore', initials: 'CG', tone: 'sage', note: 'Independent advisors for partnerships, growth planning, and thoughtful market entry.' },
  { id: 'field-notes', name: 'Field Notes Co.', type: 'Marketing & communications', location: 'Cebu, Philippines', initials: 'FN', tone: 'butter', note: 'A focused communications team creating useful stories, campaigns, and brand systems.' },
  { id: 'atlas-works', name: 'Atlas Works', type: 'Technology services', location: 'Remote / APAC', initials: 'AW', tone: 'rose', note: 'Builders of dependable tools for distributed teams and growing communities.' }
];

function CompanyMark({ company }) {
  return <span className={`company-mark company-mark--${company.tone}`}>{company.initials}</span>;
}

function CompanyCard({ company, followed, onToggle }) {
  return <article className="company-card">
    <div className="company-card-top"><CompanyMark company={company} /><span className="company-card-index">{String(company.id.length).padStart(2, '0')} / COMPANY</span></div>
    <div className="company-card-copy"><h3>{company.name}</h3><span className="company-type">{company.type}</span><span className="company-location"><Icon name="globe" size={14} /> {company.location}</span><p>{company.note}</p></div>
    <button className={`company-follow ${followed ? 'is-following' : ''}`} type="button" onClick={() => onToggle(company.id)}>{followed ? <><Icon name="check" size={15} /> Following</> : <><Icon name="plus" size={15} /> Follow</>}</button>
  </article>;
}

export default function CompaniesPage() {
  const [companies, setCompanies] = useState(() => { try { return JSON.parse(window.localStorage.getItem('apx-companies') || 'null') || starterCompanies; } catch { return starterCompanies; } });
  const [following, setFollowing] = useState(() => { try { return JSON.parse(window.localStorage.getItem('apx-following') || '{}'); } catch { return {}; } });
  const [showCreate, setShowCreate] = useState(false);
  const [notice, setNotice] = useState('');
  const [form, setForm] = useState({ name: '', type: '', location: '', note: '' });

  useEffect(() => window.localStorage.setItem('apx-following', JSON.stringify(following)), [following]);
  useEffect(() => window.localStorage.setItem('apx-companies', JSON.stringify(companies)), [companies]);

  const toggleFollow = (id) => setFollowing((current) => ({ ...current, [id]: !current[id] }));
  const createCompany = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.type.trim()) return;
    const id = `${form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}-${Date.now()}`;
    setCompanies((current) => [{ id, name: form.name.trim(), type: form.type.trim(), location: form.location.trim() || 'Location not provided', initials: form.name.trim().split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(), tone: 'lilac', note: form.note.trim() || 'A new company in the APX.ph business network.' }, ...current]);
    setForm({ name: '', type: '', location: '', note: '' });
    setShowCreate(false);
    setNotice('Company created and added to the directory.');
  };

  return <AppFrame current="companies"><div className="site-shell companies-page" id="top"><main className="container companies-main">
    <header className="companies-header"><div><span className="section-kicker">06 / business directory</span><h1>Find <em>businesses</em><span className="title-dot">.</span></h1><p>Discover companies, studios, and partners shaping useful work across the APX.ph network.</p></div><button className="network-invite-button" type="button" onClick={() => setShowCreate(true)}><Icon name="plus" size={16} /> Create a Company</button></header>
    {notice && <div className="network-notice" role="status"><Icon name="checkCircle" size={15} />{notice}</div>}
    <section className="companies-directory"><div className="network-section-heading"><div><span className="section-kicker">APX.ph directory</span><h2>Companies worth knowing</h2></div><span>{companies.length} businesses</span></div><div className="companies-grid">{companies.map((company) => <CompanyCard key={company.id} company={company} followed={Boolean(following[company.id])} onToggle={toggleFollow} />)}</div></section>
  </main></div>{showCreate && <div className="company-modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setShowCreate(false)}><form className="company-modal" onSubmit={createCompany}><div className="company-modal-heading"><div><span className="section-kicker">New directory listing</span><h2>Create a Company</h2></div><button type="button" className="company-modal-close" aria-label="Close" onClick={() => setShowCreate(false)}><Icon name="close" size={20} /></button></div><label>Company name<input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required placeholder="e.g. Northstar Studio" /></label><label>Category / type<input value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })} required placeholder="e.g. Design & digital products" /></label><label>Location<input value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} placeholder="City or remote" /></label><label>Short description<textarea value={form.note} onChange={(event) => setForm({ ...form, note: event.target.value })} placeholder="What does this company do?" rows="3" /></label><button className="company-submit" type="submit">Create company <Icon name="arrowRight" size={16} /></button></form></div>}</AppFrame>;
}
