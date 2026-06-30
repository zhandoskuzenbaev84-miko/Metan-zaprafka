import { useLanguage } from '../../context/LanguageContext'

const ZapravkaProfil = () => {
  const { t } = useLanguage()
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 text-center">
      <p className="text-2xl font-bold text-slate-700 sm:text-3xl dark:text-slate-300">
        {t('placeholder', 'Sohiba', "Zapravka profili")}
      </p>
    </div>
  )
}

export default ZapravkaProfil
