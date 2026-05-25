import { useState } from 'react'
import { Check, Info, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { buttonVariants } from '@/components/ui/button-variants'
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
            className="heading-balanced mt-3 text-balance text-3xl font-black tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
          >
            {t('pricing.title')}
          </h2>
          <p className="lead-balanced mx-auto mt-5 max-w-xl text-pretty text-base font-black leading-relaxed text-slate-500 sm:text-lg">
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
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 md:gap-8">
          {PRICING_PLANS.map((plan, i) => {
            const hasCustomPrice = Boolean(plan.customPriceKey)
            const price =
              !hasCustomPrice && plan.monthly !== undefined && plan.annual !== undefined
                ? billing === 'monthly'
                  ? plan.monthly
                  : plan.annual
                : null
            const perKey =
              billing === 'monthly' ? 'pricing.perMonth' : 'pricing.perYear'
            return (
              <Reveal key={plan.id} delay={i * 80} className="h-full">
                <article
                  className={cn(
                    'group/card relative flex h-full flex-col rounded-2xl border bg-white p-7 transition-all duration-300 ease-out',
                    plan.highlight
                      ? 'border-brand-400/80 bg-gradient-to-br from-brand-50 via-white to-brand-100/60 shadow-[0_0_50px_rgb(80_85_220/0.20)] hover:border-brand-500 hover:shadow-[0_0_70px_rgb(80_85_220/0.32)] md:-translate-y-2 md:scale-[1.04] md:hover:-translate-y-3'
                      : 'border-brand-200/60 shadow-[0_0_30px_rgb(80_85_220/0.06)] hover:border-brand-500/70 hover:shadow-[0_0_45px_rgb(80_85_220/0.18)] md:hover:-translate-y-1',
                  )}
                >
                  {plan.highlight ? (
                    <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-brand-600 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_10px_25px_-8px_rgb(80_85_220/0.6)]">
                      <Sparkles
                        className="h-3.5 w-3.5"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                      <span className="label-balanced">{t('pricing.popular')}</span>
                    </span>
                  ) : null}

                  <h3
                    className={cn(
                      'heading-balanced text-xl font-black',
                      plan.highlight ? 'text-brand-700' : 'text-ink',
                    )}
                  >
                    {t(plan.nameKey)}
                  </h3>
                  {plan.badgeKey ? (
                    <span className="mt-3 inline-flex w-fit items-center rounded-full bg-brand-100 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-700 ring-1 ring-brand-200/70">
                      <span className="label-balanced">{t(plan.badgeKey)}</span>
                    </span>
                  ) : null}
                  <p className="lead-balanced mt-2 text-sm text-ink-muted">
                    {t(plan.descKey)}
                  </p>
                  {plan.helperKey ? (
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
                      <span className="label-balanced">{t(plan.helperKey)}</span>
                    </p>
                  ) : null}

                  <div className="mt-6 flex items-baseline gap-1">
                    {hasCustomPrice && plan.customPriceKey ? (
                      <span className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                        <span className="heading-balanced">
                          {t(plan.customPriceKey)}
                        </span>
                      </span>
                    ) : (
                      <>
                        <span className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                          {formatCurrency(price ?? 0, language)}
                        </span>
                        <span className="text-sm font-medium text-ink-muted">
                          <span className="label-balanced">{t(perKey)}</span>
                        </span>
                      </>
                    )}
                  </div>

                  <ul
                    className={cn(
                      'mt-6 space-y-3 border-t pt-6',
                      plan.highlight
                        ? 'border-brand-100'
                        : 'border-surface-border',
                    )}
                  >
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

                  <div className="mt-auto pt-8">
                    {plan.ctaHref ? (
                      <a
                        href={plan.ctaHref}
                        className={cn(
                          buttonVariants({
                            variant: plan.highlight ? 'primary' : 'outline',
                            size: 'lg',
                          }),
                          'w-full',
                          plan.highlight
                            ? 'bg-gradient-to-r from-brand-600 to-brand-700 text-white shadow-[0_12px_30px_-12px_rgb(80_85_220/0.7)] hover:from-brand-700 hover:to-brand-800 hover:shadow-[0_20px_48px_-12px_rgb(80_85_220/0.9)]'
                            : 'border-brand-200/60 text-ink-muted hover:border-brand-500 hover:bg-brand-50 hover:text-brand-700 hover:shadow-[0_12px_28px_-12px_rgb(80_85_220/0.35)]',
                        )}
                      >
                        <span className="label-balanced">{t(plan.ctaKey)}</span>
                      </a>
                    ) : (
                      <Button
                        type="button"
                        disabled
                        variant={plan.highlight ? 'primary' : 'outline'}
                        size="lg"
                        className="w-full cursor-not-allowed border-brand-200/60 text-ink-muted disabled:opacity-100"
                      >
                        <span className="label-balanced">{t(plan.ctaKey)}</span>
                      </Button>
                    )}
                  </div>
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
