import type { TranslationKey } from '@/types/i18n'

/* ------------------------------ Pricing ------------------------------ */

export interface PricingPlan {
  id: 'starter' | 'growth' | 'pro'
  nameKey: TranslationKey
  descKey: TranslationKey
  monthly: number
  annual: number
  highlight?: boolean
  features: readonly TranslationKey[]
}

export const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: 'starter',
    nameKey: 'pricing.starter.name',
    descKey: 'pricing.starter.desc',
    monthly: 9,
    annual: 90,
    features: ['pricing.feature.menu', 'pricing.feature.support'],
  },
  {
    id: 'growth',
    nameKey: 'pricing.growth.name',
    descKey: 'pricing.growth.desc',
    monthly: 19,
    annual: 190,
    highlight: true,
    features: [
      'pricing.feature.menu',
      'pricing.feature.dashboard',
      'pricing.feature.orders',
      'pricing.feature.support',
    ],
  },
  {
    id: 'pro',
    nameKey: 'pricing.pro.name',
    descKey: 'pricing.pro.desc',
    monthly: 39,
    annual: 390,
    features: [
      'pricing.feature.menuPro',
      'pricing.feature.dashboard',
      'pricing.feature.orders',
      'pricing.feature.pos',
      'pricing.feature.multiBranch',
      'pricing.feature.prioritySupport',
    ],
  },
] as const
