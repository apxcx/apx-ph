import { useEffect, useRef, useState } from 'react';
import { AppFrame, Icon } from './shared.jsx';
import {
  COLOR_PRESETS,
  DEFAULT_SETTINGS,
  FONT_OPTIONS,
  RADIUS_PRESETS,
  WEIGHT_OPTIONS,
  applySettings,
  loadSettings,
  resetSettings,
  saveSettings
} from './workspaceSettings.js';

function Segmented({ label, value, options, onChange }) {
  return (
    <div className="setup-field">
      <span className="setup-label">{label}</span>
      <div className="setup-segmented" role="group" aria-label={label}>
        {options.map((option) => (
          <button key={option.value} type="button" className={Number(value) === Number(option.value) ? 'is-active' : ''} onClick={() => onChange(option.value)} aria-pressed={Number(value) === Number(option.value)}>
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function ColorField({ label, value, onChange }) {
  return (
    <label className="setup-color-field">
      <span className="setup-label">{label}</span>
      <span className="setup-color-input">
        <input type="color" value={value} onChange={(event) => onChange(event.target.value)} aria-label={`${label} colour`} />
        <input type="text" value={value} onChange={(event) => onChange(event.target.value)} spellCheck="false" />
      </span>
    </label>
  );
}

export default function SetupPage() {
  const [draft, setDraft] = useState(() => loadSettings());
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const fileRef = useRef(null);

  useEffect(() => {
    applySettings(draft);
  }, [draft]);

  const saved = loadSettings();
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft);
  const update = (field, value) => {
    setNotice('');
    setDraft((current) => ({ ...current, [field]: value }));
  };
  const activePreset = COLOR_PRESETS.find((preset) => preset.accent === draft.accent && preset.sidebar === draft.sidebar && preset.background === draft.background && preset.text === draft.text);

  const handleLogo = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 200 * 1024) {
      setError('That logo is larger than 200 KB. Choose a smaller PNG, JPG, SVG, or WEBP file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setError('');
      update('logo', String(reader.result));
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleSave = () => {
    saveSettings(draft);
    setNotice('Workspace settings saved. Every page now uses this branding.');
    setError('');
  };

  const handleReset = () => {
    const defaults = resetSettings();
    setDraft(defaults);
    setNotice('Settings restored to the APX.ph defaults.');
    setError('');
  };

  return (
    <AppFrame current="admin-setup">
      <div className="site-shell admin-shell setup-shell" id="top">
        <main className="container admin-main setup-main">
          <header className="admin-reference-topbar">
            <div><span>Workspace settings · APX.ph Business Network</span><strong>Setup</strong></div>
            <div className="admin-header-actions">
              <span className={`setup-save-state ${dirty ? 'is-dirty' : ''}`}>{dirty ? 'Unsaved changes' : 'All changes saved'}</span>
              <button className="admin-primary-button" type="button" onClick={handleSave}>Save changes</button>
            </div>
          </header>

          <section className="admin-welcome setup-welcome">
            <div>
              <span className="admin-welcome-kicker"><i /> Workspace settings</span>
              <h1>Setup<span className="title-dot">.</span></h1>
              <p>Change the logo, business name, colors, and typography that every user sees.</p>
            </div>
          </section>

          {error && <div className="admin-alert admin-alert--error" role="alert"><Icon name="close" size={15} />{error}</div>}
          {notice && <div className="admin-alert admin-alert--success" role="status"><Icon name="check" size={15} />{notice}</div>}

          <div className="setup-layout">
            <div className="setup-column">
              <section className="setup-card" aria-label="Brand identity">
                <div className="setup-card-heading">
                  <div><h2>Brand identity</h2><p>How the portal appears in the sidebar, sign-in page, and documents.</p></div>
                </div>
                <div className="setup-grid-two">
                  <label className="setup-field"><span className="setup-label">Business name</span><input type="text" value={draft.brandName} onChange={(event) => update('brandName', event.target.value)} placeholder="APX.ph" /></label>
                  <label className="setup-field"><span className="setup-label">Tagline</span><input type="text" value={draft.tagline} onChange={(event) => update('tagline', event.target.value)} placeholder="BUSINESS NETWORK" /><small>Optional second line shown below the business name.</small></label>
                </div>
                <div className="setup-logo-row">
                  <span className="setup-logo-preview"><img src={draft.logo} alt="Business logo preview" /></span>
                  <div className="setup-logo-copy">
                    <strong>Your logo is ready</strong>
                    <span>PNG, JPG, SVG, or WEBP. Maximum 200 KB. Used in the portal, sign-in page, and browser icon.</span>
                  </div>
                  <div className="setup-logo-actions">
                    <button type="button" className="setup-outline-button" onClick={() => fileRef.current?.click()}>Replace logo</button>
                    <button type="button" className="setup-outline-button" onClick={() => update('logo', DEFAULT_SETTINGS.logo)}>Remove</button>
                    <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" hidden onChange={handleLogo} />
                  </div>
                </div>
              </section>

              <section className="setup-card" aria-label="Typography">
                <div className="setup-card-heading">
                  <div><h2>Typography</h2><p>Choose the font family, size, and weight used across every page.</p></div>
                </div>
                <div className="setup-grid-two">
                  <label className="setup-field"><span className="setup-label">Body font</span><select value={draft.bodyFont} onChange={(event) => update('bodyFont', event.target.value)}>{FONT_OPTIONS.map((font) => <option key={font.value} value={font.value}>{font.label}</option>)}</select></label>
                  <label className="setup-field"><span className="setup-label">Heading font</span><select value={draft.headingFont} onChange={(event) => update('headingFont', event.target.value)}>{FONT_OPTIONS.map((font) => <option key={font.value} value={font.value}>{font.label}</option>)}</select></label>
                </div>
                <div className="setup-field setup-slider-field">
                  <span className="setup-label setup-label--split"><span>Base font size</span><strong>{draft.baseSize}px</strong></span>
                  <input type="range" min="14" max="26" step="1" value={draft.baseSize} onChange={(event) => update('baseSize', Number(event.target.value))} aria-label="Base font size" />
                  <div className="setup-scale-note"><span>14px · compact</span><span>26px · large</span></div>
                </div>
                <div className="setup-grid-two setup-grid-two--segments">
                  <Segmented label="Body weight" value={draft.bodyWeight} options={WEIGHT_OPTIONS} onChange={(value) => update('bodyWeight', value)} />
                  <Segmented label="Heading weight" value={draft.headingWeight} options={WEIGHT_OPTIONS} onChange={(value) => update('headingWeight', value)} />
                </div>
              </section>

              <section className="setup-card" aria-label="Color theme">
                <div className="setup-card-heading">
                  <div><h2>Color theme</h2><p>Use a preset or fine-tune the colors used across all pages.</p></div>
                </div>
                <div className="setup-presets">
                  {COLOR_PRESETS.map((preset) => (
                    <button
                      key={preset.key}
                      type="button"
                      className={`setup-preset ${activePreset?.key === preset.key ? 'is-active' : ''}`}
                      onClick={() => { setNotice(''); setDraft((current) => ({ ...current, accent: preset.accent, sidebar: preset.sidebar, background: preset.background, text: preset.text })); }}
                      aria-pressed={activePreset?.key === preset.key}
                    >
                      <span className="setup-preset-swatch" style={{ background: preset.accent }} />
                      <span className="setup-preset-swatch" style={{ background: preset.sidebar }} />
                      <span className="setup-preset-swatch" style={{ background: preset.background, borderColor: '#dfe2e5' }} />
                      <span>{preset.label}</span>
                    </button>
                  ))}
                </div>
                <div className="setup-grid-two">
                  <ColorField label="Accent color" value={draft.accent} onChange={(value) => update('accent', value)} />
                  <ColorField label="Sidebar color" value={draft.sidebar} onChange={(value) => update('sidebar', value)} />
                  <ColorField label="Page background" value={draft.background} onChange={(value) => update('background', value)} />
                  <ColorField label="Text color" value={draft.text} onChange={(value) => update('text', value)} />
                </div>
                <p className="setup-hint">Hover, soft background, border, and muted shades are generated automatically from these four colors.</p>
                <div className="setup-field setup-slider-field">
                  <span className="setup-label setup-label--split"><span>Corner radius</span><strong>{draft.radius}px</strong></span>
                  <input type="range" min="0" max="32" step="1" value={draft.radius} onChange={(event) => update('radius', Number(event.target.value))} aria-label="Corner radius" />
                  <div className="setup-radius-presets">
                    {RADIUS_PRESETS.map((preset) => <button key={preset.label} type="button" className={draft.radius === preset.value ? 'is-active' : ''} onClick={() => update('radius', preset.value)}>{preset.label}</button>)}
                  </div>
                </div>
                <p className="setup-hint">Applies to panels, cards, tables, inputs, and buttons across the portal.</p>
              </section>
            </div>

            <aside className="setup-preview" aria-label="Live preview">
              <div className="setup-preview-heading"><span className="section-kicker">Live preview</span><h2>Brand preview</h2><p>Colors and typography update here before you save. Saved settings apply to every user.</p></div>
              <div className="setup-preview-frame" style={{ background: draft.background, borderRadius: `${Math.max(10, draft.radius)}px` }}>
                <div className="setup-preview-rail" style={{ background: draft.sidebar }}>
                  <div className="setup-preview-brand"><span className="setup-preview-mark" style={{ background: draft.accent, overflow: 'hidden' }}><img src={draft.logo} alt="" /></span><div><strong>{draft.brandName || 'APX.ph'}</strong><small>{draft.tagline || 'BUSINESS NETWORK'}</small></div></div>
                  <span className="setup-preview-nav is-active" style={{ background: draft.accent }}>Home</span>
                  <span className="setup-preview-nav">Network</span>
                  <span className="setup-preview-nav">Companies</span>
                  <span className="setup-preview-nav">Messages</span>
                </div>
                <div className="setup-preview-body" style={{ color: draft.text }}>
                  <span className="setup-preview-kicker">Workspace</span>
                  <h3 style={{ fontFamily: draft.headingFont, fontWeight: draft.headingWeight }}>{draft.brandName || 'APX.ph'}</h3>
                  <p style={{ fontFamily: draft.bodyFont, fontSize: `${Math.max(12, draft.baseSize * 0.6)}px`, fontWeight: draft.bodyWeight }}>Your brand colors carry through every dashboard, button, and document.</p>
                  <div className="setup-preview-actions">
                    <span className="setup-preview-cta" style={{ background: draft.accent, borderRadius: `${Math.max(6, draft.radius / 2)}px` }}>Home</span>
                    <span className="setup-preview-pill" style={{ borderRadius: `${Math.max(6, draft.radius / 2)}px` }}>Network</span>
                  </div>
                  <div className="setup-preview-card" style={{ borderRadius: `${Math.max(8, draft.radius)}px` }}>
                    <span>Payroll preview</span>
                    <strong>₱24,850.00</strong>
                    <small>Pay period · Oct</small>
                  </div>
                </div>
              </div>
              <div className="setup-preview-note">
                <strong>Saved for this workspace</strong>
                <p>Branding is stored with the workspace settings and reused by the sidebar, sign-in page, and printed documents.</p>
              </div>
            </aside>
          </div>

          <footer className="setup-foot">
            <button type="button" className="setup-outline-button" onClick={handleReset}>Reset to defaults</button>
            <button type="button" className="admin-primary-button" onClick={handleSave} disabled={!dirty}>Save changes</button>
          </footer>
        </main>
      </div>
    </AppFrame>
  );
}
