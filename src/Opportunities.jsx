import { useMemo, useState } from 'react';
import { AppFrame, CompactFooter, Icon, navigate } from './shared.jsx';

export const opportunitySeed = [
  {
    id: 'op-01',
    author: { name: 'Maya Chen', role: 'Community member', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80' },
    title: 'Looking for a thoughtful partner to shape a new studio website',
    category: 'Web Design',
    tags: ['Web Design', 'Art Direction'],
    budget: '$1,200–1,800',
    budgetType: 'Fixed budget',
    posted: '2h ago',
    description: 'We are building a small independent studio and need a calm, editorial website that gives our work room to breathe. Looking for someone who can help shape the structure, visual language, and first responsive build.',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80',
    attachmentLabel: 'Reference board',
    attachmentMeta: '12 visual notes',
    likes: 48,
    comments: [
      { author: 'Jon Bell', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80', text: 'This sounds like a lovely brief. Sending over a note.', time: '1h ago' },
      { author: 'Karen', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80', text: 'The editorial direction is a great starting point.', time: '42m ago' }
    ],
    timeline: '3–4 weeks',
    scope: ['Create a light information architecture and content flow', 'Develop a visual direction with type, color, and image references', 'Design and build a responsive launch-ready homepage'],
    requirements: ['Figma', 'Responsive design', 'Art direction', 'Webflow or React'],
    client: 'Placeholder Studio',
    clientMeta: 'Member since 2023 · 4 opportunities posted'
  },
  {
    id: 'op-02',
    author: { name: 'Theo Alvarez', role: 'Project lead · Northline', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80' },
    title: 'Marketing partner wanted for a gentle product launch',
    category: 'Marketing',
    tags: ['Marketing', 'Launch strategy'],
    budget: '$850–1,100',
    budgetType: 'Fixed budget',
    posted: '5h ago',
    description: 'A small team is preparing to launch a useful digital tool for independent makers. We need help turning the product story into a simple launch plan, a small content set, and a sequence that feels human instead of noisy.',
    image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=900&q=80',
    attachmentLabel: 'Launch snapshot',
    attachmentMeta: '4 workstreams',
    likes: 32,
    comments: [
      { author: 'Sofia M.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80', text: 'I like the focus on a quieter launch. Curious about the audience.', time: '3h ago' }
    ],
    timeline: '2–3 weeks',
    scope: ['Clarify positioning and audience promise', 'Build a lightweight channel and content plan', 'Create launch messaging for web, email, and social'],
    requirements: ['Positioning', 'Content strategy', 'Launch planning', 'Copywriting'],
    client: 'Northline Tools',
    clientMeta: 'Member since 2022 · 8 opportunities posted'
  },
  {
    id: 'op-03',
    author: { name: 'Priya Nair', role: 'Founder · Field Notes', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80' },
    title: 'Consultant to help us untangle our member experience',
    category: 'Consulting',
    tags: ['Consulting', 'Research'],
    budget: '$90–120 / hour',
    budgetType: 'Hourly rate',
    posted: 'Yesterday',
    description: 'We have grown quickly and the experience has picked up a few knots. Looking for a thoughtful consultant to review our current journey, talk to a handful of members, and help us choose the clearest next move.',
    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=80',
    attachmentLabel: 'Journey map',
    attachmentMeta: 'Early working draft',
    likes: 67,
    comments: [
      { author: 'Markus L.', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80', text: 'A good brief with the right amount of room to explore.', time: 'Yesterday' },
      { author: 'Nina K.', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80', text: 'Would be happy to share a research referral.', time: 'Yesterday' }
    ],
    timeline: '4–6 weeks',
    scope: ['Audit the current member journey and service touchpoints', 'Interview 5–7 members and synthesize patterns', 'Recommend a prioritized experience roadmap'],
    requirements: ['User research', 'Service design', 'Workshop facilitation', 'Synthesis'],
    client: 'Field Notes',
    clientMeta: 'Member since 2024 · 2 opportunities posted'
  },
  {
    id: 'op-04',
    author: { name: 'Luca Rossi', role: 'Independent maker', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80' },
    title: 'Illustrator for a small set of friendly onboarding moments',
    category: 'Illustration',
    tags: ['Illustration', 'Brand systems'],
    budget: '$600–900',
    budgetType: 'Fixed budget',
    posted: '2d ago',
    description: 'Looking for an illustrator to create a small family of simple, expressive scenes for a product onboarding flow. The style should feel warm, a little playful, and clear at small sizes.',
    image: 'https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=900&q=80',
    attachmentLabel: 'Style reference',
    attachmentMeta: 'Soft lines, open color',
    likes: 24,
    comments: [],
    timeline: '2 weeks',
    scope: ['Define a compact illustration language', 'Create 6–8 onboarding scenes', 'Deliver organized assets for product handoff'],
    requirements: ['Illustration', 'Visual storytelling', 'Figma or Illustrator', 'Product thinking'],
    client: 'Luca Studio',
    clientMeta: 'Member since 2025 · 1 opportunity posted'
  }
];

const categories = ['All opportunities', 'Web Design', 'Marketing', 'Consulting', 'Illustration'];

function UserAvatar({ user, size = 'normal' }) {
  return <img className={`opp-avatar opp-avatar--${size}`} src={user.image} alt={`${user.name} placeholder avatar`} />;
}

const fallbackUserAvatar = 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80';

function storedOpportunities() {
  try {
    const value = JSON.parse(window.localStorage.getItem('apx-user-opportunities') || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function FilterSidebar({ activeCategory, setActiveCategory, savedOnly, setSavedOnly, posts }) {
  return (
    <aside className="opp-sidebar opp-sidebar--filters" aria-label="Opportunity filters">
      <div className="sidebar-block">
        <span className="sidebar-label">Explore</span>
        <button className={`filter-item ${activeCategory === 'All opportunities' && !savedOnly ? 'is-active' : ''}`} type="button" onClick={() => { setActiveCategory('All opportunities'); setSavedOnly(false); }}><span className="filter-icon filter-icon--ink">✦</span> All opportunities</button>
        <button className={`filter-item ${savedOnly ? 'is-active' : ''}`} type="button" onClick={() => setSavedOnly(true)}><Icon name="bookmark" size={15} /> Saved opportunities <span className="filter-count">{posts.filter((post) => post.bookmarked).length}</span></button>
      </div>
      <div className="sidebar-block sidebar-block--categories">
        <span className="sidebar-label">Browse by skill</span>
        {categories.slice(1).map((category) => <button className={`filter-item ${activeCategory === category && !savedOnly ? 'is-active' : ''}`} type="button" key={category} onClick={() => { setActiveCategory(category); setSavedOnly(false); }}><span className="category-dot" /> {category}</button>)}
      </div>
      <div className="sidebar-note"><span className="note-spark">✦</span><p>Find a thoughtful next step, or share one with the community.</p></div>
    </aside>
  );
}

function SavedSidebar({ posts, onSelect }) {
  const savedPosts = posts.filter((post) => post.bookmarked);
  return (
    <aside className="opp-sidebar opp-sidebar--saved" id="saved" aria-label="Saved opportunities">
      <div className="saved-heading"><span className="sidebar-label">Your saves</span><Icon name="bookmark" size={15} /></div>
      {savedPosts.length === 0 ? (
        <div className="saved-empty"><span className="saved-empty-mark">＋</span><p>Bookmark an opportunity to keep it close.</p></div>
      ) : savedPosts.map((post) => (
        <button className="saved-mini-card" type="button" key={post.id} onClick={() => onSelect(post)}>
          <span className="saved-mini-category">{post.category}</span>
          <strong>{post.title}</strong>
          <span>{post.budget}</span>
        </button>
      ))}
      <div className="sidebar-note sidebar-note--right"><span className="note-spark">↗</span><p>Placeholder saves are stored only in this prototype.</p></div>
    </aside>
  );
}

function CommentThread({ post, draft, setDraft, onSubmit, currentAvatar }) {
  return (
    <div className="comment-thread">
      <div className="comment-list">
        {post.comments.map((comment) => (
          <div className="comment-row" key={`${comment.author}-${comment.time}`}>
            <UserAvatar user={comment} size="small" />
            <div className="comment-bubble"><div><strong>{comment.author}</strong><span>{comment.time}</span></div><p>{comment.text}</p></div>
          </div>
        ))}
      </div>
      <form className="comment-form" onSubmit={(event) => { event.preventDefault(); onSubmit(); }}>
        <div className="comment-form-input"><UserAvatar user={{ name: 'You', image: currentAvatar }} size="small" /><input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Add a thoughtful comment…" aria-label="Comment text" /></div>
        <button className="comment-submit" type="submit" aria-label="Post comment"><Icon name="send" size={15} /></button>
      </form>
    </div>
  );
}

function OpportunityCard({ post, onLike, onBookmark, commentsOpen, onToggleComments, draft, setDraft, onSubmitComment, onOpenDetails }) {
  return (
    <article className="opportunity-card">
      <div className="opportunity-card-header">
        <div className="opportunity-author"><UserAvatar user={post.author} /><div><strong>{post.author.name}</strong><span>{post.author.role} <i>·</i> {post.posted}</span></div></div>
        <button className={`post-menu-button ${post.bookmarked ? 'is-bookmarked' : ''}`} type="button" onClick={() => onBookmark(post.id)} aria-label={post.bookmarked ? 'Remove bookmark' : 'Bookmark opportunity'}><Icon name="bookmark" size={17} /></button>
      </div>
      <button className="opportunity-title-button" type="button" onClick={() => onOpenDetails(post)}><h2>{post.title}</h2></button>
      <div className="opportunity-tags"><span className="opportunity-category">{post.category}</span>{post.tags.filter((tag) => tag !== post.category).map((tag) => <span className="opportunity-tag" key={tag}>{tag}</span>)}<span className="budget-pill">{post.budget} <i>·</i> {post.budgetType}</span></div>
      <p className="opportunity-description">{post.description}</p>
      <button className="attachment-preview" type="button" onClick={() => onOpenDetails(post)}>
        <span className="attachment-art" style={{ backgroundImage: `url(${post.image})` }}><span className="attachment-art-overlay" /><span className="attachment-art-label">{post.attachmentLabel}</span></span>
        <span className="attachment-copy"><span className="attachment-kicker">Opportunity brief</span><strong>{post.attachmentMeta}</strong><span>View full opportunity ↗</span></span>
      </button>
      <div className="engagement-bar"><span><span className="engagement-heart">♥</span> {post.likes} likes</span><span>{post.comments.length} comments</span></div>
      <div className="post-actions"><button className={post.liked ? 'is-liked' : ''} type="button" onClick={() => onLike(post.id)} aria-pressed={post.liked}><Icon name="heart" size={17} /> {post.liked ? 'Liked' : 'Like'}</button><button className={commentsOpen ? 'is-commenting' : ''} type="button" onClick={() => onToggleComments(post.id)}><Icon name="comment" size={17} /> Comment</button><button className={post.bookmarked ? 'is-bookmarked' : ''} type="button" onClick={() => onBookmark(post.id)}><Icon name="bookmark" size={17} /> {post.bookmarked ? 'Saved' : 'Save'}</button></div>
      {commentsOpen && <CommentThread post={post} draft={draft} setDraft={setDraft} onSubmit={onSubmitComment} />}
    </article>
  );
}

function OpportunityDetail({ post, onClose, onLike, onBookmark, onToggleComments, commentsOpen, draft, setDraft, onSubmitComment, currentAvatar }) {
  const [proposalOpen, setProposalOpen] = useState(false);
  if (!post) return null;
  return (
    <div className="detail-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <aside className="detail-drawer" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <div className="detail-topbar"><span className="detail-kicker">Opportunity detail</span><div className="detail-topbar-actions"><a className="detail-open-window" href={`/opportunities/${post.id}`} target="_blank" rel="noopener noreferrer">Open job in a new window <Icon name="external" size={13} /></a><button className="drawer-close" type="button" onClick={onClose} aria-label="Close opportunity details"><Icon name="close" size={19} /></button></div></div>
        <div className="detail-scroll">
          <div className="detail-client"><UserAvatar user={post.author} /><div><strong>{post.author.name}</strong><span>{post.client} <i>·</i> {post.clientMeta.split('·')[0]}</span></div><span className="client-verified"><Icon name="check" size={12} /> Member</span></div>
          <h2 id="detail-title">{post.title}</h2>
          <div className="detail-tags"><span className="opportunity-category">{post.category}</span>{post.tags.filter((tag) => tag !== post.category).map((tag) => <span className="opportunity-tag" key={tag}>{tag}</span>)}</div>
          <div className="detail-metrics"><div><span>Budget</span><strong>{post.budget}</strong><small>{post.budgetType}</small></div><div><span>Timeline</span><strong>{post.timeline}</strong><small>Estimated</small></div><div><span>Posted</span><strong>{post.posted}</strong><small>Community feed</small></div></div>
          <div className="detail-section"><span className="detail-section-label">About the opportunity</span><p>{post.description} This is placeholder copy for a fuller client brief so the detail view can be evaluated as an Upwork-style listing.</p></div>
          <div className="detail-section"><span className="detail-section-label">Scope of work</span><ul className="scope-list">{post.scope.map((item) => <li key={item}><span><Icon name="check" size={14} /></span>{item}</li>)}</ul></div>
          <div className="detail-section"><span className="detail-section-label">Skills and experience</span><div className="detail-skill-list">{post.requirements.map((item) => <span key={item}>{item}</span>)}</div></div>
          <div className="detail-actions"><button className={`detail-action ${post.liked ? 'is-liked' : ''}`} type="button" onClick={() => onLike(post.id)}><Icon name="heart" size={17} /> {post.liked ? 'Liked' : 'Like'} <span>{post.likes}</span></button><button className={`detail-action ${post.bookmarked ? 'is-bookmarked' : ''}`} type="button" onClick={() => onBookmark(post.id)}><Icon name="bookmark" size={17} /> {post.bookmarked ? 'Saved' : 'Save'}</button><button className={`detail-action ${commentsOpen ? 'is-commenting' : ''}`} type="button" onClick={() => onToggleComments(post.id)}><Icon name="comment" size={17} /> Comment</button></div>
          {commentsOpen && <CommentThread post={post} draft={draft} setDraft={setDraft} onSubmit={onSubmitComment} currentAvatar={currentAvatar} />}
          {!proposalOpen ? <button className="apply-button" type="button" onClick={() => setProposalOpen(true)}>Apply / Submit proposal <Icon name="arrowRight" size={16} /></button> : <form className="proposal-form" onSubmit={(event) => { event.preventDefault(); setProposalOpen(false); }}><div className="proposal-heading"><span>Mock proposal</span><span>Local only</span></div><textarea rows="5" placeholder="Write a short introduction and outline how you could help…" /><button className="apply-button" type="submit">Send proposal <Icon name="send" size={15} /></button></form>}
          <p className="detail-disclaimer">This interaction is a frontend prototype. No proposal is sent and no account data is stored.</p>
        </div>
      </aside>
    </div>
  );
}

export function OpportunityFullPage({ opportunityId }) {
  const post = opportunitySeed.find((item) => item.id === opportunityId) || opportunitySeed[0];
  const [saved, setSaved] = useState(false);
  const [proposalOpen, setProposalOpen] = useState(false);

  return (
    <AppFrame current="home">
      <div className="site-shell full-opportunity-page" id="top">
        <main className="container full-opportunity-main">
          <div className="full-detail-topbar"><a href="/opportunities">← Back to opportunities</a><span>Opportunity detail</span></div>
          <article className="full-detail-card">
            <div className="full-detail-client"><div className="detail-client"><UserAvatar user={post.author} /><div><strong>{post.author.name}</strong><span>{post.client} <i>·</i> {post.clientMeta.split('·')[0]}</span></div></div><span className="client-verified"><Icon name="check" size={12} /> Member</span></div>
            <h1>{post.title}</h1>
            <div className="detail-tags"><span className="opportunity-category">{post.category}</span>{post.tags.filter((tag) => tag !== post.category).map((tag) => <span className="opportunity-tag" key={tag}>{tag}</span>)}</div>
            <div className="detail-metrics"><div><span>Budget</span><strong>{post.budget}</strong><small>{post.budgetType}</small></div><div><span>Timeline</span><strong>{post.timeline}</strong><small>Estimated</small></div><div><span>Posted</span><strong>{post.posted}</strong><small>Community feed</small></div></div>
            <div className="full-detail-grid">
              <div>
                <section className="detail-section"><span className="detail-section-label">About the opportunity</span><p>{post.description} This is placeholder copy for a fuller client brief so the detail view can be evaluated as an Upwork-style listing.</p></section>
                <section className="detail-section"><span className="detail-section-label">Scope of work</span><ul className="scope-list">{post.scope.map((item) => <li key={item}><span><Icon name="check" size={14} /></span>{item}</li>)}</ul></section>
                <section className="detail-section"><span className="detail-section-label">Skills and experience</span><div className="detail-skill-list">{post.requirements.map((item) => <span key={item}>{item}</span>)}</div></section>
                <section className="detail-section"><span className="detail-section-label">Reference attachment</span><div className="full-detail-attachment"><img src={post.image} alt="Placeholder opportunity reference" /><div><strong>{post.attachmentLabel}</strong><span>{post.attachmentMeta}</span></div></div></section>
              </div>
              <aside className="full-detail-side"><div className="full-detail-side-card"><span className="detail-section-label">About the client</span><strong>{post.client}</strong><p>{post.clientMeta}</p><span className="client-status"><i /> Active community member</span></div><div className="full-detail-side-card"><span className="detail-section-label">Community activity</span><div className="full-detail-comments">{post.comments.length ? post.comments.map((comment) => <div key={comment.author}><strong>{comment.author}</strong><span>{comment.text}</span><small>{comment.time}</small></div>) : <p>No comments yet. Be the first to respond.</p>}</div></div></aside>
            </div>
            <div className="full-detail-actions"><button className={`detail-action ${saved ? 'is-bookmarked' : ''}`} type="button" onClick={() => setSaved((value) => !value)}><Icon name="bookmark" size={17} /> {saved ? 'Saved' : 'Save opportunity'}</button>{!proposalOpen ? <button className="apply-button" type="button" onClick={() => setProposalOpen(true)}>Apply / Submit proposal <Icon name="arrowRight" size={16} /></button> : <form className="proposal-form" onSubmit={(event) => { event.preventDefault(); setProposalOpen(false); }}><div className="proposal-heading"><span>Mock proposal</span><span>Local only</span></div><textarea rows="5" placeholder="Write a short introduction and outline how you could help…" /><button className="apply-button" type="submit">Send proposal <Icon name="send" size={15} /></button></form>}</div>
          </article>
        </main>
        <CompactFooter />
      </div>
    </AppFrame>
  );
}

export function CreateOpportunityPage({ user }) {
  const metadata = user?.user_metadata || {};
  const displayName = metadata.display_name || user?.email?.split('@')[0] || 'Member';
  const avatar = metadata.avatar_url || fallbackUserAvatar;
  const [form, setForm] = useState({ title: '', category: 'Web Design', tags: '', budget: '', timeline: '', description: '' });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const update = (field, value) => setForm((current) => ({ ...current, [field]: value }));

  const submit = (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.description.trim()) { setError('Add a title and a clear description before publishing.'); return; }
    setSaving(true);
    const tags = [form.category, ...form.tags.split(',').map((tag) => tag.trim()).filter(Boolean)].filter((tag, index, list) => list.indexOf(tag) === index);
    const newPost = {
      id: `user-${Date.now()}`,
      author: { name: displayName, role: metadata.role || 'Community member', image: avatar },
      title: form.title.trim(), category: form.category, tags,
      budget: form.budget.trim() || 'Budget open', budgetType: 'Project budget', posted: 'Just now',
      description: form.description.trim(), image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80',
      attachmentLabel: 'Opportunity brief', attachmentMeta: `${form.category} brief`, likes: 0, comments: [],
      timeline: form.timeline.trim() || 'To be discussed', scope: [], requirements: tags.slice(1), client: displayName,
      clientMeta: 'Just now · 1 opportunity posted'
    };
    window.localStorage.setItem('apx-user-opportunities', JSON.stringify([newPost, ...storedOpportunities()]));
    setSaving(false);
    navigate('/opportunities');
  };

  return (
    <AppFrame current="home">
      <div className="site-shell create-opportunity-page" id="top">
        <main className="container create-opportunity-main">
          <div className="create-opportunity-topbar"><button type="button" onClick={() => navigate('/opportunities')}>← Back to opportunities</button><span>New opportunity</span></div>
          <section className="create-opportunity-card">
            <div className="create-opportunity-heading"><div><span className="section-kicker">Opportunity / 01</span><h1>Make room for<br /><em>the right fit</em><span className="title-dot">.</span></h1><p>Share a clear brief with the APX.ph community and start a useful conversation.</p></div><UserAvatar user={{ name: displayName, image: avatar }} size="large" /></div>
            <form className="create-opportunity-form" onSubmit={submit}>
              <label className="create-field create-field--wide">Opportunity title<input value={form.title} onChange={(event) => update('title', event.target.value)} placeholder="What kind of help are you looking for?" required /></label>
              <div className="create-form-grid"><label className="create-field">Category<select value={form.category} onChange={(event) => update('category', event.target.value)}>{categories.slice(1).map((category) => <option key={category}>{category}</option>)}</select></label><label className="create-field">Budget or rate<input value={form.budget} onChange={(event) => update('budget', event.target.value)} placeholder="$1,200–1,800 or open" /></label><label className="create-field">Timeline<input value={form.timeline} onChange={(event) => update('timeline', event.target.value)} placeholder="3–4 weeks" /></label><label className="create-field">Skills / tags<input value={form.tags} onChange={(event) => update('tags', event.target.value)} placeholder="Figma, strategy, research" /></label></div>
              <label className="create-field create-field--wide">Description<textarea rows="8" value={form.description} onChange={(event) => update('description', event.target.value)} placeholder="Describe the context, the outcome you need, and what a good collaboration would look like." required /></label>
              {error && <p className="login-error" role="alert">{error}</p>}
              <div className="create-opportunity-actions"><span><Icon name="checkCircle" size={15} /> Posted as {displayName}</span><div><button className="onboarding-cancel-button" type="button" onClick={() => navigate('/opportunities')}>Cancel</button><button className="login-submit" type="submit" disabled={saving}>{saving ? 'Publishing…' : 'Publish opportunity'} <Icon name="arrowRight" size={16} /></button></div></div>
            </form>
          </section>
        </main>
        <CompactFooter />
      </div>
    </AppFrame>
  );
}

export default function Opportunities({ user }) {
  const [posts, setPosts] = useState(() => [...storedOpportunities(), ...opportunitySeed].map((post) => ({ ...post, liked: false, bookmarked: false })));
  const [activeCategory, setActiveCategory] = useState('All opportunities');
  const [savedOnly, setSavedOnly] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(null);
  const [draft, setDraft] = useState('');
  const [selectedPostId, setSelectedPostId] = useState(null);
  const currentAvatar = user?.user_metadata?.avatar_url || fallbackUserAvatar;

  const visiblePosts = useMemo(() => posts.filter((post) => {
    if (savedOnly) return post.bookmarked;
    return activeCategory === 'All opportunities' || post.category === activeCategory;
  }), [posts, activeCategory, savedOnly]);

  const selectedPost = posts.find((post) => post.id === selectedPostId) || null;
  const updatePost = (id, updater) => setPosts((current) => current.map((post) => post.id === id ? updater(post) : post));
  const toggleLike = (id) => updatePost(id, (post) => ({ ...post, liked: !post.liked, likes: post.likes + (post.liked ? -1 : 1) }));
  const toggleBookmark = (id) => updatePost(id, (post) => ({ ...post, bookmarked: !post.bookmarked }));
  const toggleComments = (id) => setCommentsOpen((current) => current === id ? null : id);
  const submitComment = () => {
    if (!draft.trim()) return;
    updatePost(commentsOpen || selectedPostId, (post) => ({ ...post, comments: [...post.comments, { author: 'You', image: currentAvatar, text: draft.trim(), time: 'Just now' }] }));
    setDraft('');
  };

  return (
    <AppFrame current="home">
      <div className="site-shell" id="top">
      <main className="opportunities-page" id="feed">
        <div className="container opportunities-layout">
          <section className="opportunity-feed" aria-label="Opportunities feed">
            <div className="feed-toolbar"><span><strong>{savedOnly ? 'Saved opportunities' : activeCategory}</strong> <i>·</i> {visiblePosts.length} posts</span><button type="button" onClick={() => { setActiveCategory('All opportunities'); setSavedOnly(false); }}>Clear filters ↗</button></div>
            <div className="share-card"><UserAvatar user={{ name: 'You', image: currentAvatar }} /><button type="button" onClick={() => navigate('/opportunities/new')}>Share an opportunity with the community…</button><span className="share-icon"><Icon name="paperclip" size={16} /></span></div>
            {visiblePosts.length === 0 ? <div className="empty-feed"><span>✦</span><h2>No saved opportunities yet</h2><p>Use the bookmark control on any post to keep it close.</p><button type="button" onClick={() => setSavedOnly(false)}>Browse all opportunities</button></div> : visiblePosts.map((post) => <OpportunityCard key={post.id} post={post} onLike={toggleLike} onBookmark={toggleBookmark} commentsOpen={commentsOpen === post.id} onToggleComments={toggleComments} draft={draft} setDraft={setDraft} onSubmitComment={submitComment} onOpenDetails={(item) => setSelectedPostId(item.id)} />)}
            <div className="feed-endnote"><span className="footnote-dot" /> All posts, users, and interactions are placeholder content for prototype review.</div>
          </section>
          <div className="opp-right-rail">
            <FilterSidebar activeCategory={activeCategory} setActiveCategory={setActiveCategory} savedOnly={savedOnly} setSavedOnly={setSavedOnly} posts={posts} />
            <SavedSidebar posts={posts} onSelect={(post) => setSelectedPostId(post.id)} />
          </div>
        </div>
      </main>
      <CompactFooter />
      <OpportunityDetail post={selectedPost} onClose={() => { setSelectedPostId(null); setCommentsOpen(null); setDraft(''); }} onLike={toggleLike} onBookmark={toggleBookmark} onToggleComments={toggleComments} commentsOpen={commentsOpen === selectedPostId} draft={draft} setDraft={setDraft} onSubmitComment={submitComment} currentAvatar={currentAvatar} />
      </div>
    </AppFrame>
  );
}
