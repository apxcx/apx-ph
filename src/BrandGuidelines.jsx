import { AppFrame, CompactFooter, Icon } from './shared.jsx';

const colors = [
  { name: 'Canvas', value: '#F8F9FA', role: 'Quiet space', className: 'swatch--canvas' },
  { name: 'Ink', value: '#18191B', role: 'Primary text', className: 'swatch--ink' },
  { name: 'Lime', value: '#CFF628', role: 'Signature accent', className: 'swatch--lime' },
  { name: 'Lilac', value: '#E7E1F4', role: 'Soft highlight', className: 'swatch--lilac' }
];

const principles = [
  { number: '01', title: 'Give ideas room', copy: 'Whitespace is part of the product. Let the important thing breathe before adding another detail.' },
  { number: '02', title: 'Warm, never noisy', copy: 'Use color and motion to make people feel welcome, not to compete with the work they came to do.' },
  { number: '03', title: 'Specific over generic', copy: 'Write about the actual next step. Clear language is more human than a clever slogan.' }
];

export default function BrandGuidelines() {
  return (
    <AppFrame current="brand">
      <div className="site-shell brand-page" id="top">
        <main>
          <section className="container brand-hero">
            <div className="brand-hero-copy">
              <span className="section-kicker">Brand system / 01</span>
              <h1>Brand<br /><em>Guidelines</em><span className="title-dot">.</span></h1>
              <p>A calm, human-first identity for a community built around good work and thoughtful people.</p>
              <div className="brand-hero-meta"><span><i /> Version 1.0</span><span>APX.ph</span></div>
            </div>
            <div className="brand-hero-mark">
              <div className="brand-mark-large"><span>APX<span>.ph</span></span></div>
              <div><strong>APX.ph</strong><span>People, work, and the space between.</span></div>
            </div>
          </section>

          <section className="container brand-section">
            <div className="brand-section-heading"><div><span className="section-kicker">02 / color</span><h2>A quiet palette<span className="title-dot">.</span></h2></div><p>Neutral foundations with one warm signature.</p></div>
            <div className="color-grid">{colors.map((color) => <article className="color-card" key={color.name}><div className={`color-swatch ${color.className}`} /><div className="color-card-meta"><div><strong>{color.name}</strong><span>{color.role}</span></div><code>{color.value}</code></div></article>)}</div>
          </section>

          <section className="container brand-section brand-type-section">
            <div className="brand-section-heading"><div><span className="section-kicker">03 / typography</span><h2>Clear by nature<span className="title-dot">.</span></h2></div><p>Editorial display meets practical utility.</p></div>
            <div className="type-grid">
              <article className="type-display"><span>Display / Plus Jakarta Sans</span><h3>Aa</h3><p>Good work starts with a clear point of view.</p><div><span>Bold 700</span><span>Tight tracking</span></div></article>
              <article className="type-body"><span>Body / DM Sans</span><h3>Aa</h3><p>Use relaxed body copy for longer ideas, notes, and supporting details. Keep the hierarchy calm and let the reader move at their own pace.</p><div><span>Regular 400</span><span>16px base</span></div></article>
            </div>
          </section>

          <section className="container brand-section">
            <div className="brand-section-heading"><div><span className="section-kicker">04 / principles</span><h2>How we show up<span className="title-dot">.</span></h2></div><p>Three rules that keep the brand coherent.</p></div>
            <div className="principle-grid">{principles.map((principle) => <article className="principle-card" key={principle.number}><span className="principle-number">{principle.number}</span><h3>{principle.title}</h3><p>{principle.copy}</p><span className="principle-arrow">↗</span></article>)}</div>
          </section>

          <section className="container brand-section brand-components-section">
            <div className="brand-section-heading"><div><span className="section-kicker">05 / components</span><h2>Signature pieces<span className="title-dot">.</span></h2></div><p>Small details repeated with intention.</p></div>
            <div className="component-grid">
              <article className="component-card component-card--ink"><div className="component-top"><span>Logo mark</span><span>01</span></div><div className="component-mark"><span>APX<span>.ph</span></span></div><p>Use the rounded square mark when the brand needs to feel compact, confident, and immediately present.</p></article>
              <article className="component-card"><div className="component-top"><span>Action pill</span><span>02</span></div><button className="component-pill" type="button">Continue <Icon name="arrowRight" size={15} /></button><p>Primary actions stay dark, rounded, and direct. Avoid adding secondary color just to make them louder.</p></article>
              <article className="component-card"><div className="component-top"><span>Soft tag</span><span>03</span></div><span className="component-tag"><Icon name="check" size={14} /> Verified detail</span><p>Soft neutral tiles carry verification and metadata without competing with the member story.</p></article>
            </div>
          </section>
        </main>
        <CompactFooter />
      </div>
    </AppFrame>
  );
}
