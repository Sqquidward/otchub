import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'rating' | 'verified' | 'buy' | 'sell' | 'live' | 'top'
  className?: string
  style?: CSSProperties
}

const variants = {
  default: 'bg-surface-elevated text-tg-text border border-border-subtle',
  rating: 'bg-tg-button/10 text-tg-accent border border-tg-button/20',
  verified: 'bg-brand-blue/10 text-brand-blue border border-brand-blue/25',
  buy: 'badge-buy bg-emerald-500/12 border border-emerald-500/25',
  sell: 'badge-sell bg-amber-500/12 border border-amber-500/25',
  live: 'badge-live bg-emerald-500/12 border border-emerald-500/25',
  top: 'bg-star/12 text-star border border-star/30',
}

export function Badge({ children, variant = 'default', className, style }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase',
        variants[variant],
        className,
      )}
      style={style}
    >
      {children}
    </span>
  )
}
