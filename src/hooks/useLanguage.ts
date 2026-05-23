import { useCallback, useEffect, useSyncExternalStore } from 'react'
import {
  DEFAULT_LANGUAGE,
  LANGUAGES,
  LANGUAGE_STORAGE_KEY,
  type LanguageCode,
} from '@/i18n/languages'
import { TRANSLATIONS } from '@/i18n/translations'
import type { TranslationKey } from '@/types/i18n'

const VALID_CODES = LANGUAGES.map((l) => l.code) as readonly LanguageCode[]

function isLanguageCode(value: string | null): value is LanguageCode {
  return !!value && (VALID_CODES as readonly string[]).includes(value)
}

function readLanguage(): LanguageCode {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE
  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
  return isLanguageCode(stored) ? stored : DEFAULT_LANGUAGE
}

const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  const handleStorage = (event: StorageEvent) => {
    if (event.key === LANGUAGE_STORAGE_KEY) listener()
  }
  window.addEventListener('storage', handleStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', handleStorage)
  }
}

function getSnapshot(): LanguageCode {
  return readLanguage()
}

function getServerSnapshot(): LanguageCode {
  return DEFAULT_LANGUAGE
}

export interface UseLanguageReturn {
  language: LanguageCode
  setLanguage: (next: LanguageCode) => void
  toggleLanguage: () => void
  t: (key: TranslationKey) => string
}

export function useLanguage(): UseLanguageReturn {
  const language = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  useEffect(() => {
    const htmlLang =
      LANGUAGES.find((l) => l.code === language)?.htmlLang ?? language
    document.documentElement.lang = htmlLang
  }, [language])

  const setLanguage = useCallback((next: LanguageCode) => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next)
    listeners.forEach((l) => l())
  }, [])

  const toggleLanguage = useCallback(() => {
    const current = readLanguage()
    const next: LanguageCode = current === 'en' ? 'km' : 'en'
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next)
    listeners.forEach((l) => l())
  }, [])

  const t = useCallback(
    (key: TranslationKey) => TRANSLATIONS[language][key] ?? key,
    [language],
  )

  return { language, setLanguage, toggleLanguage, t }
}
