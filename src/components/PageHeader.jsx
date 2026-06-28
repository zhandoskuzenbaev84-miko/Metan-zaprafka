export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="border-b border-slate-100 bg-gradient-to-b from-brand-50/60 to-white">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        {eyebrow && (
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          {title}
        </h1>
        {subtitle && <p className="mt-3 max-w-2xl text-base text-slate-500">{subtitle}</p>}
      </div>
    </div>
  )
}
