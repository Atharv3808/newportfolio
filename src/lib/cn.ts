type ClassValue = string | number | bigint | boolean | null | undefined | ClassValue[]

/**
 * Joins conditional class names. Deliberately not `clsx` + `tailwind-merge`:
 * the design system uses semantic tokens rather than ad-hoc overrides, so
 * conflict resolution is never needed and two dependencies are avoided.
 */
export function cn(...values: ClassValue[]): string {
  const out: string[] = []

  for (const value of values) {
    if (!value) continue
    if (Array.isArray(value)) {
      const nested = cn(...value)
      if (nested) out.push(nested)
    } else {
      out.push(String(value))
    }
  }

  return out.join(' ')
}
