import { useLanguage } from '../context/LanguageContext'

export default function PageHeader({ eyebrowKey, titleKey, subtitleKey }) {
  const { t } = useLanguage()

  return (
    <div className="border-b border-slate-100 bg-gradient-to-b from-brand-50/60 to-white dark:border-slate-800 dark:from-brand-950/30 dark:to-slate-900">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {eyebrowKey && (
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-900/40 dark:text-brand-300">
            {t(eyebrowKey)}
          </span>
        )}
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {t(titleKey)}
        </h1>
        {subtitleKey && <p className="mt-3 max-w-2xl text-base text-slate-500 dark:text-slate-400">{t(subtitleKey)}</p>}
      </div>
    </div>
  )
}
