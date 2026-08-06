import { cn } from '@/lib/cn'

interface BrandMarkProps {
  /** Outer diameter in pixels. Proportions are fixed relative to it. */
  size?: number
  className?: string
}

/**
 * The brand mark: a hairline ring with the accent dot at its centre.
 *
 * Geometry is fixed to the outer diameter: the dot is always a quarter of it
 * and the ring stays a 1px hairline at every size, which is what keeps the
 * mark feeling drawn rather than scaled.
 *
 * Currently rendered only by the navbar. It stays a component rather than
 * inline markup because it is the brand mark — anything that shows it should
 * show this, not a copy.
 *
 * The `group-hover` rules only fire inside a `.group` ancestor, so the navbar
 * gets its hover behaviour and any other placement simply does not.
 */
export function BrandMark({ size = 32, className }: BrandMarkProps) {
  return (
    <span
      aria-hidden="true"
      className={cn('relative grid shrink-0 place-items-center', className)}
      style={{ width: size, height: size }}
    >
      <span className="absolute inset-0 rounded-full border border-hairline-strong transition-colors duration-300 group-hover:border-accent" />
      <span
        className="rounded-full bg-accent transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-125"
        style={{ width: size / 4, height: size / 4 }}
      />
    </span>
  )
}
