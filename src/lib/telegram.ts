import WebApp from '@twa-dev/sdk'
import { applyTheme, getStoredTheme, getTelegramTheme, resolveInitialTheme, syncTelegramChrome } from './theme'

let initialized = false

function applyTelegramThemeParams() {
  const stored = getStoredTheme()
  if (stored) return

  const tgTheme = getTelegramTheme()
  if (!tgTheme) return

  applyTheme(tgTheme)
}

export function initTelegram() {
  if (initialized) return WebApp
  initialized = true

  applyTheme(resolveInitialTheme())

  try {
    applyTelegramThemeParams()
    WebApp.onEvent('themeChanged', () => {
      if (getStoredTheme()) return
      const tgTheme = getTelegramTheme()
      if (tgTheme) {
        applyTheme(tgTheme)
        syncTelegramChrome()
      }
    })

    WebApp.ready()
    WebApp.expand()
    syncTelegramChrome()
  } catch {
    // Outside Telegram environment
  }

  return WebApp
}

export function hapticLight() {
  try {
    WebApp.HapticFeedback.impactOccurred('light')
  } catch {
    // Outside Telegram environment
  }
}

export function hapticMedium() {
  try {
    WebApp.HapticFeedback.impactOccurred('medium')
  } catch {
    // Outside Telegram environment
  }
}

export function hapticSuccess() {
  try {
    WebApp.HapticFeedback.notificationOccurred('success')
  } catch {
    // Outside Telegram environment
  }
}

export function hapticSelection() {
  try {
    WebApp.HapticFeedback.selectionChanged()
  } catch {
    // Outside Telegram environment
  }
}

export function hapticWarning() {
  try {
    WebApp.HapticFeedback.notificationOccurred('warning')
  } catch {
    // Outside Telegram environment
  }
}

export { WebApp }
