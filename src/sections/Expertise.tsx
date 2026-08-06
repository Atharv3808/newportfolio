import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { expertiseDomains } from '@/data/skills'
import { cn } from '@/lib/cn'
import { transitions, viewportOnce } from '@/lib/motion'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import type { ExpertiseDomain } from '@/types/content'

const VIEW = { width: 1000, height: 620 }

/**
 * Normalised positions are mapped into an inset band rather than the full
 * viewBox: a node at x = 0 would have its label centred on the left edge and
 * clipped in half.
 */
const PAD_X = 0.14
const PAD_Y = 0.08

const toX = (x: number) => (PAD_X + x * (1 - PAD_X * 2)) * VIEW.width
const toY = (y: number) => (PAD_Y + y * (1 - PAD_Y * 2)) * VIEW.height

interface Edge {
  id: string
  from: ExpertiseDomain
  to: ExpertiseDomain
  d: string
}

export function Expertise() {
  const [activeId, setActiveId] = useState<string>('genai')
  const prefersReducedMotion = usePrefersReducedMotion()

  const nodes = useMemo(
    () =>
      expertiseDomains.map((domain) => ({
        ...domain,
        cx: toX(domain.x),
        cy: toY(domain.y),
      })),
    [],
  )

  // Deduplicated: the data declares links in both directions for legibility,
  // but each connection should only be drawn once.
  const edges = useMemo<Edge[]>(() => {
    const seen = new Set<string>()
    const byId = new Map(expertiseDomains.map((domain) => [domain.id, domain]))
    const result: Edge[] = []

    for (const domain of expertiseDomains) {
      for (const targetId of domain.links) {
        const key = [domain.id, targetId].sort().join('|')
        if (seen.has(key)) continue
        seen.add(key)

        const to = byId.get(targetId)
        if (!to) continue

        const x1 = toX(domain.x)
        const y1 = toY(domain.y)
        const x2 = toX(to.x)
        const y2 = toY(to.y)

        // Bow each edge away from the straight line by a fraction of its own
        // length, so overlapping connections stay distinguishable.
        const midX = (x1 + x2) / 2
        const midY = (y1 + y2) / 2
        const dx = x2 - x1
        const dy = y2 - y1
        const length = Math.hypot(dx, dy) || 1
        const bow = length * 0.11
        const cx = midX - (dy / length) * bow
        const cy = midY + (dx / length) * bow

        result.push({
          id: key,
          from: domain,
          to,
          d: `M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}`,
        })
      }
    }

    return result
  }, [])

  const active = expertiseDomains.find((domain) => domain.id === activeId)

  return (
    <Section
      id="expertise"
      eyebrow="Capabilities"
      title="Building intelligent systems."
      description="These are not separate specialisms. Every product I have shipped draws on several of them at once — which is why they are drawn connected."
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl border border-hairline bg-bg-subtle">
              <svg
                viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
                className="w-full"
                role="presentation"
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <linearGradient id="expertise-pulse" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
                    <stop offset="50%" stopColor="var(--accent)" stopOpacity="1" />
                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {edges.map((edge, index) => {
                  const connected = edge.from.id === activeId || edge.to.id === activeId
                  return (
                    <g key={edge.id}>
                      <motion.path
                        d={edge.d}
                        fill="none"
                        stroke="var(--hairline-strong)"
                        strokeWidth={connected ? 1.6 : 1}
                        initial={{ pathLength: 0, opacity: 0 }}
                        whileInView={{ pathLength: 1, opacity: connected ? 1 : 0.5 }}
                        viewport={viewportOnce}
                        transition={{
                          pathLength: { duration: 1.2, delay: 0.04 * index },
                          opacity: { duration: 0.3 },
                        }}
                      />
                      {connected && !prefersReducedMotion && (
                        <motion.path
                          d={edge.d}
                          fill="none"
                          stroke="url(#expertise-pulse)"
                          strokeWidth={2.4}
                          strokeLinecap="round"
                          strokeDasharray="60 940"
                          initial={{ strokeDashoffset: 1000 }}
                          animate={{ strokeDashoffset: -1000 }}
                          transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
                        />
                      )}
                    </g>
                  )
                })}

                {nodes.map((node, index) => {
                  const isActive = node.id === activeId
                  const isNeighbour = active?.links.includes(node.id) ?? false

                  return (
                    <motion.g
                      key={node.id}
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={viewportOnce}
                      transition={{ ...transitions.slow, delay: 0.05 * index }}
                      style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
                    >
                      {isActive && !prefersReducedMotion && (
                        <motion.circle
                          cx={node.cx}
                          cy={node.cy}
                          r={16}
                          fill="none"
                          stroke="var(--accent)"
                          strokeWidth={1.5}
                          initial={{ scale: 0.8, opacity: 0.7 }}
                          animate={{ scale: 2.1, opacity: 0 }}
                          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
                          style={{ transformOrigin: `${node.cx}px ${node.cy}px` }}
                        />
                      )}
                      <circle
                        cx={node.cx}
                        cy={node.cy}
                        r={isActive ? 13 : 8}
                        fill={isActive || isNeighbour ? 'var(--accent)' : 'var(--bg)'}
                        stroke="var(--accent)"
                        strokeWidth={1.6}
                        opacity={isActive ? 1 : isNeighbour ? 0.8 : 0.55}
                        className="transition-all duration-300"
                      />
                      <text
                        x={node.cx}
                        y={node.cy - 26}
                        textAnchor="middle"
                        className={cn(
                          'transition-colors duration-300',
                          isActive ? 'fill-text' : 'fill-text-tertiary',
                        )}
                        style={{ fontSize: 21, fontWeight: isActive ? 600 : 400 }}
                      >
                        {node.label}
                      </text>
                    </motion.g>
                  )
                })}
              </svg>
            </div>
          </Reveal>
        </div>

        {/* The real content. The graph above is a picture of this list; the
            list is what is read, focused, and crawled. */}
        <div className="lg:col-span-4">
          <Reveal delay={0.1}>
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {expertiseDomains.map((domain) => {
                const isActive = domain.id === activeId
                return (
                  <li key={domain.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(domain.id)}
                      onMouseEnter={() => setActiveId(domain.id)}
                      onFocus={() => setActiveId(domain.id)}
                      aria-pressed={isActive}
                      aria-describedby="expertise-detail"
                      className={cn(
                        'w-full rounded-full px-4 py-2.5 text-left text-sm transition-colors duration-200',
                        isActive
                          ? 'bg-accent-soft text-text'
                          : 'text-text-secondary hover:bg-bg-subtle hover:text-text',
                      )}
                    >
                      {domain.label}
                    </button>
                  </li>
                )
              })}
            </ul>

            <div
              id="expertise-detail"
              aria-live="polite"
              className="mt-8 min-h-32 rounded-xl border border-hairline bg-bg-elevated p-6"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeId}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={transitions.fast}
                >
                  <h3 className="text-sm font-medium text-text">{active?.label}</h3>
                  <p className="mt-3 text-sm text-text-secondary">{active?.description}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
