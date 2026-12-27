import { useMemo, useState } from 'react';
import { AppFrame, Icon, navigate } from './shared.jsx';

const supplierCategories = ['All categories', 'Medical Supplies', 'Medical Equipment', 'Healthcare Services', 'Laboratory Supplies', 'Hospitality', 'Food & Beverage'];

export const supplierSeed = [
  {
    id: 'sup-01',
    name: 'MediCore Supply Solutions',
    category: 'Medical Supplies',
    location: 'Quezon City, Philippines',
    specialties: ['PPE', 'Surgical consumables', 'Sterile packs'],
    leadTime: '5–7 days',
    minimumOrder: '₱50,000',
    verified: true,
    contact: { person: 'Liza Fontanilla', email: 'quotes@medicore.ph', phone: '+63 917 555 0101' },
    about: 'MediCore Supply Solutions supplies hospitals and clinics across Metro Manila with certified personal protective equipment, surgical consumables, and sterile procedure packs. Every order ships with lot numbers and certificates of analysis.',
    capabilities: ['DOE-accredited supplier', 'Sterile packaging', 'Nationwide freight', 'VAT invoicing'],
    clients: '48 hospitals and clinics',
    since: 2012
  },
  {
    id: 'sup-02',
    name: 'Lifeline Medical Devices',
    category: 'Medical Equipment',
    location: 'Makati City, Philippines',
    specialties: ['Diagnostics', 'Ultrasound', 'Patient monitors'],
    leadTime: '4–6 weeks',
    minimumOrder: 'On request',
    verified: true,
    contact: { person: 'Rafael Cruz', email: 'sales@lifelinemdevices.ph', phone: '+63 918 555 0102' },
    about: 'Lifeline Medical Devices distributes imaging and monitoring equipment from ISO-certified manufacturers. The team handles importation, installation, user training, and warranty service for public and private healthcare providers.',
    capabilities: ['Installation and training', '2-year warranty', 'Service coverage nationwide', 'Trade-in program'],
    clients: '120+ healthcare facilities',
    since: 2009
  },
  {
    id: 'sup-03',
    name: 'PrimeCare Biomedical Services',
    category: 'Healthcare Services',
    location: 'Cebu City, Philippines',
    specialties: ['Preventive maintenance', 'Calibration', 'Repair'],
    leadTime: 'On-site within 72 hours',
    minimumOrder: 'Annual contract',
    verified: true,
    contact: { person: 'Engr. Noel Batac', email: 'service@primecarebio.ph', phone: '+63 932 555 0103' },
    about: 'PrimeCare Biomedical Services keeps clinical equipment running with scheduled preventive maintenance, calibration, and emergency repairs. Certified biomedical engineers serve hospitals and diagnostic centers in the Visayas and Mindanao.',
    capabilities: ['DOLE-registered engineers', '24/7 emergency response', 'Asset tagging', 'Digital service reports'],
    clients: '35 hospitals',
    since: 2015
  },
  {
    id: 'sup-04',
    name: 'LabEssentials Trading',
    category: 'Laboratory Supplies',
    location: 'Davao City, Philippines',
    specialties: ['Sample collection', 'Consumables', 'Cold-chain'],
    leadTime: '3–5 days',
    minimumOrder: '₱25,000',
    verified: false,
    contact: { person: 'Maricel Ong', email: 'orders@labessentials.ph', phone: '+63 927 555 0104' },
    about: 'LabEssentials Trading supplies vacutainer tubes, pipette tips, specimen containers, and laboratory consumables to diagnostic laboratories. Cold-chain delivery is available for temperature-sensitive items.',
    capabilities: ['Lot traceability', 'Cold-chain delivery', 'Scheduled replenishment', 'FDA-licensed'],
    clients: '60 laboratories',
    since: 2018
  },
  {
    id: 'sup-05',
    name: 'SterileLine PH',
    category: 'Medical Supplies',
    location: 'Pasig City, Philippines',
    specialties: ['Gloves', 'Masks', 'Drapes'],
    leadTime: '3 days',
    minimumOrder: '₱20,000',
    verified: true,
    contact: { person: 'Jerome Tan', email: 'hello@sterileline.ph', phone: '+63 917 555 0105' },
    about: 'SterileLine PH manufactures and distributes examination gloves, surgical masks, and sterile drapes for hospitals and dental clinics. Bulk pricing is available for recurring supply agreements.',
    capabilities: ['Own manufacturing', 'Bulk pricing', 'Recurring supply agreements', 'Certificate of analysis'],
    clients: '200+ clinics',
    since: 2014
  },
  {
    id: 'sup-06',
    name: 'VitalSign Diagnostics Equipment',
    category: 'Medical Equipment',
    location: 'Pasay City, Philippines',
    specialties: ['ECG machines', 'Infusion pumps', 'Vital signs monitors'],
    leadTime: '3–5 weeks',
    minimumOrder: 'On request',
    verified: false,
    contact: { person: 'Grace Villamor', email: 'info@vitalsign-de.ph', phone: '+63 915 555 0106' },
    about: 'VitalSign Diagnostics Equipment provides clinical monitoring and infusion equipment for hospitals, birthing homes, and clinics. Flexible financing is offered for capital equipment purchases.',
    capabilities: ['Leasing options', 'Warranty service', 'Nationwide delivery', 'User training'],
    clients: '80 facilities',
    since: 2017
  },
  {
    id: 'sup-07',
    name: 'HygieneFirst Cleaning Services',
    category: 'Healthcare Services',
    location: 'Manila, Philippines',
    specialties: ['Sanitizing', 'Disinfection', 'Waste handling'],
    leadTime: 'On-site within 48 hours',
    minimumOrder: 'Monthly contract',
    verified: true,
    contact: { person: 'Anna Del Rosario', email: 'operations@hygienefirst.ph', phone: '+63 920 555 0107' },
    about: 'HygieneFirst Cleaning Services provides hospital-grade disinfection, sanitizing, and medical waste handling for healthcare, hospitality, and food businesses. All staff are trained on standard infection-control protocols.',
    capabilities: ['EPA-registered disinfectants', 'Trained crews', 'Waste manifest records', 'Scheduled contracts'],
    clients: '150+ sites',
    since: 2016
  },
  {
    id: 'sup-08',
    name: 'Linengrove Hospitality Supply',
    category: 'Hospitality',
    location: 'Pasay City, Philippines',
    specialties: ['Hotel linen', 'Towels', 'Duvets'],
    leadTime: '3–4 weeks',
    minimumOrder: '₱100,000',
    verified: true,
    contact: { person: 'Bea Alvarez', email: 'orders@linengrove.ph', phone: '+63 917 555 0108' },
    about: 'Linengrove Hospitality Supply produces hotel-grade bed linen, towels, and duvet covers for hotels, resorts, and serviced apartments. Products are tested for laundering durability and color fastness.',
    capabilities: ['Custom sizes and colors', 'Sample swatches', 'Laundry testing data', 'Replacement policy'],
    clients: '90 hotels and resorts',
    since: 2011
  },
  {
    id: 'sup-09',
    name: 'Summit Amenities and Chemicals',
    category: 'Hospitality',
    location: 'Manila, Philippines',
    specialties: ['Guest amenities', 'Eco cleaning chemicals', 'Toiletries'],
    leadTime: '7 days',
    minimumOrder: '₱30,000',
    verified: false,
    contact: { person: 'Ken Lim', email: 'sales@summitamenities.ph', phone: '+63 918 555 0109' },
    about: 'Summit Amenities and Chemicals supplies guest toiletries, slippers, hangers, and eco-certified cleaning chemicals to hotels and serviced residences. Private-label packaging is available for branded amenity programs.',
    capabilities: ['Private-label packaging', 'Eco-certified products', 'Safety data sheets', 'Monthly replenishment'],
    clients: '120 properties',
    since: 2019
  },
  {
    id: 'sup-10',
    name: 'BanquetWorks Event Supply',
    category: 'Hospitality',
    location: 'Tagbilaran City, Philippines',
    specialties: ['Banquet furniture', 'Chafing dishes', 'Event staging'],
    leadTime: '2–4 weeks',
    minimumOrder: '₱80,000',
    verified: true,
    contact: { person: 'Renz Fuentes', email: 'events@banquetworks.ph', phone: '+63 933 555 0110' },
    about: 'BanquetWorks Event Supply provides banquet tables, event chairs, chafing dishes, stages, and mobile bar units to resorts, convention centers, and caterers. Delivery and assembly are available across Visayas.',
    capabilities: ['Commercial-grade products', 'Delivery and assembly', 'Rental options', 'Warranty coverage'],
    clients: '70 event venues',
    since: 2013
  },
  {
    id: 'sup-11',
    name: 'IronPlate Kitchen Equipment',
    category: 'Food & Beverage',
    location: 'Quezon City, Philippines',
    specialties: ['Ranges', 'Walk-in chillers', 'Dishwashing machines'],
    leadTime: '6–8 weeks',
    minimumOrder: '₱200,000',
    verified: true,
    contact: { person: 'Chef Marco Salazar', email: 'kitchens@ironplate.ph', phone: '+63 917 555 0111' },
    about: 'IronPlate Kitchen Equipment designs and supplies commercial kitchens for restaurants, hotels, and commissaries. The team handles layout planning, installation, commissioning, and maintenance contracts.',
    capabilities: ['Kitchen layout planning', 'Installation and commissioning', '1-year warranty', 'Service contracts'],
    clients: '300+ restaurants',
    since: 2008
  },
  {
    id: 'sup-12',
    name: 'Highland Roasters Supply Co.',
    category: 'Food & Beverage',
    location: 'Makati City, Philippines',
    specialties: ['Coffee beans', 'Dairy', 'Syrups'],
    leadTime: '2–3 days',
    minimumOrder: '₱15,000',
    verified: true,
    contact: { person: 'Mika Santos', email: 'orders@highlandroasters.ph', phone: '+63 915 555 0112' },
    about: 'Highland Roasters Supply Co. sources single-origin Philippine coffee beans and supplies cafés with dairy, oat milk, and syrups. Weekly chilled deliveries are available in Metro Manila and nearby provinces.',
    capabilities: ['Philippine single-origin beans', 'Weekly chilled delivery', 'Food safety certified', 'Barista training'],
    clients: '180 cafés',
    since: 2017
  },
  {
    id: 'sup-13',
    name: 'FarmDirect Catering Grocers',
    category: 'Food & Beverage',
    location: 'Batangas City, Philippines',
    specialties: ['Dry goods', 'Canned items', 'Compostable packaging'],
    leadTime: '5–7 days',
    minimumOrder: '₱40,000',
    verified: false,
    contact: { person: 'Rico Mendoza Jr.', email: 'trade@farmdirectgrocery.ph', phone: '+63 929 555 0113' },
    about: 'FarmDirect Catering Grocers supplies rice, cooking oil, canned goods, condiments, and compostable meal packaging to caterers, canteens, and event kitchens in Southern Luzon. Bulk pricing is available for quarterly contracts.',
    capabilities: ['FDA-registered products', 'Bulk pricing', 'Delivery to commissaries', 'Quarterly contracts'],
    clients: '95 caterers',
    since: 2020
  }
];

