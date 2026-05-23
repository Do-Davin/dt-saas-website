import type { TranslationKey } from '@/types/i18n'

export const SITE = {
  name: 'DT SaaS',
  shortDescriptionKey: 'footer.brandSummary' as TranslationKey,
  primaryCtaKey: 'cta.exploreFeatures' as TranslationKey,
  secondaryCtaKey: 'cta.viewPlans' as TranslationKey,
  contactEmail: 'contact@dtsaas.com',
} as const

export interface NavLink {
  hash: string
  labelKey: TranslationKey
}

export const NAV_LINKS: readonly NavLink[] = [
  { hash: '#home', labelKey: 'nav.home' },
  { hash: '#features', labelKey: 'nav.features' },
  { hash: '#pricing', labelKey: 'nav.pricing' },
  { hash: '#contact', labelKey: 'nav.contact' },
] as const

export interface ServiceItem {
  id: string
  labelKey: TranslationKey
}

export const SERVICES: readonly ServiceItem[] = [
  { id: 'digital-menu', labelKey: 'service.digitalMenu' },
  { id: 'pos', labelKey: 'service.pos' },
  { id: 'dashboard', labelKey: 'service.dashboard' },
  { id: 'orders', labelKey: 'service.orders' },
  { id: 'business-management', labelKey: 'service.businessManagement' },
] as const
