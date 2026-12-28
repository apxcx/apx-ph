import { useMemo, useState } from 'react';
import { AppFrame, Icon } from './shared.jsx';

const helpTopics = [
  { id: 'h1', category: 'Getting started', title: 'How do I complete my profile?', answer: 'Open your Profile from the sidebar, choose Edit Profile, then update your identity, role, location, introduction, services, profile image, and resume. Select Save and continue when you are ready.' },
  { id: 'h2', category: 'Getting started', title: 'How do I create an opportunity?', answer: 'Choose New opportunity from the sidebar or open Opportunities and select the create action. Add a clear title, category, budget, and description, then publish it to the APX.ph B2B platform.' },
  { id: 'h3', category: 'Messages', title: 'How do Messages work?', answer: 'Select a conversation from the Messages list. You can search conversations, filter unread or favorite threads, and send a message from the composer. Your local workspace keeps sent messages after refresh.' },
  { id: 'h4', category: 'Profile', title: 'How do I edit my services?', answer: 'Open Profile, select Edit Profile, and scroll to Services. You can add, remove, and update service names, categories, rates, summaries, details, and deliverables.' },
  { id: 'h5', category: 'Account', title: 'Can I sign in with a username?', answer: 'Yes. APX.ph supports both your registered username and your email address. New accounts choose a username during registration.' },
  { id: 'h6', category: 'Privacy', title: 'How are my profile files handled?', answer: 'Profile images and resumes are stored in Supabase Storage. Uploads are limited to your authenticated account folder, while public profile assets can be displayed on member profiles.' }
];

export default function HelpPage() {
  const [search, setSearch] = useState('');
  const [openId, setOpenId] = useState('h1');
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(helpTopics.map((topic) => topic.category))];
  const visibleTopics = useMemo(() => helpTopics.filter((topic) => {
    const matchesCategory = category === 'All' || topic.category === category;
    const term = search.trim().toLowerCase();
    return matchesCategory && (!term || `${topic.title} ${topic.answer} ${topic.category}`.toLowerCase().includes(term));
  }), [category, search]);

  return (
    <AppFrame current="help">
      <div className="help-page" id="top">
        <main className="container help-main">
          <header className="help-header"><div><span className="section-kicker">Workspace / support</span><h1>How can we<br /><em>help?</em><span className="title-dot">.</span></h1><p>Find clear answers about profiles, opportunities, messages, and your APX.ph account.</p></div><div className="help-header-icon"><Icon name="help" size={31} /></div></header>
          <label className="help-search"><Icon name="search" size={18} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search help topics…" aria-label="Search help topics" /></label>
          <nav className="help-categories" aria-label="Help categories">{categories.map((item) => <button className={category === item ? 'is-active' : ''} type="button" key={item} onClick={() => setCategory(item)}>{item}</button>)}</nav>
          <section className="help-list" aria-label="Help topics">{visibleTopics.length === 0 ? <div className="help-empty"><Icon name="search" size={24} /><strong>No matching topics</strong><span>Try another search or category.</span></div> : visibleTopics.map((topic) => { const open = openId === topic.id; return <article className={`help-item ${open ? 'is-open' : ''}`} key={topic.id}><button className="help-item-toggle" type="button" onClick={() => setOpenId(open ? null : topic.id)} aria-expanded={open}><span><small>{topic.category}</small><strong>{topic.title}</strong></span><Icon name="chevron" size={17} /></button>{open && <div className="help-answer"><p>{topic.answer}</p></div>}</article>; })}</section>
          <section className="help-contact"><div className="help-contact-icon"><Icon name="messages" size={21} /></div><div><strong>Still need a hand?</strong><p>Send the APX.ph team a clear question and we’ll point you in the right direction.</p></div><a href="mailto:support@apx.ph">Contact support <Icon name="arrowRight" size={15} /></a></section>
        </main>
      </div>
    </AppFrame>
  );
}
