import { useEffect, useMemo, useState } from 'react';
import { AppFrame, Icon } from './shared.jsx';

const messageSeed = [
  {
    id: 'm1',
    initials: 'AA',
    name: 'Aldrey John Arellano, Appen',
    role: 'Appen',
    project: 'ACC120| Poliwag Batch ...',
    projectLong: 'ACC120| Poliwag Batch 2 Arabic - Audio Transcription Project - High V...',
    preview: 'You: Thank you for the in...',
    date: '10/21/26',
    time: '11:38 AM local time',
    unread: true,
    favorite: true,
    tone: 'gray',
    thread: [
      {
        date: 'Wednesday, Oct 21',
        messages: [
          { author: 'Aldrey John Arellano', initials: 'AA', time: '2:52 AM', tone: 'gray', paragraphs: ['Hi Philippe Soriano,', 'Your profile looks like a great match for ACC120| Poliwag Batch 2 Arabic - Audio Transcription Project - High Volume so I wanted to invite you to submit a proposal to work with an Enterprise client. It won’t cost you any Connects and increases your chance of winning the work.', 'Not interested? Do you know someone who might be perfect for the project? When you decline the invite, you’ll have the option to refer them. It’s quick and won’t affect your profile.', 'If you have any questions, contact the client directly through Upwork Messages.', 'Best of luck!', 'AJ Arellano\nLifted, an Upwork company, Talent Specialist'] },
          { author: 'Philippe Soriano', initials: 'PS', time: '2:52 AM', tone: 'photo', paragraphs: ['Thank you for the invite. This is quite an interesting role and happy to apply for this.'] }
        ]
      }
    ]
  },
  {
    id: 'm2',
    initials: 'UA',
    name: 'Upwork Administrator, Proc...',
    role: 'Upwork',
    project: 'Automation COE Wordp...',
    preview: 'Contract ended',
    date: '5/13/23',
    time: '9:12 AM local time',
    unread: false,
    favorite: false,
    tone: 'gray',
    thread: [{ date: 'May 13, 2023', messages: [{ author: 'Upwork Administrator', initials: 'UA', time: '9:12 AM', tone: 'gray', paragraphs: ['Your contract has ended. Thank you for the thoughtful work on the Automation COE WordPress project.', 'You can still view the contract details and any files shared in the workspace.'] }] }]
  },
  {
    id: 'm3',
    initials: 'AC',
    name: 'Automation COE Wordpres...',
    role: 'William',
    project: 'Great news -- yo...',
    preview: 'William: Great news -- yo...',
    date: '11/16/22',
    time: '4:20 PM local time',
    unread: false,
    favorite: true,
    tone: 'photo',
    thread: [{ date: 'November 16, 2022', messages: [{ author: 'William', initials: 'W', time: '4:20 PM', tone: 'photo', paragraphs: ['Great news -- your final milestone has been approved.', 'It was a pleasure working together. I’ll keep you in mind for the next phase.'] }] }]
  }
];

