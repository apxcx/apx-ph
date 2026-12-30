const STORAGE_KEY = 'apx-workspace-settings';

export const DEFAULT_SETTINGS = {
  brandName: 'APX.ph',
  tagline: 'B2B',
  logo: '/apx-logo.jpg',
  bodyFont: "'DM Sans', sans-serif",
  headingFont: "'Plus Jakarta Sans', sans-serif",
  baseSize: 22,
  bodyWeight: 400,
  headingWeight: 700,
  accent: '#cff628',
  sidebar: '#18191b',
  background: '#f8f9fa',
  text: '#18191b',
  radius: 24
};

export const FONT_OPTIONS = [
  { label: 'DM Sans', value: "'DM Sans', sans-serif" },
  { label: 'Plus Jakarta Sans', value: "'Plus Jakarta Sans', sans-serif" },
  { label: 'Inter', value: "Inter, 'DM Sans', sans-serif" },
  { label: 'Manrope', value: "Manrope, 'DM Sans', sans-serif" },
  { label: 'System UI', value: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }
];

export const WEIGHT_OPTIONS = [
  { label: 'Regular', value: 400 },
  { label: 'Medium', value: 500 },
  { label: 'Semibold', value: 600 },
  { label: 'Bold', value: 700 }
];

export const COLOR_PRESETS = [
  { key: 'apx', label: 'APX Lime', accent: '#cff628', sidebar: '#18191b', background: '#f8f9fa', text: '#18191b' },
  { key: 'ember', label: 'Ember', accent: '#e8613c', sidebar: '#1c1714', background: '#faf7f5', text: '#1c1714' },
  { key: 'ocean', label: 'Ocean', accent: '#2f6fed', sidebar: '#111a2b', background: '#f6f8fc', text: '#141c2b' },
  { key: 'forest', label: 'Forest', accent: '#3f8f5f', sidebar: '#131c17', background: '#f5f9f6', text: '#16201a' },
  { key: 'violet', label: 'Violet', accent: '#7c5cff', sidebar: '#171327', background: '#f8f6fd', text: '#1b162b' },
  { key: 'slate', label: 'Slate', accent: '#6d7b8c', sidebar: '#1b1f24', background: '#f7f8f9', text: '#1b1f24' }
];

export const RADIUS_PRESETS = [
  { label: 'Square', value: 0 },
  { label: '2px', value: 2 },
  { label: '4px', value: 4 },
  { label: '16px', value: 16 },
  { label: '24px', value: 24 },
  { label: '32px', value: 32 }
];

export function loadSettings() {
  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null');
    if (!stored || typeof stored !== 'object') return { ...DEFAULT_SETTINGS };
    const merged = { ...DEFAULT_SETTINGS, ...stored };
    if (merged.tagline === 'BUSINESS NETWORK') merged.tagline = DEFAULT_SETTINGS.tagline;
    return merged;
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

export function saveSettings(settings) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    /* storage may be unavailable */
  }
}

export function resetSettings() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage may be unavailable */
  }
  return { ...DEFAULT_SETTINGS };
}

function shade(hex, amount) {
  const value = hex.replace('#', '');
  const full = value.length === 3 ? value.split('').map((char) => char + char).join('') : value;
  const num = parseInt(full || '000000', 16);
  const clamp = (channel) => Math.max(0, Math.min(255, channel));
  const r = clamp(((num >> 16) & 255) + amount);
  const g = clamp(((num >> 8) & 255) + amount);
  const b = clamp((num & 255) + amount);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

export function applySettings(settings) {
  const merged = { ...DEFAULT_SETTINGS, ...settings };
  const root = document.documentElement;
  root.style.setProperty('--accent', merged.accent);
  root.style.setProperty('--coral', merged.accent);
  root.style.setProperty('--accent-soft', `color-mix(in srgb, ${merged.accent} 14%, ${merged.background})`);
  root.style.setProperty('--rail-bg', merged.sidebar);
  root.style.setProperty('--canvas', merged.background);
  root.style.setProperty('--ink', merged.text);
  root.style.setProperty('--tile', shade(merged.background, -6));
  root.style.setProperty('--font-body', merged.bodyFont);
  root.style.setProperty('--font-heading', merged.headingFont);
  root.style.setProperty('--base-size', `${merged.baseSize}px`);
  root.style.setProperty('--body-weight', merged.bodyWeight);
  root.style.setProperty('--heading-weight', merged.headingWeight);
  root.style.setProperty('--radius-lg', `${merged.radius}px`);
  root.style.setProperty('--radius-md', `${merged.radius}px`);
  root.style.setProperty('--radius-box', `${merged.radius}px`);
  root.style.setProperty('--radius-tile', `${Math.max(6, Math.round(merged.radius * 0.6))}px`);
  window.dispatchEvent(new CustomEvent('apx-settings', { detail: merged }));
  return merged;
}

export function initSettings() {
  return applySettings(loadSettings());
}
