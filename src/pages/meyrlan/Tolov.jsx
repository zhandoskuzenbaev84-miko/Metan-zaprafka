import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'

const paymentMethods = [
  {
    id: 'uzcard',
    label: 'Uzcard',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="6" y="10" width="4" height="4" rx="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'humo',
    label: 'Humo',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="4" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'payme',
    label: 'Payme',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <rect x="3" y="7" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <rect x="7" y="10" width="10" height="4" rx="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'click',
    label: 'Click',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path d="M15 9l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 15l-4-4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'naqd',
    label: 'Naqd',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <rect x="2" y="7" width="20" height="10" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
  },
]

const fuelTypes = [
  { id: 'metan', label: 'Metan', price: "3 500 so'm" },
  { id: 'propan', label: 'Propan', price: "4 200 so'm" },
]

const quickAmounts = [50000, 100000, 150000, 200000]

const Tolov = () => {
  const [method, setMethod] = useState('uzcard')
  const [fuel, setFuel] = useState('metan')
  const [amount, setAmount] = useState('')
  const [cardNum, setCardNum] = useState('')
  const [cardExp, setCardExp] = useState('')
  const [cardCvv, setCardCvv] = useState('')
  const { t } = useLanguage()

  const formatCard = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16)
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ')
  }

  const formatExp = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 4)
    if (digits.length > 2) return digits.slice(0, 2) + '/' + digits.slice(2)
    return digits
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white/80 backdrop-blur-sm dark:border-white/5 dark:bg-white/5">
        <div className="mx-auto flex h-14 max-w-lg items-center justify-between px-4">
          <Link to="/" className="text-slate-400 transition-colors hover:text-slate-600 dark:text-white/60 dark:hover:text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <h1 className="text-sm font-bold text-slate-900 dark:text-white">{t('payment.title')}</h1>
          <div className="h-5 w-5" />
        </div>
      </div>

      <div className="mx-auto max-w-lg px-4 pb-8 pt-6">
        {/* Yoqilg'i turi */}
        <div className="mb-5">
          <label className="mb-2 block text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400">
            {t('payment.fuelType')}
          </label>
          <div className="grid grid-cols-2 gap-3">
            {fuelTypes.map((f) => (
              <button
                key={f.id}
                onClick={() => setFuel(f.id)}
                className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all ${
                  fuel === f.id
                    ? 'border-brand-500 bg-brand-500/10 text-brand-600 shadow-lg shadow-brand-500/10 dark:text-brand-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-white/20 dark:hover:bg-white/10'
                }`}
              >
                <div>{f.label}</div>
                <div className="mt-0.5 text-xs font-medium text-slate-400">{f.price}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Summa */}
        <div className="mb-5">
          <label className="mb-2 block text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400">
            {t('payment.amount')}
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400 dark:text-slate-500">so'm</span>
            <input
              type="text"
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))}
              placeholder="0"
              className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-lg font-bold text-slate-900 placeholder-slate-300 outline-none transition-all focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-600 dark:focus:bg-white/10"
            />
          </div>
          <div className="mt-2 flex gap-2">
            {quickAmounts.map((a) => (
              <button
                key={a}
                onClick={() => setAmount(String(a))}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 transition-all hover:border-slate-300 hover:text-slate-700 dark:border-white/10 dark:bg-transparent dark:text-slate-400 dark:hover:border-white/20 dark:hover:text-slate-200"
              >
                {a.toLocaleString()}
              </button>
            ))}
          </div>
        </div>

        {/* To'lov usuli */}
        <div className="mb-5">
          <label className="mb-2 block text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400">
            {t('payment.method')}
          </label>
          <div className="grid grid-cols-5 gap-2">
            {paymentMethods.map((pm) => (
              <button
                key={pm.id}
                onClick={() => setMethod(pm.id)}
                className={`flex flex-col items-center gap-1.5 rounded-xl border px-1 py-3 text-xs font-medium transition-all ${
                  method === pm.id
                    ? 'border-brand-500 bg-brand-500/10 text-brand-600 dark:text-brand-300'
                    : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 dark:hover:border-white/20 dark:hover:text-slate-200'
                }`}
              >
                {pm.icon}
                {pm.label}
              </button>
            ))}
          </div>
        </div>

        {/* Karta ma'lumotlari (faqat karta usullari uchun) */}
        {(method === 'uzcard' || method === 'humo') && (
          <div className="mb-5 space-y-3">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400">
                {t('payment.cardNumber')}
              </label>
              <input
                type="text"
                value={cardNum}
                onChange={(e) => setCardNum(formatCard(e.target.value))}
                placeholder="0000 0000 0000 0000"
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 placeholder-slate-300 outline-none transition-all focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-600 dark:focus:bg-white/10"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400">
                  {t('payment.expiry')}
                </label>
                <input
                  type="text"
                  value={cardExp}
                  onChange={(e) => setCardExp(formatExp(e.target.value))}
                  placeholder="MM/YY"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 placeholder-slate-300 outline-none transition-all focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-600 dark:focus:bg-white/10"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400">
                  {t('payment.cvv')}
                </label>
                <input
                  type="text"
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                  placeholder="***"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-900 placeholder-slate-300 outline-none transition-all focus:border-brand-500/50 focus:ring-1 focus:ring-brand-500/30 dark:border-white/10 dark:bg-white/5 dark:text-white dark:placeholder-slate-600 dark:focus:bg-white/10"
                />
              </div>
            </div>
          </div>
        )}

        {/* Mobil to'lov (Payme / Click) */}
        {(method === 'payme' || method === 'click') && (
          <div className="mb-5 rounded-xl border border-slate-200 bg-white/80 px-4 py-4 dark:border-white/10 dark:bg-white/5">
            <p className="text-center text-sm text-slate-500 dark:text-slate-400">
              {t('payment.payVia', method === 'payme' ? 'Payme' : 'Click')}
            </p>
          </div>
        )}

        {/* Naqd to'lov */}
        {method === 'naqd' && (
          <div className="mb-5 rounded-xl border border-slate-200 bg-white/80 px-4 py-4 dark:border-white/10 dark:bg-white/5">
            <p className="text-center text-sm text-slate-500 dark:text-slate-400">
              {t('payment.cashNote')}
            </p>
          </div>
        )}

        {/* To'lov qilish tugmasi */}
        <button
          className="mt-2 w-full rounded-xl bg-brand-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/30 transition-all hover:bg-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          disabled={!amount}
        >
          {amount ? t('payment.payAmount', Number(amount).toLocaleString()) : t('payment.enterAmount')}
        </button>
      </div>
    </div>
  )
}

export default Tolov
