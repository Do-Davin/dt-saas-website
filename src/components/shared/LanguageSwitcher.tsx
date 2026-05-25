import { useState, useRef, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'
import { LANGUAGES, type LanguageCode } from '@/i18n/languages'
import { useLanguage } from '@/hooks/useLanguage'
import { cn } from '@/lib/utils'

const FLAG: Record<string, string> = {
  en: '/usa-flag.svg',
  km: '/kh-flag.svg',
}

interface LanguageSwitcherProps {
  className?: string
}

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const current = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0]

  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <div ref={ref} className={cn('relative flex', className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('common.language')}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-white/80 px-3 py-1.5 text-sm font-semibold text-ink shadow-sm backdrop-blur-sm transition-all duration-200 hover:bg-surface-muted"
      >
        <img
          src={FLAG[current.code]}
          alt=""
          className="h-4 w-5 shrink-0 rounded-[2px] object-cover"
        />
        <span className="label-balanced">{current.label}</span>
        <ChevronDown
          className={cn(
            'h-3.5 w-3.5 text-ink-muted transition-transform duration-200',
            open && 'rotate-180',
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t('common.language')}
          className="absolute right-0 top-full z-50 mt-1.5 min-w-[9rem] overflow-hidden rounded-xl border border-surface-border bg-white shadow-lg"
        >
          {LANGUAGES.map((lng) => {
            const active = lng.code === language
            return (
              <li key={lng.code} role="option" aria-selected={active}>
                <button
                  type="button"
                  onClick={() => {
                    setLanguage(lng.code as LanguageCode)
                    setOpen(false)
                  }}
                  className={cn(
                    'flex w-full items-center gap-2.5 px-3 py-2.5 text-sm font-semibold transition-colors duration-150',
                    active
                      ? 'bg-brand-50 text-brand-600'
                      : 'text-ink-muted hover:bg-surface-muted hover:text-ink',
                  )}
                >
                  <img
                    src={FLAG[lng.code]}
                    alt=""
                    className="h-4 w-5 shrink-0 rounded-[2px] object-cover"
                  />
                  <span className="label-balanced">{lng.name}</span>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
