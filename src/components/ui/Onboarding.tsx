import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Handshake, Search, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from './Button'
import { hapticLight } from '../../lib/telegram'

const ONBOARDING_KEY = 'otchub-onboarded'

const slides = [
  {
    icon: Search,
    title: 'Find Orders',
    description: 'Browse live P2P ads with filters by asset, location, and payment method.',
  },
  {
    icon: Handshake,
    title: 'Contact Traders',
    description: 'Connect directly via Telegram with verified OTC traders.',
  },
  {
    icon: ArrowRight,
    title: 'Close the Deal',
    description: 'Use the cross-rate calculator and track your reputation.',
  },
] as const

export function isOnboarded(): boolean {
  try {
    return localStorage.getItem(ONBOARDING_KEY) === '1'
  } catch {
    return false
  }
}

export function markOnboarded() {
  try {
    localStorage.setItem(ONBOARDING_KEY, '1')
  } catch {
    // ignore
  }
}

interface OnboardingProps {
  onComplete: () => void
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0)
  const slide = slides[step]
  const Icon = slide.icon
  const isLast = step === slides.length - 1

  const finish = () => {
    markOnboarded()
    onComplete()
  }

  const next = () => {
    hapticLight()
    if (isLast) {
      finish()
      return
    }
    setStep((s) => s + 1)
  }

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col bg-tg-bg px-6 pb-[max(24px,env(safe-area-inset-bottom))] pt-[max(24px,env(safe-area-inset-top))]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            hapticLight()
            finish()
          }}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-surface text-tg-hint"
        >
          <X size={18} />
        </button>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center"
          >
            <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-cyan/20 to-brand-purple/20">
              <Icon size={40} className="text-tg-button" />
            </div>
            <h2 className="font-display mb-3 text-2xl font-bold text-tg-text">{slide.title}</h2>
            <p className="max-w-xs text-sm leading-relaxed text-tg-hint">{slide.description}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mb-6 flex justify-center gap-2">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all ${i === step ? 'w-6 bg-tg-button' : 'w-1.5 bg-border-subtle'}`}
          />
        ))}
      </div>

      <Button size="lg" className="w-full" onClick={next}>
        {isLast ? 'Get Started' : 'Next'}
      </Button>
    </motion.div>
  )
}
