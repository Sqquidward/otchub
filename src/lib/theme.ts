import WebApp from '@twa-dev/sdk'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'otchub-theme'

const THEME_VARS: Record<Theme, Record<string, string>> = {
  light: {
    '--tg-theme-bg-color': '#f7f9fc',
    '--tg-theme-text-color': '#0f172a',
    '--tg-theme-hint-color': '#64748b',
    '--tg-theme-link-color': '#007a68',
    '--tg-theme-button-color': '#00a88e',
    '--tg-theme-button-text-color': '#ffffff',
    '--tg-theme-secondary-bg-color': '#ffffff',
    '--tg-theme-header-bg-color': '#f7f9fc',
    '--tg-theme-accent-text-color': '#007a68',
    '--tg-theme-destructive-text-color': '#dc2626',
    '--brand-cyan': '#00a88e',
    '--brand-purple': '#6d28d9',
    '--brand-blue': '#2563eb',
    '--button-gradient-end': '#007a68',
    '--semantic-success': '#059669',
    '--semantic-success-bright': '#10b981',
    '--semantic-warning': '#d97706',
    '--semantic-warning-bright': '#f59e0b',
    '--semantic-danger': '#ef4444',
    '--semantic-star': '#eab308',
    '--surface': 'rgba(15, 23, 42, 0.035)',
    '--surface-elevated': 'rgba(15, 23, 42, 0.065)',
    '--border-subtle': 'rgba(15, 23, 42, 0.09)',
    '--glow-cyan': 'rgba(0, 168, 142, 0.16)',
    '--glow-purple': 'rgba(109, 40, 217, 0.12)',
    '--trust-track': 'rgba(15, 23, 42, 0.07)',
    '--card-shadow': '0 4px 24px rgba(15, 23, 42, 0.05)',
    '--card-shadow-glow': '0 4px 32px rgba(15, 23, 42, 0.07)',
    '--nav-shadow': '0 -4px 24px rgba(15, 23, 42, 0.05)',
    '--glass-highlight': 'rgba(255, 255, 255, 0.85)',
    '--glass-card-from': '#ffffff',
    '--glass-card-to': 'rgba(255, 255, 255, 0.9)',
    '--skeleton-from': 'rgba(15, 23, 42, 0.04)',
    '--skeleton-mid': 'rgba(15, 23, 42, 0.07)',
    '--range-track': 'rgba(15, 23, 42, 0.08)',
    '--gradient-text-1': '#0f172a',
    '--gradient-text-2': '#007a68',
    '--gradient-text-3': '#6d28d9',
    '--orb-blue': 'rgba(37, 99, 235, 0.08)',
    '--ambient-opacity': '0.4',
    '--noise-opacity': '0.04',
  },
  dark: {
    '--tg-theme-bg-color': '#06080f',
    '--tg-theme-text-color': '#f0f4ff',
    '--tg-theme-hint-color': '#6b7a99',
    '--tg-theme-link-color': '#00e5c0',
    '--tg-theme-button-color': '#00e5c0',
    '--tg-theme-button-text-color': '#06080f',
    '--tg-theme-secondary-bg-color': 'rgba(255, 255, 255, 0.05)',
    '--tg-theme-header-bg-color': '#06080f',
    '--tg-theme-accent-text-color': '#00e5c0',
    '--tg-theme-destructive-text-color': '#ff5c5c',
    '--brand-cyan': '#00e5c0',
    '--brand-purple': '#8b5cf6',
    '--brand-blue': '#3b82f6',
    '--button-gradient-end': '#00c9a7',
    '--semantic-success': '#34d399',
    '--semantic-success-bright': '#34d399',
    '--semantic-warning': '#fbbf24',
    '--semantic-warning-bright': '#fbbf24',
    '--semantic-danger': '#ff5c5c',
    '--semantic-star': '#fbbf24',
    '--surface': 'rgba(255, 255, 255, 0.04)',
    '--surface-elevated': 'rgba(255, 255, 255, 0.07)',
    '--border-subtle': 'rgba(255, 255, 255, 0.08)',
    '--glow-cyan': 'rgba(0, 229, 192, 0.35)',
    '--glow-purple': 'rgba(139, 92, 246, 0.3)',
    '--trust-track': 'rgba(255, 255, 255, 0.06)',
    '--card-shadow': '0 4px 24px rgba(0, 0, 0, 0.25)',
    '--card-shadow-glow': '0 4px 32px rgba(0, 0, 0, 0.3)',
    '--nav-shadow': '0 -8px 32px rgba(0, 0, 0, 0.3)',
    '--glass-highlight': 'rgba(255, 255, 255, 0.06)',
    '--glass-card-from': 'rgba(255, 255, 255, 0.07)',
    '--glass-card-to': 'rgba(255, 255, 255, 0.03)',
    '--skeleton-from': 'rgba(255, 255, 255, 0.04)',
    '--skeleton-mid': 'rgba(255, 255, 255, 0.09)',
    '--range-track': 'rgba(255, 255, 255, 0.08)',
    '--gradient-text-1': '#f0f4ff',
    '--gradient-text-2': '#00e5c0',
    '--gradient-text-3': '#8b5cf6',
    '--orb-blue': 'rgba(59, 130, 246, 0.25)',
    '--ambient-opacity': '0.45',
    '--noise-opacity': '0.055',
  },
}

