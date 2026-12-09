import { useState } from 'react';
import { AppFrame, Icon, navigate } from './shared.jsx';

const contracts = [
  {
    id: 'contract-1',
    label: 'Contract 1',
    client: 'Placeholder Studio',
    title: 'Editorial website design and build',
    initials: 'PS',
    tone: 'photo',
    status: 'Active',
    statusKey: 'active',
    rate: '$1,800 fixed',
    contractId: 'APX-2401',
    start: 'Oct 12, 2026',
    due: 'Nov 30, 2026',
    progress: 64,
    category: 'Web Design',
    description: 'A calm, editorial website for a small independent studio. The engagement covers the content structure, visual direction, responsive homepage, and a thoughtful launch handoff.',
    scope: [
      'Shape the site structure and page hierarchy',
      'Create the visual direction, type, and image system',
      'Build the responsive homepage and a reusable page template'
    ],
    milestones: [
      { label: 'Discovery and content outline', date: 'Oct 18', state: 'complete' },
      { label: 'Visual direction review', date: 'Nov 04', state: 'complete' },
      { label: 'Responsive build and handoff', date: 'Nov 30', state: 'pending' }
    ],
    terms: [
      { label: 'Contract type', value: 'Fixed price' },
      { label: 'Payment', value: 'Milestone based' },
      { label: 'Revision rounds', value: '2 included' }
    ],
    payments: [
      { label: 'Approved', value: '$1,150.00' },
      { label: 'Next milestone', value: '$650.00' }
    ],
    activity: [
      { label: 'Contract started', detail: 'Oct 12, 2026', state: 'complete' },
      { label: 'Second milestone approved', detail: 'Nov 04, 2026', state: 'complete' },
      { label: 'Final handoff', detail: 'Due Nov 30, 2026', state: 'pending' }
    ]
  },
  {
    id: 'contract-2',
    label: 'Contract 2',
    client: 'Northline Tools',
    title: 'Product launch content partner',
    initials: 'NT',
    tone: 'gray',
    status: 'In review',
    statusKey: 'review',
    rate: '$95 / hr',
    contractId: 'APX-2388',
    start: 'Nov 02, 2026',
    due: 'Dec 18, 2026',
    progress: 42,
    category: 'Marketing',
    description: 'A focused launch partnership for a small product team. The work turns the product story into a clear content set, a lightweight channel plan, and a launch sequence that feels human instead of noisy.',
    scope: [
      'Clarify the product story and audience promise',
      'Build a small content set for web, email, and social',
      'Create a launch sequence with owners and timing'
    ],
    milestones: [
      { label: 'Positioning workshop', date: 'Nov 08', state: 'complete' },
      { label: 'Content draft review', date: 'Nov 26', state: 'pending' },
      { label: 'Launch sequence handoff', date: 'Dec 18', state: 'pending' }
    ],
    terms: [
      { label: 'Contract type', value: 'Hourly' },
      { label: 'Weekly limit', value: '12 hours' },
      { label: 'Billing cycle', value: 'Weekly' }
    ],
    payments: [
      { label: 'In review', value: '$1,140.00' },
      { label: 'Next invoice', value: 'Dec 02, 2026' }
    ],
    activity: [
      { label: 'Contract started', detail: 'Nov 02, 2026', state: 'complete' },
      { label: 'Positioning approved', detail: 'Nov 08, 2026', state: 'complete' },
      { label: 'Content review', detail: 'Due Nov 26, 2026', state: 'pending' }
    ]
  },
  {
    id: 'contract-3',
    label: 'Contract 3',
    client: 'Field Notes',
    title: 'Member journey research sprint',
    initials: 'FN',
    tone: 'gray',
    status: 'Completed',
    statusKey: 'completed',
    rate: '$2,400 fixed',
    contractId: 'APX-2260',
    start: 'Aug 19, 2026',
    due: 'Sep 30, 2026',
    progress: 100,
    category: 'Consulting',
    description: 'A short research sprint to understand the member journey, identify the points that create friction, and leave the team with a prioritized set of next moves.',
    scope: [
      'Audit the current member journey and touchpoints',
      'Interview six members and synthesize the patterns',
      'Present a prioritized experience roadmap'
    ],
    milestones: [
      { label: 'Research plan', date: 'Aug 24', state: 'complete' },
      { label: 'Member interviews', date: 'Sep 12', state: 'complete' },
      { label: 'Final roadmap presentation', date: 'Sep 30', state: 'complete' }
    ],
    terms: [
      { label: 'Contract type', value: 'Fixed price' },
      { label: 'Payment', value: 'Paid in full' },
      { label: 'Final files', value: 'Delivered' }
    ],
    payments: [
      { label: 'Paid to date', value: '$2,400.00' },
      { label: 'Balance', value: '$0.00' }
    ],
    activity: [
      { label: 'Contract started', detail: 'Aug 19, 2026', state: 'complete' },
      { label: 'Research delivered', detail: 'Sep 30, 2026', state: 'complete' },
      { label: 'Contract closed', detail: 'Oct 02, 2026', state: 'complete' }
    ]
  },
  {
    id: 'contract-4',
    label: 'Contract 4',
    client: 'Small Hours',
    title: 'Brand identity exploration',
    initials: 'SH',
    tone: 'photo',
    status: 'Draft',
    statusKey: 'draft',
    rate: '$1,200 fixed',
    contractId: 'APX-2412',
    start: 'Not started',
    due: 'Jan 15, 2027',
    progress: 12,
    category: 'Brand Design',
    description: 'An early-stage identity engagement for a new community project. The scope is still being shaped around a monogram, a restrained color system, and a small set of launch-ready brand applications.',
    scope: [
      'Explore the monogram and core mark',
      'Build a restrained color and type system',
      'Prepare a small set of launch applications'
    ],
    milestones: [
      { label: 'Brief alignment', date: 'Dec 08', state: 'complete' },
      { label: 'First direction review', date: 'Dec 20', state: 'pending' },
      { label: 'Final identity handoff', date: 'Jan 15', state: 'pending' }
    ],
    terms: [
      { label: 'Contract type', value: 'Fixed price' },
      { label: 'Payment', value: 'Not started' },
      { label: 'Revision rounds', value: '2 included' }
    ],
    payments: [
      { label: 'Deposit', value: '$0.00' },
      { label: 'Proposed total', value: '$1,200.00' }
    ],
    activity: [
      { label: 'Draft created', detail: 'Dec 05, 2026', state: 'complete' },
      { label: 'Awaiting client review', detail: 'Not started', state: 'pending' },
      { label: 'Project kickoff', detail: 'After approval', state: 'pending' }
    ]
  }
];

