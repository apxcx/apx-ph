import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Opportunities from './Opportunities.jsx';
import BrandGuidelines from './BrandGuidelines.jsx';
import { ContractsPage, MessagesPage } from './Workspace.jsx';
import { FinancesPage, NotificationsPage, HelpPage } from './PlaceholderPage.jsx';
import './styles.css';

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
  if (path.startsWith('/finances')) return <FinancesPage />;
  if (path.startsWith('/notifications')) return <NotificationsPage />;
  if (path.startsWith('/help')) return <HelpPage />;
  if (path.startsWith('/profile')) return <App />;
  return <Opportunities />;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router />
  </React.StrictMode>
);