const contractSeed = [
  {
    id: 'c1',
    initials: 'AA',
    name: 'Aldrey John Arellano',
    client: 'Appen',
    title: 'ACC120| Poliwag Batch 2 Arabic - Audio Transcription',
    preview: 'Audio transcription project',
    date: 'Oct 21, 2026',
    status: 'Active',
    rate: '$25.00 / hr',
    contractId: 'CT-1042',
    start: 'Oct 21, 2026',
    end: 'Nov 18, 2026',
    hours: '12 of 20 hrs',
    progress: 62,
    category: 'Audio Transcription',
    tone: 'gray',
    description: 'A high-volume Arabic audio transcription engagement supporting a batch review and quality pass. The contract includes weekly milestone check-ins and a final delivery review.',
    milestones: [
      { label: 'Kickoff and file handoff', date: 'Oct 21', state: 'complete' },
      { label: 'First batch review', date: 'Oct 28', state: 'complete' },
      { label: 'Final delivery and approval', date: 'Nov 18', state: 'pending' }
    ],
    activity: [
      { label: 'Contract offer', detail: 'Accepted Oct 21', state: 'complete' },
      { label: 'Work in progress', detail: '12 hours logged', state: 'complete' },
      { label: 'Final approval', detail: 'Due Nov 18', state: 'pending' }
    ]
  },
  {
    id: 'c2',
    initials: 'UA',
    name: 'Upwork Administrator',
    client: 'Upwork',
    title: 'Automation COE WordPress support',
    preview: 'Completed contract',
    date: 'May 13, 2023',
    status: 'Completed',
    rate: '$18.00 / hr',
    contractId: 'CT-0831',
    start: 'Mar 02, 2023',
    end: 'May 13, 2023',
    hours: '38 of 40 hrs',
    progress: 100,
    category: 'Development',
    tone: 'gray',
    description: 'A completed WordPress support engagement covering site maintenance, small improvements, and documentation for the Automation COE team.',
    milestones: [
      { label: 'Discovery and access', date: 'Mar 02', state: 'complete' },
      { label: 'Improvement sprint', date: 'Apr 10', state: 'complete' },
      { label: 'Handoff and final review', date: 'May 13', state: 'complete' }
    ],
    activity: [
      { label: 'Contract started', detail: 'Mar 02, 2023', state: 'complete' },
      { label: 'Milestones approved', detail: '3 of 3', state: 'complete' },
      { label: 'Contract ended', detail: 'May 13, 2023', state: 'complete' }
    ]
  },
  {
    id: 'c3',
    initials: 'AC',
    name: 'Automation COE',
    client: 'William',
    title: 'Design support for a small internal toolkit',
    preview: 'Awaiting milestone',
    date: 'Nov 16, 2022',
    status: 'Pending',
    rate: '$30.00 / hr',
    contractId: 'CT-0714',
    start: 'Nov 16, 2022',
    end: 'Dec 12, 2022',
    hours: '0 of 15 hrs',
    progress: 12,
    category: 'Product design',
    tone: 'photo',
    description: 'A short design engagement for a small internal toolkit, with a focus on clear navigation, compact cards, and a lightweight handoff for the engineering team.',
    milestones: [
      { label: 'Brief and alignment', date: 'Nov 16', state: 'complete' },
      { label: 'First design pass', date: 'Nov 24', state: 'pending' },
      { label: 'Final handoff', date: 'Dec 12', state: 'pending' }
    ],
    activity: [
      { label: 'Offer sent', detail: 'Awaiting acceptance', state: 'pending' },
      { label: 'Contract starts', detail: 'After acceptance', state: 'pending' },
      { label: 'First milestone', detail: 'Nov 24', state: 'pending' }
    ]
  }
];

function InitialsAvatar({ initials, tone = 'gray', size = 'normal' }) {
  return <span className={`workspace-avatar workspace-avatar--${tone} workspace-avatar--${size}`}>{initials}</span>;
}

function WorkspaceHeader({ title, searchOpen, setSearchOpen, search, setSearch, onMore }) {
  return (
    <div className="workspace-header">
      <div className="workspace-title-row"><h1>{title}</h1><div className="workspace-heading-actions"><button className="workspace-icon-button" type="button" onClick={() => setSearchOpen((value) => !value)} aria-label={`Search ${title.toLowerCase()}`}><Icon name="search" size={19} /></button><button className="workspace-icon-button" type="button" onClick={onMore} aria-label="More options"><Icon name="more" size={20} /></button></div></div>
      {searchOpen && <label className="workspace-search"><Icon name="search" size={15} /><input autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder={`Search ${title.toLowerCase()}…`} aria-label={`Search ${title.toLowerCase()}`} /></label>}
    </div>
  );
}

function WorkspaceFilterRow({ filters, active, onChange }) {
  return <div className="workspace-filter-row"><button className="workspace-filter-icon" type="button" aria-label="Filter list"><Icon name="filter" size={18} /></button>{filters.map((filter) => <button className={`workspace-filter ${active === filter ? 'is-active' : ''}`} type="button" key={filter} onClick={() => onChange(filter)}>{filter}</button>)}</div>;
}

