import { Link } from 'react-router-dom'

const cols = [
  {
    title: 'Xizmatlar',
    links: [
      { to: '/navbat', label: 'Navbat olish' },
      { to: '/tolov', label: "To'lov" },
      { to: '/tracker', label: 'Jonli tracker' },
      { to: '/chipta', label: 'Mening chiptam' },
    ],
  },
  {
    title: 'Zapravka',
    links: [
      { to: '/filtrlar', label: 'Filtrlar' },
      { to: '/profil', label: 'Zapravka profili' },
      { to: '/yordam', label: 'Yordam' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-100 bg-white">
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
            <span className="text-lg font-extrabold">MetanGo</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-slate-500">
            Metan zapravka shoxobchalarida onlayn navbat oling, to'lovni amalga oshiring va navbatni jonli kuzating.
          </p>
        </div>

        {cols.map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold text-slate-900">{col.title}</h4>
            <ul className="mt-4 space-y-2">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-slate-500 transition-colors hover:text-brand-600">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-100">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-sm text-slate-400 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} MetanGo. Barcha huquqlar himoyalangan.</p>
          <p>Loyiha jamoasi: Meyrlan · Qobil · Sohiba · Hayriddin</p>
        </div>
      </div>
    </footer>
  )
}
