import { Languages } from 'lucide-react'
import { LANGUAGES, type LanguageCode } from '@/i18n/languages'
import { useLanguage } from '@/hooks/useLanguage'
import { cn } from '@/lib/utils'

interface LanguageSwitcherProps {
  className?: string
}

export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage()

  return (
    <div
      role="group"
      aria-label={t('common.language')}
      className={cn(
        'inline-flex items-center rounded-full border border-surface-border bg-white p-0.5 text-sm font-semibold',
        className,
      )}
    >
      <Languages
        className="ml-2 mr-1 h-4 w-4 text-ink-muted"
        aria-hidden="true"
      />
      {LANGUAGES.map((lng) => {
        const active = lng.code === language
        return (
          <button
            key={lng.code}
            type="button"
            onClick={() => setLanguage(lng.code as LanguageCode)}
            aria-pressed={active}
            className={cn(
              'rounded-full px-3 py-1 transition-colors duration-150',
              active
                ? 'bg-brand-600 text-white'
                : 'text-ink-muted hover:text-ink',
            )}
          >
            {lng.label}
          </button>
        )
      })}
    </div>
  )
}
