import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { cn } from '@/lib/cn'
import { usePrefersReducedMotion } from '@/hooks/useMediaQuery'
import { EASE_OUT_SOFT, viewportOnce } from '@/lib/motion'
import type {
  ArchitectureEdge,
  ArchitectureNode,
  ProjectCapability,
} from '@/types/content'

interface ArchitectureDiagramProps {
  nodes: readonly ArchitectureNode[]
  edges: readonly ArchitectureEdge[]
  className?: string
}

const VIEW_WIDTH = 1000
const VIEW_HEIGHT = 400
/** Keeps the outermost labels inside the viewBox instead of clipping. */
const H_INSET = 90

/**
 * Full pipeline graph — staged left to right, one column per `stage`.
 *
 * Layout is derived from the data rather than stored coordinates, so adding a
 * step reflows the diagram without anyone touching geometry. Drawn in SVG at a
 * fixed viewBox and scaled by CSS, so it stays crisp at any width.
 *
 * Used on case study pages, where it gets the full content width. Project
 * cards use `CapabilityPipeline` instead — at card width the labels here
 * would render at about seven pixels.
 *
 * `aria-hidden`, with `ArchitectureList` carrying the same content as text.
 */
export function ArchitectureDiagram({ nodes, edges, className }: ArchitectureDiagramProps) {
  const prefersReducedMotion = usePrefersReducedMotion()

  const { positioned, paths } = useMemo(() => {
    const stages = [...new Set(nodes.map((node) => node.stage))].sort((a, b) => a - b)
    const usableWidth = VIEW_WIDTH - H_INSET * 2
    const columnWidth = usableWidth / Math.max(stages.length, 1)

    const positioned = nodes.map((node) => {
      const siblings = nodes.filter((other) => other.stage === node.stage)
      const indexInStage = siblings.indexOf(node)
      const stageIndex = stages.indexOf(node.stage)

      // Centre each column's nodes vertically, then spread them evenly.
      const spacing = (VIEW_HEIGHT - 120) / (siblings.length + 1)

      return {
        ...node,
        x: H_INSET + columnWidth * stageIndex + columnWidth / 2,
        y: 60 + spacing * (indexInStage + 1),
      }
    })

    const byId = new Map(positioned.map((node) => [node.id, node]))

    const paths = edges.flatMap((edge) => {
      const from = byId.get(edge.from)
      const to = byId.get(edge.to)
      if (!from || !to) return []

      // Horizontal-tangent cubic: the curve leaves and enters each node flat,
      // which reads as flow rather than as a straight-line schematic.
      const midX = (from.x + to.x) / 2
      return [
        {
          id: `${edge.from}-${edge.to}`,
          d: `M ${from.x} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x} ${to.y}`,
        },
      ]
    })

    return { positioned, paths }
  }, [nodes, edges])

  return (
    <div className={cn('relative w-full', className)}>
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        className="w-full"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="arch-flow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {paths.map((path, index) => (
          <g key={path.id}>
            <path d={path.d} fill="none" stroke="var(--hairline-strong)" strokeWidth={1.5} />
            {!prefersReducedMotion && (
              // A short bright dash travelling the path is the only motion in
              // the diagram — enough to say "data moves here", nothing more.
              <motion.path
                d={path.d}
                fill="none"
                stroke="url(#arch-flow)"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeDasharray="70 930"
                initial={{ strokeDashoffset: 1000 }}
                whileInView={{ strokeDashoffset: -1000 }}
                viewport={viewportOnce}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: 'linear',
                  delay: index * 0.45,
                }}
              />
            )}
          </g>
        ))}

        {positioned.map((node, index) => (
          <motion.g
            key={node.id}
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 0.5, delay: 0.05 * index, ease: EASE_OUT_SOFT }}
            style={{ transformOrigin: `${node.x}px ${node.y}px` }}
          >
            <circle cx={node.x} cy={node.y} r={9} fill="var(--bg)" />
            <circle
              cx={node.x}
              cy={node.y}
              r={9}
              fill="none"
              stroke="var(--accent)"
              strokeWidth={1.5}
              opacity={0.55}
            />
            <circle cx={node.x} cy={node.y} r={3.5} fill="var(--accent)" />
            <text
              x={node.x}
              y={node.y - 22}
              textAnchor="middle"
              className="fill-text"
              style={{ fontSize: 17, fontWeight: 500 }}
            >
              {node.label}
            </text>
            <text
              x={node.x}
              y={node.y + 30}
              textAnchor="middle"
              className="fill-text-tertiary"
              style={{ fontSize: 12.5 }}
            >
              {node.detail}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  )
}

/**
 * Vertical list of what a system does, for the narrow column of a project
 * card and for case study pages that have no architecture data.
 *
 * Built from DOM elements rather than SVG so the labels use the page's real
 * type scale — at card width, text inside a scaled viewBox would be unreadable
 * no matter how large the font size looked in the markup. `detail` is optional
 * because the source material only supplies it for some entries.
 */
export function CapabilityPipeline({
  items,
  className,
}: {
  items: readonly ProjectCapability[]
  className?: string
}) {
  const prefersReducedMotion = usePrefersReducedMotion()

  return (
    // Not `aria-hidden`: unlike the SVG diagram, this list is the only place
    // the card states what the system actually does.
    <ol className={cn('relative w-full', className)}>
      {/* The rail. Sits behind the nodes and spans all but the last row. */}
      <span
        className="absolute top-3 bottom-3 left-[5px] w-px bg-hairline-strong"
        aria-hidden="true"
      />
      {!prefersReducedMotion && (
        <motion.span
          aria-hidden="true"
          className="absolute left-[4px] h-16 w-[3px] rounded-full bg-accent"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent, black, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black, transparent)',
          }}
          initial={{ top: '0%', opacity: 0 }}
          whileInView={{ top: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
          viewport={viewportOnce}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
        />
      )}

      {items.map((item, index) => (
        <motion.li
          key={item.id}
          className="relative flex gap-5 pb-7 last:pb-0"
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.45, delay: index * 0.06, ease: EASE_OUT_SOFT }}
        >
          <span className="relative mt-[7px] size-[11px] shrink-0">
            <span className="absolute inset-0 rounded-full border border-accent/60 bg-bg-subtle" />
            <span className="absolute inset-[3px] rounded-full bg-accent" />
          </span>
          <span className="min-w-0">
            <span className="block text-sm font-medium text-text">{item.label}</span>
            {item.detail && (
              <span className="mt-1 block text-caption text-text-tertiary">{item.detail}</span>
            )}
          </span>
        </motion.li>
      ))}
    </ol>
  )
}

/** Text equivalent of the diagram, for assistive technology and for scanning. */
export function ArchitectureList({
  nodes,
  className,
}: {
  nodes: readonly ArchitectureNode[]
  className?: string
}) {
  return (
    <ol className={cn('grid gap-px overflow-hidden rounded-xl bg-hairline', className)}>
      {nodes.map((node, index) => (
        <li key={node.id} className="flex gap-5 bg-bg p-5">
          <span className="font-mono text-caption tabular-nums text-text-tertiary">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <p className="text-sm font-medium text-text">{node.label}</p>
            <p className="mt-1 text-sm text-text-secondary">{node.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
