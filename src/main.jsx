import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Opportunities, { CreateOpportunityPage, OpportunityFullPage } from './Opportunities.jsx';
import BrandGuidelines from './BrandGuidelines.jsx';
import { ContractsPage, MessagesPage } from './Workspace.jsx';
import { AppFrame, Icon } from './shared.jsx';
import LoginPage from './Login.jsx';
import RegisterPage from './Register.jsx';
import AccountSuccessPage from './AccountSuccess.jsx';
import OnboardingPage from './Onboarding.jsx';
import { ForgotPasswordPage, ResetPasswordPage } from './PasswordRecovery.jsx';
import AdminUsers from './AdminUsers.jsx';
import SetupPage from './Setup.jsx';
import { initSettings } from './workspaceSettings.js';
import NotificationsPage from './Notifications.jsx';
import HelpPage from './Help.jsx';
import SuppliersPage, { SupplierListingPage } from './Suppliers.jsx';
import { supabase } from './supabase.js';
import './styles.css';

initSettings();

function UtilityPlaceholder({ current, icon, eyebrow, title, copy, samples }) {
  return (
    <AppFrame current={current}>
      <div className="site-shell utility-page" id="top">
        <main className="container utility-page-main">
          <section className="utility-placeholder" aria-label={`${title} placeholder`}>
            <div className="utility-placeholder-icon"><Icon name={icon} size={28} /></div>
            <span className="section-kicker">{eyebrow}</span>
            <h1>{title}</h1>
            <p>{copy}</p>
            <div className="utility-sample-list">
              {samples.map((sample) => <div className="utility-sample" key={sample.title}><span className="utility-sample-icon"><Icon name={sample.icon} size={15} /></span><div><strong>{sample.title}</strong><span>{sample.copy}</span></div><small>{sample.meta}</small></div>)}
            </div>
            <span className="utility-placeholder-note">Placeholder view · No live data connected</span>
          </section>
        </main>
      </div>
    </AppFrame>
  );
}

