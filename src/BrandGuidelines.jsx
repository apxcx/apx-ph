import { useState } from 'react';
import { AppFrame } from './shared.jsx';

const coreColors = [
  {
    id: 'ink',
    name: 'Ink',
    hex: '#111211',
    rgb: 'rgb(17, 18, 17)',
    cmyk: 'C6 M0 Y6 K93',
    role: 'Primary text / dark surfaces',
    light: false
  },
  {
    id: 'acid',
    name: 'Acid',
    hex: '#D6FF01',
    rgb: 'rgb(214, 255, 1)',
    cmyk: 'C16 M0 Y100 K0',
    role: 'Signal / action / focus',
    light: true
  },
  {
    id: 'canvas',
    name: 'Canvas',
    hex: '#F8F8F4',
    rgb: 'rgb(248, 248, 244)',
    cmyk: 'C0 M0 Y2 K3',
    role: 'Page field / quiet space',
    light: true
  }
];

const supportColors = [
  { name: 'Slate', hex: '#757871', rgb: '117, 120, 113', cmyk: '3 · 0 · 6 · 53' },
  { name: 'Rule', hex: '#DEDED8', rgb: '222, 222, 216', cmyk: '0 · 0 · 3 · 13' },
  { name: 'Grid', hex: '#E4E4DD', rgb: '228, 228, 221', cmyk: '0 · 0 · 3 · 11' },
  { name: 'Soft', hex: '#F0F1EB', rgb: '240, 241, 235', cmyk: '0 · 0 · 2 · 5' }
];

const typeSpecs = [
  { id: 'display', label: 'Display / H1', family: 'Arial, "Helvetica Neue", Helvetica, sans-serif', weight: '800', detail: 'clamp(48–82px) · -0.084em · 0.99' },
  { id: 'body', label: 'Body / UI', family: 'Arial, "Helvetica Neue", Helvetica, sans-serif', weight: '400', detail: '16px base · 1.65 line-height · -0.01em' },
  { id: 'meta', label: 'Meta / Labels', family: 'DM Mono, monospace', weight: '500', detail: '9–12px · 0.05em tracking · uppercase' }
];

const toneRules = [
  { number: '01', title: 'Calm', copy: 'Give the work room. Keep the interface quiet, direct, and free of noisy feeds.' },
  { number: '02', title: 'Practical', copy: 'Lead with the role, the structure, and the next useful action.' },
  { number: '03', title: 'Private by default', copy: 'Public browsing stays job-first. Profiles and directory access sit behind sign-in.' }
];

const documentSections = [
  { id: 'typography', index: '01', title: 'Typography' },
  { id: 'color-palette', index: '02', title: 'Color Palette' },
  { id: 'logo-guidelines', index: '03', title: 'Logo Guidelines' },
  { id: 'imagery', index: '04', title: 'Imagery & Photography' },
  { id: 'brand-elements', index: '05', title: 'Brand Elements' }
];

const imageryRules = [
  { number: '01', title: 'Real work, real rooms', copy: 'Show the work in context: a desk, a screen, a working conversation. Avoid staged studio gloss.' },
  { number: '02', title: 'Warm neutral light', copy: 'Keep photography quiet and natural. Let ink, canvas, and one acid signal carry the contrast.' },
  { number: '03', title: 'People mid-task', copy: 'Prefer candid focus over direct-to-camera smiles. The work should feel visible, not performed.' }
];

function ApxLogo({ size = 'small', inverse = false }) {
  return (
    <span className={`apx-lockup apx-lockup--${size} ${inverse ? 'apx-lockup--inverse' : ''}`}>
      <span className="apx-symbol" aria-hidden="true"><span /><span /><span /></span>
      <span className="apx-wordmark">apx<span>.ph</span></span>
    </span>
  );
}

function CopyCode({ id, value, display, onCopy, copied, className = '' }) {
  return (
    <button
      className={`brand-copy ${className} ${copied === id ? 'is-copied' : ''}`}
      type="button"
      onClick={() => onCopy(id, value, display)}
      aria-label={`Copy ${display}`}
      title={`Copy ${value}`}
    >
      {copied === id ? 'Copied' : display}
    </button>
  );
}

