import { useMemo, useState } from 'react';
import { AppFrame, CompactFooter, Icon, navigate } from './shared.jsx';

const peopleSeed = [
  { id: 'p1', name: 'Maya Santos', role: 'Brand strategist', location: 'Manila, Philippines', initials: 'MS', tone: 'lilac', status: 'suggested', note: 'Works across identity, positioning, and practical launch systems.' },
  { id: 'p2', name: 'Theo Alvarez', role: 'Product consultant', location: 'Cebu, Philippines', initials: 'TA', tone: 'sage', status: 'incoming', note: 'Helps small teams turn complex ideas into useful products.' },
  { id: 'p3', name: 'Nina Kim', role: 'Independent illustrator', location: 'Quezon City, Philippines', initials: 'NK', tone: 'butter', status: 'suggested', note: 'Illustration and visual storytelling for thoughtful businesses.' },
  { id: 'p4', name: 'Jules Aquino', role: 'Operations lead', location: 'Davao, Philippines', initials: 'JA', tone: 'rose', status: 'outgoing', note: 'Builds calm, repeatable systems for growing teams.' },
  { id: 'p5', name: 'Sofia Mercado', role: 'Growth partner', location: 'Pasig, Philippines', initials: 'SM', tone: 'photo', status: 'connected', note: 'Partnerships, growth experiments, and community programs.' }
];

function PersonAvatar({ person, large = false }) { return <span className={`network-avatar network-avatar--${person.tone} ${large ? 'network-avatar--large' : ''}`}>{person.initials}</span>; }

function PersonCard({ person, actions = [], onAction, onOpen }) {
  return <article className="network-person-card"><button className="network-person-main" type="button" onClick={onOpen}><PersonAvatar person={person} large /><span className="network-person-copy"><strong>{person.name}</strong><span>{person.role}</span><small>{person.location}</small></span></button><p>{person.note}</p>{actions.length > 0 && <div className={`network-actions ${actions.length > 1 ? 'network-actions--split' : ''}`}>{actions.map((action) => <button className={`network-action ${action === 'Accept' ? 'network-action--accent' : ''}`} type="button" key={action} onClick={() => onAction(action)}>{action === 'Accept' && <Icon name="check" size={15} />}{action === 'Ignore' && <Icon name="close" size={15} />}{action === 'Connect' && <Icon name="plus" size={15} />}{action === 'Cancel' && <Icon name="close" size={15} />}{action}</button>)}</div>}</article>;
}

export default function NetworkPage() {
  const [people, setPeople] = useState(peopleSeed);
  const [filter, setFilter] = useState('Discover');
  const [notice, setNotice] = useState('');
  const visible = useMemo(() => filter === 'Discover' ? people.filter((person) => person.status === 'suggested') : people.filter((person) => person.status === filter.toLowerCase()), [people, filter]);
  const updateStatus = (id, status, message) => { setPeople((current) => current.map((person) => person.id === id ? { ...person, status } : person)); setNotice(message); };
  const openPerson = (person) => { if (person.status === 'connected') navigate('/profile'); else setNotice(`${person.name}'s profile preview is ready to connect.`); };

  return <AppFrame current="network"><div className="site-shell network-page" id="top"><main className="container network-main">
    <header className="network-header"><div><span className="section-kicker">05 / business network</span><h1>Find your <em>people</em><span className="title-dot">.</span></h1><p>Build a useful circle around the work, ideas, and partnerships you want to grow.</p></div><button className="network-invite-button" type="button" onClick={() => setNotice('Share your APX.ph profile link to invite someone new.')}>Invite someone <Icon name="arrowRight" size={16} /></button></header>
    {notice && <div className="network-notice" role="status"><Icon name="checkCircle" size={15} />{notice}</div>}
    <div className="network-layout"><section className="network-content"><div className="network-tabs" role="tablist">{['Discover', 'Incoming', 'Outgoing', 'Connected'].map((item) => <button key={item} className={filter === item ? 'is-active' : ''} type="button" onClick={() => setFilter(item)}>{item}<span>{item === 'Discover' ? people.filter((person) => person.status === 'suggested').length : people.filter((person) => person.status === item.toLowerCase()).length}</span></button>)}</div>
      {filter === 'Discover' && <div className="network-section-heading"><div><span className="section-kicker">Suggested for you</span><h2>People worth knowing</h2></div><span>Based on your profile</span></div>}
      {filter === 'Incoming' && <div className="network-section-heading"><div><span className="section-kicker">Connection requests</span><h2>People reaching out</h2></div><span>Review each request</span></div>}
      {filter === 'Outgoing' && <div className="network-section-heading"><div><span className="section-kicker">Pending requests</span><h2>Connections in progress</h2></div><span>Awaiting a reply</span></div>}
      {filter === 'Connected' && <div className="network-section-heading"><div><span className="section-kicker">Your network</span><h2>People you know</h2></div><span>Click a card to view</span></div>}
      <div className="network-grid">{visible.length ? visible.map((person) => <PersonCard key={person.id} person={person} onOpen={() => openPerson(person)} actions={person.status === 'suggested' ? ['Connect'] : person.status === 'incoming' ? ['Ignore', 'Accept'] : person.status === 'outgoing' ? ['Cancel'] : []} onAction={(action) => updateStatus(person.id, action === 'Accept' ? 'connected' : action === 'Connect' ? 'outgoing' : 'suggested', action === 'Connect' ? `Connection request sent to ${person.name}.` : action === 'Accept' ? `You are now connected with ${person.name}.` : action === 'Ignore' ? `${person.name}'s request was ignored.` : `Request to ${person.name} cancelled.`)} />) : <div className="network-empty"><Icon name="network" size={28} /><h2>No connections here yet.</h2><p>Keep your profile clear and check back as your network grows.</p></div>}</div>
    </section><aside className="network-aside"><div className="network-aside-card network-aside-card--dark"><span className="section-kicker">Your network</span><strong>{people.filter((person) => person.status === 'connected').length + 1}</strong><p>People in your APX.ph circle, with room to make the next useful connection.</p><button type="button" onClick={() => setFilter('Connected')}>View connections <Icon name="arrowRight" size={15} /></button></div><div className="network-aside-card"><span className="section-kicker">Network note</span><h3>Good introductions are specific.</h3><p>Say what you do, what you are looking for, and how a conversation could be useful for both sides.</p></div></aside></div>
    </main><CompactFooter /></div></AppFrame>;
}
