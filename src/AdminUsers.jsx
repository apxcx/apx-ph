import { useEffect, useMemo, useState } from 'react';
import { AppFrame, CompactFooter, Icon } from './shared.jsx';
import { supabase } from './supabase.js';

const emptyForm = { email: '', password: '', display_name: '', role: 'profile' };

function formatDate(value) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value));
}

function roleFor(user) {
  return user.app_metadata?.role || user.user_metadata?.role || 'member';
}

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const callAdmin = async (body) => {
    const workerUrl = import.meta.env.VITE_ADMIN_WORKER_URL;
    if (!supabase || !workerUrl) throw new Error('The Cloudflare user-management Worker is not configured for this deployment.');
    const { data: { session } } = await supabase.auth.getSession();
    if (!session?.access_token) throw new Error('Your session has expired. Please sign in again.');
    const response = await fetch(workerUrl, { method: 'POST', headers: { Authorization: `Bearer ${session.access_token}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || data?.error) throw new Error(data?.error || 'The Cloudflare user-management Worker failed.');
    return data;
  };

  const loadUsers = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await callAdmin({ action: 'list' });
      setUsers(data.users || []);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadUsers(); }, []);

  const filteredUsers = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return users;
    return users.filter((user) => [user.email, user.user_metadata?.display_name, roleFor(user)].filter(Boolean).join(' ').toLowerCase().includes(normalized));
  }, [query, users]);

  const runAction = async (key, body, message) => {
    setWorking(key);
    setError('');
    setNotice('');
    try {
      await callAdmin(body);
      setNotice(message);
      await loadUsers();
    } catch (actionError) {
      setError(actionError.message);
    } finally {
      setWorking('');
    }
  };

  const createUser = async (event) => {
    event.preventDefault();
    await runAction('create', { action: 'create', ...form }, 'User created and email confirmed.');
    setForm(emptyForm);
    setShowCreate(false);
  };

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  return (
    <AppFrame current="admin">
      <div className="site-shell admin-shell" id="top">
        <main className="container admin-main">
          <header className="admin-header">
            <div>
              <span className="section-kicker">APX.ph / Admin dashboard</span>
              <h1>Admin <em>Dashboard</em><span className="title-dot">.</span></h1>
              <p>Keep the business network healthy, review member access, and make the next account action clear.</p>
            </div>
            <button className="admin-primary-button" type="button" onClick={() => setShowCreate(true)}><Icon name="plus" size={16} /> Add user</button>
          </header>

          <section className="admin-summary-grid" aria-label="Workspace summary">
            <div className="admin-summary-card"><span>Total members</span><strong>{users.length}</strong><small>Accounts in Supabase Auth</small></div>
            <div className="admin-summary-card"><span>Active</span><strong>{users.filter((user) => user.email_confirmed_at && !(user.banned_until && new Date(user.banned_until) > new Date())).length}</strong><small>Ready to sign in</small></div>
            <div className="admin-summary-card"><span>Needs attention</span><strong>{users.filter((user) => !user.email_confirmed_at || Boolean(user.banned_until && new Date(user.banned_until) > new Date())).length}</strong><small>Unconfirmed or suspended</small></div>
            <div className="admin-summary-card"><span>Admins</span><strong>{users.filter((user) => roleFor(user) === 'admin').length}</strong><small>Privileged workspace accounts</small></div>
          </section>

          <section className="admin-dashboard-grid" aria-label="Admin dashboard details">
            <article className="admin-dashboard-card admin-dashboard-card--activity"><div className="admin-dashboard-card-heading"><div><span className="section-kicker">Latest members</span><h2>Recent activity</h2></div><span className="admin-dashboard-index">{users.length ? `${Math.min(users.length, 4)} latest` : 'No activity'}</span></div>{users.length === 0 ? <p className="admin-dashboard-empty">Member activity will appear here after the directory loads.</p> : <div className="admin-recent-list">{[...users].sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)).slice(0, 4).map((member) => <div className="admin-recent-row" key={member.id}><span className="admin-avatar">{(member.user_metadata?.display_name || member.email || '?').slice(0, 1).toUpperCase()}</span><div><strong>{member.user_metadata?.display_name || member.email?.split('@')[0]}</strong><small>{member.email}</small></div><time>{formatDate(member.created_at)}</time></div>)}</div>}</article>
            <article className="admin-dashboard-card admin-dashboard-card--quick"><div className="admin-dashboard-card-heading"><div><span className="section-kicker">Shortcuts</span><h2>Quick actions</h2></div><span className="admin-dashboard-index">01 / 03</span></div><div className="admin-quick-actions"><button type="button" onClick={() => setShowCreate(true)}><span><Icon name="plus" size={15} /></span><strong>Add a user</strong><small>Create a confirmed workspace account</small><Icon name="arrowRight" size={14} /></button><button type="button" onClick={loadUsers}><span><Icon name="arrowRight" size={15} /></span><strong>Refresh directory</strong><small>Pull the latest account state</small><Icon name="arrowRight" size={14} /></button></div></article>
          </section>

          <section className="admin-panel">
            <div className="admin-panel-toolbar">
              <div><span className="section-kicker">Directory</span><h2>All users</h2></div>
              <label className="admin-search"><Icon name="search" size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by email, name, or role" /></label>
            </div>
            {error && <div className="admin-alert admin-alert--error" role="alert"><Icon name="close" size={15} />{error}</div>}
            {notice && <div className="admin-alert admin-alert--success" role="status"><Icon name="check" size={15} />{notice}</div>}
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>User</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
                <tbody>
                  {loading ? <tr><td colSpan="5" className="admin-empty">Loading users…</td></tr> : filteredUsers.length === 0 ? <tr><td colSpan="5" className="admin-empty">No users match this search.</td></tr> : filteredUsers.map((user) => {
                    const role = roleFor(user);
                    const banned = Boolean(user.banned_until && new Date(user.banned_until) > new Date());
                    const isWorking = working === user.id;
                    return <tr key={user.id}>
                      <td><div className="admin-user-cell"><span className="admin-avatar">{(user.user_metadata?.display_name || user.email || '?').slice(0, 1).toUpperCase()}</span><div><strong>{user.user_metadata?.display_name || user.email?.split('@')[0]}</strong><small>{user.email}</small></div></div></td>
                      <td><select className="admin-role-select" value={role} disabled={isWorking} onChange={(event) => runAction(user.id, { action: 'update', user_id: user.id, role: event.target.value }, 'Role updated.')}><option value="member">Member</option><option value="profile">Profile</option><option value="admin">Admin</option></select></td>
                      <td><span className={`admin-status ${banned ? 'admin-status--blocked' : user.email_confirmed_at ? 'admin-status--active' : 'admin-status--pending'}`}><i />{banned ? 'Suspended' : user.email_confirmed_at ? 'Active' : 'Unconfirmed'}</span></td>
                      <td className="admin-muted">{formatDate(user.created_at)}</td>
                      <td><div className="admin-actions">
                        {!user.email_confirmed_at && <button type="button" disabled={isWorking} onClick={() => runAction(user.id, { action: 'update', user_id: user.id, confirm_email: true }, 'Email marked as confirmed.')} title="Confirm email"><Icon name="checkCircle" size={15} /></button>}
                        <button type="button" disabled={isWorking} onClick={() => runAction(user.id, { action: 'update', user_id: user.id, banned: !banned }, banned ? 'User reactivated.' : 'User suspended.')} title={banned ? 'Reactivate user' : 'Suspend user'}><Icon name={banned ? 'check' : 'close'} size={15} /></button>
                        <button className="admin-action-danger" type="button" disabled={isWorking} onClick={() => { if (window.confirm(`Delete ${user.email}? This cannot be undone.`)) runAction(user.id, { action: 'delete', user_id: user.id }, 'User deleted.'); }} title="Delete user"><Icon name="close" size={15} /></button>
                      </div></td>
                    </tr>;
                  })}
                </tbody>
              </table>
            </div>
            <div className="admin-panel-foot"><span><i className="admin-live-dot" /> Changes are applied through a protected Cloudflare Worker.</span><button type="button" onClick={loadUsers}><Icon name="arrowRight" size={14} /> Refresh directory</button></div>
          </section>
        </main>
        <CompactFooter />
      </div>

      {showCreate && <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowCreate(false); }}>
        <form className="admin-modal" onSubmit={createUser}>
          <button className="admin-modal-close" type="button" onClick={() => setShowCreate(false)} aria-label="Close"><Icon name="close" size={17} /></button>
          <span className="section-kicker">New account</span><h2>Add a user<span className="title-dot">.</span></h2><p>Create a confirmed account for the APX.ph workspace.</p>
          <label>Email address<input type="email" required value={form.email} onChange={(event) => updateField('email', event.target.value)} placeholder="person@apx.ph" /></label>
          <label>Temporary password<input type="password" required minLength="8" value={form.password} onChange={(event) => updateField('password', event.target.value)} placeholder="At least 8 characters" /></label>
          <label>Display name<input value={form.display_name} onChange={(event) => updateField('display_name', event.target.value)} placeholder="Optional name" /></label>
          <label>Role<select value={form.role} onChange={(event) => updateField('role', event.target.value)}><option value="profile">Profile</option><option value="member">Member</option><option value="admin">Admin</option></select></label>
          <button className="admin-primary-button admin-primary-button--full" type="submit" disabled={working === 'create'}>{working === 'create' ? 'Creating…' : 'Create account'} <Icon name="arrowRight" size={15} /></button>
        </form>
      </div>}
    </AppFrame>
  );
}
