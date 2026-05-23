export const LANGUAGES = [
  { code: 'en', label: 'EN', name: 'English', htmlLang: 'en' },
  { code: 'km', label: 'KH', name: 'ខ្មែរ', htmlLang: 'km' },
] as const

export type LanguageCode = (typeof LANGUAGES)[number]['code']

export const DEFAULT_LANGUAGE: LanguageCode = 'en'
export const LANGUAGE_STORAGE_KEY = 'dt-saas:lang'
