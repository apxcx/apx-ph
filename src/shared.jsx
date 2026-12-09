import React from 'react';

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
    instagram: <><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.5" /><path d="M17.4 6.7h.01" /></>,
    dribbble: <><circle cx="12" cy="12" r="8.5" /><path d="M5.2 8.1c4.2 2.5 8.6 2.7 13.5 1.3M7.1 18.1c2.9-3 7-4.4 12.3-3.9M9.1 3.9c2.8 3.4 4.5 7.7 5.1 12.8" /></>,
    linkedin: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 10v6M8 7.5v.01M11.5 16v-3.2a2.2 2.2 0 0 1 4.4 0V16M11.5 10v6" /></>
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
      <span className="brand-mark"><span /></span>
      <span className="brand-name">APX<span>.ph</span></span>
    </a>
  );
}

export function PageSwitcher({ current }) {
  return (
    <nav className="page-switcher" aria-label="Primary pages">
      <button className={current === 'profile' ? 'is-active' : ''} type="button" onClick={() => navigate('/')}>Profile</button>
      <button className={current === 'opportunities' ? 'is-active' : ''} type="button" onClick={() => navigate('/opportunities')}>Opportunities</button>
    </nav>
  );
}

export function CompactFooter() {
  return (
    <footer className="site-footer" id="footer">
      <div className="container footer-inner">
        <Brand light />
        <nav className="footer-links" aria-label="Footer navigation">
          <button type="button" onClick={() => navigate('/')}>Profile</button>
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
