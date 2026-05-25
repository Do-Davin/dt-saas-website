import { cn } from '@/lib/utils'
import { SITE } from '@/constants/site'

interface LogoProps {
  className?: string
  showWordmark?: boolean
}

export function Logo({ className, showWordmark = true }: LogoProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-ink',
        className,
      )}
      aria-label={SITE.name}
    >
      <img
        src="/logo.svg"
        alt={showWordmark ? '' : SITE.name}
        height={36}
        loading="eager"
        decoding="async"
        className="h-8 w-auto object-contain sm:h-9"
      />
      {showWordmark ? (
        <span className="text-lg font-bold tracking-tight sm:text-xl">
          {SITE.name}
        </span>
      ) : null}
    </span>
  )
}
