import type { ComponentType, SVGProps } from 'react'
import {
  Briefcase,
  Car,
  Coffee,
  Croissant,
  Globe,
  Soup,
  Store,
  UtensilsCrossed,
  Wrench,
} from 'lucide-react'
import type { TranslationKey } from '@/types/i18n'

type Icon = ComponentType<SVGProps<SVGSVGElement>>

export interface BusinessType {
  id: string
  icon: Icon
  nameKey: TranslationKey
  descKey: TranslationKey
}

export const BUSINESS_TYPES: readonly BusinessType[] = [
  {
    id: 'coffee',
    icon: Coffee,
    nameKey: 'businessTypes.coffee.name',
    descKey: 'businessTypes.coffee.desc',
  },
  {
    id: 'restaurants',
    icon: UtensilsCrossed,
    nameKey: 'businessTypes.restaurants.name',
    descKey: 'businessTypes.restaurants.desc',
  },
  {
    id: 'bakeries',
    icon: Croissant,
    nameKey: 'businessTypes.bakeries.name',
    descKey: 'businessTypes.bakeries.desc',
  },
  {
    id: 'buffets',
    icon: Soup,
    nameKey: 'businessTypes.buffets.name',
    descKey: 'businessTypes.buffets.desc',
  },
  {
    id: 'retail',
    icon: Store,
    nameKey: 'businessTypes.retail.name',
    descKey: 'businessTypes.retail.desc',
  },
  {
    id: 'online',
    icon: Globe,
    nameKey: 'businessTypes.online.name',
    descKey: 'businessTypes.online.desc',
  },
  {
    id: 'car-wash',
    icon: Car,
    nameKey: 'businessTypes.carWash.name',
    descKey: 'businessTypes.carWash.desc',
  },
  {
    id: 'garages',
    icon: Wrench,
    nameKey: 'businessTypes.garages.name',
    descKey: 'businessTypes.garages.desc',
  },
  {
    id: 'services',
    icon: Briefcase,
    nameKey: 'businessTypes.services.name',
    descKey: 'businessTypes.services.desc',
  },
] as const
