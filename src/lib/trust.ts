export type TrustLevelLabel = 'Bronze' | 'Silver' | 'Gold' | 'Diamond'

export interface TrustLevel {
  label: TrustLevelLabel
  color: string
  minScore: number
  nextThreshold: number | null
  progress: number
}

const LEVELS: { label: TrustLevelLabel; minScore: number; color: string }[] = [
  { label: 'Bronze', minScore: 0, color: '#cd7f32' },
  { label: 'Silver', minScore: 50, color: '#94a3b8' },
  { label: 'Gold', minScore: 75, color: '#eab308' },
  { label: 'Diamond', minScore: 90, color: '#00e5c0' },
]

export function getTrustLevel(score: number): TrustLevel {
  let current = LEVELS[0]
  for (const level of LEVELS) {
    if (score >= level.minScore) current = level
  }

  const currentIndex = LEVELS.findIndex((l) => l.label === current.label)
  const next = LEVELS[currentIndex + 1] ?? null
  const rangeStart = current.minScore
  const rangeEnd = next?.minScore ?? 100
  const progress = next
    ? Math.min(100, Math.round(((score - rangeStart) / (rangeEnd - rangeStart)) * 100))
    : 100

  return {
    label: current.label,
    color: current.color,
    minScore: current.minScore,
    nextThreshold: next?.minScore ?? null,
    progress,
  }
}

export function getTrustRingGradient(score: number): string {
  const pct = Math.min(100, Math.max(0, score))
  return `conic-gradient(from 180deg, var(--brand-cyan) 0%, var(--brand-purple) ${pct}%, var(--trust-track) ${pct}%)`
}
