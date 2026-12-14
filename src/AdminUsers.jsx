import { useEffect, useMemo, useState } from 'react';
import { AppFrame, Icon, navigate } from './shared.jsx';
import { supabase } from './supabase.js';

const emptyForm = { email: '', password: '', display_name: '', role: 'profile' };
const emptyEditForm = { user_id: '', email: '', username: '', password: '', role: 'member' };
const defaultAdminWorkerUrl = '/api/admin';

function formatDate(value) {
  if (!value) return '—';
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value));
}

function roleFor(user) {
  return user.app_metadata?.role || user.user_metadata?.role || 'member';
}

export default function AdminUsers({ mode = 'dashboard' }) {
  const [users, setUsers] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [working, setWorking] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [showEdit, setShowEdit] = useState(false);
  const [editForm, setEditForm] = useState(emptyEditForm);
  const logout = async () => {
    await supabase?.auth.signOut();
    navigate('/login');
  };

  const callAdmin = async (body) => {
    const workerUrl = import.meta.env.VITE_ADMIN_WORKER_URL || defaultAdminWorkerUrl;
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

  useEffect(() => {
    loadUsers();
    const refreshWhenVisible = () => { if (document.visibilityState === 'visible') loadUsers(); };
    const interval = window.setInterval(loadUsers, 30000);
    window.addEventListener('focus', refreshWhenVisible);
    document.addEventListener('visibilitychange', refreshWhenVisible);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener('focus', refreshWhenVisible);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
    };
  }, []);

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
      return true;
    } catch (actionError) {
      setError(actionError.message);
      return false;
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

  const openEdit = (user) => {
    setEditForm({ user_id: user.id, email: user.email || '', username: user.user_metadata?.username || '', password: '', role: roleFor(user) });
    setError('');
    setNotice('');
    setShowEdit(true);
  };

  const updateUser = async (event) => {
    event.preventDefault();
    const username = editForm.username.trim().replace(/^@/, '').toLowerCase();
    if (username && !/^[a-z0-9._-]{3,40}$/.test(username)) {
      setError('Username must be 3–40 characters using letters, numbers, dots, underscores, or hyphens.');
      return;
    }
    if (editForm.password && editForm.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    const changes = { action: 'update', user_id: editForm.user_id, username, role: editForm.role };
    if (editForm.password) changes.password = editForm.password;
    const saved = await runAction(editForm.user_id, changes, 'User details updated.');
    if (saved) {
      setEditForm(emptyEditForm);
      setShowEdit(false);
    }
  };

  const updateField = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  return (
    <AppFrame current="admin-dashboard">
      <div className="site-shell admin-shell" id="top">
        <main className="container admin-main">
          <header className="admin-reference-topbar"><div><span>Administrator · APX.ph Business Network</span><strong>{mode === 'users' ? 'User management' : 'Admin dashboard'}</strong></div><div className="admin-header-actions"><div className="admin-account-pill"><span>A1</span><div><strong>APX 1</strong><small>Administrator</small></div><span>⌄</span></div><button className="admin-logout-button" type="button" onClick={logout}><Icon name="login" size={15} /> Log out</button></div></header>

          <section className="admin-welcome"><div><span className="admin-welcome-kicker"><i /> {mode === 'users' ? 'Directory / access control' : `Admin dashboard · ${formatDate(new Date())}`}</span><h1>{mode === 'users' ? 'Manage members' : <>Good morning, APX<span className="title-dot">.</span></>}</h1><p>{mode === 'users' ? 'Create, review, and manage access for the APX.ph business network.' : 'The full picture for APX.ph — members, access, and the business network.'}</p></div><div className="admin-welcome-actions">{mode === 'users' ? <button className="admin-secondary-button" type="button" onClick={() => navigate('/admin')}>Admin dashboard</button> : <button className="admin-secondary-button" type="button" onClick={() => navigate('/admin/users')}>Manage users</button>}<button className="admin-primary-button" type="button" onClick={() => setShowCreate(true)}><Icon name="plus" size={16} /> Add user</button></div></section>
          {error && mode === 'dashboard' && <div className="admin-alert admin-alert--error" role="alert"><Icon name="close" size={15} />{error}</div>}

          {mode === 'dashboard' && <section className="admin-dashboard-metrics" aria-label="Workspace summary">
            <div className="admin-metric-card"><span className="admin-metric-icon"><Icon name="people" size={17} /></span><span className="admin-metric-label">Total members</span><strong>{String(users.length).padStart(2, '0')}</strong><small>{users.filter((user) => roleFor(user) === 'admin').length} admin · {users.length} total accounts</small><span className="admin-metric-arrow">↗</span></div>
            <div className="admin-metric-card admin-metric-card--dark"><span className="admin-metric-icon"><Icon name="checkCircle" size={17} /></span><span className="admin-metric-label">Active accounts</span><strong>{String(users.filter((user) => user.email_confirmed_at && !(user.banned_until && new Date(user.banned_until) > new Date())).length).padStart(2, '0')}</strong><small>{users.filter((user) => user.email_confirmed_at).length} confirmed · ready to sign in</small><span className="admin-metric-arrow">↗</span></div>
            <div className="admin-metric-card"><span className="admin-metric-icon"><Icon name="document" size={17} /></span><span className="admin-metric-label">Profile-ready members</span><strong>{String(users.filter((user) => user.user_metadata?.profile_complete).length).padStart(2, '0')}</strong><small>Completed onboarding profiles</small><span className="admin-metric-arrow">↗</span></div>
            <div className="admin-metric-card admin-metric-card--dark"><span className="admin-metric-icon"><Icon name="clock" size={17} /></span><span className="admin-metric-label">Needs attention</span><strong>{String(users.filter((user) => !user.email_confirmed_at || Boolean(user.banned_until && new Date(user.banned_until) > new Date())).length).padStart(2, '0')}</strong><small>Unconfirmed or suspended</small><span className="admin-metric-arrow">↗</span></div>
            <div className="admin-metric-card"><span className="admin-metric-icon"><Icon name="network" size={17} /></span><span className="admin-metric-label">Network roles</span><strong>{new Set(users.map((user) => roleFor(user))).size.toString().padStart(2, '0')}</strong><small>Distinct access levels in use</small><span className="admin-metric-arrow">↗</span></div>
            <div className="admin-metric-card admin-metric-card--dark"><span className="admin-metric-icon"><Icon name="settings" size={17} /></span><span className="admin-metric-label">Admin access</span><strong>{String(users.filter((user) => roleFor(user) === 'admin').length).padStart(2, '0')}</strong><small>Privileged workspace accounts</small><span className="admin-metric-arrow">↗</span></div>
          </section>}

          {mode === 'dashboard' && <section className="admin-dashboard-grid" aria-label="Admin dashboard details">
            <article className="admin-dashboard-card admin-dashboard-card--activity"><div className="admin-dashboard-card-heading"><div><span className="section-kicker">Latest members</span><h2>Recent activity</h2></div><span className="admin-dashboard-index">{users.length ? `${Math.min(users.length, 4)} latest` : 'No activity'}</span></div>{users.length === 0 ? <p className="admin-dashboard-empty">Member activity will appear here after the directory loads.</p> : <div className="admin-recent-list">{[...users].sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0)).slice(0, 4).map((member) => <div className="admin-recent-row" key={member.id}><span className="admin-avatar">{(member.user_metadata?.display_name || member.email || '?').slice(0, 1).toUpperCase()}</span><div><strong>{member.user_metadata?.display_name || member.email?.split('@')[0]}</strong><small>{member.email}</small></div><time>{formatDate(member.created_at)}</time></div>)}</div>}</article>
            <article className="admin-dashboard-card admin-dashboard-card--quick"><div className="admin-dashboard-card-heading"><div><span className="section-kicker">Shortcuts</span><h2>Quick actions</h2></div><span className="admin-dashboard-index">01 / 03</span></div><div className="admin-quick-actions"><button type="button" onClick={() => setShowCreate(true)}><span><Icon name="plus" size={15} /></span><strong>Add a user</strong><small>Create a confirmed workspace account</small><Icon name="arrowRight" size={14} /></button><button type="button" onClick={loadUsers}><span><Icon name="arrowRight" size={15} /></span><strong>Refresh directory</strong><small>Pull the latest account state</small><Icon name="arrowRight" size={14} /></button></div></article>
          </section>}

          {mode === 'dashboard' && <section className="admin-control-section" aria-label="Workspace controls">
            <div className="admin-dashboard-card-heading"><div><span className="section-kicker">Workspace controls</span><h2>Manage the network</h2></div><span className="admin-dashboard-index">05 areas</span></div>
            <div className="admin-control-grid">
              <article className="admin-control-card"><span className="admin-control-icon"><Icon name="trend" size={20} /></span><div><span className="section-kicker">Feed / opportunities</span><h3>Review the opportunity feed</h3><p>Open the live feed to review posts, saved items, and opportunity details.</p></div><div className="admin-control-actions"><button type="button" onClick={() => navigate('/opportunities')}>Open feed <Icon name="arrowRight" size={14} /></button><button type="button" onClick={() => navigate('/opportunities/new')}>Create opportunity <Icon name="plus" size={14} /></button></div></article>
              <article className="admin-control-card"><span className="admin-control-icon"><Icon name="messages" size={20} /></span><div><span className="section-kicker">Messages</span><h3>Open message workspace</h3><p>Review the full split-view messaging workspace and conversation details.</p></div><div className="admin-control-actions"><button type="button" onClick={() => navigate('/messages')}>Open messages <Icon name="arrowRight" size={14} /></button></div></article>
              <article className="admin-control-card"><span className="admin-control-icon"><Icon name="people" size={20} /></span><div><span className="section-kicker">Profiles / access</span><h3>User management</h3><p>Review registered profiles, change roles, confirm accounts, suspend access, or delete users.</p></div><div className="admin-control-actions"><button type="button" onClick={() => navigate('/admin/users')}>Open user management <Icon name="arrowRight" size={14} /></button><button type="button" onClick={() => navigate('/network')}>View network <Icon name="arrowRight" size={14} /></button></div></article>
              <article className="admin-control-card"><span className="admin-control-icon"><Icon name="briefcase" size={20} /></span><div><span className="section-kicker">Companies / directory</span><h3>Manage companies</h3><p>Review businesses in the APX.ph directory or create a new company profile for the network.</p></div><div className="admin-control-actions"><button type="button" onClick={() => navigate('/network/companies')}>Open companies <Icon name="arrowRight" size={14} /></button><button type="button" onClick={() => navigate('/network/companies/new')}>Create a company <Icon name="plus" size={14} /></button></div></article><article className="admin-control-card"><span className="admin-control-icon"><Icon name="brand" size={20} /></span><div><span className="section-kicker">Brand / guidelines</span><h3>Brand guidelines</h3><p>Review the APX.ph logo, colour, typography, imagery, and brand element standards.</p></div><div className="admin-control-actions"><button type="button" onClick={() => navigate('/brand-guidelines')}>Open brand guidelines <Icon name="arrowRight" size={14} /></button></div></article>
            </div>
          </section>}

          {mode === 'users' && <section className="admin-panel" id="admin-directory">
            <div className="admin-panel-toolbar">
              <div><span className="section-kicker">Protected directory</span><h2>All users</h2></div>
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
                        <button type="button" disabled={isWorking} onClick={() => openEdit(user)} title="Edit username, password, or role"><Icon name="edit" size={15} /></button>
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
          </section>}
        </main>

      </div>

      {showEdit && <div className="admin-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowEdit(false); }}>
        <form className="admin-modal" onSubmit={updateUser}>
          <button className="admin-modal-close" type="button" onClick={() => setShowEdit(false)} aria-label="Close"><Icon name="close" size={17} /></button>
          <span className="section-kicker">Account controls</span><h2>Edit user<span className="title-dot">.</span></h2><p>Update access details for <strong>{editForm.email}</strong>. Password changes are applied securely by the protected Worker.</p>
          <label>Username<input type="text" value={editForm.username} onChange={(event) => setEditForm((current) => ({ ...current, username: event.target.value }))} placeholder="username" autoComplete="off" /></label>
          <label>New password<input type="password" minLength="8" value={editForm.password} onChange={(event) => setEditForm((current) => ({ ...current, password: event.target.value }))} placeholder="Leave blank to keep current password" autoComplete="new-password" /></label>
          <label>Role<select value={editForm.role} onChange={(event) => setEditForm((current) => ({ ...current, role: event.target.value }))}><option value="profile">Profile</option><option value="member">Member</option><option value="admin">Admin</option></select></label>
          <button className="admin-primary-button admin-primary-button--full" type="submit" disabled={working === editForm.user_id}>{working === editForm.user_id ? 'Saving…' : 'Save user changes'} <Icon name="arrowRight" size={15} /></button>
        </form>
      </div>}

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
