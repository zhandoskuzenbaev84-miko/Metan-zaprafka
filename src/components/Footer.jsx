import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

const cols = [
  {
    titleKey: 'services',
    links: [
      { to: '/navbat', key: 'queue' },
      { to: '/tolov', key: 'payment' },
      { to: '/tracker', key: 'tracker' },
      { to: '/chipta', key: 'ticket' },
    ],
  },
  {
    titleKey: 'gasStation',
    links: [
      { to: '/filtrlar', key: 'filters' },
      { to: '/profil', key: 'profile' },
      { to: '/yordam', key: 'help' },
    ],
  },
]

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="mt-20 border-t border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white">
              <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
                <path d="M3 22V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v18" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M14 9h3a2 2 0 0 1 2 2v6a2 2 0 0 0 2 2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M3 13h11" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="text-lg font-extrabold text-slate-900 dark:text-white">MetanGo</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-slate-500 dark:text-slate-400">
            {t('footer.description')}
          </p>
        </div>

        {cols.map((col) => (
          <div key={col.titleKey}>
            <h4 className="text-sm font-semibold text-slate-900 dark:text-white">{t(`footer.${col.titleKey}`)}</h4>
            <ul className="mt-4 space-y-2">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-slate-500 transition-colors hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400">
                    {t(`header.nav.${l.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-100 dark:border-slate-800">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-sm text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} MetanGo. {t('footer.copyright')}</p>
          <p>{t('footer.team')}</p>
        </div>
      </div>
    </footer>
  )
}
