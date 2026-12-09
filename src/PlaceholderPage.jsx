import { useState } from 'react';
import { AppFrame, Icon, navigate } from './shared.jsx';

const pageContent = {
  finances: {
    icon: 'dollar',
    kicker: '04 / money workspace',
    title: 'Finances',
    description: 'A clear home for earnings, pending payments, and financial activity will live here.',
    stats: [['Available balance', '$0.00'], ['Pending', '$0.00'], ['This month', '$0.00']],
    rows: ['Payments and withdrawals', 'Invoices and receipts', 'Tax documents']
  },
  notifications: {
    icon: 'bell',
    kicker: '05 / updates',
    title: 'Notifications',
    description: 'Stay close to replies, contract updates, and opportunities that need your attention.',
    stats: [['Unread updates', '03'], ['Mentions', '01'], ['Saved alerts', '02']],
    rows: ['New message from Maya Chen', 'Contract milestone approved', 'A saved opportunity was updated']
  },
  help: {
    icon: 'help',
    kicker: '06 / support desk',
    title: 'Help',
    description: 'Find practical guidance for your APX.ph workspace, profile, contracts, and community activity.',
    stats: [['Guides', '12'], ['Open requests', '00'], ['Response time', 'Soon']],
    rows: ['Getting started with APX.ph', 'Managing your profile', 'Understanding contracts and payments']
  }
};

function PlaceholderPage({ type }) {
  const [activeRow, setActiveRow] = useState(null);
  const content = pageContent[type];

  return (
    <AppFrame current={type}>
      <main className="placeholder-page" id="top">
        <div className="placeholder-layout">
          <section className="placeholder-hero">
            <div className="placeholder-icon"><Icon name={content.icon} size={24} /></div>
            <span className="section-kicker">{content.kicker}</span>
            <h1>{content.title}<span className="title-dot">.</span></h1>
            <p>{content.description}</p>
            <div className="placeholder-actions">
              <button className="placeholder-primary" type="button" onClick={() => navigate('/opportunities')}>Back to opportunities <Icon name="arrowRight" size={15} /></button>
              <span>Frontend prototype only</span>
            </div>
          </section>

          <section className="placeholder-card" aria-label={`${content.title} preview`}>
            <div className="placeholder-card-heading"><div><span className="section-kicker">Preview</span><h2>Coming together<span className="title-dot">.</span></h2></div><span className="placeholder-index">01</span></div>
            <div className="placeholder-stats">
              {content.stats.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
            </div>
            <div className="placeholder-list">
              <span className="placeholder-list-label">Planned sections</span>
              {content.rows.map((row, index) => (
                <button className={`placeholder-list-row ${activeRow === index ? 'is-active' : ''}`} type="button" key={row} onClick={() => setActiveRow(activeRow === index ? null : index)}>
                  <span className="placeholder-row-number">0{index + 1}</span><strong>{row}</strong><Icon name={activeRow === index ? 'close' : 'arrowRight'} size={15} />
                </button>
              ))}
            </div>
            <p className="placeholder-note"><span /> This screen is a local placeholder and does not connect to a service.</p>
          </section>
        </div>
      </main>
    </AppFrame>
  );
}

export function FinancesPage() { return <PlaceholderPage type="finances" />; }
export function NotificationsPage() { return <PlaceholderPage type="notifications" />; }
export function HelpPage() { return <PlaceholderPage type="help" />; }
