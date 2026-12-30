import React, { useEffect, useState } from 'react';
import { supabase } from './supabase.js';
import { loadSettings } from './workspaceSettings.js';

export function navigate(path) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export function Icon({ name, size = 18, strokeWidth = 1.8 }) {
  const paths = {
    arrowLeft: <path d="M14.5 5 8 11.5 14.5 18M8.5 11.5H21" />,
    arrowRight: <path d="m9.5 5 6.5 6.5L9.5 18M15.5 11.5H3" />,
    check: <path d="m5 12 4.2 4.2L19.5 6" />,
    globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.8 12h16.4M12 3.5c2.1 2.2 3.2 5 3.2 8.5s-1.1 6.3-3.2 8.5c-2.1-2.2-3.2-5-3.2-8.5S9.9 5.7 12 3.5Z" /></>,
    sparkle: <><path d="m12 3 1.25 4.75L18 9l-4.75 1.25L12 15l-1.25-4.75L6 9l4.75-1.25L12 3Z" /><path d="m19 15 .6 2.4L22 18l-2.4.6L19 21l-.6-2.4L16 18l2.4-.6L19 15Z" /></>,
    menu: <><path d="M4 7.5h16M4 12h16M4 16.5h16" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    chevron: <path d="m7 9 5 5 5-5" />,
    star: <path d="m12 3 2.78 5.63 6.22.9-4.5 4.38 1.06 6.2L12 17.18 6.44 20.1l1.06-6.2L3 9.53l6.22-.9L12 3Z" fill="currentColor" stroke="none" />,
    arrowUp: <path d="m5 14 7-7 7 7" />,
    heart: <path d="M20.8 8.8c0 5.1-8.8 10.2-8.8 10.2S3.2 13.9 3.2 8.8A4.7 4.7 0 0 1 12 6.1a4.7 4.7 0 0 1 8.8 2.7Z" />,
    comment: <path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 8.7 8.7 0 0 1-3.8-.9L4 19.5l1.4-3.7A7.1 7.1 0 0 1 4 11.5 7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z" />,
    bookmark: <path d="M6.5 4.5A1.5 1.5 0 0 1 8 3h8a1.5 1.5 0 0 1 1.5 1.5v16L12 17l-5.5 3.5v-16Z" />,
    send: <path d="m21 3-7.2 18-3.4-7.4L3 10.2 21 3ZM10.4 13.6 21 3" />,
    paperclip: <path d="m20.5 11.4-8 8a5 5 0 0 1-7.1-7.1l8.2-8.2a3.6 3.6 0 0 1 5.1 5.1l-8.2 8.2a2.1 2.1 0 0 1-3-3l7.5-7.5" />,
    search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
    more: <><circle cx="5" cy="12" r="1.2" fill="currentColor" /><circle cx="12" cy="12" r="1.2" fill="currentColor" /><circle cx="19" cy="12" r="1.2" fill="currentColor" /></>,
    filter: <><path d="M4 7h9M17 7h3M4 17h3M11 17h9M4 12h3M11 12h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /><circle cx="7" cy="12" r="2" /></>,
    video: <><rect x="3.5" y="6.5" width="12.5" height="11" rx="2" /><path d="m16 10 4.5-2.5v9L16 14" /></>,
    screen: <><rect x="3.5" y="5.5" width="17" height="12" rx="2" /><path d="M8 21h8M12 17.5V21M8 12l3-3 2 2 3-3" /></>,
    document: <><path d="M6 3.5h8l4 4v13H6z" /><path d="M14 3.5v4h4M9 12h6M9 15.5h6" /></>,
    external: <><path d="M14 4h6v6M20 4l-9 9" /><path d="M18 13v5.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H11" /></>,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3 2" /></>,
    settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.1 2.1-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-3v-.2a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L6.6 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H5v-3h.4a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L6.6 8 8.7 5.9l.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2h3v.2a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 8l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v3H21a1.7 1.7 0 0 0-1.6 1Z" /></>,
    sliders: <><path d="M5 7h8M17 7h2M5 17h2M11 17h8M5 12h3M12 12h7" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /><circle cx="10" cy="12" r="2" /></>,
    edit: <><path d="m4 16.5-.8 4.3 4.3-.8L19 8.5 15.5 5 4 16.5Z" /><path d="m13.5 7 3.5 3.5M4 20.8l3.5-.7" /></>,
    smile: <><circle cx="12" cy="12" r="8.5" /><path d="M8.5 14.2a4.2 4.2 0 0 0 7 0M9 9.7h.01M15 9.7h.01" /></>,
    mic: <><rect x="9" y="3.5" width="6" height="10" rx="3" /><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M8.5 21h7" /></>,
    file: <><path d="M6 3.5h8l4 4v13H6z" /><path d="M14 3.5v4h4" /></>,
    people: <><circle cx="9" cy="8" r="3" /><path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 5" /></>,
    checkCircle: <><circle cx="12" cy="12" r="8.5" /><path d="m8 12 2.5 2.5L16 9" /></>,
    home: <path d="m4 10 8-6 8 6v9.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19.5V10ZM9 21v-6h6v6" />,
    messages: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-5.5 4v-14.5Z" /><path d="M8 8h8M8 11.5h5" /></>,
    trend: <><path d="M4 17 10 11l4 3 6-7" /><path d="M15 7h5v5" /></>,
    briefcase: <><rect x="3.5" y="7" width="17" height="12" rx="2" /><path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7M3.5 11h17M10 11v2h4v-2" /></>,
    building: <><rect x="4.5" y="3.5" width="15" height="17" rx="2" /><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 20.5v-3.5h4v3.5" /></>,
    dollar: <><path d="M12 3v18M16 7.2c-.8-1-2.1-1.7-3.8-1.7-2.3 0-3.7 1.3-3.7 3 0 4.8 7.5 2.2 7.5 6.8 0 1.8-1.5 3.2-3.9 3.2-1.8 0-3.3-.7-4.2-1.9" /></>,
    brand: <><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="9" cy="9" r="2" /><path d="M4.5 16.5 10 11l3.5 3.5 2-2 4 4" /></>,
    login: <><path d="M14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14" /><path d="M10 16l4-4-4-4M14 12H3" /></>,
    bell: <><path d="M6 17.5h12l-1.4-2.1V10a4.6 4.6 0 0 0-9.2 0v5.4L6 17.5Z" /><path d="M10 20h4" /></>,
    help: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9a2.6 2.6 0 1 1 4.6 1.7c-.9 1-2.1 1.2-2.1 2.8M12 16.7h.01" /></>,
    instagram: <><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.5" /><path d="M17.4 6.7h.01" /></>,
    dribbble: <><circle cx="12" cy="12" r="8.5" /><path d="M5.2 8.1c4.2 2.5 8.6 2.7 13.5 1.3M7.1 18.1c2.9-3 7-4.4 12.3-3.9M9.1 3.9c2.8 3.4 4.5 7.7 5.1 12.8" /></>,
    linkedin: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 10v6M8 7.5v.01M11.5 16v-3.2a2.2 2.2 0 0 1 4.4 0V16M11.5 10v6" /></>,
    network: <><circle cx="8" cy="8" r="3" /><circle cx="17" cy="7" r="2.5" /><circle cx="16" cy="17" r="3" /><path d="m10.6 9.2 3.8-1.1M9.6 10.7l4.1 4.1M17 9.5v4.2" /></>,
    collapse: <><path d="M14 5 7 12l7 7" /><path d="M7 12h13" /></>,
    sidebar: <><rect x="3.5" y="5" width="17" height="14" rx="2.5" /><path d="M14.5 5v14" /></>,
    listView: <><path d="M8 6h12M8 12h12M8 18h12" /><circle cx="4" cy="6" r="1" fill="currentColor" /><circle cx="4" cy="12" r="1" fill="currentColor" /><circle cx="4" cy="18" r="1" fill="currentColor" /></>,
    gridView: <><rect x="4" y="4" width="6.5" height="6.5" /><rect x="13.5" y="4" width="6.5" height="6.5" /><rect x="4" y="13.5" width="6.5" height="6.5" /><rect x="13.5" y="13.5" width="6.5" height="6.5" /></>,
  };

  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export function Brand({ light = false, href = '#top' }) {
  const handleClick = (event) => {
    if (href.startsWith('/')) {
      event.preventDefault();
      navigate(href);
    }
  };

  return (
    <a className={`brand ${light ? 'brand--light' : ''}`} href={href} onClick={handleClick} aria-label="APX.ph home">
      <span className="brand-mark"><img src="/apx-logo.jpg" alt="APX logo" /></span>
      <span className="brand-name">APX<span>.ph</span></span>
    </a>
  );
}

const adminKeys = ['admin-dashboard', 'brand', 'admin-users', 'admin-setup'];
const railItems = [
  { key: 'messages', label: 'Messages', icon: 'messages', path: '/messages' },
  { key: 'contracts', label: 'Contracts', icon: 'briefcase', path: '/contracts' },
  { key: 'admin-dashboard', label: 'Admin Dashboard', icon: 'settings', path: '/admin', adminOnly: true },
  { key: 'brand', label: 'Brand', icon: 'brand', path: '/brand-guidelines', nested: true, adminOnly: true },
  { key: 'admin-users', label: 'User management', icon: 'people', path: '/admin/users', nested: true, adminOnly: true },
  { key: 'admin-setup', label: 'Setup', icon: 'sliders', path: '/admin/setup', nested: true, adminOnly: true }
];

export function AppRail({ current, collapsed, onToggle }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [branding, setBranding] = useState(() => loadSettings());
  useEffect(() => {
    const sync = (event) => setBranding(event.detail || loadSettings());
    window.addEventListener('apx-settings', sync);
    return () => window.removeEventListener('apx-settings', sync);
  }, []);
  const [avatarUrl, setAvatarUrl] = useState('https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80');
  const [userName, setUserName] = useState('');
  useEffect(() => {
    let mounted = true;
    const syncUser = (account) => {
      if (!mounted) return;
      setIsAuthenticated(Boolean(account));
      setIsAdmin(account?.email?.toLowerCase() === 'admin@apx.ph' || account?.app_metadata?.role === 'admin' || account?.user_metadata?.role === 'admin');
      if (account?.user_metadata?.avatar_url) setAvatarUrl(account.user_metadata.avatar_url);
      setUserName(account ? account.user_metadata?.display_name || account.email?.split('@')[0] || '' : '');
    };
    if (!supabase) return () => { mounted = false; };
    supabase.auth.getSession().then(({ data }) => syncUser(data.session?.user));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => syncUser(session?.user));
    return () => { mounted = false; subscription.unsubscribe(); };
  }, []);
  const adminActive = adminKeys.includes(current);
  const [adminOpen, setAdminOpen] = useState(() => {
    const stored = window.localStorage.getItem('apx-admin-group-open');
    if (stored !== null) return stored === 'true';
    return adminKeys.includes(current);
  });
  const currentPath = window.location.pathname;
  const opportunityNestedActive = current === 'my-opportunities' || currentPath === '/opportunities/new';
  const supplyNestedActive = current === 'my-supplies' || currentPath === '/suppliers/new' || currentPath.endsWith('/edit');
  const [opportunitiesOpen, setOpportunitiesOpen] = useState(() => {
    const stored = window.localStorage.getItem('apx-opportunities-group-open');
    const suppliersStored = window.localStorage.getItem('apx-suppliers-group-open');
    return opportunityNestedActive || (stored === 'true' && suppliersStored !== 'true');
  });
  const [suppliersOpen, setSuppliersOpen] = useState(() => {
    const stored = window.localStorage.getItem('apx-suppliers-group-open');
    const opportunitiesStored = window.localStorage.getItem('apx-opportunities-group-open');
    return supplyNestedActive || (stored === 'true' && opportunitiesStored !== 'true');
  });
  useEffect(() => {
    if (adminActive) setAdminOpen(true);
  }, [adminActive]);
  useEffect(() => {
    if (opportunityNestedActive) {
      setOpportunitiesOpen(true);
      setSuppliersOpen(false);
      window.localStorage.setItem('apx-opportunities-group-open', 'true');
      window.localStorage.setItem('apx-suppliers-group-open', 'false');
    }
    if (!opportunityNestedActive && supplyNestedActive) {
      setOpportunitiesOpen(false);
      setSuppliersOpen(true);
      window.localStorage.setItem('apx-opportunities-group-open', 'false');
      window.localStorage.setItem('apx-suppliers-group-open', 'true');
    }
  }, [opportunityNestedActive, supplyNestedActive]);
  const openOpportunities = () => {
    setOpportunitiesOpen(true);
    setSuppliersOpen(false);
    window.localStorage.setItem('apx-opportunities-group-open', 'true');
    window.localStorage.setItem('apx-suppliers-group-open', 'false');
    navigate('/opportunities');
  };
  const openSuppliers = () => {
    setOpportunitiesOpen(false);
    setSuppliersOpen(true);
    window.localStorage.setItem('apx-opportunities-group-open', 'false');
    window.localStorage.setItem('apx-suppliers-group-open', 'true');
    navigate('/suppliers');
  };
  const toggleAdminGroup = () => setAdminOpen((value) => {
    const next = !value;
    window.localStorage.setItem('apx-admin-group-open', String(next));
    if (next) navigate('/admin');
    return next;
  });
  const handleClick = (item) => {
    if (item.path) navigate(item.path);
  };
  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <>
      <aside className={`app-rail ${collapsed ? 'is-collapsed' : ''}`} aria-label="Application navigation">
        <div className="rail-header">
          <button className="rail-brand" type="button" onClick={() => navigate('/opportunities')} aria-label="Return to the opportunities homepage"><span className="rail-brand-mark"><img src={branding.logo} alt={`${branding.brandName} logo`} /></span><span className="rail-brand-copy"><strong>{branding.brandName}</strong><small>{branding.tagline}</small></span></button>
        </div>
        <button className="rail-collapse-toggle" type="button" aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'} onClick={onToggle}><Icon name="collapse" size={16} /></button>
        {isAuthenticated && <button className={`rail-avatar-button ${current === 'profile' ? 'is-active' : ''}`} type="button" onClick={() => navigate('/profile')} aria-label="Open your profile"><img className="rail-avatar" src={avatarUrl} alt="Your profile avatar" />{userName && <span className="rail-user-name" title={userName}>{userName}</span>}</button>}
        {isAuthenticated ? <>
          <div className={`rail-accordion ${opportunitiesOpen ? 'is-open' : ''}`}>
            <button className={`rail-action ${current === 'home' || opportunityNestedActive ? 'is-active' : ''}`} type="button" onClick={openOpportunities} aria-expanded={opportunitiesOpen} aria-controls="rail-opportunities-menu" aria-current={current === 'home' ? 'page' : undefined} title="Opportunities"><Icon name="home" size={18} /><span className="rail-label">Opportunities</span><span className="rail-action-chevron" aria-hidden="true"><Icon name="chevron" size={15} /></span></button>
            <div className="rail-quick" id="rail-opportunities-menu" role="group" aria-label="Opportunity shortcuts">
              <button className={`rail-quick-item ${current === 'my-opportunities' ? 'is-active' : ''}`} type="button" onClick={() => navigate('/opportunities/my')}><Icon name="listView" size={15} /> My opportunities</button>
              <button className={`rail-quick-item ${current === 'opportunities-new' ? 'is-active' : ''}`} type="button" onClick={() => navigate('/opportunities/new')}><Icon name="plus" size={15} /> Add new opportunity</button>
            </div>
          </div>
          <div className={`rail-accordion ${suppliersOpen ? 'is-open' : ''}`}>
            <button className={`rail-action ${current === 'suppliers' || supplyNestedActive ? 'is-active' : ''}`} type="button" onClick={openSuppliers} aria-expanded={suppliersOpen} aria-controls="rail-suppliers-menu" aria-current={current === 'suppliers' ? 'page' : undefined} title="Suppliers"><Icon name="building" size={18} /><span className="rail-label">Suppliers</span><span className="rail-action-chevron" aria-hidden="true"><Icon name="chevron" size={15} /></span></button>
            <div className="rail-quick" id="rail-suppliers-menu" role="group" aria-label="Supply shortcuts">
              <button className={`rail-quick-item ${current === 'my-supplies' ? 'is-active' : ''}`} type="button" onClick={() => navigate('/suppliers/my')}><Icon name="listView" size={15} /> My supplies</button>
              <button className={`rail-quick-item ${current === 'suppliers-new' ? 'is-active' : ''}`} type="button" onClick={() => navigate('/suppliers/new')}><Icon name="plus" size={15} /> Add new supply</button>
            </div>
          </div>
        </> : <>
          <button className={`rail-action rail-action--public ${current === 'home' ? 'is-active' : ''}`} type="button" onClick={() => navigate('/opportunities')} aria-current={current === 'home' ? 'page' : undefined} title="Opportunities"><Icon name="home" size={18} /><span className="rail-label">Opportunities</span></button>
          <button className={`rail-action rail-action--public ${current === 'suppliers' ? 'is-active' : ''}`} type="button" onClick={() => navigate('/suppliers')} aria-current={current === 'suppliers' ? 'page' : undefined} title="Suppliers"><Icon name="building" size={18} /><span className="rail-label">Suppliers</span></button>
        </>}
        {isAuthenticated && <><span className="rail-section-label">Workspace</span>
          <nav className="rail-nav" aria-label="Primary navigation">
            {railItems.filter((item) => !item.adminOnly).map((item) => (
              <button className={`rail-item ${current === item.key ? 'is-active' : ''}`} type="button" key={item.key} onClick={() => handleClick(item)} aria-current={current === item.key ? 'page' : undefined} title={item.label}>
                <span className="rail-icon"><Icon name={item.icon} size={22} /></span>
                <span className="rail-label">{item.label}</span>
              </button>
            ))}
            {isAdmin && <>
              <div className={`rail-group ${adminOpen || collapsed ? 'is-open' : ''}`}>
                <button className={`rail-item rail-group-toggle ${adminActive ? 'is-active' : ''}`} type="button" onClick={toggleAdminGroup} aria-expanded={adminOpen || collapsed} aria-controls="rail-admin-menu" aria-current={current === 'admin-dashboard' ? 'page' : undefined} title="Admin Dashboard">
                  <span className="rail-icon"><Icon name="settings" size={22} /></span>
                  <span className="rail-label">Admin Dashboard</span>
                  <span className="rail-group-chevron" aria-hidden="true"><Icon name="chevron" size={16} /></span>
                </button>
                <div className="rail-submenu" id="rail-admin-menu">
                  <div className="rail-submenu-inner">
                    {railItems.filter((item) => item.adminOnly && item.nested).map((item) => (
                      <button className={`rail-item rail-item--nested ${current === item.key ? 'is-active' : ''}`} type="button" key={item.key} onClick={() => handleClick(item)} aria-current={current === item.key ? 'page' : undefined} title={item.label === 'Brand' ? 'Brand Guidelines' : item.label}>
                        <span className="rail-icon"><Icon name={item.icon} size={22} /></span>
                        <span className="rail-label">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </>}
          </nav>
          <div className="rail-utilities">
            <button className={`rail-item rail-item--utility ${current === 'notifications' ? 'is-active' : ''}`} type="button" aria-label="Notifications" onClick={() => navigate('/notifications')}><span className="rail-icon rail-icon--badge"><Icon name="bell" size={22} /><i /></span><span className="rail-label">Notifications</span></button>
            <button className={`rail-item rail-item--utility ${current === 'help' ? 'is-active' : ''}`} type="button" aria-label="Help" onClick={() => navigate('/help')}><span className="rail-icon"><Icon name="help" size={22} /></span><span className="rail-label">Help</span></button>
            <button className="rail-item rail-item--utility" type="button" aria-label="Log out" onClick={handleLogout}><span className="rail-icon"><Icon name="login" size={22} /></span><span className="rail-label">Logout</span></button>
          </div>
        </>}
        {!isAuthenticated && <div className="rail-utilities rail-utilities--public"><button className="rail-item rail-item--utility" type="button" aria-label="Log in" onClick={() => navigate('/login')}><span className="rail-icon"><Icon name="login" size={22} /></span><span className="rail-label">Login</span></button></div>}
      </aside>
    </>
  );
}

const dockItems = [
  { key: 'profile', label: 'Profile', icon: 'people', path: '/profile' },
  { key: 'home', label: 'Opportunities', icon: 'home', path: '/opportunities' },
  { key: 'suppliers', label: 'Suppliers', icon: 'building', path: '/suppliers' },
  { key: 'messages', label: 'Messages', icon: 'messages', path: '/messages' },
  { key: 'contracts', label: 'Contracts', icon: 'briefcase', path: '/contracts' }
];

function MobileDock({ current, isAuthenticated }) {
  const visibleItems = isAuthenticated ? dockItems : [{ key: 'home', label: 'Opportunities', icon: 'home', path: '/opportunities' }, { key: 'suppliers', label: 'Suppliers', icon: 'building', path: '/suppliers' }, { key: 'login', label: 'Login', icon: 'login', path: '/login' }];
  return (
    <nav className="mobile-dock" aria-label="Primary navigation">
      {visibleItems.map((item) => (
        <button key={item.key} type="button" className={`mobile-dock-item ${current === item.key ? 'is-active' : ''}`} onClick={() => navigate(item.path)} aria-current={current === item.key ? 'page' : undefined} aria-label={item.label}>
          <Icon name={item.icon} size={20} />
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}

export function AppFrame({ current, children }) {
  const [collapsed, setCollapsed] = useState(() => window.localStorage.getItem('apx-rail-collapsed') === 'true');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  useEffect(() => {
    let mounted = true;
    supabase?.auth.getSession().then(({ data }) => { if (mounted) setIsAuthenticated(Boolean(data.session)); });
    return () => { mounted = false; };
  }, []);
  const toggle = () => setCollapsed((value) => { const next = !value; window.localStorage.setItem('apx-rail-collapsed', String(next)); return next; });
  return <div className={`app-frame ${collapsed ? 'is-rail-collapsed' : ''}`}><AppRail current={current} collapsed={collapsed} onToggle={toggle} /><div className="app-content">{children}</div><MobileDock current={current} isAuthenticated={isAuthenticated} /></div>;
}

export function CompactFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container footer-inner">
        <Brand light />
        <nav className="footer-links" aria-label="Footer navigation">
          <button type="button" onClick={() => navigate('/profile')}>Profile</button>
          <button type="button" onClick={() => navigate('/opportunities')}>Opportunities</button>
          <a href="#top">Back to top ↑</a>
        </nav>
        <div className="footer-meta">
          <span>© 2026 APX.ph</span>
          <div className="social-links">
            <a href="#footer" aria-label="Instagram"><Icon name="instagram" size={16} /></a>
            <a href="#footer" aria-label="Dribbble"><Icon name="dribbble" size={16} /></a>
            <a href="#footer" aria-label="LinkedIn"><Icon name="linkedin" size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