function ContractAvatar({ initials, tone }) {
  return <span className={`contract-avatar contract-avatar--${tone}`}>{initials}</span>;
}

function MessagesPage() {
  return (
    <AppFrame current="messages">
      <main className="messages-placeholder-page">
        <section className="messages-placeholder-card" aria-labelledby="messages-placeholder-title">
          <span className="messages-placeholder-icon"><Icon name="messages" size={28} /></span>
          <span className="section-kicker">Messages workspace</span>
          <h1 id="messages-placeholder-title">Messages are<br /><em>coming soon.</em></h1>
          <p>This is a placeholder screen for the community inbox. The final Messages experience will live here later, without the detailed reference layout for now.</p>
          <div className="messages-placeholder-actions">
            <button className="messages-placeholder-button" type="button" onClick={() => navigate('/contracts')}>View contracts <Icon name="arrowRight" size={16} /></button>
            <span>Placeholder screen only</span>
          </div>
          <div className="messages-placeholder-note"><span /> No conversations or account data are connected.</div>
        </section>
      </main>
    </AppFrame>
  );
}

function ContractsPage() {
  const [selectedId, setSelectedId] = useState(contracts[0].id);
  const selected = contracts.find((contract) => contract.id === selectedId) || contracts[0];

  return (
    <AppFrame current="contracts">
      <main className="contracts-page" id="top">
        <div className="contracts-shell">
          <aside className="contracts-list-panel" aria-label="Contract list">
            <header className="contracts-list-header">
              <span className="section-kicker">Community workspace</span>
              <h1>Contracts<span className="title-dot">.</span></h1>
              <p>{contracts.length} placeholder contracts</p>
            </header>

            <div className="contracts-list">
              {contracts.map((contract) => (
                <button
                  className={`contracts-list-item ${selected.id === contract.id ? 'is-active' : ''}`}
                  type="button"
                  key={contract.id}
                  onClick={() => setSelectedId(contract.id)}
                  aria-pressed={selected.id === contract.id}
                >
                  <span className="contracts-list-top">
                    <span className="contracts-list-label">{contract.label}</span>
                    <span className={`contracts-status contracts-status--${contract.statusKey}`}>{contract.status}</span>
                  </span>
                  <span className="contracts-list-title">{contract.title}</span>
                  <span className="contracts-list-client">{contract.client}</span>
                  <span className="contracts-list-meta"><span>{contract.rate}</span><span>Due {contract.due}</span></span>
                </button>
              ))}
            </div>

            <div className="contracts-list-note"><span /> All contracts and details are placeholder content for prototype review.</div>
          </aside>

          <section className="contracts-detail-panel" aria-label={`${selected.label} details`}>
            <header className="contracts-detail-header">
              <div>
                <div className="contracts-detail-kicker">
                  <span>{selected.label}</span>
                  <i>·</i>
                  <span>{selected.contractId}</span>
                </div>
                <h2>{selected.title}</h2>
                <p>{selected.client} <i>·</i> {selected.category}</p>
              </div>
              <div className="contracts-header-actions">
                <span className={`contracts-status contracts-status--${selected.statusKey}`}>{selected.status}</span>
                <button className="contracts-icon-button" type="button" aria-label="Contract options"><Icon name="more" size={20} /></button>
              </div>
            </header>

            <div className="contracts-detail-scroll" key={selected.id}>
              <div className="contracts-summary-grid">
                <div><span>Contract value</span><strong>{selected.rate}</strong><small>{selected.status === 'Completed' ? 'Paid in full' : 'Placeholder value'}</small></div>
                <div><span>Timeline</span><strong>{selected.progress}%</strong><small>Estimated progress</small></div>
                <div><span>Started</span><strong>{selected.start}</strong><small>Contract start</small></div>
                <div><span>Due</span><strong>{selected.due}</strong><small>Final milestone</small></div>
              </div>

              <div className="contracts-detail-columns">
                <div className="contracts-detail-main">
                  <section className="contracts-section">
                    <span className="contracts-section-label">Overview</span>
                    <p>{selected.description}</p>
                    <div className="contracts-progress"><span style={{ width: `${selected.progress}%` }} /></div>
                  </section>

                  <section className="contracts-section">
                    <span className="contracts-section-label">Scope of work</span>
                    <ul className="contracts-scope-list">
                      {selected.scope.map((item) => <li key={item}><span><Icon name="check" size={13} /></span>{item}</li>)}
                    </ul>
                  </section>

                  <section className="contracts-section">
                    <span className="contracts-section-label">Milestones</span>
                    <div className="contracts-milestone-list">
                      {selected.milestones.map((milestone) => (
                        <div className="contracts-milestone" key={milestone.label}>
                          <span className={`contracts-milestone-icon contracts-milestone-icon--${milestone.state}`}><Icon name={milestone.state === 'complete' ? 'check' : 'clock'} size={14} /></span>
                          <div><strong>{milestone.label}</strong><span>{milestone.date} · {milestone.state === 'complete' ? 'Approved' : 'Upcoming'}</span></div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <div className="contracts-detail-actions">
                    <button className="contracts-primary-button" type="button">Message client <Icon name="arrowRight" size={15} /></button>
                    <button className="contracts-secondary-button" type="button"><Icon name="document" size={15} /> Download summary</button>
                  </div>
                </div>

                <aside className="contracts-detail-side">
                  <section className="contracts-info-card">
                    <div className="contracts-info-heading"><span className="contracts-section-label">Client</span><Icon name="people" size={16} /></div>
                    <div className="contracts-client"><ContractAvatar initials={selected.initials} tone={selected.tone} /><div><strong>{selected.client}</strong><span>Community member</span></div></div>
                  </section>

                  <section className="contracts-info-card">
                    <span className="contracts-section-label">Terms</span>
                    <div className="contracts-info-list">{selected.terms.map((term) => <div key={term.label}><span>{term.label}</span><strong>{term.value}</strong></div>)}</div>
                  </section>

                  <section className="contracts-info-card">
                    <div className="contracts-info-heading"><span className="contracts-section-label">Payments</span><Icon name="dollar" size={16} /></div>
                    <div className="contracts-info-list">{selected.payments.map((payment) => <div key={payment.label}><span>{payment.label}</span><strong>{payment.value}</strong></div>)}</div>
                  </section>

                  <section className="contracts-info-card">
                    <span className="contracts-section-label">Activity</span>
                    <div className="contracts-activity">
                      {selected.activity.map((item, index) => (
                        <div className={`contracts-activity-item contracts-activity-item--${item.state}`} key={item.label}>
                          <span className="contracts-activity-marker"><Icon name={item.state === 'complete' ? 'check' : 'clock'} size={12} /></span>
                          <div><strong>{item.label}</strong><span>{item.detail}</span></div>
                          {index < selected.activity.length - 1 && <i />}
                        </div>
                      ))}
                    </div>
                  </section>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </main>
    </AppFrame>
  );
}

export { MessagesPage, ContractsPage };
