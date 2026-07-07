import { motion } from 'framer-motion'
import { useMemo } from 'react'

interface SparkBurstProps {
  active: boolean
  onComplete?: () => void
}

export function SparkBurst({ active, onComplete }: SparkBurstProps) {
  const sparks = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        angle: (i / 12) * 360,
        distance: 40 + Math.random() * 30,
        color: i % 2 === 0 ? 'var(--brand-cyan)' : 'var(--brand-purple)',
      })),
    [],
  )

  if (!active) return null

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      {sparks.map((spark) => (
        <motion.div
          key={spark.id}
          className="absolute h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: spark.color }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{
            x: Math.cos((spark.angle * Math.PI) / 180) * spark.distance,
            y: Math.sin((spark.angle * Math.PI) / 180) * spark.distance,
            opacity: 0,
            scale: 0,
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          onAnimationComplete={spark.id === 0 ? onComplete : undefined}
        />
      ))}
    </div>
  )
}
