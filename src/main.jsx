import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Opportunities from './Opportunities.jsx';
import BrandGuidelines from './BrandGuidelines.jsx';
import { ContractsPage, MessagesPage } from './Workspace.jsx';
import { AppFrame, CompactFooter, Icon } from './shared.jsx';
import './styles.css';

function UtilityPlaceholder({ current, icon, eyebrow, title, copy }) {
  return (
    <AppFrame current={current}>
      <div className="site-shell utility-page" id="top">
        <main className="container utility-page-main">
          <section className="utility-placeholder" aria-label={`${title} placeholder`}>
            <div className="utility-placeholder-icon"><Icon name={icon} size={28} /></div>
            <span className="section-kicker">{eyebrow}</span>
            <h1>{title}</h1>
            <p>{copy}</p>
            <span className="utility-placeholder-note">Placeholder view · No live data connected</span>
          </section>
        </main>
        <CompactFooter />
      </div>
    </AppFrame>
  );
}

function Router() {
  const [path, setPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (path.startsWith('/messages')) return <MessagesPage />;
  if (path.startsWith('/contracts')) return <ContractsPage />;
  if (path.startsWith('/brand-guidelines')) return <BrandGuidelines />;
  if (path.startsWith('/notifications')) return <UtilityPlaceholder current="notifications" icon="bell" eyebrow="Utility / notifications" title="Notifications" copy="Your updates, replies, and community activity will appear here." />;
  if (path.startsWith('/help')) return <UtilityPlaceholder current="help" icon="help" eyebrow="Utility / help" title="Help" copy="Helpful guidance and support resources will be available here soon." />;
  if (path.startsWith('/profile')) return <App />;
  return <Opportunities />;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router />
  </React.StrictMode>
);
