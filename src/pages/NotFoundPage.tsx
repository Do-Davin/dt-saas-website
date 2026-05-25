import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button-variants'
import { useLanguage } from '@/hooks/useLanguage'

export function NotFoundPage() {
  const { t } = useLanguage()

  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">
        404
      </p>
      <h1 className="mt-3 text-4xl font-black tracking-tight text-ink sm:text-5xl">
        {t('notFound.title')}
      </h1>
      <p className="mt-4 max-w-lg text-base font-black text-slate-500">
        {t('notFound.description')}
      </p>
      <Link
        to="/"
        className={buttonVariants({ variant: 'primary', size: 'lg' }) + ' mt-8'}
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {t('notFound.backHome')}
      </Link>
    </section>
  )
}
