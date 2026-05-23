import { Mail } from 'lucide-react'
import { Logo } from '@/components/shared/Logo'
import { NAV_LINKS, SERVICES, SITE } from '@/constants/site'
import { useLanguage } from '@/hooks/useLanguage'

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="mt-24 border-t border-surface-border bg-surface-muted">
      <div className="container-page py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-muted">
              {t('footer.brandSummary')}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink">
              {t('footer.quickLinks')}
            </h3>
            <ul className="mt-4 space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.hash}>
                  <a
                    href={item.hash}
                    className="text-sm text-ink-muted transition-colors hover:text-brand-600"
                  >
                    {t(item.labelKey)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink">
              {t('footer.services')}
            </h3>
            <ul className="mt-4 space-y-3">
              {SERVICES.map((s) => (
                <li
                  key={s.id}
                  className="text-sm text-ink-muted"
                >
                  {t(s.labelKey)}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink">
              {t('footer.contact')}
            </h3>
            <address className="mt-4 not-italic">
              <a
                href={`mailto:${SITE.contactEmail}`}
                className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-brand-600"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {SITE.contactEmail}
              </a>
            </address>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-surface-border pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-ink-soft">
            &copy; {year} {SITE.name}. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  )
}
