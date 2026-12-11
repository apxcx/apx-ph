import { useEffect, useMemo, useState } from 'react';
import { AppFrame, Icon, navigate } from './shared.jsx';
import { supabase } from './supabase.js';

const fallbackTones = ['lilac', 'sage', 'butter', 'rose'];

function mapMember(user, index) {
  const metadata = user.user_metadata || {};
  const name = metadata.display_name || user.email?.split('@')[0] || 'APX.ph member';
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase() || 'AP';
  return {
    id: user.id,
    name,
    email: user.email || '',
    role: metadata.role || 'APX.ph member',
    location: metadata.location || 'Location not provided',
    initials,
    image: metadata.avatar_url || '',
    tone: fallbackTones[index % fallbackTones.length],
    status: 'suggested',
    note: metadata.bio || 'A registered member of the APX.ph business network.',
    profile: user
  };
}

function PersonAvatar({ person, large = false }) {
  return person.image
    ? <img className={`network-avatar network-avatar--image ${large ? 'network-avatar--large' : ''}`} src={person.image} alt={`${person.name} profile`} />
    : <span className={`network-avatar network-avatar--${person.tone} ${large ? 'network-avatar--large' : ''}`}>{person.initials}</span>;
}

function PersonCard({ person, actions = [], onAction, onOpen }) {
  return <article className="network-person-card">
    <button className="network-person-main" type="button" onClick={onOpen}>
      <PersonAvatar person={person} large />
      <span className="network-person-copy"><strong>{person.name}</strong><span>{person.role}</span><small>{person.location}</small></span>
    </button>
    <p>{person.note}</p>
    {actions.length > 0 && <div className={`network-actions ${actions.length > 1 ? 'network-actions--split' : ''}`}>{actions.map((action) => <button className={`network-action ${action === 'Accept' ? 'network-action--accent' : ''}`} type="button" key={action} onClick={() => onAction(action)}>{action === 'Accept' && <Icon name="check" size={15} />}{action === 'Ignore' && <Icon name="close" size={15} />}{action === 'Connect' && <Icon name="plus" size={15} />}{action === 'Cancel' && <Icon name="close" size={15} />}{action}</button>)}</div>}
  </article>;
}

