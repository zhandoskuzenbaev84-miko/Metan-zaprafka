import { useLanguage } from '../../context/LanguageContext'

const Yordam = () => {
  const { t } = useLanguage()
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 text-center">
      <p className="text-2xl font-bold text-slate-700 sm:text-3xl dark:text-slate-300">
        {t('placeholder', 'Hayriddin', "Yordam")}
      </p>
    </div>
  )
}

export default Yordam
