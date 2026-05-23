import { cn } from '@/lib/utils'
import logoSrc from '@/assets/logo/dt-logo.png'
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
        src={logoSrc}
        alt=""
        width={36}
        height={36}
        loading="eager"
        decoding="async"
        className="h-9 w-9 rounded-md object-contain"
      />
      {showWordmark ? (
        <span className="text-lg font-bold tracking-tight sm:text-xl">
          {SITE.name}
        </span>
      ) : null}
    </span>
  )
}
