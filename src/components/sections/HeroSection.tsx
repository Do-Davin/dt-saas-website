import heroImageSrc from '@/assets/images/hero-dt-saas.png'
import { useLanguage } from '@/hooks/useLanguage'

const HERO_IMAGE_WIDTH = 1448
const HERO_IMAGE_HEIGHT = 1086

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section id="home" className="relative">
      <div className="container-page relative grid grid-cols-1 items-start gap-8 pb-20 pt-6 sm:gap-10 sm:pb-24 sm:pt-10 lg:grid-cols-12 lg:gap-14 lg:pb-28 lg:pt-12">
        {/* Copy */}
        <div className="lg:col-span-6">
          <h1
            className="animate-fade-up heading-balanced max-w-2xl text-balance text-4xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]"
            style={{ animationDelay: '0ms' }}
          >
            {t('hero.headline')}
          </h1>

          <p
            className="animate-fade-up lead-balanced mt-7 max-w-xl text-pretty text-lg font-medium leading-relaxed text-ink-muted sm:text-[1.35rem] sm:leading-[1.6]"
            style={{ animationDelay: '120ms' }}
          >
            {t('hero.subtitle')}
          </p>
        </div>

        {/* Visual */}
        <div className="lg:col-span-6">
          <HeroImage />
        </div>
      </div>
    </section>
  )
}

function HeroImage() {
  return (
    <div
      className="animate-fade-up group relative mx-auto w-full max-w-lg lg:max-w-xl"
      style={{ animationDelay: '220ms' }}
    >
      <div className="hero-lift overflow-hidden rounded-4xl border border-brand-100 bg-white p-2 shadow-[0_24px_60px_-24px_rgb(15_23_42/0.22),0_8px_24px_-12px_rgb(15_23_42/0.12)] sm:p-3">
        <img
          src={heroImageSrc}
          alt=""
          width={HERO_IMAGE_WIDTH}
          height={HERO_IMAGE_HEIGHT}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          draggable={false}
          className="block h-auto w-full rounded-3xl"
        />
      </div>
    </div>
  )
}
