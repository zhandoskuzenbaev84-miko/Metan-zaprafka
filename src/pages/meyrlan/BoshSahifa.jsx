import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import overlayImage from '../../assets/Overlay+Border+Shadow.png'

const stations = [
  {
    name: 'Angren Metan Servis',
    distance: '1.2 km',
    status: 'ochiq',
    fuel: 'METAN',
    price: "3 250 so'm",
    queue: '~15 daq',
    actionKey: 'viewQueue',
    to: '/navbat',
    active: true,
  },
  {
    name: 'Chilonzor Gaz Oil',
    distance: '3.5 km',
    status: 'ochiq',
    fuel: 'PROPAN',
    price: "6 100 so'm",
    queue: '5 moshina',
    actionKey: 'takeQueue',
    to: '/navbat',
    active: true,
  },
  {
    name: 'Yunusobod Metan 24',
    distance: '0.8 km',
    status: 'yopiq',
    fuel: 'METAN',
    price: null,
    queue: null,
    actionKey: 'noInfo',
    to: '#',
    active: false,
  },
]

const stats = [
  { value: '1.2M+', labelKey: 'statsUsers' },
  { value: '15 min', labelKey: 'statsWait' },
  { value: '450+', labelKey: 'statsPartners' },
  { value: '24/7', labelKey: 'stats247' },
]