function MemberProfilePage({ user, memberId }) {
  const [member, setMember] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    async function loadMember() {
      const { data: { session } } = await supabase.auth.getSession();
      const response = await fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.access_token || ''}` }, body: JSON.stringify({ action: 'directory' }) });
      const payload = await response.json().catch(() => ({}));
      if (!mounted) return;
      if (!response.ok) { setError(payload.error || 'Unable to load this member profile.'); return; }
      setMember((payload.users || []).find((candidate) => candidate.id === memberId) || null);
    }
    loadMember().catch(() => { if (mounted) setError('Unable to load this member profile.'); });
    return () => { mounted = false; };
  }, [memberId]);

  if (error) return <UtilityPlaceholder current="network" icon="people" eyebrow="Members / profile" title="Profile unavailable" copy={error} samples={[{ icon: 'home', title: 'Return home', copy: 'Open the opportunities feed again.', meta: 'Home' }]} />;
  if (!member) return <div className="auth-loading">Loading member profile…</div>;
  return <App user={user} profileUser={member} />;
}

function Router() {
  const [path, setPath] = useState(window.location.pathname);
  const [authenticated, setAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  const isAdminAccount = (account) => account?.email?.toLowerCase() === 'admin@apx.ph' || account?.app_metadata?.role === 'admin' || account?.user_metadata?.role === 'admin';

  const profileIsIncomplete = (account) => {
    if (isAdminAccount(account)) return false;
    const metadata = account?.user_metadata || {};
    if (metadata.profile_complete === undefined) return false;
    return !metadata.profile_complete || !metadata.display_name || !metadata.role || !metadata.location || !metadata.bio;
  };

  const continueAfterAuth = async (destination) => {
    const { data: { session } } = await supabase.auth.getSession();
    const nextPath = destination && session?.user ? destination : profileIsIncomplete(session?.user) ? '/onboarding' : '/opportunities';
    setAuthenticated(Boolean(session));
    setUser(session?.user || null);
    window.history.replaceState({}, '', nextPath);
    setPath(nextPath);
  };

  useEffect(() => {
    document.title = ['/login', '/register', '/account-created', '/forgot-password', '/reset-password'].includes(path) ? 'B2B Opportunities' : 'APX.ph · B2B';
    const handlePopState = () => setPath(window.location.pathname);
    let mounted = true;
    if (!supabase) {
      setAuthLoading(false);
      return () => { mounted = false; };
    }
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted) return;
      setAuthenticated(Boolean(session));
      setUser(session?.user || null);
      setAuthLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!mounted) return;
      setAuthenticated(Boolean(session));
      setUser(session?.user || null);
      const publicPath = window.location.pathname === '/' || window.location.pathname.startsWith('/opportunities') || window.location.pathname.startsWith('/network') || window.location.pathname.startsWith('/suppliers') || window.location.pathname === '/opportunities/my';
      if (!session && window.location.pathname !== '/login' && !publicPath) {
        window.history.replaceState({}, '', '/login');
        setPath('/login');
      }
    });
    window.addEventListener('popstate', handlePopState);
    return () => {
      mounted = false;
      window.removeEventListener('popstate', handlePopState);
      subscription.unsubscribe();
    };
  }, []);

  if (authLoading) return <div className="auth-loading">Checking your APX.ph session…</div>;

  if (path === '/login') {
    if (authenticated) {
      const nextPath = profileIsIncomplete(user) ? '/onboarding' : '/opportunities';
      window.history.replaceState({}, '', nextPath);
      return nextPath === '/onboarding' ? <OnboardingPage user={user} onComplete={() => continueAfterAuth()} /> : <Opportunities user={user} />;
    }
    return <LoginPage onSuccess={continueAfterAuth} />;
  }

  if (path === '/register') {
    if (authenticated) {
      const nextPath = profileIsIncomplete(user) ? '/onboarding' : '/opportunities';
      window.history.replaceState({}, '', nextPath);
      return nextPath === '/onboarding' ? <OnboardingPage user={user} onComplete={() => continueAfterAuth()} /> : <Opportunities user={user} />;
    }
    return <RegisterPage onRegistered={continueAfterAuth} />;
  }

  if (path === '/account-created') return authenticated ? <AccountSuccessPage /> : <LoginPage onSuccess={continueAfterAuth} />;

  if (path === '/forgot-password') return <ForgotPasswordPage />;
  if (path === '/reset-password') return <ResetPasswordPage />;

  if (!authenticated && path.startsWith('/opportunities/')) return <OpportunityFullPage opportunityId={path.split('/')[2]} />;
  if (!authenticated && path.startsWith('/network')) { window.history.replaceState({}, '', '/opportunities'); return <Opportunities publicView />; }
  if (!authenticated && (path === '/' || path === '/opportunities')) return <Opportunities publicView />;
  if (!authenticated && path.startsWith('/suppliers')) return <SuppliersPage publicView />;
  if (!authenticated) return <LoginPage onSuccess={continueAfterAuth} />;
  if (path === '/profile/edit') return <OnboardingPage user={user} editing onCancel={() => { window.history.replaceState({}, '', '/profile'); setPath('/profile'); }} onComplete={async () => { const { data: { session } } = await supabase.auth.getSession(); setUser(session?.user || user); window.history.replaceState({}, '', '/profile'); setPath('/profile'); }} />;
  if ((path === '/onboarding' && !isAdminAccount(user)) || profileIsIncomplete(user)) return <OnboardingPage user={user} onComplete={() => continueAfterAuth()} />;

  const isAdmin = user?.email?.toLowerCase() === 'admin@apx.ph' || user?.app_metadata?.role === 'admin' || user?.user_metadata?.role === 'admin';
  if (path === '/admin' || path === '/admin/dashboard') return isAdmin ? <AdminUsers mode="dashboard" /> : <UtilityPlaceholder current="admin" icon="settings" eyebrow="Admin / access control" title="Admin access required" copy="This workspace area is reserved for APX.ph administrators." samples={[{ icon: 'people', title: 'Protected dashboard', copy: 'The admin dashboard is available to approved administrator accounts.', meta: 'Private' }]} />;
  if (path.startsWith('/admin/setup')) return isAdmin ? <SetupPage /> : <UtilityPlaceholder current="admin" icon="settings" eyebrow="Admin / access control" title="Admin access required" copy="Workspace setup is available to approved admin accounts." samples={[{ icon: 'settings', title: 'Protected setup', copy: 'Branding and typography settings are available to approved admin accounts.', meta: 'Private' }]} />;
  if (path.startsWith('/admin/users')) return isAdmin ? <AdminUsers mode="users" /> : <UtilityPlaceholder current="admin" icon="settings" eyebrow="Admin / access control" title="Admin access required" copy="User management is available to approved admin accounts." samples={[{ icon: 'people', title: 'Protected directory', copy: 'User management is available to approved admin accounts.', meta: 'Private' }]} />;
  if (path.startsWith('/messages')) return <MessagesPage />;
  if (path.startsWith('/contracts')) return <ContractsPage />;
  if (path.startsWith('/network')) { window.history.replaceState({}, '', '/opportunities'); return <Opportunities user={user} />; }
  if (path.startsWith('/brand-guidelines')) return isAdmin ? <BrandGuidelines /> : <UtilityPlaceholder current="admin" icon="settings" eyebrow="Admin / access control" title="Admin access required" copy="Brand guidelines are available to approved admin accounts." samples={[{ icon: 'brand', title: 'Protected brand board', copy: 'Brand guidelines are available to approved admin accounts.', meta: 'Private' }]} />;
  if (path.startsWith('/notifications')) return <NotificationsPage />;
  if (path === '/suppliers/new') return <SupplierListingPage user={user} />;
  if (path.startsWith('/suppliers/') && path.endsWith('/edit')) return <SupplierListingPage user={user} listingId={path.split('/')[2]} />;
  if (path === '/suppliers/my') return <SuppliersPage user={user} myOnly />;
  if (path.startsWith('/suppliers')) return <SuppliersPage user={user} />;
  if (path.startsWith('/help')) return <HelpPage />;
  if (path === '/opportunities/my') return <Opportunities user={user} myOnly />;
  if (path === '/opportunities/new') return <CreateOpportunityPage user={user} />;
  if (path.startsWith('/opportunities/')) return <OpportunityFullPage opportunityId={path.split('/')[2]} user={user} />;
  if (path.startsWith('/profile/')) return <MemberProfilePage user={user} memberId={path.split('/')[2]} />;
  if (path.startsWith('/profile')) return <App user={user} />;
  return path === '/' ? <Opportunities publicView={false} user={user} /> : <Opportunities user={user} />;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router />
  </React.StrictMode>
);
