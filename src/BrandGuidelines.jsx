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

function SectionHeading({ index, title, note }) {
  return (
    <div className="brand-module-heading">
      <div><span className="brand-module-index">{index} / 08</span><h2>{title}</h2></div>
      {note && <span className="brand-module-note">{note}</span>}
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
      <main className="brand-board-page" id="top">
        <div className="brand-board">
          <aside className="brand-board-intro">
            <div className="brand-board-title">
              <span className="brand-board-eyebrow">APX.ph / Brand system 1.0</span>
              <h1>APX.ph<br /><em>Brand</em><br />Guidelines<span>.</span></h1>
              <p className="brand-board-lede">Remote work, made visible.</p>
            </div>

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

          <section className="brand-board-main" aria-label="APX.ph brand guidelines board">
            <header className="brand-board-toolbar">
              <div className="brand-board-toolbar-title"><span>Brand board / all systems</span><strong>One page. Every signal.</strong></div>
              <div className="brand-surface-toggle" role="group" aria-label="Preview surface">
                <button className={surface === 'light' ? 'is-active' : ''} type="button" onClick={() => setSurface('light')}>Light</button>
                <button className={surface === 'dark' ? 'is-active' : ''} type="button" onClick={() => setSurface('dark')}>Dark</button>
              </div>
              <span className={`brand-copy-status ${copied ? 'is-visible' : ''}`} aria-live="polite">{copied ? 'Copied to clipboard' : 'Click any code to copy'}</span>
            </header>

            <div className="brand-board-grid">
              <section className="brand-module brand-colors">
                <SectionHeading index="04" title="Core color system" note="Live CSS tokens" />
                <div className="brand-core-swatches">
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
              </section>

              <section className={`brand-module brand-primary-logo ${isDark ? 'is-dark-surface' : ''}`}>
                <SectionHeading index="01" title="Primary logo" note="01 / 03" />
                <div className={`brand-logo-preview ${isDark ? 'is-dark' : ''}`}>
                  <div className="brand-clearspace"><ApxLogo size="large" inverse={isDark} /></div>
                  <span className="brand-clearspace-label">Clear space = 0.5× symbol height</span>
                </div>
                <div className="brand-lockup-index">
                  <div><span>01</span><ApxLogo size="tiny" /></div>
                  <div><span>02</span><ApxLogo size="tiny" inverse /></div>
                  <div><span>03</span><span className="brand-lockup-compact">apx.ph</span></div>
                </div>
              </section>

              <section className={`brand-module brand-logo-mark ${isDark ? 'is-dark-surface' : ''}`}>
                <SectionHeading index="02" title="Logo mark" note="Favicon / theme" />
                <div className="brand-mark-stage">
                  <div className={`brand-mark-tile brand-mark-tile--ink ${isDark ? 'is-inverse' : ''}`}><span className="apx-symbol"><span /><span /><span /></span></div>
                  <div className="brand-mark-meta"><span>Symbol</span><strong>26 × 26 px</strong><small>Skew −8° · 3 acid bars</small></div>
                </div>
                <div className="brand-mark-row">
                  <span><i className="brand-mark-dot brand-mark-dot--ink" />Ink</span>
                  <span><i className="brand-mark-dot brand-mark-dot--acid" />Acid</span>
                  <span><i className="brand-mark-dot brand-mark-dot--outline" />Outline</span>
                </div>
                <p className="brand-module-footnote">Browser theme-color <button type="button" onClick={() => copyValue('theme', '#D6FF01', '#D6FF01')} className={copied === 'theme' ? 'is-copied' : ''}>{copied === 'theme' ? 'Copied' : '#D6FF01'}</button></p>
              </section>

              <section className="brand-module brand-support-colors">
                <SectionHeading index="04b" title="Supporting tokens" note="Rules & fields" />
                <div className="brand-support-list">
                  {supportColors.map((color) => (
                    <div className="brand-support-row" key={color.name}>
                      <span className="brand-support-swatch" style={{ backgroundColor: color.hex }} />
                      <span className="brand-support-name"><strong>{color.name}</strong><small>{color.role || color.cmyk}</small></span>
                      <CopyCode id={`support-${color.hex}`} value={`${color.hex} · rgb(${color.rgb}) · CMYK ${color.cmyk}`} display={color.hex} onCopy={copyValue} copied={copied} />
                    </div>
                  ))}
                </div>
              </section>

              <section className="brand-module brand-typography">
                <SectionHeading index="05" title="Typography" note="Live stack" />
                <div className="brand-type-layout">
                  <div className="brand-type-specimen">
                    <span>Aa</span>
                    <strong>Remote work, made visible.</strong>
                  </div>
                  <div className="brand-type-specs">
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
              </section>

              <section className="brand-module brand-tone">
                <SectionHeading index="03" title="Tone & mood" note="Calm / practical" />
                <div className="brand-tone-list">
                  {toneRules.map((rule) => (
                    <div className="brand-tone-row" key={rule.number}><span>{rule.number}</span><div><strong>{rule.title}</strong><p>{rule.copy}</p></div></div>
                  ))}
                </div>
              </section>

              <section className="brand-module brand-contrast">
                <div className="brand-contrast-heading"><span className="brand-module-index">Tonal contrast</span><strong>93% ink → 3% canvas</strong><span>Ink / Canvas 17.64:1 · Ink / Acid 16.24:1</span></div>
                <div className="brand-contrast-bar">
                  {coreColors.map((color) => <span key={color.id} style={{ backgroundColor: color.hex }} />)}
                  {supportColors.map((color) => <span key={color.name} style={{ backgroundColor: color.hex }} />)}
                </div>
              </section>

              <section className="brand-module brand-signage">
                <SectionHeading index="06" title="Signage design" note="Wayfinding" />
                <div className={`brand-signage-stage ${isDark ? 'is-dark' : ''}`}>
                  <span className="brand-signage-top">Remote / flexible <i>APX 01</i></span>
                  <div className="brand-signage-lockup"><ApxLogo size="medium" inverse={isDark} /><span>Work made visible</span></div>
                  <span className="brand-signage-code">SIGN / 01 · 600 × 900</span>
                </div>
              </section>

              <section className="brand-module brand-stationery">
                <SectionHeading index="07" title="Stationery" note='3.5" × 2"' />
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
              </section>

              <section className={`brand-module brand-mockups ${isDark ? 'is-dark' : ''}`}>
                <SectionHeading index="08" title="Brand mockups" note="Job board / private directory" />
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
              </section>
            </div>
          </section>
        </div>
      </main>
    </AppFrame>
  );
}