function SectionHeading({ index, title, note, lede }) {
  return (
    <header className="brand-doc-heading">
      <div className="brand-doc-heading-top">
        <span className="brand-doc-kicker">{index} / 05</span>
        {note && <span className="brand-doc-note">{note}</span>}
      </div>
      <div className="brand-doc-heading-body">
        <h2>{title}</h2>
        {lede && <p>{lede}</p>}
      </div>
    </header>
  );
}

function SubHeading({ index, title, note }) {
  return (
    <div className="brand-doc-subheading">
      <div><span>{index}</span><h3>{title}</h3></div>
      {note && <small>{note}</small>}
    </div>
  );
}

export default function BrandGuidelines() {
  const [surface, setSurface] = useState('light');
  const [copied, setCopied] = useState('');

  const isDark = surface === 'dark';

  const copyValue = async (id, value, label) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const field = document.createElement('textarea');
      field.value = value;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      document.execCommand('copy');
      document.body.removeChild(field);
    }
    setCopied(id);
    window.setTimeout(() => setCopied(''), 1500);
    return label;
  };

  return (
    <AppFrame current="brand">
      <main className="brand-board-page brand-doc-page" id="top">
        <div className="brand-board brand-doc">
          <aside className="brand-board-intro brand-doc-intro">
            <div className="brand-board-title">
              <span className="brand-board-eyebrow">APX.ph / Brand system 1.0</span>
              <h1>APX.ph<br /><em>Brand</em><br />Guidelines<span>.</span></h1>
              <p className="brand-board-lede">Remote work, made visible.</p>
            </div>

            <nav className="brand-doc-nav" aria-label="Brand guideline sections">
              <span className="brand-board-label">Contents / scroll to explore</span>
              {documentSections.map((section) => (
                <a href={`#${section.id}`} key={section.id}>
                  <span>{section.index}</span>
                  {section.title}
                </a>
              ))}
            </nav>

            <div className="brand-board-summary">
              <span className="brand-board-label">The visual restraint</span>
              <p>Made for practical hiring conversations, not noisy feeds. A job-first system built on sharp type, generous space, and one acid signal.</p>
              <div className="brand-board-principles"><span>Remote</span><span>Practical</span><span>Private by default</span></div>
            </div>

            <div className="brand-board-footer">
              <ApxLogo size="small" inverse />
              <a href="https://apx.ph/" target="_blank" rel="noreferrer">apx.ph <span>↗</span></a>
            </div>
          </aside>

          <section className="brand-board-main brand-doc-main" aria-label="APX.ph brand guidelines">
            <header className="brand-board-toolbar brand-doc-toolbar">
              <div className="brand-board-toolbar-title"><span>Brand guidelines / five chapters</span><strong>Every signal, in sequence.</strong></div>
              <div className="brand-surface-toggle" role="group" aria-label="Preview surface">
                <button className={surface === 'light' ? 'is-active' : ''} type="button" onClick={() => setSurface('light')}>Light</button>
                <button className={surface === 'dark' ? 'is-active' : ''} type="button" onClick={() => setSurface('dark')}>Dark</button>
              </div>
              <span className={`brand-copy-status ${copied ? 'is-visible' : ''}`} aria-live="polite">{copied ? 'Copied to clipboard' : 'Click any code to copy'}</span>
            </header>

            <div className="brand-doc-sections">
              <section className="brand-doc-section" id="typography">
                <SectionHeading
                  index="01"
                  title="Typography"
                  note="Arial + DM Mono"
                  lede="A heavy, tight display voice for the work. A calm, readable body voice for the practical details. Monospaced metadata keeps the system feeling like a working document."
                />

                <div className="brand-doc-type">
                  <div className="brand-type-specimen brand-doc-specimen">
                    <span>Aa</span>
                    <div>
                      <small>Display / Arial 800</small>
                      <strong>Remote work,<br />made visible.</strong>
                    </div>
                  </div>
                  <div className="brand-type-specs brand-doc-type-specs">
                    {typeSpecs.map((spec) => (
                      <button className="brand-type-spec" type="button" key={spec.id} onClick={() => copyValue(`type-${spec.id}`, `${spec.family} · ${spec.weight} · ${spec.detail}`, spec.label)}>
                        <span>{spec.label}</span>
                        <strong>{spec.family}</strong>
                        <small>{spec.weight} · {spec.detail}</small>
                        <i>{copied === `type-${spec.id}` ? 'Copied' : 'Copy spec'}</i>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="brand-doc-type-rules">
                  <div><span>Display</span><strong>800</strong><p>Heavy, tightly tracked, and direct. Never decorative.</p></div>
                  <div><span>Body</span><strong>400</strong><p>Calm 16px reading rhythm for job details and longer copy.</p></div>
                  <div><span>Meta</span><strong>500</strong><p>DM Mono labels, uppercase and compact. Wayfinding, not noise.</p></div>
                </div>
              </section>

              <section className="brand-doc-section" id="color-palette">
                <SectionHeading
                  index="02"
                  title="Color Palette"
                  note="Live CSS tokens"
                  lede="Three core colors carry the system. Ink holds the structure, Canvas gives the work room, and Acid marks the one action that matters. Click any code to copy it."
                />

                <div className="brand-core-swatches brand-doc-swatches">
                  {coreColors.map((color) => (
                    <article className={`brand-core-swatch ${color.light ? 'is-light' : 'is-dark'}`} style={{ backgroundColor: color.hex }} key={color.id}>
                      <div className="brand-swatch-top"><strong>{color.name}</strong><span>{color.role}</span></div>
                      <div className="brand-swatch-codes">
                        <CopyCode id={`${color.id}-hex`} value={color.hex} display={color.hex} onCopy={copyValue} copied={copied} />
                        <CopyCode id={`${color.id}-rgb`} value={color.rgb} display={color.rgb} onCopy={copyValue} copied={copied} />
                        <CopyCode id={`${color.id}-cmyk`} value={color.cmyk} display={color.cmyk} onCopy={copyValue} copied={copied} />
                      </div>
                    </article>
                  ))}
                </div>

                <div className="brand-doc-color-support">
                  <div className="brand-doc-panel brand-doc-support-panel">
                    <SubHeading index="02.1" title="Supporting tokens" note="Rules & fields" />
                    <div className="brand-support-list brand-doc-support-list">
                      {supportColors.map((color) => (
                        <div className="brand-support-row" key={color.name}>
                          <span className="brand-support-swatch" style={{ backgroundColor: color.hex }} />
                          <span className="brand-support-name"><strong>{color.name}</strong><small>{color.role || color.cmyk}</small></span>
                          <CopyCode id={`support-${color.hex}`} value={`${color.hex} · rgb(${color.rgb}) · CMYK ${color.cmyk}`} display={color.hex} onCopy={copyValue} copied={copied} />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="brand-doc-panel brand-doc-contrast-panel">
                    <SubHeading index="02.2" title="Tonal contrast" note="93% ink → 3% canvas" />
                    <div className="brand-doc-contrast-copy">
                      <strong>Quiet surfaces, one signal.</strong>
                      <p>Ink and Canvas do the structural work. Acid is never a background wash; it is a marker for focus, action, and the strongest idea in a view.</p>
                    </div>
                    <div className="brand-contrast-bar">
                      {coreColors.map((color) => <span key={color.id} style={{ backgroundColor: color.hex }} />)}
                      {supportColors.map((color) => <span key={color.name} style={{ backgroundColor: color.hex }} />)}
                    </div>
                    <div className="brand-doc-contrast-ratios"><span>Ink / Canvas <strong>17.64:1</strong></span><span>Ink / Acid <strong>16.24:1</strong></span></div>
                  </div>
                </div>
              </section>

              <section className="brand-doc-section" id="logo-guidelines">
                <SectionHeading
                  index="03"
                  title="Logo Guidelines"
                  note="Primary logo + mark"
                  lede="The APX mark is a compact, skewed signal: three acid bars inside an ink field. Keep it sharp, keep it clear, and never let the wordmark compete with it."
                />

                <div className="brand-doc-logo-grid">
                  <article className={`brand-doc-panel brand-doc-logo-panel ${isDark ? 'is-dark-surface' : ''}`}>
                    <SubHeading index="03.1" title="Primary logo" note="01 / 03" />
                    <div className={`brand-logo-preview brand-doc-logo-preview ${isDark ? 'is-dark' : ''}`}>
                      <div className="brand-clearspace"><ApxLogo size="large" inverse={isDark} /></div>
                      <span className="brand-clearspace-label">Clear space = 0.5× symbol height</span>
                    </div>
                    <div className="brand-lockup-index">
                      <div><span>01</span><ApxLogo size="tiny" /></div>
                      <div><span>02</span><ApxLogo size="tiny" inverse /></div>
                      <div><span>03</span><span className="brand-lockup-compact">apx.ph</span></div>
                    </div>
                  </article>

                  <article className={`brand-doc-panel brand-doc-mark-panel ${isDark ? 'is-dark-surface' : ''}`}>
                    <SubHeading index="03.2" title="Logo mark" note="Favicon / theme" />
                    <div className="brand-mark-stage brand-doc-mark-stage">
                      <div className={`brand-mark-tile brand-mark-tile--ink ${isDark ? 'is-inverse' : ''}`}><span className="apx-symbol"><span /><span /><span /></span></div>
                      <div className="brand-mark-meta"><span>Symbol</span><strong>26 × 26 px</strong><small>Skew −8° · 3 acid bars</small></div>
                    </div>
                    <div className="brand-mark-row">
                      <span><i className="brand-mark-dot brand-mark-dot--ink" />Ink</span>
                      <span><i className="brand-mark-dot brand-mark-dot--acid" />Acid</span>
                      <span><i className="brand-mark-dot brand-mark-dot--outline" />Outline</span>
                    </div>
                    <p className="brand-module-footnote">Browser theme-color <button type="button" onClick={() => copyValue('theme', '#D6FF01', '#D6FF01')} className={copied === 'theme' ? 'is-copied' : ''}>{copied === 'theme' ? 'Copied' : '#D6FF01'}</button></p>
                  </article>
                </div>

                <div className="brand-doc-rule-grid">
                  <div><span>01 / Clear space</span><strong>0.5× symbol height</strong><p>Keep the lockup breathing on every side. No type, rules, or image edges inside that field.</p></div>
                  <div><span>02 / Minimum size</span><strong>26px mark · 18px tiny</strong><p>Below this, the three bars lose their rhythm. Use the compact wordmark instead.</p></div>
                  <div><span>03 / Surface</span><strong>Ink or Acid, never both</strong><p>On Canvas use the ink mark. On Ink use the acid mark. Keep the wordmark one color.</p></div>
                </div>
              </section>

              <section className="brand-doc-section" id="imagery">
                <SectionHeading
                  index="04"
                  title="Imagery & Photography"
                  note="Work made visible"
                  lede="Photography should feel like a working moment, not a campaign. Natural light, real surfaces, and people mid-task. The image supports the role; it never becomes the spectacle."
                />

                <div className="brand-doc-imagery">
                  <figure className="brand-doc-imagery-hero">
                    <img src="/images/apx-hero.webp" alt="A person working at a laptop in a calm studio setting" />
                    <figcaption><span>01 / Hero image</span><strong>Remote work, made visible.</strong></figcaption>
                  </figure>

                  <div className="brand-doc-imagery-copy">
                    <span className="brand-board-label">Photography principles</span>
                    <div className="brand-doc-imagery-rules">
                      {imageryRules.map((rule) => (
                        <div key={rule.number}><span>{rule.number}</span><div><strong>{rule.title}</strong><p>{rule.copy}</p></div></div>
                      ))}
                    </div>
                    <div className="brand-doc-imagery-treatment">
                      <span>Treatment</span>
                      <p>Warm neutral color, soft window light, and enough negative space for type. Avoid heavy filters, stock smiles, and saturated tech-blue.</p>
                    </div>
                  </div>
                </div>

                <div className="brand-doc-image-strip">
                  <figure><img src="/images/apx-hero.webp" alt="Desk detail with hands and a laptop" style={{ objectPosition: '20% 50%' }} /><figcaption><span>02 / Detail</span><strong>Hands on the work</strong></figcaption></figure>
                  <figure><img src="/images/apx-hero.webp" alt="Laptop screen in a quiet workspace" style={{ objectPosition: '55% 45%' }} /><figcaption><span>03 / Environment</span><strong>Room to think</strong></figcaption></figure>
                  <figure><img src="/images/apx-hero.webp" alt="Workspace edge with natural light" style={{ objectPosition: '85% 55%' }} /><figcaption><span>04 / Crop</span><strong>Leave space for type</strong></figcaption></figure>
                </div>
              </section>

              <section className="brand-doc-section" id="brand-elements">
                <SectionHeading
                  index="05"
                  title="Brand Elements"
                  note="Voice / signage / stationery / product"
                  lede="The system stays calm until it needs to act. These elements carry the same ink, acid, and editorial restraint into conversation, wayfinding, print, and the product itself."
                />

                <div className="brand-doc-elements-lead">
                  <article className="brand-tone brand-doc-tone">
                    <SubHeading index="05.1" title="Tone & mood" note="Calm / practical" />
                    <div className="brand-tone-list">
                      {toneRules.map((rule) => (
                        <div className="brand-tone-row" key={rule.number}><span>{rule.number}</span><div><strong>{rule.title}</strong><p>{rule.copy}</p></div></div>
                      ))}
                    </div>
                  </article>

                  <div className="brand-doc-panel brand-doc-contrast-panel">
                    <SubHeading index="05.2" title="Tonal contrast" note="93% ink → 3% canvas" />
                    <div className="brand-doc-contrast-copy">
                      <strong>One signal at a time.</strong>
                      <p>Use Acid for the active state, the primary action, or the single most important line. Everything else stays in ink, canvas, and supporting neutrals.</p>
                    </div>
                    <div className="brand-contrast-bar">
                      {coreColors.map((color) => <span key={color.id} style={{ backgroundColor: color.hex }} />)}
                      {supportColors.map((color) => <span key={color.name} style={{ backgroundColor: color.hex }} />)}
                    </div>
                    <div className="brand-doc-contrast-ratios"><span>Ink / Canvas <strong>17.64:1</strong></span><span>Ink / Acid <strong>16.24:1</strong></span></div>
                  </div>
                </div>

                <div className="brand-doc-elements-grid">
                  <article className="brand-doc-panel">
                    <SubHeading index="05.3" title="Signage design" note="Wayfinding" />
                    <div className={`brand-signage-stage ${isDark ? 'is-dark' : ''}`}>
                      <span className="brand-signage-top">Remote / flexible <i>APX 01</i></span>
                      <div className="brand-signage-lockup"><ApxLogo size="medium" inverse={isDark} /><span>Work made visible</span></div>
                      <span className="brand-signage-code">SIGN / 01 · 600 × 900</span>
                    </div>
                  </article>

                  <article className="brand-doc-panel">
                    <SubHeading index="05.4" title="Stationery" note='3.5" × 2"' />
                    <div className="brand-stationery-stage">
                      <div className="brand-business-card">
                        <ApxLogo size="small" />
                        <span>Remote work,<br />made visible.</span>
                        <small>apx.ph</small>
                      </div>
                      <div className="brand-job-brief">
                        <span>Job brief / template</span>
                        <strong>Frontend Engineer</strong>
                        <small>Remote · APAC overlap · Contract</small>
                        <i>01 / Role context</i>
                      </div>
                    </div>
                  </article>

                  <article className={`brand-doc-panel brand-mockups ${isDark ? 'is-dark' : ''}`}>
                    <SubHeading index="05.5" title="Brand mockups" note="Job board / directory" />
                    <div className="brand-mockup-stage">
                      <div className="brand-browser">
                        <div className="brand-browser-bar"><span /><span /><span /><i>apx.ph/jobs</i></div>
                        <div className="brand-browser-body">
                          <div className="brand-browser-hero">
                            <span>Remote work,<br />made visible.</span>
                            <img src="/images/apx-hero.webp" alt="APX.ph remote work illustration" />
                          </div>
                          <div className="brand-browser-jobs"><span>Frontend Engineer <i>Remote</i></span><span>Content Designer <i>Flexible</i></span></div>
                        </div>
                      </div>
                      <div className="brand-phone">
                        <div className="brand-phone-notch" />
                        <span className="brand-phone-lock">Private talent directory</span>
                        <strong>Sign in to view profiles.</strong>
                        <small>Job-tied conversations only.</small>
                        <i>Sign in ↗</i>
                      </div>
                    </div>
                  </article>
                </div>

                <div className="brand-doc-end">
                  <ApxLogo size="small" />
                  <p>Remote work, made visible. End of system / 05 chapters.</p>
                  <a href="#top">Back to top ↑</a>
                </div>
              </section>
            </div>
          </section>
        </div>
      </main>
    </AppFrame>
  );
}
