import { useEffect, useState } from 'react'
import { TrendingDown, TrendingUp } from 'lucide-react'
import { Sparkline } from './Sparkline'
import { cn } from '../../lib/utils'

interface RateEntry {
  pair: string
  value: string
  numericValue: number
  change: number
  sparkline: number[]
}

const initialRates: RateEntry[] = [
  { pair: 'USDT/AED', value: '3.672', numericValue: 3.672, change: +0.02, sparkline: [3.65, 3.66, 3.658, 3.67, 3.668, 3.671, 3.669, 3.672] },
  { pair: 'USDT/USD', value: '0.998', numericValue: 0.998, change: -0.01, sparkline: [1.001, 1.0, 0.999, 0.998, 0.999, 0.997, 0.998, 0.998] },
  { pair: 'ETH/USD', value: '3,450', numericValue: 3450, change: +1.2, sparkline: [3380, 3400, 3410, 3425, 3430, 3440, 3445, 3450] },
  { pair: 'USDT/RUB', value: '92.50', numericValue: 92.5, change: +0.5, sparkline: [91.8, 92.0, 91.9, 92.2, 92.1, 92.4, 92.3, 92.5] },
  { pair: 'USDT/EUR', value: '0.921', numericValue: 0.921, change: -0.03, sparkline: [0.925, 0.924, 0.923, 0.922, 0.923, 0.921, 0.922, 0.921] },
]

function formatRateValue(value: number, pair: string): string {
  if (pair.startsWith('ETH')) {
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value)
  }
  return value.toFixed(3)
}

function jitterRate(rate: RateEntry): RateEntry {
  const delta = (Math.random() - 0.48) * 0.004 * rate.numericValue
  const nextValue = Math.max(rate.numericValue * 0.995, rate.numericValue + delta)
  const change = ((nextValue - rate.numericValue) / rate.numericValue) * 100
  const nextSparkline = [...rate.sparkline.slice(1), nextValue]

  return {
    ...rate,
    numericValue: nextValue,
    value: formatRateValue(nextValue, rate.pair),
    change: Math.round(change * 100) / 100,
    sparkline: nextSparkline,
  }
}

function RateItem({
  rate,
  flash,
}: {
  rate: RateEntry
  flash: 'up' | 'down' | null
}) {
  const isUp = rate.change >= 0

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-0.5 transition-colors duration-300',
        flash === 'up' && 'rate-flash-up',
        flash === 'down' && 'rate-flash-down',
        isUp && 'rate-ticker-up',
      )}
    >
      <Sparkline data={rate.sparkline} positive={isUp} />
      <span className="text-xs font-semibold text-tg-text">{rate.pair}</span>
      <span className="font-mono-nums text-xs font-bold text-tg-button">{rate.value}</span>
      <span
        className={`inline-flex items-center gap-0.5 text-[10px] font-semibold ${isUp ? 'text-success-bright' : 'text-danger'}`}
      >
        {isUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
        {isUp ? '+' : ''}
        {rate.change}%
      </span>
    </span>
  )
}

export function RateTicker() {
  const [rates, setRates] = useState(initialRates)
  const [flashes, setFlashes] = useState<Record<string, 'up' | 'down' | null>>({})

  useEffect(() => {
    const interval = setInterval(() => {
      setRates((prev) => {
        const nextRates = prev.map(jitterRate)
        const nextFlashes: Record<string, 'up' | 'down'> = {}

        prev.forEach((rate, index) => {
          const next = nextRates[index]
          nextFlashes[rate.pair] = next.numericValue >= rate.numericValue ? 'up' : 'down'
        })

        setFlashes(nextFlashes)
        window.setTimeout(() => setFlashes({}), 300)

        return nextRates
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const items = [...rates, ...rates]

  return (
    <div className="relative mb-4 overflow-hidden rounded-2xl border border-border-subtle bg-surface py-2">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-tg-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-tg-bg to-transparent" />
      <div className="rate-ticker-track flex w-max">
        {items.map((rate, i) => (
          <RateItem key={`${rate.pair}-${i}`} rate={rate} flash={flashes[rate.pair] ?? null} />
        ))}
      </div>
    </div>
  )
}
