import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'

const carModels = [
  "Chevrolet Gentra (Oq)",
  "Chevrolet Spark (Qora)",
  "Chevrolet Lacetti (Kumush)",
  "Chevrolet Malibu (Ko'k)",
  "Daewoo Nexia (Qizil)",
  "Hyundai Elantra (Oq)",
]

const bays = [
  { id: 1, status: 'bosh' },
  { id: 2, status: 'band' },
  { id: 3, status: 'band' },
  { id: 4, status: 'bosh' },
  { id: 5, status: 'band' },
  { id: 6, status: 'bosh' },
  { id: 7, status: 'band' },
  { id: 8, status: 'bosh' },
  { id: 9, status: 'bosh' },
  { id: 10, status: 'band' },
]

const NavbatOlish = () => {
  const [selectedCar, setSelectedCar] = useState('Chevrolet Gentra (Oq)')
  const [openDropdown, setOpenDropdown] = useState(false)
  const { t } = useLanguage()

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Page header */}
      <div className="border-b border-slate-200 dark:border-slate-800">
        <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <span className="inline-block rounded-full border border-brand-400/30 bg-brand-400/10 px-4 py-1.5 text-xs font-semibold text-brand-600 dark:text-brand-300">
            {t('queue.badge')}
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl dark:text-white">
            {t('queue.title')}
          </h1>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-5">
          {/* ===== LEFT: Car info card ===== */}
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-6 dark:border-slate-700 dark:from-slate-800 dark:to-slate-900">
              {/* Car image placeholder */}
              <div className="mb-4 flex h-48 w-full items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-700/50">
                <svg viewBox="0 0 200 120" fill="none" className="h-full w-full p-4">
                  {/* Car body */}
                  <path d="M30 80 L40 50 L55 40 L105 40 L130 50 L150 55 L160 70 L170 80 Z" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="2" className="dark:fill-slate-600 dark:stroke-slate-500" />
                  <rect x="40" y="50" width="65" height="18" rx="2" fill="#e2e8f0" className="dark:fill-slate-700" />
                  <rect x="108" y="50" width="30" height="18" rx="2" fill="#e2e8f0" className="dark:fill-slate-700" />
                  {/* Windows */}
                  <path d="M58 42 L75 42 L75 50 L55 50 Z" fill="#10b981" opacity="0.3" />
                  <path d="M78 42 L100 42 L100 50 L78 50 Z" fill="#10b981" opacity="0.3" />
                  {/* Wheels */}
                  <circle cx="62" cy="82" r="10" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" className="dark:fill-slate-700 dark:stroke-slate-500" />
                  <circle cx="62" cy="82" r="4" fill="#94a3b8" className="dark:fill-slate-500" />
                  <circle cx="130" cy="82" r="10" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="2" className="dark:fill-slate-700 dark:stroke-slate-500" />
                  <circle cx="130" cy="82" r="4" fill="#94a3b8" className="dark:fill-slate-500" />
                  {/* Headlight */}
                  <circle cx="162" cy="68" r="4" fill="#fbbf24" opacity="0.8" />
                  <rect x="30" y="72" width="6" height="4" rx="1" fill="#ef4444" opacity="0.6" />
                </svg>
              </div>

              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{t('queue.carModel')}</h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t('queue.carColor')}</p>

              <div className="mt-4 flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-600 dark:text-green-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500 dark:bg-green-400" />
                  {t('queue.onlineBooking')}
                </span>
              </div>

              <div className="mt-4 space-y-2 rounded-xl bg-slate-100 p-4 dark:bg-slate-800/80">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 dark:text-slate-400">{t('queue.waitTime')}</span>
                  <span className="font-bold text-slate-900 dark:text-white">{t('queue.waitValue')}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500 dark:text-slate-400">{t('queue.price')}</span>
                  <span className="font-bold text-brand-500 dark:text-brand-400">{t('queue.priceValue')}</span>
                </div>
              </div>

              <p className="mt-4 text-xs text-slate-400 dark:text-slate-500">
                {t('queue.note')}
              </p>
            </div>
          </div>

          {/* ===== RIGHT: Bay selection ===== */}
          <div className="lg:col-span-3">
            {/* Car model selector */}
            <div className="mb-6">
              <label className="mb-2 block text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400">
                {t('queue.selectCar')}
              </label>
              <div className="relative">
                <button
                  onClick={() => setOpenDropdown(!openDropdown)}
                  className="flex w-full items-center justify-between rounded-xl border border-slate-300 bg-white px-4 py-3 text-left text-sm font-medium text-slate-900 transition-all hover:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:border-slate-600"
                >
                  {selectedCar}
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`h-4 w-4 text-slate-400 transition-transform ${openDropdown ? 'rotate-180' : ''}`}
                  >
                    <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {openDropdown && (
                  <div className="absolute z-10 mt-1 w-full rounded-xl border border-slate-200 bg-white py-1 shadow-xl dark:border-slate-700 dark:bg-slate-800">
                    {carModels.map((car) => (
                      <button
                        key={car}
                        onClick={() => {
                          setSelectedCar(car)
                          setOpenDropdown(false)
                        }}
                        className={`w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-slate-100 dark:hover:bg-slate-700 ${
                          car === selectedCar ? 'font-semibold text-brand-600 dark:text-brand-400' : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {car}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Bays grid */}
            <div className="mb-6">
              <label className="mb-3 block text-xs font-semibold text-slate-500 uppercase tracking-wider dark:text-slate-400">
                {t('queue.freeBays')}
              </label>
              <div className="grid grid-cols-5 gap-3">
                {bays.map((bay) => (
                  <div
                    key={bay.id}
                    className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 transition-all ${
                      bay.status === 'bosh'
                        ? 'border-green-500/30 bg-green-500/10 text-green-600 hover:bg-green-500/20 cursor-pointer dark:text-green-400'
                        : 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-500'
                    }`}
                  >
                    {bay.status === 'bosh' ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
                        <path d="M3 22V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v18" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M14 9h3a2 2 0 0 1 2 2v6a2 2 0 0 0 2 2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M3 13h11" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
                        <rect x="3" y="11" width="18" height="11" rx="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{t('queue.bay')} {bay.id}</span>
                    <span className={`text-[10px] font-medium ${
                      bay.status === 'bosh' ? 'text-green-600 dark:text-green-400' : 'text-slate-400 dark:text-slate-500'
                    }`}>
                      {bay.status === 'bosh' ? t('queue.free') : t('queue.busy')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Navbat Olish button */}
            <button className="w-full rounded-xl bg-brand-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 active:scale-[0.98]">
              {t('queue.bookBtn')}
            </button>

            <p className="mt-3 text-center text-xs text-slate-400 dark:text-slate-500">
              {t('queue.note')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NavbatOlish
