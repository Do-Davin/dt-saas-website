import { Fragment } from 'react'
import { HeroSection } from '@/components/sections/HeroSection'
import { BusinessTypesSection } from '@/components/sections/BusinessTypesSection'
import { ProductShowcaseSection } from '@/components/sections/ProductShowcaseSection'
import { PricingSection } from '@/components/sections/PricingSection'
import { CTASection } from '@/components/sections/CTASection'
import { PRODUCT_SHOWCASE } from '@/data/productShowcase'
import { useLanguage } from '@/hooks/useLanguage'

export function HomePage() {
  const { language } = useLanguage()
  return (
    <Fragment key={language}>
      <HeroSection />
      <BusinessTypesSection />
      {PRODUCT_SHOWCASE.map((entry) => (
        <ProductShowcaseSection key={entry.id} entry={entry} />
      ))}
      <PricingSection />
      <CTASection />
    </Fragment>
  )
}