const BoshSahifa = () => {
  const { t } = useLanguage()

  return (
    <div className="bg-slate-50 dark:bg-slate-900">
      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden">
        <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <span className="inline-block rounded-full border border-brand-400/30 bg-brand-400/10 px-4 py-1.5 text-xs font-semibold text-brand-600 dark:text-brand-300">
                {t('home.badge')}
              </span>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-5xl dark:text-white">
                Metan &amp; Propan{' '}
                <span className="text-brand-500 dark:text-brand-400">E-Navbat</span> Tizimi
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                {t('home.subtitle')}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                  </svg>
                  <input
                    type="text"
                    placeholder={t('home.searchPlaceholder')}
                    className="w-full rounded-xl border border-slate-300 bg-white py-3.5 pl-12 pr-4 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all focus:border-brand-500 focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-500 dark:focus:bg-slate-700"
                  />
                </div>
                <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-600/25 transition-all hover:bg-brand-700 active:scale-[0.97]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" strokeLinecap="round" />
                  </svg>
                  {t('home.searchBtn')}
                </button>
              </div>
            </div>

            <div className="relative hidden lg:flex items-center justify-center">
              <img
                src={overlayImage}
                alt=""
                className="w-full max-w-md h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== GAS STATION CARDS ===== */}
      <section className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <span className="inline-block rounded-full border border-brand-400/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold text-brand-600 dark:text-brand-300">
                {t('home.sectionBadge')}
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
                {t('home.sectionTitle')}
              </h2>
            </div>
            <Link
              to="/filtrlar"
              className="hidden items-center gap-1 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 sm:flex"
            >
              {t('home.viewAll')}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {stations.map((s, i) => (
              <div
                key={i}
                className={`group rounded-2xl border bg-white p-5 transition-all hover:shadow-lg dark:bg-slate-800 ${
                  s.active
                    ? 'border-slate-200 hover:border-brand-500/50 hover:shadow-brand-500/10 dark:border-slate-700'
                    : 'border-slate-200 opacity-70 dark:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-base font-bold text-slate-900 dark:text-white">{s.name}</h3>
                    <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      {s.distance}
                    </div>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                      s.status === 'ochiq'
                        ? 'bg-green-500/20 text-green-600 dark:text-green-400'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        s.status === 'ochiq' ? 'bg-green-500 dark:bg-green-400' : 'bg-slate-400 dark:bg-slate-500'
                      }`}
                    />
                    {s.status === 'ochiq' ? t('home.open') : t('home.closed')}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-100 p-3 dark:bg-slate-700/50">
                  <div>
                    <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider dark:text-slate-400">
                      {s.fuel}
                    </span>
                    {s.price ? (
                      <p className="text-sm font-extrabold text-slate-900 dark:text-white">{s.price}</p>
                    ) : (
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{t('home.techBreak')}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider dark:text-slate-400">
                      {t('home.queue')}
                    </span>
                    {s.queue ? (
                      <p className="text-sm font-extrabold text-slate-900 dark:text-white">{s.queue}</p>
                    ) : (
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400">—</p>
                    )}
                  </div>
                </div>

                {s.active ? (
                  <Link
                    to={s.to}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-brand-700 active:scale-[0.98]"
                  >
                    {t(`home.${s.actionKey}`)}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                ) : (
                  <button
                    disabled
                    className="mt-4 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-100 py-2.5 text-sm font-semibold text-slate-400 dark:bg-slate-700 dark:text-slate-500"
                  >
                    {t(`home.${s.actionKey}`)}
                  </button>
                )}
              </div>
            ))}
          </div>

          <Link
            to="/filtrlar"
            className="mt-5 flex items-center justify-center gap-1 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700 sm:hidden"
          >
            {t('home.viewAll')}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </section>

      {/* ===== APP DOWNLOAD SECTION ===== */}
      <section className="relative overflow-hidden bg-gradient-to-r from-slate-100 via-white to-slate-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-brand-400/10 blur-3xl" />
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <span className="inline-block rounded-full border border-brand-400/30 bg-brand-400/10 px-4 py-1.5 text-xs font-semibold text-brand-600 dark:text-brand-300">
                {t('home.appBadge')}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold text-slate-900 sm:text-4xl lg:text-5xl dark:text-white">
                {t('home.appTitle')}{' '}
                <span className="text-brand-500 dark:text-brand-400">{t('home.appTitle').split(' ').pop()}</span>
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t('home.appSubtitle')}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button className="inline-flex items-center gap-3 rounded-xl border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 backdrop-blur-sm transition-all hover:bg-white active:scale-[0.97] dark:border-slate-600 dark:bg-white/10 dark:text-white dark:hover:bg-white/20">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                  </svg>
                  App Store
                </button>
                <button className="inline-flex items-center gap-3 rounded-xl border border-slate-300 bg-white/80 px-6 py-3 text-sm font-semibold text-slate-700 backdrop-blur-sm transition-all hover:bg-white active:scale-[0.97] dark:border-slate-600 dark:bg-white/10 dark:text-white dark:hover:bg-white/20">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.807 1.626a1 1 0 0 1 0 1.732l-2.807 1.626L15.206 12l2.492-2.492zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                  </svg>
                  Google Play
                </button>
              </div>
            </div>

            <div className="hidden justify-center lg:flex">
              <div className="relative">
                <div className="h-[320px] w-[180px] rounded-[28px] border-2 border-slate-300 bg-gradient-to-b from-brand-500/20 to-slate-100 p-3 shadow-2xl dark:border-slate-600 dark:from-brand-600/20 dark:to-slate-800">
                  <div className="mb-2 flex items-center justify-center">
                    <div className="h-1.5 w-16 rounded-full bg-slate-300 dark:bg-slate-600" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 w-3/4 rounded bg-slate-300/50 dark:bg-white/10" />
                    <div className="h-3 w-1/2 rounded bg-slate-300/30 dark:bg-white/5" />
                    <div className="mt-4 h-20 w-full rounded-xl bg-brand-500/20" />
                    <div className="h-3 w-full rounded bg-slate-300/30 dark:bg-white/5" />
                    <div className="h-3 w-2/3 rounded bg-slate-300/30 dark:bg-white/5" />
                    <div className="mt-4 h-10 w-full rounded-lg bg-brand-500/30" />
                  </div>
                  <div className="mt-3 flex justify-center">
                    <div className="h-1 w-24 rounded-full bg-slate-300 dark:bg-slate-600" />
                  </div>
                </div>
                <div className="absolute -inset-4 -z-10 rounded-[36px] bg-brand-500/5 blur-xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATISTICS ===== */}
      <section className="border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
          <div className="mb-8 text-center">
            <span className="inline-block rounded-full border border-brand-400/30 bg-brand-400/10 px-3 py-1 text-xs font-semibold text-brand-600 dark:text-brand-300">
              {t('home.statsBadge')}
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">
              {t('home.statsTitle')}
            </h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white px-6 py-8 text-center transition-all hover:border-brand-500/50 hover:shadow-md hover:shadow-brand-500/5 dark:border-slate-700 dark:bg-slate-800/80">
                <div className="text-4xl font-extrabold text-brand-500 sm:text-5xl dark:text-brand-400">{s.value}</div>
                <div className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">{t(`home.${s.labelKey}`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  )
}

export default BoshSahifa
