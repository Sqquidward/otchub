import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'
import { usePrefersHover } from '../../hooks/usePrefersHover'
import { useSpotlight } from '../../hooks/useSpotlight'
import { cn } from '../../lib/utils'

interface CardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  glow?: boolean
  variant?: 'default' | 'elevated'
  spotlight?: boolean
  contentClassName?: string
  children?: ReactNode
}

export function Card({
  className,
  glow,
  variant = 'default',
  spotlight = true,
  contentClassName,
  children,
  ...props
}: CardProps) {
  const prefersHover = usePrefersHover()
  const spotlightEnabled = spotlight && prefersHover
  const { ref, onPointerMove, onPointerEnter, onPointerLeave } = useSpotlight<HTMLDivElement>()

  return (
    <motion.div
      ref={ref}
      className={cn(
        'glass-card rounded-2xl p-4',
        variant === 'elevated' && 'bg-surface-elevated',
        glow && 'glass-card-glow',
        spotlightEnabled && 'card-spotlight',
        className,
      )}
      onPointerMove={spotlightEnabled ? onPointerMove : undefined}
      onPointerEnter={spotlightEnabled ? onPointerEnter : undefined}
      onPointerLeave={spotlightEnabled ? onPointerLeave : undefined}
      {...props}
    >
      <div className={cn('relative z-[1] w-full min-w-0', contentClassName)}>{children}</div>
    </motion.div>
  )
}
