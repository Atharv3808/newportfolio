import { useEffect, useRef, useState, type ReactNode } from 'react'

interface DeferUntilNearProps {
  children: ReactNode
  /** Rendered in place until the real content mounts. Must reserve height. */
  placeholder: ReactNode
  /** How far ahead of the viewport to mount. */
  rootMargin?: string
}

/**
 * Mounts its children only once they approach the viewport.
 *
 * `React.lazy` alone does not help for content that is far down the page: the
 * component is still in the tree, so the chunk is requested during initial
 * load regardless of where it will appear. Gating the mount on an
 * IntersectionObserver keeps the request off the critical path entirely.
 *
 * The placeholder must reserve the same vertical space as the real content, or
 * mounting will shift the page under the reader.
 */
export function DeferUntilNear({
  children,
  placeholder,
  rootMargin = '600px 0px',
}: DeferUntilNearProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (mounted) return
    const element = ref.current
    if (!element) return

    // No IntersectionObserver (or an unusual environment): render immediately
    // rather than leaving the visitor with a permanent placeholder.
    if (typeof IntersectionObserver === 'undefined') {
      setMounted(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setMounted(true)
      },
      { rootMargin },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [mounted, rootMargin])

  return <div ref={ref}>{mounted ? children : placeholder}</div>
}
