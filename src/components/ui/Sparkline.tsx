import { cn } from '../../lib/utils'

interface SparklineProps {
  data: number[]
  width?: number
  height?: number
  className?: string
  positive?: boolean
}

export function Sparkline({
  data,
  width = 48,
  height = 20,
  className,
  positive = true,
}: SparklineProps) {
  if (data.length < 2) return null

  const min = Math.min(...data)
  const max = Math.max(...data)
  const range = max - min || 1
  const padding = 2
  const innerW = width - padding * 2
  const innerH = height - padding * 2

  const points = data
    .map((value, index) => {
      const x = padding + (index / (data.length - 1)) * innerW
      const y = padding + innerH - ((value - min) / range) * innerH
      return `${x},${y}`
    })
    .join(' ')

  const stroke = positive ? 'var(--semantic-success-bright)' : 'var(--semantic-danger)'

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={cn('shrink-0', className)}
      aria-hidden
    >
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  )
}
