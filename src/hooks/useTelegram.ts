import { useMemo } from 'react'
import { WebApp } from '../lib/telegram'
import { mockProfile } from '../data/mock'

function getInitials(firstName?: string, lastName?: string): string {
  return [firstName?.[0], lastName?.[0]].filter(Boolean).join('').toUpperCase()
}

function resolveTelegramPhotoUrl(user: {
  photo_url?: string
  username?: string
}): string | undefined {
  if (user.photo_url?.startsWith('http')) {
    return user.photo_url
  }

  if (user.username) {
    return `https://t.me/i/userpic/320/${user.username}.jpg`
  }

  return undefined
}

export function useTelegram() {
  const user = useMemo(() => {
    const tgUser = WebApp.initDataUnsafe?.user
    if (tgUser) {
      const initials = getInitials(tgUser.first_name, tgUser.last_name) || mockProfile.avatar
      const photoUrl = resolveTelegramPhotoUrl(tgUser)

      return {
        id: tgUser.id,
        name: [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' ') || mockProfile.name,
        username: tgUser.username ? `@${tgUser.username}` : mockProfile.username,
        initials,
        photoUrl,
        isPhoto: Boolean(photoUrl),
        isVerified: mockProfile.isVerified,
      }
    }

    return {
      id: 0,
      name: mockProfile.name,
      username: `@${mockProfile.username}`,
      initials: mockProfile.avatar,
      photoUrl: undefined,
      isPhoto: false,
      isVerified: mockProfile.isVerified,
    }
  }, [])

  const colorScheme = WebApp.colorScheme ?? 'light'

  return { user, colorScheme, isTelegram: Boolean(WebApp.initData) }
}
