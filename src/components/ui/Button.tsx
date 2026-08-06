import { motion } from 'framer-motion'
import type { ComponentPropsWithoutRef, MouseEvent, ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/cn'
import { transitions } from '@/lib/motion'
import { useMagnetic } from '@/hooks/useMagnetic'
import { useSound } from '@/context/SoundProvider'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-accent text-accent-contrast shadow-soft-sm hover:shadow-soft-glow',
  secondary:
    'bg-bg-elevated text-text border border-hairline shadow-soft-sm hover:border-hairline-strong hover:shadow-soft-md',
  ghost: 'text-text-secondary hover:text-text hover:bg-accent-soft',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  // 44px minimum height at every size — the touch-target floor.
  sm: 'h-11 px-5 text-sm gap-2',
  md: 'h-12 px-6 text-sm gap-2',
  lg: 'h-14 px-8 text-base gap-3',
}

const BASE_CLASSES =
  'relative inline-flex w-full items-center justify-center rounded-full font-medium ' +
  'whitespace-nowrap transition-[color,background-color,border-color,box-shadow] ' +
  'duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] select-none ' +
  'disabled:pointer-events-none disabled:opacity-50'

interface CommonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
  /** Disables the magnetic pull — use inside dense layouts. */
  staticPosition?: boolean
}

type NativeButtonProps = Omit<ComponentPropsWithoutRef<'button'>, keyof CommonProps>
type NativeAnchorProps = Omit<ComponentPropsWithoutRef<'a'>, keyof CommonProps>
type RouterLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, keyof CommonProps>

export type ButtonProps =
  | (CommonProps & NativeButtonProps & { as?: 'button' })
  | (CommonProps & NativeAnchorProps & { as: 'a'; href: string })
  | (CommonProps & RouterLinkProps & { as: 'link'; to: string })

/**
 * The single interactive control in the system.
 *
 * Sits inside a magnetic wrapper that leans toward the pointer, and plays the
 * UI tick on activation. The handler is bound to `click` rather than
 * `pointerdown`, so keyboard Enter/Space activation gets the same feedback.
 */
export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    className,
    children,
    staticPosition = false,
  } = props

  const { play } = useSound()
  const magnetic = useMagnetic<HTMLDivElement>(staticPosition ? 0 : 0.22)

  const classes = cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className)

  const inner = (
    <motion.span
      className="relative z-10 inline-flex items-center justify-center gap-[inherit]"
      // A fractional press scale reads as physical depression without the
      // element visibly shrinking.
      whileTap={{ scale: 0.985 }}
      transition={transitions.fast}
    >
      {children}
    </motion.span>
  )

  const withSound =
    <E,>(handler?: (event: MouseEvent<E>) => void) =>
    (event: MouseEvent<E>) => {
      play('click')
      handler?.(event)
    }

  let control: ReactNode

  if (props.as === 'a') {
    const { variant: _v, size: _s, staticPosition: _p, as: _a,
      className: _c, children: _ch, ...anchorProps } = props
    control = (
      <a {...anchorProps} className={classes} onClick={withSound(props.onClick)}>
        {inner}
      </a>
    )
  } else if (props.as === 'link') {
    const { variant: _v, size: _s, staticPosition: _p, as: _a,
      className: _c, children: _ch, ...linkProps } = props
    control = (
      <Link {...linkProps} className={classes} onClick={withSound(props.onClick)}>
        {inner}
      </Link>
    )
  } else {
    const { variant: _v, size: _s, staticPosition: _p, as: _a,
      className: _c, children: _ch, ...buttonProps } = props
    control = (
      <button
        {...buttonProps}
        type={props.type ?? 'button'}
        className={classes}
        onClick={withSound(props.onClick)}
      >
        {inner}
      </button>
    )
  }

  return (
    <motion.div
      ref={magnetic.ref}
      className="inline-flex max-w-full"
      style={{ x: magnetic.x, y: magnetic.y }}
      onPointerMove={magnetic.onPointerMove}
      onPointerLeave={magnetic.onPointerLeave}
    >
      {control}
    </motion.div>
  )
}
