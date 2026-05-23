import { Check, LayoutDashboard, QrCode, Tags } from 'lucide-react'
import { Reveal } from '@/components/shared/Reveal'
import type { ShowcaseEntry } from '@/data/productShowcase'
import { useLanguage } from '@/hooks/useLanguage'
import { cn } from '@/lib/utils'

interface ProductShowcaseSectionProps {
  entry: ShowcaseEntry
}

export function ProductShowcaseSection({ entry }: ProductShowcaseSectionProps) {
  const { t } = useLanguage()

  return (
    <section
      id={entry.anchor}
      aria-labelledby={`showcase-${entry.id}-title`}
      className="bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="container-page">
        <div
          className={cn(
            'grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14',
            entry.reverse && 'lg:[&>*:first-child]:order-2',
          )}
        >
          {/* Copy */}
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
              <span className="label-balanced">{t(entry.eyebrowKey)}</span>
            </p>
            <h2
              id={`showcase-${entry.id}-title`}
              className="heading-balanced mt-3 text-balance text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
            >
              {t(entry.titleKey)}
            </h2>
            <p className="lead-balanced mt-5 max-w-xl text-pretty text-base font-medium leading-relaxed text-ink-muted sm:text-lg">
              {t(entry.descKey)}
            </p>
            <ul className="mt-7 space-y-3.5">
              {entry.bulletKeys.map((key) => (
                <li key={key} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="lead-balanced text-[15px] leading-relaxed text-ink sm:text-base">
                    {t(key)}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Visual */}
          <Reveal delay={100} className="lg:col-span-6">
            <ShowcaseVisual entry={entry} />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------- */
/* Visual: real image when provided, else a clean CSS placeholder.      */
/* -------------------------------------------------------------------- */

function ShowcaseVisual({ entry }: { entry: ShowcaseEntry }) {
  if (entry.image) {
    return (
      <div className="group relative mx-auto w-full max-w-lg lg:max-w-xl">
        <div className="hero-lift overflow-hidden rounded-4xl border border-brand-100 bg-white p-2 shadow-[0_24px_60px_-24px_rgb(15_23_42/0.22),0_8px_24px_-12px_rgb(15_23_42/0.12)] sm:p-3">
          <img
            src={entry.image}
            alt={entry.imageAlt ?? ''}
            loading="lazy"
            decoding="async"
            draggable={false}
            className="block h-auto w-full rounded-3xl object-cover"
          />
        </div>
      </div>
    )
  }

  return <ShowcasePlaceholder entry={entry} />
}

function ShowcasePlaceholder({ entry }: { entry: ShowcaseEntry }) {
  const { t } = useLanguage()

  return (
    <div className="group relative mx-auto w-full max-w-lg lg:max-w-xl">
      <div className="hero-lift overflow-hidden rounded-4xl border border-brand-100 bg-white p-5 shadow-[0_24px_60px_-24px_rgb(15_23_42/0.22),0_8px_24px_-12px_rgb(15_23_42/0.12)] sm:p-7">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-soft">
            <PlaceholderIcon kind={entry.placeholderKind} />
            <span className="label-balanced">{t(entry.eyebrowKey)}</span>
          </span>
          <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-700">
            <span className="label-balanced">
              {t('showcase.placeholder.preview')}
            </span>
          </span>
        </div>

        <div className="mt-6">
          {entry.placeholderKind === 'analytics' ? (
            <AnalyticsPlaceholder />
          ) : entry.placeholderKind === 'items' ? (
            <ItemsPlaceholder />
          ) : (
            <CatalogPlaceholder />
          )}
        </div>
      </div>
    </div>
  )
}

function PlaceholderIcon({ kind }: { kind: ShowcaseEntry['placeholderKind'] }) {
  const Icon =
    kind === 'analytics'
      ? LayoutDashboard
      : kind === 'items'
        ? Tags
        : QrCode
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-brand-50 text-brand-700">
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
    </span>
  )
}

/* ---- Analytics placeholder: stat row + bar chart ---- */
function AnalyticsPlaceholder() {
  return (
    <div aria-hidden="true">
      <div className="grid grid-cols-3 gap-3">
        {['Revenue', 'Orders', 'Customers'].map((label, i) => (
          <div
            key={label}
            className="rounded-xl bg-brand-50/60 p-3 ring-1 ring-brand-100"
          >
            <div className="h-2 w-10 rounded-full bg-brand-200" />
            <div className="mt-3 h-5 w-16 rounded-md bg-brand-300/70" />
            <div
              className="mt-2 h-1.5 rounded-full bg-emerald-400/70"
              style={{ width: `${[60, 45, 80][i]}%` }}
            />
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl bg-surface-muted p-4 ring-1 ring-surface-border">
        <div className="flex items-end gap-2">
          {[42, 64, 38, 78, 56, 92, 70].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-md bg-gradient-to-t from-brand-500/70 to-brand-400/60"
              style={{ height: `${h * 0.55 + 14}px` }}
            />
          ))}
        </div>
        <div className="mt-3 flex justify-between">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <span
              key={i}
              className="w-4 text-center text-[10px] font-medium text-ink-soft"
            >
              {d}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---- Items placeholder: catalog list rows ---- */
function ItemsPlaceholder() {
  return (
    <div aria-hidden="true" className="space-y-2.5">
      {[
        { tint: 'bg-brand-100', tag: 'bg-emerald-400/80', tagW: 'w-10' },
        { tint: 'bg-brand-200/80', tag: 'bg-brand-400/70', tagW: 'w-14' },
        { tint: 'bg-accent-500/30', tag: 'bg-amber-400/80', tagW: 'w-12' },
        { tint: 'bg-brand-300/60', tag: 'bg-emerald-400/80', tagW: 'w-10' },
      ].map((row, i) => (
        <div
          key={i}
          className="flex items-center gap-3 rounded-xl bg-surface-muted p-3 ring-1 ring-surface-border"
        >
          <div className={cn('h-11 w-11 shrink-0 rounded-lg', row.tint)} />
          <div className="flex-1">
            <div className="h-2.5 w-3/5 rounded-full bg-ink/15" />
            <div className="mt-2 h-2 w-2/5 rounded-full bg-ink/10" />
          </div>
          <div className={cn('h-2 shrink-0 rounded-full', row.tag, row.tagW)} />
        </div>
      ))}
    </div>
  )
}

/* ---- Catalog placeholder: phone + QR card ---- */
function CatalogPlaceholder() {
  return (
    <div aria-hidden="true" className="flex items-center gap-5">
      <div className="relative h-56 w-32 shrink-0 rounded-2xl border-4 border-ink/85 bg-white p-2 shadow-inner">
        <div className="h-full w-full overflow-hidden rounded-lg bg-brand-50">
          <div className="h-6 bg-brand-600/85" />
          <div className="space-y-1.5 p-2">
            <div className="h-2 w-3/4 rounded-full bg-ink/15" />
            <div className="h-2 w-1/2 rounded-full bg-ink/10" />
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <div className="h-8 rounded-md bg-brand-200/80" />
              <div className="h-8 rounded-md bg-accent-500/30" />
              <div className="h-8 rounded-md bg-brand-300/70" />
              <div className="h-8 rounded-md bg-brand-100" />
            </div>
          </div>
        </div>
      </div>
      <div className="flex-1">
        <div className="aspect-square rounded-xl bg-ink/90 p-3">
          <div
            className="h-full w-full rounded-md"
            style={{
              background:
                'repeating-conic-gradient(#fff 0 25%, transparent 0 50%) 50% / 22% 22%',
            }}
          />
        </div>
        <p className="mt-3 text-center text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
          Scan to view
        </p>
      </div>
    </div>
  )
}
