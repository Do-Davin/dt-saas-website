import type { TranslationKey } from '@/types/i18n'

/* ------------------------------ Pricing ------------------------------ */

export interface PricingPlan {
  id: 'starter' | 'pro' | 'custom'
  nameKey: TranslationKey
  descKey: TranslationKey
  badgeKey?: TranslationKey
  helperKey?: TranslationKey
  monthly?: number
  annual?: number
  customPriceKey?: TranslationKey
  highlight?: boolean
  ctaKey: TranslationKey
  ctaHref?: string
  features: readonly TranslationKey[]
}

export const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: 'starter',
    nameKey: 'pricing.starter.name',
    descKey: 'pricing.starter.desc',
    monthly: 9,
    annual: 90,
    ctaKey: 'cta.comingSoon',
    features: ['pricing.feature.menu', 'pricing.feature.support'],
  },
  {
    id: 'pro',
    nameKey: 'pricing.pro.name',
    descKey: 'pricing.pro.desc',
    badgeKey: 'pricing.pro.badge',
    helperKey: 'pricing.pro.helper',
    monthly: 19,
    annual: 190,
    highlight: true,
    ctaKey: 'cta.joinEarly',
    ctaHref: '#contact',
    features: [
      'pricing.feature.menu',
      'pricing.feature.dashboard',
      'pricing.feature.orders',
      'pricing.feature.itemMgmt',
      'pricing.feature.support',
    ],
  },
  {
    id: 'custom',
    nameKey: 'pricing.custom.name',
    descKey: 'pricing.custom.desc',
    customPriceKey: 'pricing.custom.price',
    ctaKey: 'pricing.cta.contact',
    ctaHref: '#contact',
    features: [
      'pricing.feature.menuPro',
      'pricing.feature.dashboard',
      'pricing.feature.orders',
      'pricing.feature.pos',
      'pricing.feature.multiBranch',
      'pricing.feature.prioritySupport',
      'pricing.feature.customWorkflow',
    ],
  },
] as const
