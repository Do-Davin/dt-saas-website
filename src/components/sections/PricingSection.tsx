import { useState } from 'react'
import { Check, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/shared/Reveal'
import { PRICING_PLANS } from '@/data/home'
import { useLanguage } from '@/hooks/useLanguage'
import { cn } from '@/lib/utils'

type Billing = 'monthly' | 'annual'

export function PricingSection() {
  const { t, language } = useLanguage()
  const [billing, setBilling] = useState<Billing>('monthly')

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="bg-surface-muted py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
            <span className="label-balanced">{t('pricing.eyebrow')}</span>
          </p>
          <h2
            id="pricing-title"
            className="heading-balanced mt-3 text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
          >
            {t('pricing.title')}
          </h2>
          <p className="lead-balanced mx-auto mt-5 max-w-xl text-pretty text-base font-medium leading-relaxed text-ink-muted sm:text-lg">
            {t('pricing.subtitle')}
          </p>
        </Reveal>

        {/* Billing toggle */}
        <Reveal delay={80} className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label={t('pricing.eyebrow')}
            className="inline-flex items-center rounded-full border border-surface-border bg-white p-1 text-sm font-semibold shadow-sm"
          >
            {(['monthly', 'annual'] as const).map((opt) => {
              const active = billing === opt
              return (
                <button
                  key={opt}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setBilling(opt)}
                  className={cn(
                    'relative rounded-full px-4 py-1.5 transition-colors duration-200',
                    active
                      ? 'bg-brand-600 text-white'
                      : 'text-ink-muted hover:text-ink',
                  )}
                >
                  <span className="label-balanced">
                    {t(opt === 'monthly' ? 'pricing.monthly' : 'pricing.annual')}
                  </span>
                  {opt === 'annual' ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        'ml-2 hidden rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 sm:inline',
                        active && 'bg-white/15 text-white',
                      )}
                    >
                      <span className="label-balanced">{t('pricing.save')}</span>
                    </span>
                  ) : null}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Plan cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRICING_PLANS.map((plan, i) => {
            const price = billing === 'monthly' ? plan.monthly : plan.annual
            const perKey =
              billing === 'monthly' ? 'pricing.perMonth' : 'pricing.perYear'
            return (
              <Reveal key={plan.id} delay={i * 80}>
                <article
                  className={cn(
                    'relative flex h-full flex-col rounded-2xl border bg-white p-7 transition-all duration-300',
                    plan.highlight
                      ? 'border-brand-300 shadow-[0_30px_80px_-30px_rgb(80_85_220/0.35)] md:scale-[1.02]'
                      : 'border-surface-border hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[0_20px_60px_-30px_rgb(15_23_42/0.2)]',
                  )}
                >
                  {plan.highlight ? (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-sm">
                      <span className="label-balanced">{t('pricing.popular')}</span>
                    </span>
                  ) : null}

                  <h3 className="heading-balanced text-xl font-bold text-ink">
                    {t(plan.nameKey)}
                  </h3>
                  <p className="lead-balanced mt-2 text-sm text-ink-muted">
                    {t(plan.descKey)}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                      {formatCurrency(price, language)}
                    </span>
                    <span className="text-sm font-medium text-ink-muted">
                      <span className="label-balanced">{t(perKey)}</span>
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-surface-border pt-6">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-ink">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-600"
                          aria-hidden="true"
                        />
                        <span className="label-balanced">{t(f)}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    type="button"
                    disabled
                    variant={plan.highlight ? 'primary' : 'outline'}
                    size="lg"
                    className="mt-8 w-full cursor-not-allowed disabled:opacity-100"
                  >
                    <span className="label-balanced">{t('cta.comingSoon')}</span>
                  </Button>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal delay={240} className="mt-8 flex items-center justify-center gap-2 text-center">
          <Info className="h-4 w-4 text-ink-soft" aria-hidden="true" />
          <p className="text-xs text-ink-soft sm:text-sm">
            <span className="label-balanced">{t('pricing.placeholder')}</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}

function formatCurrency(value: number, lang: string) {
  try {
    return new Intl.NumberFormat(lang === 'km' ? 'km-KH' : 'en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(value)
  } catch {
    return `$${value}`
  }
}
