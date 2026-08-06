import { cn } from '@/lib/cn'

interface BrandMarkProps {
  /** Outer diameter in pixels. Proportions are fixed relative to it. */
  size?: number
  className?: string
}

/**
 * The brand mark: a hairline ring with the accent dot at its centre.
 *
 * Extracted verbatim from the navbar so the navbar and the loader render the
 * same element rather than two copies that can drift apart. Geometry is
 * unchanged — the dot is a quarter of the outer diameter and the ring stays a
 * 1px hairline at every size, which is what keeps it feeling drawn rather
 * than scaled.
 *
 * The `group-hover` rules only fire inside a `.group` ancestor, so the navbar
 * keeps its hover behaviour and the loader — which has no such ancestor —
 * simply does not.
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