export default function NetworkPage() {
  const [people, setPeople] = useState([]);
  const [filter, setFilter] = useState('Discover');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [currentUserId, setCurrentUserId] = useState('');

  useEffect(() => {
    let mounted = true;
    async function loadMembers() {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;
      setCurrentUserId(session.user.id);
      const response = await fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.access_token}` }, body: JSON.stringify({ action: 'directory' }) });
      const payload = await response.json().catch(() => ({}));
      if (!mounted) return;
      if (!response.ok) { setLoadError(payload.error || 'Unable to load registered members.'); setLoading(false); return; }
      const { data: connectionRows, error: connectionError } = await supabase.from('network_connections').select('id, requester_id, recipient_id, status, created_at, updated_at').or(`requester_id.eq.${session.user.id},recipient_id.eq.${session.user.id}`);
      if (connectionError) { setLoadError(connectionError.message || 'Unable to load connection requests.'); setLoading(false); return; }
      const statusByMember = new Map();
      (connectionRows || []).forEach((connection) => {
        const otherId = connection.requester_id === session.user.id ? connection.recipient_id : connection.requester_id;
        let status = 'suggested';
        if (connection.status === 'connected') status = 'connected';
        else if (connection.status === 'pending') status = connection.requester_id === session.user.id ? 'outgoing' : 'incoming';
        statusByMember.set(otherId, { ...connection, status });
      });
      setPeople((payload.users || []).map(mapMember).filter((person) => person.id !== session.user.id).map((person) => ({ ...person, connection: statusByMember.get(person.id) || null, status: statusByMember.get(person.id)?.status || 'suggested' })));
      setLoading(false);
    }
    loadMembers().catch(() => { if (mounted) { setLoadError('Unable to load registered members.'); setLoading(false); } });
    return () => { mounted = false; };
  }, []);

  const visible = useMemo(() => filter === 'Discover' ? people.filter((person) => person.status === 'suggested') : people.filter((person) => person.status === filter.toLowerCase()), [people, filter]);
  const updateStatus = async (id, action) => {
    if (!currentUserId) return;
    setNotice('');
    setLoadError('');
    const person = people.find((item) => item.id === id);
    if (!person) return;
    let result;
    if (action === 'Connect') {
      result = person.connection?.requester_id === currentUserId
        ? await supabase.from('network_connections').update({ status: 'pending' }).eq('id', person.connection.id).eq('requester_id', currentUserId)
        : await supabase.from('network_connections').insert({ requester_id: currentUserId, recipient_id: id, status: 'pending' });
    } else if (action === 'Accept') {
      result = await supabase.from('network_connections').update({ status: 'connected' }).eq('id', person.connection?.id).eq('recipient_id', currentUserId);
    } else if (action === 'Ignore') {
      result = await supabase.from('network_connections').update({ status: 'ignored' }).eq('id', person.connection?.id).eq('recipient_id', currentUserId);
    } else if (action === 'Cancel') {
      result = await supabase.from('network_connections').update({ status: 'cancelled' }).eq('id', person.connection?.id).eq('requester_id', currentUserId);
    }
    if (result?.error) { setLoadError(result.error.message || 'Unable to update this connection.'); return; }
    const messages = { Connect: `Connection request sent to ${person.name}.`, Accept: `You are now connected with ${person.name}.`, Ignore: `${person.name}'s request was ignored.`, Cancel: `Request to ${person.name} cancelled.` };
    setNotice(messages[action]);
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
      const { data: connectionRows } = await supabase.from('network_connections').select('id, requester_id, recipient_id, status, created_at, updated_at').or(`requester_id.eq.${session.user.id},recipient_id.eq.${session.user.id}`);
      const statusByMember = new Map();
      (connectionRows || []).forEach((connection) => {
        const otherId = connection.requester_id === session.user.id ? connection.recipient_id : connection.requester_id;
        const status = connection.status === 'connected' ? 'connected' : connection.status === 'pending' ? (connection.requester_id === session.user.id ? 'outgoing' : 'incoming') : 'suggested';
        statusByMember.set(otherId, { ...connection, status });
      });
      setPeople((current) => current.map((item) => ({ ...item, connection: statusByMember.get(item.id) || null, status: statusByMember.get(item.id)?.status || 'suggested' })));
    }
  };
  const openPerson = (person) => navigate(`/profile/${person.id}`);

  return <AppFrame current="network"><div className="site-shell network-page" id="top"><main className="container network-main">
    <header className="network-header"><div><span className="section-kicker">05 / business network</span><h1>Find your <em>people</em><span className="title-dot">.</span></h1><p>Build a useful circle around the work, ideas, and partnerships you want to grow.</p></div><button className="network-invite-button" type="button" onClick={() => setNotice('Share your APX.ph profile link to invite someone new.')}>Invite someone <Icon name="arrowRight" size={16} /></button></header>
    {notice && <div className="network-notice" role="status"><Icon name="checkCircle" size={15} />{notice}</div>}
    {loadError && <div className="network-notice network-notice--error" role="alert"><Icon name="close" size={15} />{loadError}</div>}
    <div className="network-layout"><section className="network-content"><div className="network-tabs" role="tablist">{['Discover', 'Incoming', 'Outgoing', 'Connected'].map((item) => <button key={item} className={filter === item ? 'is-active' : ''} type="button" onClick={() => setFilter(item)}>{item}<span>{item === 'Discover' ? people.filter((person) => person.status === 'suggested').length : people.filter((person) => person.status === item.toLowerCase()).length}</span></button>)}</div>
      {filter === 'Discover' && <div className="network-section-heading"><div><span className="section-kicker">Registered members</span><h2>Professionals worth knowing</h2></div><span>Click a card to view their profile</span></div>}
      {filter === 'Incoming' && <div className="network-section-heading"><div><span className="section-kicker">Connection requests</span><h2>People reaching out</h2></div><span>Review each request</span></div>}
      {filter === 'Outgoing' && <div className="network-section-heading"><div><span className="section-kicker">Pending requests</span><h2>Connections in progress</h2></div><span>Awaiting a reply</span></div>}
      {filter === 'Connected' && <div className="network-section-heading"><div><span className="section-kicker">Your network</span><h2>People you know</h2></div><span>Click a card to view</span></div>}
      <div className="network-grid">{loading ? <div className="network-empty"><Icon name="network" size={28} /><h2>Loading registered members…</h2><p>Reading the current APX.ph directory.</p></div> : visible.length ? visible.map((person) => <PersonCard key={person.id} person={person} onOpen={() => openPerson(person)} actions={person.status === 'suggested' ? ['Connect'] : person.status === 'incoming' ? ['Ignore', 'Accept'] : person.status === 'outgoing' ? ['Cancel'] : []} onAction={updateStatus} />) : <div className="network-empty"><Icon name="network" size={28} /><h2>No members in this view yet.</h2><p>Registered APX.ph members will appear here as their profiles are completed.</p></div>}</div>
    </section><aside className="network-aside"><div className="network-aside-card network-aside-card--dark"><span className="section-kicker">Your network</span><strong>{people.filter((person) => person.status === 'connected').length + 1}</strong><p>People in your APX.ph circle, with room to make the next useful connection.</p><button type="button" onClick={() => setFilter('Connected')}>View connections <Icon name="arrowRight" size={15} /></button></div><div className="network-aside-card"><span className="section-kicker">Network note</span><h3>Good introductions are specific.</h3><p>Say what you do, what you are looking for, and how a conversation could be useful for both sides.</p></div></aside></div>
    </main></div></AppFrame>;
}
