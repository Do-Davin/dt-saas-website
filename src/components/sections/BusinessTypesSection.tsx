import { Reveal } from '@/components/shared/Reveal'
import { BUSINESS_TYPES } from '@/data/businessTypes'
import { useLanguage } from '@/hooks/useLanguage'

export function BusinessTypesSection() {
  const { t } = useLanguage()

  return (
    <section
      id="business-types"
      aria-labelledby="business-types-title"
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
            <span className="label-balanced">{t('businessTypes.eyebrow')}</span>
          </p>
          <h2
            id="business-types-title"
            className="heading-balanced mt-3 text-balance text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
          >
            {t('businessTypes.title')}
          </h2>
          <p className="lead-balanced mx-auto mt-5 max-w-2xl text-pretty text-base font-medium leading-relaxed text-ink-muted sm:text-lg">
            {t('businessTypes.subtitle')}
          </p>
        </Reveal>

        <ul
          role="list"
          className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {BUSINESS_TYPES.map((bt, i) => {
            const Icon = bt.icon
            return (
              <Reveal as="li" key={bt.id} delay={(i % 3) * 70}>
                <article className="group h-full rounded-3xl border border-surface-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-[0_22px_60px_-30px_rgb(15_23_42/0.22)] sm:p-7">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100 transition-colors duration-300 group-hover:bg-brand-100">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="heading-balanced mt-5 text-lg font-bold text-ink sm:text-xl">
                    {t(bt.nameKey)}
                  </h3>
                  <p className="lead-balanced mt-2 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                    {t(bt.descKey)}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
