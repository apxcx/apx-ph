import { useEffect, useState } from 'react';
import { AppFrame, Icon, navigate } from './shared.jsx';

const starterCompanies = [
  { id: 'northstar', name: 'Northstar Studio', type: 'Design & digital products', location: 'Manila, Philippines', initials: 'NS', tone: 'lilac', note: 'A small product studio helping practical businesses turn ideas into clear digital experiences.' },
  { id: 'common-ground', name: 'Common Ground Partners', type: 'Strategy & consulting', location: 'Singapore', initials: 'CG', tone: 'sage', note: 'Independent advisors for partnerships, growth planning, and thoughtful market entry.' },
  { id: 'field-notes', name: 'Field Notes Co.', type: 'Marketing & communications', location: 'Cebu, Philippines', initials: 'FN', tone: 'butter', note: 'A focused communications team creating useful stories, campaigns, and brand systems.' },
  { id: 'atlas-works', name: 'Atlas Works', type: 'Technology services', location: 'Remote / APAC', initials: 'AW', tone: 'rose', note: 'Builders of dependable tools for distributed teams and growing communities.' }
];

function CompanyMark({ company }) {
  return company.logo ? <img className="company-mark company-mark--image" src={company.logo} alt={`${company.name} logo`} /> : <span className={`company-mark company-mark--${company.tone}`}>{company.initials}</span>;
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
  const [notice, setNotice] = useState(() => window.localStorage.getItem('apx-company-notice') || '');

  useEffect(() => window.localStorage.setItem('apx-following', JSON.stringify(following)), [following]);
  useEffect(() => window.localStorage.setItem('apx-companies', JSON.stringify(companies)), [companies]);
  useEffect(() => { if (notice) { window.localStorage.removeItem('apx-company-notice'); const timer = window.setTimeout(() => setNotice(''), 4500); return () => window.clearTimeout(timer); } }, [notice]);

  const toggleFollow = (id) => setFollowing((current) => ({ ...current, [id]: !current[id] }));

  return <AppFrame current="companies"><div className="site-shell companies-page" id="top"><main className="container companies-main">
    <header className="companies-header"><div><span className="section-kicker">06 / business directory</span><h1>Find <em>businesses</em><span className="title-dot">.</span></h1><p>Discover companies, studios, and partners shaping useful work across the APX.ph network.</p></div><button className="network-invite-button" type="button" onClick={() => navigate('/network/companies/new')}><Icon name="plus" size={16} /> Create a Company</button></header>
    {notice && <div className="network-notice" role="status"><Icon name="checkCircle" size={15} />{notice}</div>}
    <section className="companies-directory"><div className="network-section-heading"><div><span className="section-kicker">APX.ph directory</span><h2>Companies worth knowing</h2></div><span>{companies.length} businesses</span></div><div className="companies-grid">{companies.map((company) => <CompanyCard key={company.id} company={company} followed={Boolean(following[company.id])} onToggle={toggleFollow} />)}</div></section>
  </main></div></AppFrame>;
}

export function CreateCompanyPage() {
  const [form, setForm] = useState({ name: '', type: '', location: '', website: '', email: '', note: '' });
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
    const company = { id, name: form.name.trim(), type: form.type.trim(), location: form.location.trim(), website: form.website.trim(), email: form.email.trim(), initials: form.name.trim().split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(), tone: 'lilac', logo, note: form.note.trim() };
    let companies = [];
    try { companies = JSON.parse(window.localStorage.getItem('apx-companies') || 'null') || starterCompanies; } catch { companies = starterCompanies; }
    window.localStorage.setItem('apx-companies', JSON.stringify([company, ...companies]));
    window.localStorage.setItem('apx-company-notice', 'Company created and added to the directory.');
    setSaving(false);
    navigate('/network/companies');
  };
  return <AppFrame current="companies"><main className="onboarding-page company-create-page"><section className="onboarding-card"><div className="onboarding-heading"><button className="onboarding-back-button" type="button" onClick={() => navigate('/network/companies')}><Icon name="arrowLeft" size={15} /> Back to companies</button><span className="login-index">Company setup</span></div><h1>Make your company<br /><em>easy to find</em><span className="title-dot">.</span></h1><p className="onboarding-intro">Add a few clear details so professionals across APX.ph understand what your business does and where a useful partnership can begin.</p><form className="onboarding-form" onSubmit={submit}><div className="onboarding-image-field"><div className={`onboarding-image-preview company-logo-preview ${logoPreview ? 'has-image' : ''}`}>{logoPreview ? <img src={logoPreview} alt="Company logo preview" /> : <Icon name="briefcase" size={25} />}</div><div><label className="onboarding-upload-label" htmlFor="company-logo">Company logo<span>JPG, PNG, or WebP · max 3 MB</span></label><input id="company-logo" className="onboarding-file-input" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleLogoChange} /><label className="onboarding-upload-button" htmlFor="company-logo">{logoFile ? 'Change logo' : 'Upload logo'} <Icon name="arrowRight" size={14} /></label></div></div><div className="onboarding-form-grid"><label>Company name<input value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="e.g. Northstar Studio" required /></label><label>Category / type<input value={form.type} onChange={(event) => update('type', event.target.value)} placeholder="Design, consulting, technology…" required /></label><label>Location<input value={form.location} onChange={(event) => update('location', event.target.value)} placeholder="City, country or remote" required /></label><label>Website<input type="url" value={form.website} onChange={(event) => update('website', event.target.value)} placeholder="https://example.com" /></label><label>Contact email<input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="hello@company.com" /></label><label className="onboarding-wide">About the company<textarea rows="5" value={form.note} onChange={(event) => update('note', event.target.value)} placeholder="Describe what your company does and the work it is looking to grow." required /></label></div>{error && <p className="login-error" role="alert">{error}</p>}<div className="onboarding-actions"><span><Icon name="checkCircle" size={15} /> Visible in the APX.ph company directory</span><div className="onboarding-action-buttons"><button className="onboarding-cancel-button" type="button" onClick={() => navigate('/network/companies')}>Cancel</button><button className="login-submit" type="submit" disabled={saving}>{saving ? 'Creating company…' : 'Create company'} <Icon name="arrowRight" size={16} /></button></div></div></form></section></main></AppFrame>;
}
