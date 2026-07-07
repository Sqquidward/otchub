import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  applyTheme,
  getStoredTheme,
  getTelegramTheme,
  resolveInitialTheme,
  storeTheme,
  syncTelegramChrome,
  type Theme,
} from '../../lib/theme'
import { hapticLight, WebApp } from '../../lib/telegram'

interface ThemeContextValue {
  theme: Theme
  setTheme: (theme: Theme) => void
  toggleTheme: () => void
  isLight: boolean
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(resolveInitialTheme)

  const setTheme = useCallback((next: Theme) => {
    hapticLight()
    storeTheme(next)
    applyTheme(next)
    syncTelegramChrome()
    setThemeState(next)
  }, [])

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }, [theme, setTheme])

  useEffect(() => {
    applyTheme(theme)
    syncTelegramChrome()
  }, [theme])

  useEffect(() => {
    const onThemeChanged = () => {
      if (getStoredTheme()) return
      const tgTheme = getTelegramTheme()
      if (tgTheme) {
        applyTheme(tgTheme)
        syncTelegramChrome()
        setThemeState(tgTheme)
      }
    }

    try {
      WebApp.onEvent('themeChanged', onThemeChanged)
    } catch {
      // Outside Telegram
    }
  }, [])

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme, isLight: theme === 'light' }),
    [theme, setTheme, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return ctx
}
