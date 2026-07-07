import type { ReactNode } from 'react'
import { cn } from '../../lib/utils'

interface ShimmerBorderProps {
  children: ReactNode
  className?: string
  active?: boolean
}

export function ShimmerBorder({ children, className, active = true }: ShimmerBorderProps) {
  if (!active) return <>{children}</>

  return (
    <div className={cn('shimmer-border relative rounded-2xl p-[1px]', className)}>
      <div className="relative h-full w-full overflow-hidden rounded-[15px]">{children}</div>
    </div>
  )
}
