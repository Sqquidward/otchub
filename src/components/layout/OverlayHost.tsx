import { AnimatePresence } from 'framer-motion'
import { NotificationSheet } from '../notifications/NotificationSheet'
import { PostAdSheet } from '../orderbook/PostAdSheet'
import { TraderProfileOverlay } from '../trader/TraderProfileOverlay'
import { useOverlay } from '../../hooks/useOverlay'

export function OverlayHost() {
  const { overlay } = useOverlay()

  return (
    <>
      <NotificationSheet />
      <PostAdSheet />
      <AnimatePresence>
        {overlay?.type === 'trader' && <TraderProfileOverlay key={overlay.traderId} />}
      </AnimatePresence>
    </>
  )
}
