import { useEffect, useMemo, useState } from 'react';
import { AppFrame, Icon, navigate } from './shared.jsx';
import { storedSuppliers } from './Suppliers.jsx';
import { supabase } from './supabase.js';

export const opportunitySeed = [
  {
    id: 'op-01', quantity: 1000,
    author: { name: 'Maya Chen', role: 'Procurement lead · St. Anne Clinic', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80' },
    title: 'Disposable surgical supplies and PPE',
    category: 'Medical Supplies',
    tags: ['Medical Supplies', 'PPE', 'Surgical consumables'],
    budget: '₱250,000–340,000',
    budgetType: 'Estimated procurement budget',
    posted: '2h ago',
    description: 'St. Anne Clinic is requesting quotations for a recurring supply of examination gloves, surgical masks, gowns, and sterile procedure packs. Vendors should include product specifications, lead times, minimum order quantities, and delivery terms.',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80',
    attachmentLabel: 'Procurement brief',
    attachmentMeta: '12 required line items',
    likes: 48,
    comments: [
      { author: 'Jon Bell', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80', text: 'We can supply certified stock. Sending our quotation shortly.', time: '1h ago' },
      { author: 'Karen', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80', text: 'Can you confirm the preferred glove sizes and monthly volume?', time: '42m ago' }
    ],
    timeline: 'Delivery within 30 days',
    scope: ['Supply nitrile examination gloves in assorted sizes', 'Provide surgical masks, gowns, caps, and shoe covers', 'Include sterile procedure packs with itemized packing lists'],
    requirements: ['Product certifications', 'Sterile packaging', 'Delivery schedule', 'VAT invoice'],
    client: 'St. Anne Community Clinic',
    location: 'Quezon City, Philippines',
    clientMeta: 'Member since 2023 · 4 procurement requests posted'
  },
  {
    id: 'op-02', quantity: 2,
    author: { name: 'Theo Alvarez', role: 'Operations manager · Northline Health', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' },
    title: 'Portable diagnostic ultrasound equipment',
    category: 'Medical Equipment',
    tags: ['Medical Equipment', 'Diagnostics', 'Ultrasound'],
    budget: '₱1,050,000–1,450,000',
    budgetType: 'Estimated procurement budget',
    posted: '5h ago',
    description: 'Northline Health is seeking quotations for two portable ultrasound systems for community screening and outpatient use. Please propose available models, transducer options, warranty coverage, installation, training, and after-sales support.',
    image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=900&q=80',
    attachmentLabel: 'Equipment specification',
    attachmentMeta: '4 evaluation criteria',
    likes: 32,
    comments: [
      { author: 'Sofia M.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80', text: 'Do you need probes included in the quote, or system only?', time: '3h ago' }
    ],
    timeline: 'Installation within 8 weeks',
    scope: ['Quote two portable ultrasound systems with probes', 'Provide delivery, installation, and user orientation', 'Outline warranty, calibration, and maintenance support'],
    requirements: ['Technical datasheet', 'Warranty terms', 'Service coverage', 'Regulatory compliance'],
    client: 'Northline Health Network',
    location: 'Makati City, Philippines',
    clientMeta: 'Member since 2022 · 8 procurement requests posted'
  },
  {
    id: 'op-03', quantity: 38,
    author: { name: 'Priya Nair', role: 'Facilities director · Field Notes Hospital', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' },
    title: 'Preventive maintenance for clinical equipment',
    category: 'Healthcare Services',
    tags: ['Healthcare Services', 'Maintenance', 'Biomedical'],
    budget: '₱420,000–560,000',
    budgetType: 'Annual service budget',
    posted: 'Yesterday',
    description: 'Field Notes Hospital is inviting qualified biomedical service providers to quote for scheduled preventive maintenance across patient monitors, infusion pumps, ECG machines, and emergency room equipment.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80',
    attachmentLabel: 'Asset register',
    attachmentMeta: '38 equipment records',
    likes: 67,
    comments: [
      { author: 'Markus L.', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80', text: 'Our team can cover all 38 units on a quarterly schedule.', time: 'Yesterday' },
      { author: 'Nina K.', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80', text: 'Please confirm whether the asset register can be shared for inspection.', time: 'Yesterday' }
    ],
    timeline: '12-month service contract',
    scope: ['Complete baseline inspection and asset tagging', 'Perform quarterly preventive maintenance visits', 'Provide service reports and urgent response coverage'],
    requirements: ['Biomedical engineering team', 'Calibration records', 'Response-time SLA', 'Service documentation'],
    client: 'Field Notes Hospital',
    location: 'Cebu City, Philippines',
    clientMeta: 'Member since 2024 · 2 procurement requests posted'
  },
  {
    id: 'op-04', quantity: 12000,
    author: { name: 'Luca Rossi', role: 'Laboratory manager · Luca Diagnostics', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80' },
    title: 'Laboratory consumables and sample collection kits',
    category: 'Laboratory Supplies',
    tags: ['Laboratory Supplies', 'Diagnostics', 'Consumables'],
    budget: '₱155,000–235,000',
    budgetType: 'Estimated procurement budget',
    posted: '2d ago',
    description: 'Luca Diagnostics is requesting supplier quotations for vacutainer tubes, pipette tips, specimen containers, and related sample collection materials for a three-month replenishment cycle.',
    image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=900&q=80',
    attachmentLabel: 'Supply schedule',
    attachmentMeta: '3-month replenishment',
    likes: 24,
    comments: [],
    timeline: 'First delivery within 14 days',
    scope: ['Quote consumables by pack and case quantity', 'Confirm storage requirements and expiry dates', 'Provide replenishment schedule and delivery terms'],
    requirements: ['Lot traceability', 'Expiry-date policy', 'Cold-chain capability', 'Itemized quotation'],
    client: 'Luca Diagnostics',
    location: 'Davao City, Philippines',
    clientMeta: 'Member since 2025 · 1 procurement request posted'
  },
  {
    id: 'op-05', quantity: 500,
    author: { name: 'Camille Reyes', role: 'Purchasing manager · Bayfront Grand Hotel', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=120&q=80' },
    title: 'Guest room linen and terry refresh',
    category: 'Hospitality',
    tags: ['Hospitality', 'Linen', 'Hotel supplies'],
    budget: '₱780,000–950,000',
    budgetType: 'Estimated procurement budget',
    posted: '3h ago',
    description: 'Bayfront Grand Hotel is requesting quotations for the replacement of bath towels, hand towels, bed sheets, pillowcases, and duvet covers across 180 guest rooms. Suppliers should indicate fabric weight, color-fastness, laundering durability, and delivery schedule.',
    image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=900&q=80',
    attachmentLabel: 'Linen specification sheet',
    attachmentMeta: '9 required line items',
    likes: 41,
    comments: [
      { author: 'Renzo D.', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80', text: 'Can we send samples of our cotton-terry range for evaluation?', time: '2h ago' }
    ],
    timeline: 'First delivery within 45 days',
    scope: ['Quote all linen items by room count and size', 'Provide sample swatches for approval', 'Include laundering and shrinkage test data'],
    requirements: ['Hotel-grade fabric', 'Sample swatches', 'Delivery schedule', 'Replacement policy'],
    client: 'Bayfront Grand Hotel',
    location: 'Pasay City, Philippines',
    clientMeta: 'Member since 2021 · 12 procurement requests posted'
  },
  {
    id: 'op-06', quantity: 250,
    author: { name: 'Marco Villanueva', role: 'General manager · Coral Bay Resorts', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' },
    title: 'Event and banquet equipment for resort functions',
    category: 'Hospitality',
    tags: ['Hospitality', 'Events', 'Banquet equipment'],
    budget: '₱520,000–680,000',
    budgetType: 'Capital equipment budget',
    posted: '6h ago',
    description: 'Coral Bay Resorts is seeking quotations for banquet tables, stackable event chairs, chafing dishes, folding stages, and mobile bar units for weddings, conferences, and corporate functions. Vendors should propose models, finishes, warranty, and delivery to Bohol.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80',
    attachmentLabel: 'Equipment list',
    attachmentMeta: '14 items across 3 venues',
    likes: 28,
    comments: [],
    timeline: 'Delivery before the peak season',
    scope: ['Quote each banquet item by quantity', 'Provide product photos and finishes', 'Outline delivery, assembly, and freight to Bohol'],
    requirements: ['Commercial-grade build', 'Warranty terms', 'Assembly service', 'Delivery to Bohol'],
    client: 'Coral Bay Resorts',
    location: 'Tagbilaran City, Philippines',
    clientMeta: 'Member since 2023 · 3 procurement requests posted'
  },
  {
    id: 'op-07', quantity: 800,
    author: { name: 'Aisha Lim', role: 'Housekeeping director · Summit Suites Manila', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' },
    title: 'Housekeeping amenities and cleaning chemicals',
    category: 'Hospitality',
    tags: ['Hospitality', 'Housekeeping', 'Amenities'],
    budget: '₱240,000–360,000',
    budgetType: '6-month supply budget',
    posted: 'Yesterday',
    description: 'Summit Suites Manila is requesting quotations for guest amenities, including toiletries, slippers, hangers, and tissue, plus an eco-certified range of cleaning and sanitizing chemicals for a six-month supply cycle.',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80',
    attachmentLabel: 'Supply schedule',
    attachmentMeta: '6-month replenishment',
    likes: 19,
    comments: [
      { author: 'Grace T.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80', text: 'Do you prefer branded or unbranded amenity packaging?', time: 'Yesterday' }
    ],
    timeline: 'Monthly deliveries for 6 months',
    scope: ['Quote amenities by monthly quantity', 'Provide eco-certification for chemicals', 'Include safety data sheets for each product'],
    requirements: ['Safety data sheets', 'Eco-certification', 'Consistent stock', 'VAT invoice'],
    client: 'Summit Suites Manila',
    location: 'Manila, Philippines',
    clientMeta: 'Member since 2024 · 5 procurement requests posted'
  },
  {
    id: 'op-08', quantity: 1200,
    author: { name: 'Daniel Santos', role: 'Chef-owner · Ember & Grain Kitchen', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80' },
    title: 'Commercial kitchen equipment for new restaurant',
    category: 'Food & Beverage',
    tags: ['Food & Beverage', 'Restaurant', 'Kitchen equipment'],
    budget: '₱1,200,000–1,500,000',
    budgetType: 'Startup equipment budget',
    posted: '1h ago',
    description: 'Ember & Grain Kitchen is opening its first 90-seat restaurant and is requesting quotations for ranges, convection ovens, walk-in chillers, stainless prep tables, hood systems, and dishwashing machines. Vendors should include installation and a service contract.',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80',
    attachmentLabel: 'Kitchen layout and equipment list',
    attachmentMeta: '22 equipment items',
    likes: 56,
    comments: [
      { author: 'Paolo R.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80', text: 'We can bundle a one-year service contract with the kitchen package.', time: '40m ago' }
    ],
    timeline: 'Installation within 10 weeks',
    scope: ['Quote equipment against the kitchen layout', 'Provide gas and electrical requirements', 'Include installation, commissioning, and training'],
    requirements: ['DOLE-certified units', 'Installation service', '1-year warranty', 'Service contract'],
    client: 'Ember & Grain Kitchen',
    location: 'Quezon City, Philippines',
    clientMeta: 'Member since 2025 · 1 procurement request posted'
  },
  {
    id: 'op-09', quantity: 300,
    author: { name: 'Bea Navarro', role: 'Operations lead · Kape Collective Cafés', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=120&q=80' },
    title: 'Monthly coffee beans and dairy supply for 6 cafés',
    category: 'Food & Beverage',
    tags: ['Food & Beverage', 'Café', 'Coffee supply'],
    budget: '₱300,000–420,000',
    budgetType: 'Monthly recurring supply',
    posted: '4h ago',
    description: 'Kape Collective is requesting quotations for espresso and filter coffee beans, fresh and oat milk, and syrup line-ups across six café branches. Suppliers should indicate roast profiles, roast-to-delivery lead times, and weekly delivery capability.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=900&q=80',
    attachmentLabel: 'Product list',
    attachmentMeta: '12 recurring SKUs',
    likes: 73,
    comments: [
      { author: 'Jules M.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80', text: 'Are Philippine single-origin beans preferred over imported blends?', time: '3h ago' }
    ],
    timeline: 'Weekly deliveries, starting in 3 weeks',
    scope: ['Quote each SKU by weekly volume', 'Provide roast dates and tasting notes', 'Support chilled delivery for dairy'],
    requirements: ['Food safety certification', 'Roast-date freshness', 'Cold-chain delivery', 'Consistent supply'],
    client: 'Kape Collective Cafés',
    location: 'Makati City, Philippines',
    clientMeta: 'Member since 2022 · 7 procurement requests posted'
  },
  {
    id: 'op-10', quantity: 75,
    author: { name: 'Rico Mendoza', role: 'Procurement officer · Lola Marina Catering', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80' },
    title: 'Dry goods, canned items, and packaging for catering',
    category: 'Food & Beverage',
    tags: ['Food & Beverage', 'Catering', 'Grocery', 'Packaging'],
    budget: '₱180,000–260,000',
    budgetType: 'Quarterly supply budget',
    posted: '2d ago',
    description: 'Lola Marina Catering is requesting supplier quotations for rice, cooking oil, canned goods, condiments, and compostable meal boxes for a quarterly catering season covering weddings and corporate events in Batangas.',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=900&q=80',
    attachmentLabel: 'Purchase list',
    attachmentMeta: '18 SKUs, quarterly',
    likes: 21,
    comments: [],
    timeline: 'First delivery within 10 days',
    scope: ['Quote grocery items by case and sack', 'Provide packaging samples for approval', 'Include delivery to the commissary in Batangas'],
    requirements: ['FDA-registered products', 'Long shelf life', 'Delivery capability', 'Itemized quotation'],
    client: 'Lola Marina Catering',
    location: 'Batangas City, Philippines',
    clientMeta: 'Member since 2024 · 2 procurement requests posted'
  }
];

const categories = ['All opportunities', 'Medical Supplies', 'Medical Equipment', 'Healthcare Services', 'Laboratory Supplies', 'Hospitality', 'Food & Beverage', 'Others'];

const categoryTone = (category) => `category-tone--${String(category || 'other').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

function UserAvatar({ user, size = 'normal' }) {
  return <img className={`opp-avatar opp-avatar--${size}`} src={user.image} alt={`${user.name} placeholder avatar`} />;
}

const fallbackUserAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80';

function storedOpportunities() {
  try {
    const value = JSON.parse(window.localStorage.getItem('apx-user-opportunities') || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function FilterSidebar({ activeCategory, setActiveCategory, savedOnly, setSavedOnly, posts }) {
  return (
    <aside className="opp-sidebar opp-sidebar--filters" aria-label="Opportunity filters">
      <div className="sidebar-block">
        <span className="sidebar-label">Explore</span>
        <button className={`filter-item ${activeCategory === 'All opportunities' && !savedOnly ? 'is-active' : ''}`} type="button" onClick={() => { setActiveCategory('All opportunities'); setSavedOnly(false); }}><span className="filter-icon filter-icon--ink">✦</span> All opportunities</button>
        <button className={`filter-item ${savedOnly ? 'is-active' : ''}`} type="button" onClick={() => setSavedOnly(true)}><Icon name="bookmark" size={15} /> Saved opportunities <span className="filter-count">{posts.filter((post) => post.bookmarked).length}</span></button>
      </div>
      <div className="sidebar-block sidebar-block--categories">
        <span className="sidebar-label">Browse by skill</span>
        {categories.slice(1).map((category) => <button className={`filter-item ${activeCategory === category && !savedOnly ? 'is-active' : ''}`} type="button" key={category} onClick={() => { setActiveCategory(category); setSavedOnly(false); }}><span className="category-dot" /> {category}</button>)}
      </div>
      <div className="sidebar-note"><span className="note-spark">✦</span><p>Find a thoughtful next step, or share one with the community.</p></div>
    </aside>
  );
}

const BUDGET_MAX = 1500000;
const BUDGET_STEP = 50000;
const BUDGET_MIN = 100000;

export const emptyListFilters = { q: '', budget: BUDGET_MAX, location: 'all' };

const formatPeso = (value) => `₱${Number(value).toLocaleString('en-PH')}`;

const budgetValue = (post) => {
  const match = String(post.budget || '').match(/\d[\d,.]*/);
  return match ? Number(match[0].replace(/[^\d]/g, '')) : 0;
};

const postCity = (post) => String(post.location || 'Philippines').split(',')[0].trim();

export function applyListFilters(posts, filters) {
  const query = filters.q.trim().toLowerCase();
  return posts.filter((post) => {
    if (filters.location !== 'all' && postCity(post) !== filters.location) return false;
    if (filters.budget < BUDGET_MAX && budgetValue(post) > filters.budget) return false;
    if (query) {
      const haystack = [post.title, post.category, post.client, post.author?.name, post.location, post.description].join(' ').toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

function ListFilterPanel({ posts, filters, setFilters, activeCategory, setActiveCategory, savedOnly, setSavedOnly, onClear, open, onToggle }) {
  const locations = useMemo(() => {
    const map = new Map();
    posts.forEach((post) => { const city = postCity(post); map.set(city, (map.get(city) || 0) + 1); });
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [posts]);
  const categoryCount = (category) => posts.filter((post) => category === 'All opportunities' || post.category === category).length;

  return (
    <section className={`list-filters ${open ? 'is-open' : ''}`} aria-label="Search and filter quote requests">
      <div className="list-filters-head">
        <strong>Search &amp; filter</strong>
        <div className="list-filters-head-actions">
          <button type="button" className="list-filters-clear" onClick={onClear}>Reset</button>
          <button type="button" className="list-filters-toggle" aria-expanded={open} onClick={onToggle}>{open ? 'Hide filters' : 'Show filters'}</button>
        </div>
      </div>
      <div className="list-filters-body">
        <div className="list-filter-block">
          <label className="list-filter-label" htmlFor="opp-search">Search</label>
          <div className="list-filter-search">
            <Icon name="search" size={15} />
            <input id="opp-search" type="search" value={filters.q} placeholder="Title, company, or item…" onChange={(event) => setFilters((current) => ({ ...current, q: event.target.value }))} />
          </div>
        </div>

        <div className="list-filter-block">
          <div className="list-filter-label-row">
            <label className="list-filter-label" htmlFor="opp-budget">Budget</label>
            <span className="list-filter-value">{filters.budget >= BUDGET_MAX ? 'Any budget' : `Up to ${formatPeso(filters.budget)}`}</span>
          </div>
          <input
            id="opp-budget"
            className="list-filter-range"
            type="range"
            min={BUDGET_MIN}
            max={BUDGET_MAX}
            step={BUDGET_STEP}
            value={filters.budget}
            aria-valuetext={filters.budget >= BUDGET_MAX ? 'Any budget' : `Up to ${formatPeso(filters.budget)}`}
            style={{ '--fill': `${((filters.budget - BUDGET_MIN) / (BUDGET_MAX - BUDGET_MIN)) * 100}%` }}
            onChange={(event) => setFilters((current) => ({ ...current, budget: Number(event.target.value) }))}
          />
          <div className="list-filter-range-scale"><span>{formatPeso(BUDGET_MIN)}</span><span>₱1.5M+</span></div>
        </div>

        <div className="list-filter-block">
          <label className="list-filter-label" htmlFor="opp-location">Location</label>
          <select id="opp-location" className="list-filter-select" value={filters.location} onChange={(event) => setFilters((current) => ({ ...current, location: event.target.value }))}>
            <option value="all">All locations</option>
            {locations.map(([city, count]) => <option key={city} value={city}>{city} ({count})</option>)}
          </select>
        </div>

        <div className="list-filter-block">
          <label className="list-filter-label" htmlFor="opp-category">Category</label>
          <select id="opp-category" className="list-filter-select" value={savedOnly ? '' : activeCategory} onChange={(event) => { setActiveCategory(event.target.value); setSavedOnly(false); }}>
            {savedOnly && <option value="" disabled>Saved opportunities</option>}
            {categories.map((category) => <option key={category} value={category}>{category === 'All opportunities' ? 'All categories' : category} ({categoryCount(category)})</option>)}
          </select>
        </div>

        <div className="list-filter-block">
          <label className="list-filter-option">
            <input type="checkbox" checked={savedOnly} onChange={() => setSavedOnly(!savedOnly)} />
            <span>Saved only</span>
          </label>
        </div>
      </div>
    </section>
  );
}

function SavedSidebar({ posts, onSelect }) {
  const savedPosts = posts.filter((post) => post.bookmarked);
  return (
    <aside className="opp-sidebar opp-sidebar--saved" id="saved" aria-label="Saved opportunities">
      <div className="saved-heading"><span className="sidebar-label">Your saves</span><Icon name="bookmark" size={15} /></div>
      {savedPosts.length === 0 ? (
        <div className="saved-empty"><span className="saved-empty-mark">＋</span><p>Bookmark an opportunity to keep it close.</p></div>
      ) : savedPosts.map((post) => (
        <button className="saved-mini-card" type="button" key={post.id} onClick={() => onSelect(post)}>
          <span className="saved-mini-category">{post.category}</span>
          <strong>{post.title}</strong>
          <span>{post.budget}</span>
        </button>
      ))}
      <div className="sidebar-note sidebar-note--right"><span className="note-spark">↗</span><p>Placeholder saves are stored only in this prototype.</p></div>
    </aside>
  );
}

function CommentThread({ post, draft, setDraft, onSubmit, currentAvatar }) {
  return (
    <div className="comment-thread">
      <div className="comment-list">
        {post.comments.map((comment) => (
          <div className="comment-row" key={`${comment.author}-${comment.time}`}>
            <UserAvatar user={comment} size="small" />
            <div className="comment-bubble"><div><strong>{comment.author}</strong><span>{comment.time}</span></div><p>{comment.text}</p></div>
          </div>
        ))}
      </div>
      <form className="comment-form" onSubmit={(event) => { event.preventDefault(); onSubmit(); }}>
        <div className="comment-form-input"><UserAvatar user={{ name: 'You', image: currentAvatar }} size="small" /><input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask a question or leave a note…" aria-label="Comment text" /></div>
        <button className="comment-submit" type="submit" aria-label="Post comment"><Icon name="send" size={15} /></button>
      </form>
    </div>
  );
}

function OpportunityCard({ post, onLike, onBookmark, onOpenDetails, onDelete }) {
  const stop = (handler) => (event) => { event.stopPropagation(); handler(); };
  const open = () => onOpenDetails(post);
  return (
    <article className="opportunity-card is-clickable" role="link" tabIndex={0} onClick={open} onKeyDown={(event) => { if (event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' ')) return; event.preventDefault(); open(); }} aria-label={`Open quote request: ${post.title}`}>
      <div className="opportunity-card-header">
        <div className="opportunity-author"><UserAvatar user={post.author} /><div><strong>{post.author.name}</strong><span>{post.author.role} <i>·</i> {post.posted}</span></div></div>
        <div className="opportunity-budget opportunity-budget--header"><strong>{post.budget}</strong><span>Negotiable</span></div>
        <button className={`post-menu-button ${post.bookmarked ? 'is-bookmarked' : ''}`} type="button" onClick={stop(() => onBookmark(post.id))} aria-label={post.bookmarked ? 'Remove bookmark' : 'Bookmark opportunity'}><Icon name="bookmark" size={17} /></button>
      </div>
      <div className="list-opportunity-row">
        <div className="list-opportunity-requester">
          <UserAvatar user={post.author} size="large" />
          <div>
            <strong>{post.author.name}</strong>
            <span>{post.client} <i>·</i> Member since {post.clientMeta.split('·')[0].replace('Member since ', '')}</span>
          </div>
        </div>
        <div className="list-opportunity-copy">
          <h2>{post.title}</h2>
          <div className="list-opportunity-tags"><span className={`list-opportunity-category ${categoryTone(post.category)}`}>{post.category}</span>{post.tags.filter((tag) => tag !== post.category).slice(0, 3).map((tag) => <span className={categoryTone(tag)} key={tag}>{tag}</span>)}</div>
          <p>{post.description}</p>
        </div>
        <div className="list-opportunity-side">
          <div className="list-opportunity-budget"><strong>{post.budget}</strong><span>{post.quantity ? `${post.quantity.toLocaleString('en-PH')} units` : 'Quantity open'} <i>·</i> {post.posted}</span></div>
          <div className="list-opportunity-actions"><button type="button" onClick={stop(open)}>View request <Icon name="arrowRight" size={15} /></button>{onDelete && <button className="opportunity-delete-button" type="button" onClick={stop(onDelete)}>Delete</button>}</div>
        </div>
      </div>
      <div className="cards-opportunity-content">
        <div className="cards-opportunity-requester"><UserAvatar user={post.author} size="large" /><div><strong>{post.author.name}</strong><span>{post.posted}</span></div></div>
        <h2>{post.title}</h2>
        <div className="cards-opportunity-tags"><span className={`list-opportunity-category ${categoryTone(post.category)}`}>{post.category}</span>{post.tags.filter((tag) => tag !== post.category).slice(0, 2).map((tag) => <span className={categoryTone(tag)} key={tag}>{tag}</span>)}</div>
        <div className="cards-opportunity-footer"><div><strong>{post.budget}</strong><span>{post.quantity ? `${post.quantity.toLocaleString('en-PH')} units` : 'Quantity open'} <i>·</i> {post.posted}</span></div><div className="cards-opportunity-actions"><button type="button" onClick={stop(open)}>View request <Icon name="arrowRight" size={15} /></button>{onDelete && <button className="opportunity-delete-button" type="button" onClick={stop(onDelete)}>Delete</button>}</div></div>
      </div>
      <div className="opportunity-title-button"><h2>{post.title}</h2></div>
      <div className="mobile-card-author"><UserAvatar user={post.author} size="large" /><strong>By {post.author.name}</strong></div>
      <div className="mobile-card-meta"><span>For <strong>{post.client}</strong></span><span>Location: {post.location || 'Philippines'}</span><span className={`mobile-card-category ${categoryTone(post.category)}`}>{post.category}</span></div>
      <div className="opportunity-tags"><span className="opportunity-category">{post.category}</span>{post.tags.filter((tag) => tag !== post.category).map((tag) => <span className="opportunity-tag" key={tag}>{tag}</span>)}</div>
      <div className="engagement-bar"><span><span className="engagement-heart">◆</span> {post.likes} bids</span><span>Open for proposals</span></div>
      <div className="post-actions"><button className={post.liked ? 'is-liked' : ''} type="button" onClick={stop(() => onLike(post.id))} aria-pressed={post.liked}><Icon name="send" size={17} /> {post.liked ? 'Bid sent' : 'Bid'}</button><button className={post.bookmarked ? 'is-bookmarked' : ''} type="button" onClick={stop(() => onBookmark(post.id))}><Icon name="bookmark" size={17} /> {post.bookmarked ? 'Saved' : 'Save'}</button></div>
      <div className="mobile-card-footer"><div><strong>{post.budget}</strong></div><div className="opportunity-card-footer-actions"><button type="button" onClick={stop(open)}>View</button>{onDelete && <button className="opportunity-delete-button" type="button" onClick={stop(onDelete)}>Delete</button>}</div></div>
    </article>
  );
}

function BidAction({ loggedIn, user, post, proposalOpen, setProposalOpen }) {
  const ownedSupplies = loggedIn && user?.id ? storedSuppliers().filter((supplier) => supplier.ownerId === user.id) : [];
  const supplies = ownedSupplies.filter((supplier) => supplier.category === post?.category);
  const [selectedSupply, setSelectedSupply] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  useEffect(() => {
    if (selectedSupply && !supplies.some((supplier) => supplier.id === selectedSupply)) setSelectedSupply('');
  }, [post?.category, selectedSupply, supplies]);
  if (!loggedIn) return <button className="apply-button apply-button--login" type="button" onClick={() => navigate('/login')}>Log in to Bid <Icon name="arrowRight" size={16} /></button>;
  if (!supplies.length) return <div className="bid-unavailable"><strong>You need a {post.category} listing to bid.</strong><span>{ownedSupplies.length ? `Only supplies listed under ${post.category} can be used for this opportunity.` : 'Add a supply in this category first, then return to this opportunity.'}</span><button className="apply-button" type="button" onClick={() => navigate('/suppliers/new')}>Add a supply <Icon name="arrowRight" size={16} /></button></div>;
  if (!proposalOpen) return <button className="apply-button" type="button" onClick={() => setProposalOpen(true)}>Bid <Icon name="arrowRight" size={16} /></button>;
  return <form className="proposal-form" onSubmit={async (event) => {
    event.preventDefault();
    if (!selectedSupply || submitting) return;
    const selected = supplies.find((supplier) => supplier.id === selectedSupply);
    if (!selected || selected.category !== post.category) {
      setError(`Select a supply listed under ${post.category} to submit this bid.`);
      return;
    }
    setError('');
    setSubmitting(true);
    if (supabase && post?.ownerId) {
      const { error: insertError } = await supabase.from('opportunity_bids').insert({ opportunity_id: post.id, opportunity_owner_id: post.ownerId, supplier_id: selectedSupply, supplier_owner_id: user.id, opportunity_category: post.category, supplier_category: selected.category, message: message.trim() || null });
      if (insertError) { setError(insertError.message || 'Unable to submit this bid.'); setSubmitting(false); return; }
    }
    setSubmitting(false);
    setProposalOpen(false);
    setMessage('');
  }}><div className="proposal-heading"><span>Submit a bid</span><span>{post?.ownerId ? 'Secure submission' : 'Demo request'}</span></div><label className="proposal-field">Supply<select value={selectedSupply} onChange={(event) => setSelectedSupply(event.target.value)} required><option value="">Select one of your supplies</option>{supplies.map((supplier) => <option value={supplier.id} key={supplier.id}>{supplier.name}{supplier.items?.[0]?.name ? ` · ${supplier.items[0].name}` : ''}</option>)}</select></label><textarea rows="5" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Write a short introduction and outline your quote, delivery terms, and lead time…" />{error && <p className="login-error" role="alert">{error}</p>}<button className="apply-button" type="submit" disabled={!selectedSupply || submitting}>{submitting ? 'Submitting…' : 'Submit bid'} <Icon name="send" size={15} /></button></form>;
}

function BidVisibilityPanel({ post, user }) {
  const [bids, setBids] = useState([]);
  const [error, setError] = useState('');
  const isAdmin = user?.email?.toLowerCase() === 'admin@apx.ph' || user?.app_metadata?.role === 'admin' || user?.user_metadata?.role === 'admin';
  const canReview = Boolean(user?.id && (isAdmin || post?.ownerId === user.id));
  useEffect(() => {
    if (!supabase || !user?.id || !post?.id || (!canReview && !user)) return undefined;
    let mounted = true;
    supabase.from('opportunity_bids').select('id,supplier_id,supplier_owner_id,message,status,created_at').eq('opportunity_id', post.id).order('created_at', { ascending: false }).then(({ data, error: queryError }) => {
      if (!mounted) return;
      if (queryError) setError(queryError.message || 'Unable to load bid status.');
      else setBids(data || []);
    });
    return () => { mounted = false; };
  }, [post?.id, user?.id, canReview]);
  if (!user?.id || (!bids.length && !canReview)) return null;
  return <section className="bid-visibility-panel"><div className="bid-visibility-heading"><span className="detail-section-label">{canReview ? 'Submitted bids' : 'Your bid status'}</span><strong>{bids.length}</strong></div>{error ? <p className="bid-visibility-error">{error}</p> : bids.length ? <div className="bid-status-list">{bids.map((bid) => <div className="bid-status-row" key={bid.id}><span>{canReview ? `Supplier ${bid.supplier_id}` : 'Your submitted bid'}</span><strong>{bid.status.replace('_', ' ')}</strong></div>)}</div> : <p className="bid-visibility-empty">No bids have been submitted yet.</p>}</section>;
}

function OpportunityDetail({ post, onClose, onLike, onBookmark, user, loggedIn = true }) {
  const [proposalOpen, setProposalOpen] = useState(false);
  if (!post) return null;
  return (
    <div className="detail-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <aside className="detail-drawer" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <div className="detail-topbar"><span className="detail-kicker">Quote request</span><div className="detail-topbar-actions"><a className="detail-open-window" href={`/opportunities/${post.id}`} target="_blank" rel="noopener noreferrer">Open request in a new window <Icon name="external" size={13} /></a><button className="drawer-close" type="button" onClick={onClose} aria-label="Close opportunity details"><Icon name="close" size={19} /></button></div></div>
        <div className="detail-scroll">
          <div className="detail-client"><UserAvatar user={post.author} /><div><strong>{post.author.name}</strong><span>{post.client} <i>·</i> {post.clientMeta.split('·')[0]}</span></div><span className="client-verified"><Icon name="check" size={12} /> Member</span></div>
          <h2 id="detail-title">{post.title}</h2>
          <div className="detail-tags"><span className="opportunity-category">{post.category}</span>{post.tags.filter((tag) => tag !== post.category).map((tag) => <span className="opportunity-tag" key={tag}>{tag}</span>)}</div>
          <div className="detail-metrics"><div><span>Budget</span><strong>{post.budget}</strong><small>{post.budgetType}</small></div><div><span>Quantity</span><strong>{post.quantity || 'Not specified'}</strong><small>Requested units</small></div><div><span>Timeline</span><strong>{post.timeline}</strong><small>Estimated</small></div><div><span>Posted</span><strong>{post.posted}</strong><small>Public feed</small></div></div>
          <div className="detail-section"><span className="detail-section-label">About this request</span><p>{post.description}</p></div>
          <div className="detail-section"><span className="detail-section-label">Items and scope</span><ul className="scope-list">{post.scope.map((item) => <li key={item}><span><Icon name="check" size={14} /></span>{item}</li>)}</ul></div>
          <div className="detail-section"><span className="detail-section-label">Supplier requirements</span><div className="detail-skill-list">{post.requirements.map((item) => <span key={item}>{item}</span>)}</div></div>
          <div className="detail-actions"><button className={`detail-action ${post.liked ? 'is-liked' : ''}`} type="button" onClick={() => onLike(post.id)}><Icon name="send" size={17} /> {post.liked ? 'Bid sent' : 'Bid'} <span>{post.likes}</span></button><button className={`detail-action ${post.bookmarked ? 'is-bookmarked' : ''}`} type="button" onClick={() => onBookmark(post.id)}><Icon name="bookmark" size={17} /> {post.bookmarked ? 'Saved' : 'Save'}</button></div>
          <BidAction loggedIn={loggedIn} user={user} post={post} proposalOpen={proposalOpen} setProposalOpen={setProposalOpen} />
          <BidVisibilityPanel post={post} user={user} />
          <p className="detail-disclaimer">{post?.ownerId ? 'Bids are securely submitted to APX.ph and visible only to authorized participants.' : 'This is a demo request. Seed opportunities do not create backend bid records.'}</p>
        </div>
      </aside>
    </div>
  );
}

export function OpportunityFullPage({ opportunityId, user }) {
  const post = opportunitySeed.find((item) => item.id === opportunityId) || opportunitySeed[0];
  const loggedIn = Boolean(user);
  const [saved, setSaved] = useState(false);
  const [proposalOpen, setProposalOpen] = useState(false);

  return (
    <AppFrame current="home">
      <div className="site-shell full-opportunity-page" id="top">
        <main className="container full-opportunity-main">
          <div className="full-detail-topbar"><a href="/opportunities">← Back to opportunities</a><span>Quote request</span></div>
          <article className="full-detail-card">
            <div className="full-detail-client"><div className="detail-client"><UserAvatar user={post.author} /><div><strong>{post.author.name}</strong><span>{post.client} <i>·</i> {post.clientMeta.split('·')[0]}</span></div></div><span className="client-verified"><Icon name="check" size={12} /> Member</span></div>
            <h1>{post.title}</h1>
            <div className="detail-tags"><span className="opportunity-category">{post.category}</span>{post.tags.filter((tag) => tag !== post.category).map((tag) => <span className="opportunity-tag" key={tag}>{tag}</span>)}</div>
            <div className="detail-metrics"><div><span>Budget</span><strong>{post.budget}</strong><small>{post.budgetType}</small></div><div><span>Quantity</span><strong>{post.quantity || 'Not specified'}</strong><small>Requested units</small></div><div><span>Timeline</span><strong>{post.timeline}</strong><small>Estimated</small></div><div><span>Posted</span><strong>{post.posted}</strong><small>Public feed</small></div></div>
            <div className="full-detail-grid">
              <div>
                <section className="detail-section"><span className="detail-section-label">About this request</span><p>{post.description}</p></section>
                <section className="detail-section"><span className="detail-section-label">Items and scope</span><ul className="scope-list">{post.scope.map((item) => <li key={item}><span><Icon name="check" size={14} /></span>{item}</li>)}</ul></section>
                <section className="detail-section"><span className="detail-section-label">Supplier requirements</span><div className="detail-skill-list">{post.requirements.map((item) => <span key={item}>{item}</span>)}</div></section>
                <section className="detail-section"><span className="detail-section-label">Attached brief</span><div className="full-detail-attachment"><img src={post.image} alt="Placeholder procurement brief" /><div><strong>{post.attachmentLabel}</strong><span>{post.attachmentMeta}</span></div></div></section>
              </div>
              <aside className="full-detail-side"><div className="full-detail-side-card"><span className="detail-section-label">About the requester</span><strong>{post.client}</strong><p>{post.clientMeta}</p><span className="client-status"><i /> Verified requester</span></div></aside>
            </div>
              <div className="full-detail-actions"><button className={`detail-action ${saved ? 'is-bookmarked' : ''}`} type="button" onClick={() => setSaved((value) => !value)}><Icon name="bookmark" size={17} /> {saved ? 'Saved' : 'Save request'}</button><BidAction loggedIn={loggedIn} user={user} post={post} proposalOpen={proposalOpen} setProposalOpen={setProposalOpen} /></div>
              <BidVisibilityPanel post={post} user={user} />
          </article>
        </main>
      </div>
    </AppFrame>
  );
}

export function CreateOpportunityPage({ user }) {
  const metadata = user?.user_metadata || {};
  const displayName = metadata.display_name || user?.email?.split('@')[0] || 'Member';
  const avatar = metadata.avatar_url || fallbackUserAvatar;
  const [form, setForm] = useState({ title: '', category: 'Medical Supplies', budget: '', budgetBasis: 'price_per_quantity', quantity: '1', timeline: '', description: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const submit = (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.description.trim()) { setError('Add a title and a clear description before publishing.'); return; }
    if (!Number.isInteger(Number(form.quantity)) || Number(form.quantity) < 1) { setError('Quantity must be at least 1.'); return; }
    setSaving(true);
    const tags = [form.category];
    const newPost = {
      id: `user-${Date.now()}`,
      ownerId: user?.id || null,
      author: { name: displayName, role: metadata.role || 'Community member', image: avatar },
      title: form.title.trim(), category: form.category, tags,
      budget: form.budget.trim() || 'Budget open', budgetType: form.budgetBasis === 'price_per_quantity' ? 'Price per Quantity' : 'Total Budget', quantity: Number(form.quantity), budgetBasis: form.budgetBasis, posted: 'Just now',
      description: form.description.trim(), image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80',
      attachmentLabel: 'Opportunity brief', attachmentMeta: `${form.category} brief`, likes: 0, comments: [],
      timeline: form.timeline.trim() || 'To be discussed', scope: [], requirements: [], client: displayName,
      clientMeta: 'Just now · 1 opportunity posted'
    };
    window.localStorage.setItem('apx-user-opportunities', JSON.stringify([newPost, ...storedOpportunities()]));
    setSaving(false);
    navigate('/opportunities');
  };

  return (
    <AppFrame current="home">
      <div className="site-shell create-opportunity-page" id="top">
        <main className="container create-opportunity-main">
          <div className="create-opportunity-topbar"><button type="button" onClick={() => navigate('/opportunities')}>← Back to opportunities</button><span>Add new opportunity</span></div>
          <section className="create-opportunity-card">
            <div className="create-opportunity-heading"><div><span className="section-kicker">Opportunity / 01</span><h1>Make room for<br /><em>the right fit</em><span className="title-dot">.</span></h1><p>Share a clear brief with the APX.ph community and start a useful conversation.</p></div><UserAvatar user={{ name: displayName, image: avatar }} size="large" /></div>
            <form className="create-opportunity-form" onSubmit={submit}>
              <label className="create-field create-field--wide">Opportunity title<input value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="What kind of help are you looking for?" required /></label>
              <div className="create-form-grid"><label className="create-field">Category<select value={form.category} onChange={(event) => update('category', event.target.value)}>{categories.slice(1).map((category) => <option key={category}>{category}</option>)}</select></label><label className="create-field">Quantity<input type="number" min="1" step="1" value={form.quantity} onChange={(event) => update('quantity', event.target.value)} required /></label><label className="create-field">Budget<input value={form.budget} onChange={(event) => update('budget', event.target.value)} placeholder="₱250,000–340,000 or open" /></label><label className="create-field">Budget basis<select value={form.budgetBasis} onChange={(event) => update('budgetBasis', event.target.value)}><option value="price_per_quantity">Price per Quantity</option><option value="total_budget">Total Budget</option></select></label><label className="create-field">Timeline<input value={form.timeline} onChange={(event) => update('timeline', event.target.value)} placeholder="30 days" /></label></div>
              <label className="create-field create-field--wide">Description<textarea rows="8" value={form.description} onChange={(event) => update('description', event.target.value)} placeholder="Describe the context, the outcome you need, and what a good collaboration would look like." required /></label>
              {error && <p className="login-error" role="alert">{error}</p>}
              <div className="create-opportunity-actions"><span><Icon name="checkCircle" size={15} /> Posted as {displayName}</span><div><button className="onboarding-cancel-button" type="button" onClick={() => navigate('/opportunities')}>Cancel</button><button className="login-submit" type="submit" disabled={saving}>{saving ? 'Publishing…' : 'Publish opportunity'} <Icon name="arrowRight" size={16} /></button></div></div>
            </form>
          </section>
        </main>
      </div>
    </AppFrame>
  );
}

export default function Opportunities({ user, publicView = false, myOnly = false }) {
  const [posts, setPosts] = useState(() => [...storedOpportunities(), ...opportunitySeed].map((post) => ({ ...post, liked: false, bookmarked: false })));
  const [activeCategory, setActiveCategory] = useState('All opportunities');
  const [savedOnly, setSavedOnly] = useState(false);
  const [listFilters, setListFilters] = useState(emptyListFilters);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(null);
  const [draft, setDraft] = useState('');
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [viewMode, setViewModeState] = useState(() => window.localStorage.getItem('apx-feed-view') === 'cards' ? 'cards' : 'list');
  const setViewMode = (mode) => { window.localStorage.setItem('apx-feed-view', mode); setViewModeState(mode); };
  const currentAvatar = user?.user_metadata?.avatar_url || fallbackUserAvatar;

  const visiblePosts = useMemo(() => applyListFilters(posts.filter((post) => {
    if (myOnly && (!user?.id || post.ownerId !== user.id)) return false;
    if (savedOnly) return post.bookmarked;
    return activeCategory === 'All opportunities' || post.category === activeCategory;
  }), listFilters), [posts, activeCategory, savedOnly, listFilters, myOnly, user?.id]);

  const listFilterActive = Boolean(listFilters.q.trim()) || listFilters.budget < BUDGET_MAX || listFilters.location !== 'all';
  const anyFilterActive = !myOnly && (listFilterActive || savedOnly || activeCategory !== 'All opportunities');
  const clearAllFilters = () => { setActiveCategory('All opportunities'); setSavedOnly(false); setListFilters(emptyListFilters); };

  const selectedPost = posts.find((post) => post.id === selectedPostId) || null;
  const updatePost = (id, updater) => setPosts((current) => current.map((post) => post.id === id ? updater(post) : post));
  const toggleLike = (id) => updatePost(id, (post) => ({ ...post, liked: !post.liked, likes: post.likes + (post.liked ? -1 : 1) }));
  const toggleBookmark = (id) => updatePost(id, (post) => ({ ...post, bookmarked: !post.bookmarked }));
  const deleteOpportunity = (post) => {
    if (!post || post.ownerId !== user?.id) return;
    if (!window.confirm(`Remove “${post.title}” from your opportunities?`)) return;
    const next = storedOpportunities().filter((item) => item.id !== post.id);
    window.localStorage.setItem('apx-user-opportunities', JSON.stringify(next));
    setPosts((current) => current.filter((item) => item.id !== post.id));
    if (selectedPostId === post.id) setSelectedPostId(null);
  };
  const toggleComments = (id) => setCommentsOpen((current) => current === id ? null : id);
  const submitComment = () => {
    if (!draft.trim()) return;
    updatePost(commentsOpen || selectedPostId, (post) => ({ ...post, comments: [...post.comments, { author: 'You', image: currentAvatar, text: draft.trim(), time: 'Just now' }] }));
    setDraft('');
  };

  const feedContent = (
      <div className={`site-shell ${publicView ? 'public-feed-mode' : ''}`} id="top">
      <main className="opportunities-page" id="feed">
        <div className="container opportunities-layout">
          <section className={`opportunity-feed feed-view--${viewMode}`} aria-label="Opportunities feed">
            <div className="feed-toolbar"><span><strong>{myOnly ? 'My opportunities' : savedOnly ? 'Saved opportunities' : activeCategory}</strong> <i>·</i> {visiblePosts.length} posts</span><div className="feed-toolbar-actions">{!myOnly && <div className={`toolbar-dropdown ${filtersOpen ? 'is-open' : ''}`}><button type="button" className={`list-filter-trigger ${filtersOpen ? 'is-open' : ''}`} aria-expanded={filtersOpen} onClick={() => { setFiltersOpen((value) => !value); setSavedOpen(false); }}><Icon name="filter" size={15} /> Filters <Icon name="chevron" size={13} /></button>{filtersOpen && <div className="toolbar-dropdown-panel"><ListFilterPanel posts={posts} filters={listFilters} setFilters={setListFilters} activeCategory={activeCategory} setActiveCategory={setActiveCategory} savedOnly={savedOnly} setSavedOnly={setSavedOnly} onClear={clearAllFilters} open={filtersOpen} onToggle={() => setFiltersOpen(false)} /></div>}</div>}{!myOnly && <div className={`toolbar-dropdown ${savedOpen ? 'is-open' : ''}`}><button type="button" className={`saved-filter-trigger ${savedOpen ? 'is-open' : ''}`} aria-expanded={savedOpen} onClick={() => { setSavedOpen((value) => !value); setFiltersOpen(false); }}><Icon name="bookmark" size={15} /> Saved <span>{posts.filter((post) => post.bookmarked).length}</span><Icon name="chevron" size={13} /></button>{savedOpen && <div className="toolbar-dropdown-panel toolbar-dropdown-panel--saved"><SavedSidebar posts={posts} onSelect={(post) => { setSelectedPostId(post.id); setSavedOpen(false); }} /></div>}</div>}<button type="button" className="member-new-button" onClick={() => navigate(user ? '/opportunities/new' : '/login')}><Icon name="plus" size={15} /> {user ? 'New opportunity' : 'Post a quote request'}</button><button type="button" className="feed-clear-filters" hidden={!anyFilterActive} onClick={clearAllFilters}>Clear filters ↗</button><div className="view-toggle" role="group" aria-label="Feed layout"><button type="button" className={viewMode === 'list' ? 'is-active' : ''} aria-pressed={viewMode === 'list'} onClick={() => setViewMode('list')} title="List view"><Icon name="listView" size={15} /> <span>List</span></button><button type="button" className={viewMode === 'cards' ? 'is-active' : ''} aria-pressed={viewMode === 'cards'} onClick={() => setViewMode('cards')} title="Cards view"><Icon name="gridView" size={15} /> <span>Cards</span></button></div></div></div>
            {visiblePosts.length === 0 && myOnly ? <div className="empty-feed"><span>✦</span><h2>No opportunities yet</h2><p>Quote requests you create will appear here.</p><button type="button" onClick={() => navigate('/opportunities/new')}>Add new opportunity</button></div> : visiblePosts.length === 0 ? <div className="empty-feed"><span>✦</span><h2>{savedOnly ? 'No saved opportunities yet' : anyFilterActive ? 'No quote requests match' : 'No quote requests yet'}</h2><p>{savedOnly ? 'Use the bookmark control on any post to keep it close.' : anyFilterActive ? 'Try a wider budget range, another location, or a different search.' : 'New quote requests will appear here.'}</p><button type="button" onClick={clearAllFilters}>{savedOnly ? 'Browse all opportunities' : anyFilterActive ? 'Clear filters' : 'Refresh'}</button></div> : visiblePosts.map((post) => <OpportunityCard key={post.id} post={post} onLike={toggleLike} onBookmark={toggleBookmark} commentsOpen={commentsOpen === post.id} onToggleComments={toggleComments} draft={draft} setDraft={setDraft} onSubmitComment={submitComment} onOpenDetails={(item) => setSelectedPostId(item.id)} onDelete={myOnly && post.ownerId === user?.id ? () => deleteOpportunity(post) : null} />)}
            <div className="feed-endnote"><span className="footnote-dot" /> All posts, users, and interactions are placeholder content for prototype review.</div>
          </section>
        </div>
      </main>
      <OpportunityDetail post={selectedPost} onClose={() => { setSelectedPostId(null); setCommentsOpen(null); setDraft(''); }} onLike={toggleLike} onBookmark={toggleBookmark} user={user} loggedIn={Boolean(user)} />
      </div>
  );

  if (myOnly) return <AppFrame current="my-opportunities">{feedContent}</AppFrame>;
  if (publicView) return <AppFrame current="home"><><header className="public-feed-header"><a className="public-feed-brand" href="/" onClick={(event) => { event.preventDefault(); navigate('/'); }}><img src="/apx-logo.jpg" alt="APX.ph logo" /><span>APX<span>.ph</span></span></a><a className="public-feed-login" href="/login" onClick={(event) => { event.preventDefault(); navigate('/login'); }}>Log in <Icon name="arrowRight" size={15} /></a></header>{feedContent}</></AppFrame>;
  return <AppFrame current="home">{feedContent}</AppFrame>;
}