/** @deprecated use THEME_VARS */
export const LIGHT_SURFACES = {
  surface: THEME_VARS.light['--surface'],
  surfaceElevated: THEME_VARS.light['--surface-elevated'],
  borderSubtle: THEME_VARS.light['--border-subtle'],
  glowCyan: THEME_VARS.light['--glow-cyan'],
  glowPurple: THEME_VARS.light['--glow-purple'],
  trustTrack: THEME_VARS.light['--trust-track'],
  cardShadow: THEME_VARS.light['--card-shadow'],
  cardShadowGlow: THEME_VARS.light['--card-shadow-glow'],
  navShadow: THEME_VARS.light['--nav-shadow'],
}

/** @deprecated use THEME_VARS */
export const DARK_SURFACES = {
  surface: THEME_VARS.dark['--surface'],
  surfaceElevated: THEME_VARS.dark['--surface-elevated'],
  borderSubtle: THEME_VARS.dark['--border-subtle'],
  glowCyan: THEME_VARS.dark['--glow-cyan'],
  glowPurple: THEME_VARS.dark['--glow-purple'],
  trustTrack: THEME_VARS.dark['--trust-track'],
  cardShadow: THEME_VARS.dark['--card-shadow'],
  cardShadowGlow: THEME_VARS.dark['--card-shadow-glow'],
  navShadow: THEME_VARS.dark['--nav-shadow'],
}

export function getStoredTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

export function storeTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // ignore
  }
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.dataset.theme = theme

  const vars = THEME_VARS[theme]
  for (const [key, value] of Object.entries(vars)) {
    root.style.setProperty(key, value)
  }
}

export function getTelegramTheme(): Theme | null {
  try {
    const scheme = WebApp.colorScheme
    return scheme === 'dark' ? 'dark' : scheme === 'light' ? 'light' : null
  } catch {
    return null
  }
}

export function syncTelegramChrome() {
  try {
    const vars = THEME_VARS[getStoredTheme() ?? getTelegramTheme() ?? 'dark']
    const bg = vars['--tg-theme-bg-color'] as `#${string}`
    const header = vars['--tg-theme-header-bg-color'] as `#${string}`
    if (bg.startsWith('#')) WebApp.setBackgroundColor(bg)
    if (header.startsWith('#')) WebApp.setHeaderColor(header)
  } catch {
    // Outside Telegram
  }
}

export function resolveInitialTheme(): Theme {
  return getStoredTheme() ?? getTelegramTheme() ?? 'dark'
}
