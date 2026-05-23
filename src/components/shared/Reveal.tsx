import type { ElementType, HTMLAttributes, ReactNode } from 'react'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/lib/utils'

interface RevealProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType
  delay?: number
  children: ReactNode
}

export function Reveal({
  as,
  delay = 0,
  className,
  children,
  style,
  ...rest
}: RevealProps) {
  const Tag = (as ?? 'div') as ElementType
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <Tag
      ref={ref}
      className={cn('reveal', visible && 'is-visible', className)}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
