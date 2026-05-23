import heroImageSrc from '@/assets/images/hero-dt-saas.png'
import type { TranslationKey } from '@/types/i18n'

/**
 * Visual kind used when no real image is available.
 * Renders a clean CSS placeholder inside ProductShowcaseSection.
 */
export type ShowcasePlaceholderKind = 'analytics' | 'items' | 'catalog'

export interface ShowcaseEntry {
  id: 'analytics' | 'items' | 'catalog'
  anchor?: string
  eyebrowKey: TranslationKey
  titleKey: TranslationKey
  descKey: TranslationKey
  bulletKeys: readonly TranslationKey[]
  /** Real image src. If omitted, a CSS placeholder is rendered. */
  image?: string
  /** Image alt — pass an empty string for decorative-only visuals. */
  imageAlt?: string
  /** Used when `image` is omitted. */
  placeholderKind: ShowcasePlaceholderKind
  /** When true: image on left, text on right (desktop only). */
  reverse?: boolean
}

export const PRODUCT_SHOWCASE: readonly ShowcaseEntry[] = [
  {
    id: 'analytics',
    anchor: 'features',
    eyebrowKey: 'showcase.analytics.eyebrow',
    titleKey: 'showcase.analytics.title',
    descKey: 'showcase.analytics.desc',
    bulletKeys: [
      'showcase.analytics.b1',
      'showcase.analytics.b2',
      'showcase.analytics.b3',
      'showcase.analytics.b4',
    ],
    placeholderKind: 'analytics',
    reverse: false,
  },
  {
    id: 'items',
    eyebrowKey: 'showcase.items.eyebrow',
    titleKey: 'showcase.items.title',
    descKey: 'showcase.items.desc',
    bulletKeys: [
      'showcase.items.b1',
      'showcase.items.b2',
      'showcase.items.b3',
      'showcase.items.b4',
    ],
    placeholderKind: 'items',
    reverse: true,
  },
  {
    id: 'catalog',
    eyebrowKey: 'showcase.catalog.eyebrow',
    titleKey: 'showcase.catalog.title',
    descKey: 'showcase.catalog.desc',
    bulletKeys: [
      'showcase.catalog.b1',
      'showcase.catalog.b2',
      'showcase.catalog.b3',
      'showcase.catalog.b4',
    ],
    image: heroImageSrc,
    imageAlt: '',
    placeholderKind: 'catalog',
    reverse: false,
  },
] as const
