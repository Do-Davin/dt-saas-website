import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/shared/Logo'
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher'
import { NAV_LINKS, SITE } from '@/constants/site'
import { useLanguage } from '@/hooks/useLanguage'
import { cn } from '@/lib/utils'

export function Header() {
  const { t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = original
    }
  }, [mobileOpen])

  const closeMobile = () => setMobileOpen(false)

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300 ease-out',
        scrolled
          ? 'border-b border-surface-border bg-white/80 shadow-[0_4px_24px_-12px_rgb(15_23_42/0.18)] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 sm:h-20">
        <Link
          to="/"
          aria-label={SITE.name}
          className="flex items-center"
          onClick={closeMobile}
        >
          <Logo />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden flex-1 items-center justify-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.hash}
              href={item.hash}
              className={cn(
                'group relative rounded-md px-3 py-2 text-sm font-medium text-ink-muted transition-colors duration-150 hover:text-ink',
                'after:absolute after:bottom-1 after:left-3 after:right-3 after:h-0.5 after:scale-x-0 after:rounded-full after:bg-brand-600 after:transition-transform after:duration-200 hover:after:scale-x-100',
              )}
            >
              <span className="label-balanced">{t(item.labelKey)}</span>
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher />
        </div>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? t('common.closeMenu') : t('common.menu')}
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-surface-muted lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-6 w-6" aria-hidden="true" />
          ) : (
            <Menu className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className={cn(
          'lg:hidden',
          mobileOpen && 'border-t border-surface-border bg-white shadow-sm',
        )}
      >
        <div className="container-page flex flex-col gap-2 py-6">
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV_LINKS.map((item) => (
              <a
                key={item.hash}
                href={item.hash}
                onClick={closeMobile}
                className="rounded-md px-3 py-3 text-base font-medium text-ink hover:bg-surface-muted"
              >
                <span className="label-balanced">{t(item.labelKey)}</span>
              </a>
            ))}
          </nav>
          <div className="mt-2">
            <LanguageSwitcher className="w-full justify-center" />
          </div>
        </div>
      </div>
    </header>
  )
}
