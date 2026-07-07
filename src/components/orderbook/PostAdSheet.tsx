import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useState } from 'react'
import { exchangeRates } from '../../data/mock'
import { useNotifications } from '../../hooks/useNotifications'
import { useOrders } from '../../hooks/useOrders'
import { useOverlay } from '../../hooks/useOverlay'
import { useToast } from '../../hooks/useToast'
import { useTelegram } from '../../hooks/useTelegram'
import { formatAmount, formatPaymentMethod } from '../../lib/format'
import { hapticLight, hapticSuccess } from '../../lib/telegram'
import type {
  CryptoAsset,
  FiatCurrency,
  Order,
  OrderType,
  PaymentMethod,
} from '../../types'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { Portal } from '../ui/Portal'
import { cn } from '../../lib/utils'

const assets: CryptoAsset[] = ['USDT', 'ETH']
const fiats: FiatCurrency[] = ['USD', 'AED', 'RUB', 'EUR']
const payments: PaymentMethod[] = ['cash', 'wire', 'sepa', 'bank_transfer']

export function PostAdSheet() {
  const { overlay, closeOverlay } = useOverlay()
  const { addOrder } = useOrders()
  const { addNotification } = useNotifications()
  const { showToast } = useToast()
  const { user } = useTelegram()
  const open = overlay?.type === 'postAd'

  const [type, setType] = useState<OrderType>('sell')
  const [asset, setAsset] = useState<CryptoAsset>('USDT')
  const [fiat, setFiat] = useState<FiatCurrency>('AED')
  const [amount, setAmount] = useState('10000')
  const [minAmount, setMinAmount] = useState('1000')
  const [maxAmount, setMaxAmount] = useState('100000')
  const [location, setLocation] = useState('')
  const [description, setDescription] = useState('')
  const [selectedPayments, setSelectedPayments] = useState<PaymentMethod[]>(['cash'])

  const rate = exchangeRates[`${asset}-${fiat}`] ?? 1
  const numericAmount = parseFloat(amount) || 0

  const togglePayment = (p: PaymentMethod) => {
    hapticLight()
    setSelectedPayments((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p],
    )
  }

  const handlePublish = () => {
    if (!location.trim() || selectedPayments.length === 0) {
      showToast('Fill location and payment method', 'info')
      return
    }

    const order: Order = {
      id: `user-${Date.now()}`,
      type,
      title: `${type === 'buy' ? 'Buy' : 'Sell'} ${formatAmount(numericAmount, asset)}`,
      subtitle: `${selectedPayments.map(formatPaymentMethod).join(', ')} / ${fiat}`,
      traderName: user.name,
      traderAvatar: user.initials,
      traderUsername: user.username.startsWith('@') ? user.username : `@${user.username}`,
      rating: 4.5,
      location: location.trim(),
      isLive: true,
      asset,
      fiat,
      amount: numericAmount,
      minAmount: parseFloat(minAmount) || 0,
      maxAmount: parseFloat(maxAmount) || numericAmount,
      rate,
      paymentMethods: selectedPayments,
      postedAt: new Date().toISOString(),
      dealsCount: 0,
      description: description.trim() || undefined,
    }

    addOrder(order)
    addNotification({
      title: 'Ad published',
      message: `Your ${type} ad for ${formatAmount(numericAmount, asset)} is live`,
      type: 'order',
    })
    hapticSuccess()
    showToast('Advertisement published!', 'success')
    closeOverlay()
  }

  return (
    <AnimatePresence>
      {open && (
        <Portal>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm"
            onClick={closeOverlay}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            className="fixed inset-x-0 bottom-0 z-[100] max-h-[92vh] overflow-hidden rounded-t-3xl border border-border-subtle bg-tg-bg shadow-2xl"
          >
            <div className="flex justify-center pt-3">
              <div className="h-1 w-10 rounded-full bg-border-subtle" />
            </div>
            <div className="flex items-center justify-between px-4 pb-3 pt-2">
              <h2 className="text-lg font-bold text-tg-text">Post Ad</h2>
              <button
                type="button"
                onClick={closeOverlay}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-surface"
              >
                <X size={18} className="text-tg-hint" />
              </button>
            </div>

            <div className="max-h-[75vh] space-y-4 overflow-y-auto px-4 pb-[max(24px,env(safe-area-inset-bottom))]">
              <div className="flex gap-1 rounded-2xl border border-border-subtle bg-surface p-1">
                {(['sell', 'buy'] as OrderType[]).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => { hapticLight(); setType(t) }}
                    className={cn(
                      'flex-1 rounded-xl py-2.5 text-sm font-semibold capitalize',
                      type === t ? 'bg-tg-button text-tg-button-text' : 'text-tg-hint',
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <Card className="space-y-3 p-4">
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Asset">
                    <select
                      value={asset}
                      onChange={(e) => setAsset(e.target.value as CryptoAsset)}
                      className="w-full rounded-xl border border-border-subtle bg-surface px-3 py-2.5 text-sm text-tg-text outline-none"
                    >
                      {assets.map((a) => (
                        <option key={a} value={a}>{a}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Fiat">
                    <select
                      value={fiat}
                      onChange={(e) => setFiat(e.target.value as FiatCurrency)}
                      className="w-full rounded-xl border border-border-subtle bg-surface px-3 py-2.5 text-sm text-tg-text outline-none"
                    >
                      {fiats.map((f) => (
                        <option key={f} value={f}>{f}</option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field label="Amount">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value.replace(/[^0-9.]/g, ''))}
                    className="font-mono-nums w-full rounded-xl border border-border-subtle bg-surface px-3 py-2.5 text-lg font-bold text-tg-text outline-none"
                  />
                </Field>
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Min">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={minAmount}
                      onChange={(e) => setMinAmount(e.target.value.replace(/[^0-9.]/g, ''))}
                      className="w-full rounded-xl border border-border-subtle bg-surface px-3 py-2.5 text-sm text-tg-text outline-none"
                    />
                  </Field>
                  <Field label="Max">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={maxAmount}
                      onChange={(e) => setMaxAmount(e.target.value.replace(/[^0-9.]/g, ''))}
                      className="w-full rounded-xl border border-border-subtle bg-surface px-3 py-2.5 text-sm text-tg-text outline-none"
                    />
                  </Field>
                </div>
                <Field label="Location">
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Dubai, Moscow..."
                    className="w-full rounded-xl border border-border-subtle bg-surface px-3 py-2.5 text-sm text-tg-text outline-none"
                  />
                </Field>
                <Field label="Description (optional)">
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={2}
                    className="w-full resize-none rounded-xl border border-border-subtle bg-surface px-3 py-2.5 text-sm text-tg-text outline-none"
                  />
                </Field>
              </Card>

              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-tg-hint">
                  Payment methods
                </p>
                <div className="flex flex-wrap gap-2">
                  {payments.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => togglePayment(p)}
                      className={cn(
                        'rounded-full px-3.5 py-1.5 text-xs font-semibold',
                        selectedPayments.includes(p)
                          ? 'bg-tg-button text-tg-button-text'
                          : 'border border-border-subtle bg-surface text-tg-hint',
                      )}
                    >
                      {formatPaymentMethod(p)}
                    </button>
                  ))}
                </div>
              </div>

              <Card glow className="p-4 text-center">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-tg-hint">Preview</p>
                <p className="mt-1 font-mono-nums text-xl font-bold text-tg-text">
                  {type === 'buy' ? 'Buy' : 'Sell'} {formatAmount(numericAmount, asset)}
                </p>
                <p className="mt-1 text-sm text-tg-hint">
                  1 {asset} = {rate} {fiat} · {location || 'Location'}
                </p>
              </Card>

              <Button size="lg" className="w-full" onClick={handlePublish}>
                Publish Advertisement
              </Button>
            </div>
          </motion.div>
        </Portal>
      )}
    </AnimatePresence>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-[10px] font-semibold uppercase tracking-wider text-tg-hint">
        {label}
      </label>
      {children}
    </div>
  )
}
