import { useMemo, useState, useEffect } from 'react'
import { ArrowDownUp, Bell, BellOff, ChevronDown, TrendingUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { exchangeRates } from '../data/mock'
import { useAnimatedNumber } from '../hooks/useAnimatedNumber'
import { usePriceAlerts } from '../hooks/usePriceAlerts'
import { useNotifications } from '../hooks/useNotifications'
import { useToast } from '../hooks/useToast'
import type { CryptoCurrency, FiatCurrency } from '../types'
import { Card } from '../components/ui/Card'
import { Numpad } from '../components/ui/Numpad'
import { OdometerValue } from '../components/ui/OdometerValue'
import { ScreenHeader } from '../components/ui/ScreenHeader'
import { ShimmerBorder } from '../components/ui/ShimmerBorder'
import { cn } from '../lib/utils'
import { hapticLight, hapticSuccess } from '../lib/telegram'

const cryptoOptions: CryptoCurrency[] = ['USDT', 'ETH']
const fiatOptions: FiatCurrency[] = ['USD', 'AED', 'RUB', 'EUR']
const quickAmounts = ['1000', '5000', '10000', '50000']

type Currency = CryptoCurrency | FiatCurrency

function getRate(from: Currency, to: Currency): number {
  const direct = exchangeRates[`${from}-${to}`]
  if (direct) return direct
  const inverse = exchangeRates[`${to}-${from}`]
  if (inverse) return 1 / inverse
  return 1
}

function isCrypto(c: Currency): c is CryptoCurrency {
  return cryptoOptions.includes(c as CryptoCurrency)
}

const currencyIcons: Record<string, string> = {
  USDT: '₮',
  ETH: 'Ξ',
  USD: '$',
  AED: 'د.إ',
  RUB: '₽',
  EUR: '€',
}

function CurrencySelect<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T
  options: T[]
  onChange: (v: T) => void
  label: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative flex-1">
      <motion.button
        type="button"
        whileTap={{ scale: 0.97 }}
        onClick={() => {
          hapticLight()
          setOpen(!open)
        }}
        className="flex w-full items-center justify-between gap-2 rounded-2xl border border-border-subtle bg-surface px-4 py-3.5"
      >
        <div className="flex items-center gap-2.5">
          <motion.span
            key={value}
            initial={{ scale: 0.8, rotate: -10 }}
            animate={{ scale: 1, rotate: 0 }}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-tg-button/15 text-sm font-bold text-tg-button"
          >
            {currencyIcons[value] ?? value[0]}
          </motion.span>
          <div className="text-left">
            <p className="text-[10px] font-medium uppercase tracking-wider text-tg-hint">{label}</p>
            <p className="text-base font-bold text-tg-text">{value}</p>
          </div>
        </div>
        <ChevronDown size={18} className={cn('text-tg-hint transition-transform', open && 'rotate-180')} />
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            className="absolute left-0 top-full z-20 mt-2 min-w-full overflow-hidden rounded-2xl border border-border-subtle bg-tg-bg shadow-2xl"
          >
            {options.map((opt, i) => (
              <motion.button
                key={opt}
                type="button"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => {
                  hapticLight()
                  onChange(opt)
                  setOpen(false)
                }}
                className={cn(
                  'flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium transition-colors',
                  opt === value ? 'bg-tg-button/12 text-tg-button' : 'text-tg-text hover:bg-surface',
                )}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface text-xs font-bold">
                  {currencyIcons[opt] ?? opt[0]}
                </span>
                {opt}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function CalculatorScreen() {
  const [amount, setAmount] = useState('10000')
  const [fromCurrency, setFromCurrency] = useState<Currency>('USDT')
  const [toCurrency, setToCurrency] = useState<Currency>('AED')
  const [commission, setCommission] = useState(1.5)
  const [swapped, setSwapped] = useState(false)
  const { showToast } = useToast()
  const { addNotification } = useNotifications()
  const { alerts, addAlert, removeAlert } = usePriceAlerts()
  const [alertRate, setAlertRate] = useState('')
  const [alertDirection, setAlertDirection] = useState<'below' | 'above'>('below')

  const numericAmount = parseFloat(amount) || 0
  const rate = getRate(fromCurrency, toCurrency)

  const result = useMemo(() => {
    return numericAmount * rate * (1 - commission / 100)
  }, [numericAmount, rate, commission])

  const animatedResult = useAnimatedNumber(result, { decimals: 2 })
  const animatedCommission = useAnimatedNumber(commission, { decimals: 1, duration: 0.2 })

  const fromOptions = isCrypto(fromCurrency) ? cryptoOptions : fiatOptions
  const toOptions = isCrypto(fromCurrency) ? fiatOptions : cryptoOptions

  useEffect(() => {
    if (isCrypto(fromCurrency) === isCrypto(toCurrency)) {
      setToCurrency(isCrypto(fromCurrency) ? fiatOptions[0] : cryptoOptions[0])
    }
  }, [fromCurrency, toCurrency])

  const handleSwap = () => {
    hapticSuccess()
    setSwapped(true)
    setFromCurrency(toCurrency)
    setToCurrency(fromCurrency)
    showToast('Currencies swapped', 'info')
    setTimeout(() => setSwapped(false), 400)
  }

  return (
    <div>
      <ScreenHeader title="Cross-Rate" subtitle="Instant OTC conversion calculator" />

      <Card className="mb-3 overflow-hidden">
        <label className="mb-2 block text-[10px] font-semibold uppercase tracking-widest text-tg-hint">
          Amount
        </label>
        <div className="flex items-baseline gap-2">
          <p className="font-mono-nums w-full min-w-0 text-4xl font-bold tracking-tight text-tg-text">
            {amount || '0'}
          </p>
          <motion.span
            key={fromCurrency}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="shrink-0 text-lg font-semibold text-tg-hint"
          >
            {fromCurrency}
          </motion.span>
        </div>
      </Card>

      <Numpad value={amount} onChange={setAmount} className="mb-4" />

      <motion.div
        className="mb-4 flex gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {quickAmounts.map((qa) => (
          <motion.button
            key={qa}
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => {
              hapticLight()
              setAmount(qa)
            }}
            className={cn(
              'flex-1 rounded-xl border py-2 text-xs font-semibold transition-all',
              amount === qa
                ? 'border-tg-button/50 bg-tg-button/15 text-tg-button'
                : 'border-border-subtle bg-surface text-tg-hint',
            )}
          >
            {Number(qa) >= 1000 ? `${Number(qa) / 1000}K` : qa}
          </motion.button>
        ))}
      </motion.div>

      <div className="mb-4 flex items-center gap-3" style={{ perspective: 800 }}>
        <motion.div
          animate={{ rotateY: swapped ? 180 : 0 }}
          transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-1"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <CurrencySelect
            value={fromCurrency}
            options={fromOptions}
            onChange={setFromCurrency}
            label="From"
          />
        </motion.div>

        <motion.button
          type="button"
          onClick={handleSwap}
          animate={{ rotate: swapped ? 180 : 0 }}
          whileTap={{ scale: 0.85 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border-subtle bg-surface"
        >
          <ArrowDownUp size={18} className="text-tg-button" />
        </motion.button>

        <motion.div
          animate={{ rotateY: swapped ? 180 : 0 }}
          transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="flex flex-1"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <CurrencySelect
            value={toCurrency}
            options={toOptions}
            onChange={setToCurrency}
            label="To"
          />
        </motion.div>
      </div>

      <Card className="mb-4">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-medium text-tg-text">OTC Commission</span>
          <motion.span
            key={animatedCommission}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="font-mono-nums rounded-xl bg-tg-button/12 px-3 py-1 text-sm font-bold text-tg-button"
          >
            {animatedCommission}%
          </motion.span>
        </div>
        <input
          type="range"
          min={0}
          max={3}
          step={0.1}
          value={commission}
          onChange={(e) => setCommission(parseFloat(e.target.value))}
          className="w-full"
        />
        <div className="mt-2 flex justify-between text-xs text-tg-hint">
          <span>0%</span>
          <span>3%</span>
        </div>
      </Card>

      <ShimmerBorder>
        <Card glow className="relative overflow-hidden border-0 text-center">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-tg-button/8 via-transparent to-brand-purple/8" />
          <motion.div
            className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand-cyan/10 blur-2xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ repeat: Infinity, duration: 3 }}
          />
          <div className="relative">
            <div className="mb-2 flex items-center justify-center gap-1.5">
              <motion.div animate={{ y: [0, -2, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                <TrendingUp size={14} className="text-tg-button" />
              </motion.div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-tg-hint">
                You receive
              </p>
            </div>
            <OdometerValue
              value={animatedResult}
              className="font-mono-nums gradient-text-animated text-5xl font-bold tracking-tight"
            />
            <motion.p
              key={toCurrency}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1 text-lg font-semibold text-tg-hint"
            >
              {toCurrency}
            </motion.p>
            <p className="mt-3 rounded-xl bg-surface px-3 py-2 text-xs text-tg-hint">
              Rate:{' '}
              <span className="font-mono-nums font-semibold text-tg-text">
                1 {fromCurrency} = {rate} {toCurrency}
              </span>
            </p>
          </div>
        </Card>
      </ShimmerBorder>

      <Card className="mt-4">
        <div className="mb-3 flex items-center gap-2">
          <Bell size={16} className="text-tg-button" />
          <p className="text-sm font-semibold text-tg-text">Price Alerts</p>
        </div>
        <p className="mb-3 text-xs text-tg-hint">
          Get notified when {fromCurrency}/{toCurrency} hits your target
        </p>
        <div className="mb-3 flex gap-2">
          <button
            type="button"
            onClick={() => { hapticLight(); setAlertDirection('below') }}
            className={cn(
              'flex-1 rounded-xl py-2 text-xs font-semibold',
              alertDirection === 'below' ? 'bg-tg-button text-tg-button-text' : 'bg-surface text-tg-hint',
            )}
          >
            Below
          </button>
          <button
            type="button"
            onClick={() => { hapticLight(); setAlertDirection('above') }}
            className={cn(
              'flex-1 rounded-xl py-2 text-xs font-semibold',
              alertDirection === 'above' ? 'bg-tg-button text-tg-button-text' : 'bg-surface text-tg-hint',
            )}
          >
            Above
          </button>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            inputMode="decimal"
            value={alertRate}
            onChange={(e) => setAlertRate(e.target.value.replace(/[^0-9.]/g, ''))}
            placeholder={`Target rate (${rate})`}
            className="font-mono-nums flex-1 rounded-xl border border-border-subtle bg-surface px-3 py-2.5 text-sm text-tg-text outline-none"
          />
          <button
            type="button"
            onClick={() => {
              const target = parseFloat(alertRate)
              if (!target) return
              const crypto = isCrypto(fromCurrency) ? fromCurrency : toCurrency
              const fiat = isCrypto(fromCurrency) ? toCurrency : fromCurrency
              addAlert(crypto as CryptoCurrency, fiat as FiatCurrency, target, alertDirection)
              addNotification({
                title: 'Alert created',
                message: `Notify when ${crypto}/${fiat} goes ${alertDirection} ${target}`,
                type: 'rate',
              })
              hapticSuccess()
              showToast('Price alert set', 'success')
              setAlertRate('')
            }}
            className="btn-gradient shrink-0 rounded-xl px-4 py-2.5 text-sm font-semibold"
          >
            Set
          </button>
        </div>
        {alerts.length > 0 && (
          <div className="mt-3 space-y-2">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-center justify-between rounded-xl border border-border-subtle bg-surface px-3 py-2"
              >
                <p className="text-xs text-tg-text">
                  {alert.asset}/{alert.fiat}{' '}
                  <span className="text-tg-hint">{alert.direction}</span>{' '}
                  <span className="font-mono-nums font-semibold text-tg-button">{alert.targetRate}</span>
                </p>
                <button type="button" onClick={() => removeAlert(alert.id)} className="text-tg-hint">
                  <BellOff size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