const supplierFilters = { q: '', category: 'All categories', location: 'all', verifiedOnly: false };

const cityOf = (supplier) => String(supplier.location || '').split(',')[0].trim();

function filterSuppliers(suppliers, filters) {
  const query = filters.q.trim().toLowerCase();
  return suppliers.filter((supplier) => {
    if (filters.category !== 'All categories' && supplier.category !== filters.category) return false;
    if (filters.location !== 'all' && cityOf(supplier) !== filters.location) return false;
    if (filters.verifiedOnly && !supplier.verified) return false;
    if (query) {
      const haystack = [supplier.name, supplier.category, supplier.location, supplier.about, supplier.contact?.person, ...(supplier.specialties || [])].join(' ').toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

function SupplierFilterPanel({ suppliers, filters, setFilters, onClear, open, onToggle }) {
  const locations = useMemo(() => {
    const map = new Map();
    suppliers.forEach((supplier) => { const city = cityOf(supplier); map.set(city, (map.get(city) || 0) + 1); });
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [suppliers]);
  const countFor = (category) => suppliers.filter((supplier) => category === 'All categories' || supplier.category === category).length;

  return (
    <section className={`list-filters ${open ? 'is-open' : ''}`} aria-label="Search and filter suppliers">
      <div className="list-filters-head">
        <strong>Search &amp; filter</strong>
        <div className="list-filters-head-actions">
          <button type="button" className="list-filters-clear" onClick={onClear}>Reset</button>
          <button type="button" className="list-filters-toggle" aria-expanded={open} onClick={onToggle}>{open ? 'Hide filters' : 'Show filters'}</button>
        </div>
      </div>
      <div className="list-filters-body">
        <div className="list-filter-block">
          <label className="list-filter-label" htmlFor="sup-search">Search</label>
          <div className="list-filter-search">
            <Icon name="search" size={15} />
            <input id="sup-search" type="search" value={filters.q} placeholder="Supplier, product, or city…" onChange={(event) => setFilters((current) => ({ ...current, q: event.target.value }))} />
          </div>
        </div>
        <div className="list-filter-block">
          <label className="list-filter-label" htmlFor="sup-category">Industry</label>
          <select id="sup-category" className="list-filter-select" value={filters.category} onChange={(event) => setFilters((current) => ({ ...current, category: event.target.value }))}>
            {supplierCategories.map((category) => <option key={category} value={category}>{category} ({countFor(category)})</option>)}
          </select>
        </div>
        <div className="list-filter-block">
          <label className="list-filter-label" htmlFor="sup-location">Location</label>
          <select id="sup-location" className="list-filter-select" value={filters.location} onChange={(event) => setFilters((current) => ({ ...current, location: event.target.value }))}>
            <option value="all">All locations</option>
            {locations.map(([city, count]) => <option key={city} value={city}>{city} ({count})</option>)}
          </select>
        </div>
        <div className="list-filter-block">
          <label className="list-filter-option">
            <input type="checkbox" checked={filters.verifiedOnly} onChange={() => setFilters((current) => ({ ...current, verifiedOnly: !current.verifiedOnly }))} />
            <span>Verified suppliers only</span>
          </label>
        </div>
      </div>
    </section>
  );
}

function SupplierRow({ supplier, onOpen }) {
  return (
    <article className="supplier-row" role="link" tabIndex={0} onClick={onOpen} onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onOpen(); } }}>
      <div className="supplier-name-cell">
        <h2>{supplier.name}</h2>
        {supplier.verified && <span className="supplier-verified" title="Verified supplier"><Icon name="check" size={11} /> <span className="supplier-verified-text">Verified</span></span>}
      </div>
      <span className="supplier-category-cell">{supplier.category}</span>
      <span className="supplier-location-cell"><span className="supplier-mobile-label">Location: </span>{cityOf(supplier)}</span>
      <span className="supplier-lead-cell"><span className="supplier-mobile-label">Lead time: </span>{supplier.leadTime}</span>
      <button type="button" onClick={(event) => { event.stopPropagation(); onOpen(); }}>View</button>
    </article>
  );
}

function SupplierDetail({ supplier, onClose, loggedIn }) {
  if (!supplier) return null;
  const initials = supplier.name.split(' ').filter(Boolean).slice(0, 2).map((word) => word[0]).join('').toUpperCase();
  return (
    <div className="detail-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <aside className="detail-drawer" role="dialog" aria-modal="true" aria-labelledby="supplier-title">
        <div className="detail-topbar">
          <span className="detail-kicker">Supplier profile</span>
          <div className="detail-topbar-actions">
            <button className="detail-close" type="button" onClick={onClose} aria-label="Close supplier profile"><Icon name="close" size={18} /></button>
          </div>
        </div>
        <div className="detail-scroll">
          <div className="detail-client">
            <span className="supplier-avatar">{initials}</span>
            <div><strong>{supplier.name}</strong><span>{supplier.category} <i>·</i> Supplier since {supplier.since}</span></div>
            {supplier.verified && <span className="client-verified"><Icon name="check" size={12} /> Verified</span>}
          </div>
          <h2 id="supplier-title">{supplier.name}</h2>
          <div className="detail-tags"><span className="opportunity-category">{supplier.category}</span>{(supplier.specialties || []).map((item) => <span className="opportunity-tag" key={item}>{item}</span>)}</div>
          <div className="detail-metrics">
            <div><span>Location</span><strong>{cityOf(supplier)}</strong><small>{supplier.location.split(',').slice(1).join(',').trim()}</small></div>
            <div><span>Lead time</span><strong>{supplier.leadTime}</strong><small>Typical delivery</small></div>
            <div><span>Minimum order</span><strong>{supplier.minimumOrder}</strong><small>{supplier.clients}</small></div>
          </div>
          <div className="detail-section"><span className="detail-section-label">About this supplier</span><p>{supplier.about}</p></div>
          <div className="detail-section"><span className="detail-section-label">Capabilities</span><div className="detail-skill-list">{supplier.capabilities.map((item) => <span key={item}>{item}</span>)}</div></div>
          <div className="detail-section"><span className="detail-section-label">Contact</span><ul className="scope-list"><li><span><Icon name="briefcase" size={14} /></span>{supplier.contact.person}</li><li><span><Icon name="send" size={14} /></span><a href={`mailto:${supplier.contact.email}`}>{supplier.contact.email}</a></li><li><span><Icon name="help" size={14} /></span>{supplier.contact.phone}</li></ul></div>
          <button className={`apply-button ${loggedIn ? '' : 'apply-button--login'}`} type="button" onClick={() => navigate(loggedIn ? '/opportunities/new' : '/login')}>{loggedIn ? 'Post a quote request' : 'Log in to request a quote'} <Icon name="arrowRight" size={16} /></button>
          <p className="detail-disclaimer">Placeholder supplier directory for prototype review. Contact details are sample content.</p>
        </div>
      </aside>
    </div>
  );
}

export default function SuppliersPage({ user, publicView = false }) {
  const [filters, setFilters] = useState(supplierFilters);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const suppliers = supplierSeed;
  const visible = useMemo(() => filterSuppliers(suppliers, filters), [suppliers, filters]);
  const anyActive = Boolean(filters.q.trim()) || filters.category !== 'All categories' || filters.location !== 'all' || filters.verifiedOnly;
  const clear = () => setFilters(supplierFilters);
  const selected = suppliers.find((supplier) => supplier.id === selectedId) || null;

  const content = (
    <div className={`site-shell ${publicView ? 'public-feed-mode' : ''}`} id="top">
      <main className="opportunities-page" id="suppliers">
        <div className="container opportunities-layout">
          <section className="opportunity-feed feed-view--list supplier-feed" aria-label="Suppliers directory">
            <div className="feed-toolbar">
              <span><strong>{filters.category === 'All categories' ? 'All suppliers' : filters.category}</strong> <i>·</i> {visible.length} suppliers</span>
              <div className="feed-toolbar-actions">
                <button type="button" className={`list-filter-trigger ${filtersOpen ? 'is-open' : ''}`} aria-expanded={filtersOpen} onClick={() => setFiltersOpen((value) => !value)}><Icon name="filter" size={15} /> Filters</button>
                {anyActive && <button type="button" className="feed-clear-filters" onClick={clear}>Clear filters ↗</button>}
              </div>
            </div>
            {visible.length === 0 ? (
              <div className="empty-feed"><span>✦</span><h2>No suppliers match</h2><p>Try another industry, location, or search term.</p><button type="button" onClick={clear}>Clear filters</button></div>
            ) : visible.map((supplier) => <SupplierRow key={supplier.id} supplier={supplier} onOpen={() => setSelectedId(supplier.id)} />)}
            <div className="feed-endnote"><span className="footnote-dot" /> All suppliers and contact details are placeholder content for prototype review.</div>
          </section>
          <div className="opp-right-rail">
            <SupplierFilterPanel suppliers={suppliers} filters={filters} setFilters={setFilters} onClear={clear} open={filtersOpen} onToggle={() => setFiltersOpen((value) => !value)} />
          </div>
        </div>
      </main>
      <SupplierDetail supplier={selected} onClose={() => setSelectedId(null)} loggedIn={Boolean(user)} />
    </div>
  );

  if (publicView) return <AppFrame current="suppliers"><><header className="public-feed-header"><a className="public-feed-brand" href="/" onClick={(event) => { event.preventDefault(); navigate('/'); }}><img src="/apx-logo.jpg" alt="APX.ph logo" /><span>APX<span>.ph</span></span></a><a className="public-feed-login" href="/login" onClick={(event) => { event.preventDefault(); navigate('/login'); }}>Log in <Icon name="arrowRight" size={15} /></a></header>{content}</></AppFrame>;
  return <AppFrame current="suppliers">{content}</AppFrame>;
}