function WorkspaceRightCard({ title, icon, open, onToggle, children }) {
  return (
    <section className={`workspace-detail-card ${open ? 'is-open' : ''}`}>
      <button className="workspace-detail-heading" type="button" onClick={onToggle} aria-expanded={open}><span><Icon name={icon} size={18} />{title}</span><Icon name="chevron" size={16} /></button>
      {open && <div className="workspace-detail-body">{children}</div>}
    </section>
  );
}

function ActivityTimeline({ items }) {
  return <div className="activity-timeline">{items.map((item, index) => <div className={`activity-item activity-item--${item.state}`} key={item.label}><span className="activity-marker"><Icon name={item.state === 'complete' ? 'checkCircle' : 'clock'} size={16} /></span><div><strong>{item.label}</strong><span>{item.detail}</span></div>{index < items.length - 1 && <i />}</div>)}</div>;
}

function MessagesPage() {
  const [conversations, setConversations] = useState(() => {
    try {
      const saved = window.localStorage.getItem('apx-conversations');
      return saved ? JSON.parse(saved) : messageSeed;
    } catch {
      return messageSeed;
    }
  });
  const [selectedId, setSelectedId] = useState('m1');
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [draft, setDraft] = useState('');
  const [openPanels, setOpenPanels] = useState({ activity: true, search: false, people: false, files: false });

  useEffect(() => {
    window.localStorage.setItem('apx-conversations', JSON.stringify(conversations));
  }, [conversations]);

  const selected = conversations.find((conversation) => conversation.id === selectedId) || conversations[0];
  const visibleConversations = useMemo(() => conversations.filter((conversation) => {
    const matchesFilter = activeFilter === 'All' || (activeFilter === 'Unread' && conversation.unread) || (activeFilter === 'Favorites' && conversation.favorite);
    const term = search.toLowerCase();
    return matchesFilter && (!term || `${conversation.name} ${conversation.project}`.toLowerCase().includes(term));
  }), [conversations, activeFilter, search]);

  const sendMessage = () => {
    if (!draft.trim()) return;
    setConversations((current) => current.map((conversation) => {
      if (conversation.id !== selected.id) return conversation;
      const thread = [...conversation.thread];
      const lastGroup = thread[thread.length - 1];
      thread[thread.length - 1] = { ...lastGroup, messages: [...lastGroup.messages, { author: 'Philippe Soriano', initials: 'PS', time: 'Just now', tone: 'photo', paragraphs: [draft.trim()] }] };
      return { ...conversation, preview: `You: ${draft.trim().slice(0, 22)}${draft.trim().length > 22 ? '...' : ''}`, thread };
    }));
    setDraft('');
  };

  const togglePanel = (key) => setOpenPanels((current) => ({ ...current, [key]: !current[key] }));

  return (
    <AppFrame current="messages">
      <div className="workspace-page" id="top">
        <div className={`workspace-shell ${detailsOpen ? '' : 'is-details-hidden'}`}>
          <section className="workspace-left" aria-label="Messages list">
            <WorkspaceHeader title="Messages" searchOpen={searchOpen} setSearchOpen={setSearchOpen} search={search} setSearch={setSearch} onMore={() => setSearchOpen(true)} />
            <WorkspaceFilterRow filters={['Unread', 'Favorites']} active={activeFilter} onChange={(filter) => setActiveFilter(activeFilter === filter ? 'All' : filter)} />
            <div className="workspace-list">
              {visibleConversations.length === 0 ? <div className="workspace-empty">No conversations match this filter.</div> : visibleConversations.map((conversation, index) => (
                <button className={`conversation-item ${selected.id === conversation.id ? 'is-active' : ''}`} type="button" key={conversation.id} onClick={() => { setSelectedId(conversation.id); setConversations((current) => current.map((item) => item.id === conversation.id ? { ...item, unread: false } : item)); }}>
                  <span className="conversation-avatar-wrap"><InitialsAvatar initials={conversation.initials} tone={conversation.tone} />{conversation.unread && <i className="unread-dot" />}</span>
                  <span className="conversation-content"><span className="conversation-top"><strong>{conversation.name}</strong><time>{conversation.date}</time></span><span className="conversation-project">{conversation.project}</span><span className="conversation-preview">{conversation.preview}</span></span>
                  {index === 0 && <span className="conversation-chevron">›</span>}
                </button>
              ))}
            </div>
          </section>

          <section className="workspace-center" aria-label={`Conversation with ${selected.name}`}>
            <header className="thread-header"><div className="thread-heading"><h2>{selected.name}</h2><button className="workspace-icon-button" type="button" aria-label="Conversation options"><Icon name="more" size={20} /></button></div><div className="thread-tools"><span className="thread-meta"><Icon name="clock" size={14} /> {selected.time}</span><span className="thread-project"><Icon name="briefcase" size={14} /> <span className="thread-project-text">{selected.projectLong}</span></span><div className="thread-tool-buttons"><button type="button" aria-label="Video call"><Icon name="video" size={19} /></button><button type="button" aria-label="Share screen"><Icon name="screen" size={19} /><i /></button><button type="button" aria-label="Documents"><Icon name="document" size={19} /></button><button className={`thread-details-toggle ${detailsOpen ? 'is-on' : ''}`} type="button" onClick={() => setDetailsOpen((value) => !value)} aria-pressed={detailsOpen} aria-label={detailsOpen ? 'Hide details panel' : 'Show details panel'} title={detailsOpen ? 'Hide details panel' : 'Show details panel'}><Icon name="sidebar" size={19} /></button></div></div></header>
            <div className="message-scroll">
              {selected.thread.map((group) => <div className="message-group" key={group.date}><div className="message-date"><span>{group.date}</span></div>{group.messages.map((message, index) => <div className="message-row" key={`${message.author}-${message.time}-${index}`}><InitialsAvatar initials={message.initials} tone={message.tone} size="small" /><div className="message-content"><div className="message-author"><strong>{message.author}</strong><time>{message.time}</time></div>{message.paragraphs.map((paragraph, paragraphIndex) => <p key={paragraphIndex}>{paragraph}</p>)}{message.author === 'Aldrey John Arellano' && index === 0 && <button className="message-link" type="button">View proposal <Icon name="external" size={14} /></button>}</div></div>)}</div>)}
            </div>
            <div className="message-composer"><textarea rows="2" value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); sendMessage(); } }} placeholder="Send a message..." aria-label="Message text" /><div className="composer-bottom"><div className="composer-tools"><button type="button" aria-label="Add attachment"><Icon name="paperclip" size={18} /></button><button type="button" aria-label="Add emoji"><Icon name="smile" size={18} /></button><button type="button" aria-label="Add a file"><Icon name="file" size={18} /></button></div><div className="composer-send"><button className="composer-settings" type="button" aria-label="Message settings"><Icon name="settings" size={17} /></button><button className="composer-send-button" type="button" onClick={sendMessage} aria-label="Send message"><Icon name="send" size={18} /></button></div></div></div>
          </section>

          {detailsOpen && <aside className="workspace-right" aria-label="Conversation details">
            <div className="workspace-right-top"><button className="workspace-icon-button" type="button" onClick={() => setDetailsOpen(false)} aria-label="Hide details panel" title="Hide details panel"><Icon name="close" size={19} /></button></div>
            <div className="details-profile"><InitialsAvatar initials={selected.initials} tone={selected.tone} size="large" /><h3>{selected.name.split(',')[0]}</h3><p><Icon name="briefcase" size={14} /> {selected.role}</p><p><Icon name="clock" size={14} /> {selected.time}</p>{selected.id === 'm1' && <button className="view-proposal-button" type="button"><Icon name="external" size={15} /> View proposal</button>}</div>
            <WorkspaceRightCard title="Activity timeline" icon="clock" open={openPanels.activity} onToggle={() => togglePanel('activity')}><ActivityTimeline items={[{ label: 'Proposal submitted', detail: 'Oct 21', state: 'complete' }, { label: 'Contract offer', detail: 'Awaiting offer from client', state: 'pending' }, { label: 'Offer acceptance', detail: 'Not started', state: 'pending' }, { label: 'Contract starts', detail: 'Not started', state: 'pending' }]} /></WorkspaceRightCard>
            <WorkspaceRightCard title="Search messages" icon="search" open={openPanels.search} onToggle={() => togglePanel('search')}><p className="workspace-detail-note">Search the current conversation for a project detail, file, or next step.</p></WorkspaceRightCard>
            <WorkspaceRightCard title="People" icon="people" open={openPanels.people} onToggle={() => togglePanel('people')}><div className="people-list"><div><InitialsAvatar initials={selected.initials} tone={selected.tone} size="small" /><span><strong>{selected.name.split(',')[0]}</strong><small>Client</small></span></div><div><InitialsAvatar initials="PS" tone="photo" size="small" /><span><strong>Philippe Soriano</strong><small>You</small></span></div></div></WorkspaceRightCard>
            <WorkspaceRightCard title="Files and links" icon="paperclip" open={openPanels.files} onToggle={() => togglePanel('files')}><div className="files-list"><button type="button"><Icon name="document" size={15} /> Project brief.pdf</button><button type="button"><Icon name="external" size={15} /> Proposal link</button></div></WorkspaceRightCard>
          </aside>}
        </div>
      </div>
    </AppFrame>
  );
}

