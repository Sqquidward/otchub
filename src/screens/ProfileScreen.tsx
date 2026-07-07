import { motion } from 'framer-motion'
import { ShieldCheck, Star, TrendingUp, Handshake, AlertTriangle, Award, Palette } from 'lucide-react'
import { mockProfile, mockReviews } from '../data/mock'
import { useTelegram } from '../hooks/useTelegram'
import { AnimatedCounter } from '../components/ui/AnimatedCounter'
import { Avatar } from '../components/ui/Avatar'
import { Badge } from '../components/ui/Badge'
import { Card } from '../components/ui/Card'
import { ThemeToggle } from '../components/ui/ThemeToggle'
import { cn } from '../lib/utils'
import { getTrustLevel } from '../lib/trust'

function TrustDial({ score }: { score: number }) {
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="relative mx-auto flex h-40 w-40 items-center justify-center">
      <motion.div
        className="absolute inset-0 rounded-full bg-brand-purple/5 blur-xl"
        animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ repeat: Infinity, duration: 3 }}
      />
      <svg className="relative h-full w-full -rotate-90" viewBox="0 0 120 120">
        <defs>
          <linearGradient id="trustGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--brand-cyan)" />
            <stop offset="50%" stopColor="var(--brand-blue)" />
            <stop offset="100%" stopColor="var(--brand-purple)" />
          </linearGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="var(--trust-track)"
          strokeWidth="10"
        />
        <motion.circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="url(#trustGradient)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.6, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.3 }}
        />
      </svg>
      <div className="absolute text-center">
        <p className="font-mono-nums gradient-text-animated text-4xl font-bold">
          <AnimatedCounter value={score} decimals={0} duration={1.4} />
        </p>
        <p className="mt-0.5 text-xs font-medium text-tg-hint">Trust Score</p>
      </div>
    </div>
  )
}

const statConfig = {
  volume: { icon: TrendingUp, color: 'text-brand-cyan', bg: 'bg-brand-cyan/12' },
  deals: { icon: Handshake, color: 'text-brand-blue', bg: 'bg-brand-blue/12' },
  disputes: { icon: AlertTriangle, color: 'text-success', bg: 'bg-emerald-500/12' },
}

function AnimatedStars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5 text-star">
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.5 + i * 0.08, type: 'spring', stiffness: 400 }}
        >
          <Star size={12} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  )
}

export function ProfileScreen() {
  const { user } = useTelegram()
  const trustLevel = getTrustLevel(mockProfile.trustScore)

  const stats = [
    { key: 'volume' as const, label: 'Total Volume', value: mockProfile.totalVolume, animated: false },
    { key: 'deals' as const, label: 'Deals', value: mockProfile.successfulDeals, animated: true },
    { key: 'disputes' as const, label: 'Disputes', value: mockProfile.disputes, animated: true },
  ]

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 flex flex-col items-center text-center"
      >
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
        >
          <Avatar
            src={user.photoUrl}
            fallback={user.initials}
            size="xl"
            trustScore={mockProfile.trustScore}
            className="mb-4"
          />
        </motion.div>
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="font-display text-2xl font-bold tracking-tight text-tg-text">{user.name}</h1>
          {user.isVerified && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: 'spring', stiffness: 500 }}
            >
              <Badge variant="verified" className="normal-case">
                <ShieldCheck size={12} />
                Verified
              </Badge>
            </motion.div>
          )}
        </motion.div>
        <motion.p
          className="mt-1 text-sm text-tg-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {user.username}
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mb-5"
      >
        <Card className="p-3.5" spotlight={false}>
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-purple/10">
              <Palette size={18} className="text-brand-purple" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold leading-tight text-tg-text">Appearance</p>
                  <p className="text-[11px] leading-tight text-tg-hint">Light or dark mode</p>
                </div>
                <ThemeToggle />
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      <div className="mb-5 grid grid-cols-3 gap-2.5">
        {stats.map((stat, i) => {
          const { icon: Icon, color, bg } = statConfig[stat.key]
          return (
            <motion.div
              key={stat.key}
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.08, type: 'spring', stiffness: 300 }}
              whileTap={{ scale: 0.95 }}
            >
              <Card className="p-3.5 text-center">
                <motion.div
                  className={cn('mx-auto mb-2 flex h-9 w-9 items-center justify-center rounded-xl', bg)}
                  whileHover={{ rotate: [0, -5, 5, 0] }}
                >
                  <Icon size={18} className={color} />
                </motion.div>
                <p className="font-mono-nums text-sm font-bold text-tg-text">
                  {stat.animated ? (
                    <AnimatedCounter value={Number(stat.value)} decimals={0} duration={1} />
                  ) : (
                    stat.value
                  )}
                </p>
                <p className="mt-0.5 text-[10px] leading-tight text-tg-hint">{stat.label}</p>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="relative mb-6 overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-purple/5 to-transparent" />
          <div className="relative flex flex-col items-center py-2">
            <div className="mb-3 flex items-center gap-1.5">
              <Award size={14} className="text-brand-purple" />
              <span className="text-xs font-semibold uppercase tracking-wider text-tg-hint">
                Reputation
              </span>
            </div>
            <TrustDial score={mockProfile.trustScore} />
            <Badge
              variant="default"
              className="mt-3 normal-case"
              style={{ color: trustLevel.color, borderColor: `${trustLevel.color}40` }}
            >
              {trustLevel.label} Trader
            </Badge>
            {trustLevel.nextThreshold !== null && (
              <div className="mt-4 w-full max-w-xs px-2">
                <div className="mb-1.5 flex justify-between text-[10px] text-tg-hint">
                  <span>Progress to next level</span>
                  <span className="font-mono-nums">{trustLevel.progress}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-surface-elevated">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: `linear-gradient(90deg, var(--brand-cyan), ${trustLevel.color})` }}
                    initial={{ width: 0 }}
                    animate={{ width: `${trustLevel.progress}%` }}
                    transition={{ duration: 1.2, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  />
                </div>
                <p className="mt-1.5 text-center text-[10px] text-tg-hint">
                  {trustLevel.nextThreshold - mockProfile.trustScore} points to{' '}
                  {trustLevel.label === 'Bronze'
                    ? 'Silver'
                    : trustLevel.label === 'Silver'
                      ? 'Gold'
                      : 'Diamond'}
                </p>
              </div>
            )}
          </div>
        </Card>
      </motion.div>

      <div>
        <motion.h2
          className="font-display mb-3 text-lg font-bold tracking-tight text-tg-text"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
        >
          Reviews
        </motion.h2>
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2">
          {mockReviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, x: 24, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1, type: 'spring', stiffness: 300, damping: 25 }}
              whileTap={{ scale: 0.98 }}
              className="w-[85%] shrink-0 snap-center sm:w-[72%]"
            >
              <Card className="h-full p-3.5">
                <div className="mb-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Avatar fallback={review.authorAvatar} size="sm" />
                    <div>
                      <p className="text-sm font-semibold text-tg-text">{review.authorName}</p>
                      <p className="text-[10px] text-tg-hint">{review.date}</p>
                    </div>
                  </div>
                  <AnimatedStars count={review.rating} />
                </div>
                <p className="text-sm leading-relaxed text-tg-text/90">{review.text}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
