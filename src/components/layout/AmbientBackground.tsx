import type { RefObject } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FloatingParticles } from '../ui/FloatingParticles'

interface AmbientBackgroundProps {
  scrollRef: RefObject<HTMLElement | null>
}

export function AmbientBackground({ scrollRef }: AmbientBackgroundProps) {
  const { scrollY } = useScroll({ container: scrollRef })
  const orb1Y = useTransform(scrollY, [0, 600], [0, 90])
  const orb2Y = useTransform(scrollY, [0, 600], [0, -60])
  const orb3Y = useTransform(scrollY, [0, 600], [0, 45])

  return (
    <div className="ambient-bg" aria-hidden>
      <motion.div className="ambient-orb-wrap ambient-orb-wrap-1" style={{ y: orb1Y }}>
        <div className="ambient-orb ambient-orb-1" />
      </motion.div>
      <motion.div className="ambient-orb-wrap ambient-orb-wrap-2" style={{ y: orb2Y }}>
        <div className="ambient-orb ambient-orb-2" />
      </motion.div>
      <motion.div className="ambient-orb-wrap ambient-orb-wrap-3" style={{ y: orb3Y }}>
        <div className="ambient-orb ambient-orb-3" />
      </motion.div>
      <FloatingParticles count={12} />
    </div>
  )
}