function ContractsPage() {
  const [contracts] = useState(contractSeed);
  const [selectedId, setSelectedId] = useState('c1');
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [activeFilter, setActiveFilter] = useState('Active');
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [openPanels, setOpenPanels] = useState({ activity: true, terms: false, payments: false, files: false });
  const selected = contracts.find((contract) => contract.id === selectedId) || contracts[0];
  const visibleContracts = useMemo(() => contracts.filter((contract) => {
    const matchesFilter = activeFilter === 'All' || contract.status === activeFilter;
    const term = search.toLowerCase();
    return matchesFilter && (!term || `${contract.name} ${contract.title}`.toLowerCase().includes(term));
  }), [contracts, activeFilter, search]);
  const togglePanel = (key) => setOpenPanels((current) => ({ ...current, [key]: !current[key] }));

  return (
    <AppFrame current="contracts">
      <div className="workspace-page" id="top">
        <div className={`workspace-shell ${detailsOpen ? '' : 'is-details-hidden'}`}>
          <section className="workspace-left" aria-label="Contracts list">
            <WorkspaceHeader title="Contracts" searchOpen={searchOpen} setSearchOpen={setSearchOpen} search={search} setSearch={setSearch} onMore={() => setSearchOpen(true)} />
            <WorkspaceFilterRow filters={['Active', 'Completed']} active={activeFilter} onChange={(filter) => setActiveFilter(activeFilter === filter ? 'All' : filter)} />
            <div className="workspace-list">
              {visibleContracts.length === 0 ? <div className="workspace-empty">No contracts match this filter.</div> : visibleContracts.map((contract, index) => <button className={`conversation-item contract-list-item ${selected.id === contract.id ? 'is-active' : ''}`} type="button" key={contract.id} onClick={() => setSelectedId(contract.id)}><span className="conversation-avatar-wrap"><InitialsAvatar initials={contract.initials} tone={contract.tone} /></span><span className="conversation-content"><span className="conversation-top"><strong>{contract.name}</strong><time>{contract.date}</time></span><span className="conversation-project">{contract.title}</span><span className="conversation-preview"><span className={`contract-status contract-status--${contract.status.toLowerCase()}`}>{contract.status}</span> {contract.rate}</span></span>{index === 0 && <span className="conversation-chevron">›</span>}</button>)}
            </div>
          </section>

          <section className="workspace-center contract-center" aria-label={`Contract ${selected.title}`}>
            <header className="thread-header"><div className="thread-heading"><div><h2>{selected.title}</h2><p className="contract-header-sub"><span className={`contract-status contract-status--${selected.status.toLowerCase()}`}>{selected.status}</span> {selected.client} <i>·</i> {selected.contractId}</p></div><button className="workspace-icon-button" type="button" aria-label="Contract options"><Icon name="more" size={20} /></button></div><div className="thread-tools"><span className="thread-meta"><Icon name="clock" size={14} /> Started {selected.start}</span><span className="thread-project"><Icon name="briefcase" size={14} /> <span className="thread-project-text">{selected.category}</span></span><div className="thread-tool-buttons"><button type="button" aria-label="Video call"><Icon name="video" size={19} /></button><button type="button" aria-label="Documents"><Icon name="document" size={19} /></button><button className={`thread-details-toggle ${detailsOpen ? 'is-on' : ''}`} type="button" onClick={() => setDetailsOpen((value) => !value)} aria-pressed={detailsOpen} aria-label={detailsOpen ? 'Hide details panel' : 'Show details panel'} title={detailsOpen ? 'Hide details panel' : 'Show details panel'}><Icon name="sidebar" size={19} /></button></div></div></header>
            <div className="contract-scroll">
              <div className="contract-summary-grid"><div><span>Contract value</span><strong>{selected.rate}</strong><small>Hourly rate</small></div><div><span>Hours logged</span><strong>{selected.hours}</strong><small>This contract</small></div><div><span>Progress</span><strong>{selected.progress}%</strong><small>Estimated</small></div></div>
              <div className="contract-section"><span className="contract-section-label">Overview</span><p>{selected.description}</p><div className="contract-progress"><span style={{ width: `${selected.progress}%` }} /></div></div>
              <div className="contract-section"><span className="contract-section-label">Milestones</span><div className="milestone-list">{selected.milestones.map((milestone) => <div className="milestone-item" key={milestone.label}><span className={`milestone-icon milestone-icon--${milestone.state}`}><Icon name={milestone.state === 'complete' ? 'check' : 'clock'} size={14} /></span><div><strong>{milestone.label}</strong><span>{milestone.date} · {milestone.state === 'complete' ? 'Approved' : 'Upcoming'}</span></div></div>)}</div></div>
              <div className="contract-actions"><button className="apply-button" type="button"><Icon name="briefcase" size={16} /> View contract <Icon name="arrowRight" size={16} /></button><button className="contract-secondary-button" type="button"><Icon name="document" size={16} /> Download summary</button></div>
              <p className="workspace-detail-note contract-note">Placeholder contract data for prototype review. No contract actions are sent or stored.</p>
            </div>
          </section>

          {detailsOpen && <aside className="workspace-right" aria-label="Contract details">
            <div className="workspace-right-top"><button className="workspace-icon-button" type="button" onClick={() => setDetailsOpen(false)} aria-label="Hide details panel" title="Hide details panel"><Icon name="close" size={19} /></button></div>
            <div className="details-profile"><InitialsAvatar initials={selected.initials} tone={selected.tone} size="large" /><h3>{selected.name}</h3><p><Icon name="briefcase" size={14} /> {selected.client}</p><p><Icon name="clock" size={14} /> Started {selected.start}</p><button className="view-proposal-button" type="button"><Icon name="external" size={15} /> View contract</button></div>
            <WorkspaceRightCard title="Activity timeline" icon="clock" open={openPanels.activity} onToggle={() => togglePanel('activity')}><ActivityTimeline items={selected.activity} /></WorkspaceRightCard>
            <WorkspaceRightCard title="Contract terms" icon="briefcase" open={openPanels.terms} onToggle={() => togglePanel('terms')}><div className="terms-list"><div><span>Contract ID</span><strong>{selected.contractId}</strong></div><div><span>Rate</span><strong>{selected.rate}</strong></div><div><span>Ends</span><strong>{selected.end}</strong></div></div></WorkspaceRightCard>
            <WorkspaceRightCard title="Payments" icon="dollar" open={openPanels.payments} onToggle={() => togglePanel('payments')}><div className="terms-list"><div><span>Next milestone</span><strong>$450.00</strong></div><div><span>Status</span><strong>{selected.status === 'Completed' ? 'Paid' : 'Scheduled'}</strong></div></div></WorkspaceRightCard>
            <WorkspaceRightCard title="Files and links" icon="paperclip" open={openPanels.files} onToggle={() => togglePanel('files')}><div className="files-list"><button type="button"><Icon name="document" size={15} /> Contract summary.pdf</button><button type="button"><Icon name="external" size={15} /> Project workspace</button></div></WorkspaceRightCard>
          </aside>}
        </div>
      </div>
    </AppFrame>
  );
}

export { MessagesPage, ContractsPage };
