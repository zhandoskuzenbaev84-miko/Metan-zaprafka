import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Bosh sahifa' },
  { to: '/filtrlar', label: 'Filtrlar' },
  { to: '/profil', label: 'Zapravka profili' },
  { to: '/navbat', label: 'Navbat olish' },
  { to: '/tracker', label: 'Jonli tracker' },
  { to: '/chipta', label: 'Mening chiptam' },
  { to: '/yordam', label: 'Yordam' },
  { to: '/tolov', label: "To'lov" },
]

const btnPrimary =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-brand-600 text-white shadow-lg shadow-brand-600/20 hover:bg-brand-700 focus:ring-brand-500'

export default function Header() {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-brand-50 text-brand-700'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
              <path d="M3 22V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v18" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M14 9h3a2 2 0 0 1 2 2v6a2 2 0 0 0 2 2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M19 8V6l-2-2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 13h11" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="block text-base font-extrabold text-slate-900">MetanGo</span>
            <span className="block text-[11px] font-medium text-slate-400">Zapravka tizimi</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button type="button" className={btnPrimary}>Navbat olish</button>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Menu"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white lg:hidden">
          <nav className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6 lg:px-8">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-2">
              <button type="button" className={`${btnPrimary} w-full`}>Navbat olish</button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
