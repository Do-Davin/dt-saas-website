import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button-variants'
import { Reveal } from '@/components/shared/Reveal'
import { useLanguage } from '@/hooks/useLanguage'
import { cn } from '@/lib/utils'

export function CTASection() {
  const { t } = useLanguage()

  return (
    <section
      id="contact"
      aria-labelledby="final-cta-title"
      className="bg-surface py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        <Reveal>
          <div className="bg-cta-gradient relative isolate overflow-hidden rounded-3xl px-6 py-14 text-center text-white shadow-[0_40px_100px_-40px_rgb(50_60_180/0.55)] sm:px-12 sm:py-20">
            {/* Decorative orbs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-brand-300/30 blur-3xl"
            />

            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-100">
              <span className="label-balanced">{t('finalCta.eyebrow')}</span>
            </p>
            <h2
              id="final-cta-title"
              className="heading-balanced mx-auto mt-3 max-w-3xl text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]"
            >
              {t('finalCta.title')}
            </h2>
            <p className="lead-balanced mx-auto mt-5 max-w-2xl text-pretty text-base font-medium leading-relaxed text-brand-100 sm:text-lg">
              {t('finalCta.subtitle')}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#features"
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'gap-2 bg-white text-brand-700 hover:bg-brand-50',
                )}
              >
                <span className="label-balanced">{t('cta.exploreFeatures')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#pricing"
                className={cn(
                  buttonVariants({ size: 'lg', variant: 'outline' }),
                  'border-white/30 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white',
                )}
              >
                <span className="label-balanced">{t('cta.viewPlans')}</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
