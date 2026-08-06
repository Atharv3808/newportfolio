import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Loader2 } from 'lucide-react'
import { useId, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { site } from '@/data/site'
import { cn } from '@/lib/cn'
import { transitions } from '@/lib/motion'
import { useSound } from '@/context/SoundProvider'

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name.')
    .max(80, 'That is longer than this field allows.'),
  email: z.email('That does not look like an email address.').max(160),
  message: z
    .string()
    .trim()
    .min(20, 'A little more detail helps — 20 characters minimum.')
    .max(2_000, 'Please keep it under 2,000 characters.'),
  // Honeypot: a field no human sees, so anything in it came from a bot.
  website: z.string().max(0).optional(),
})

type ContactValues = z.infer<typeof contactSchema>

type Status = 'idle' | 'submitting' | 'sent'

/** Height the skeleton reserves, so mounting this does not shift the page. */
export const CONTACT_FORM_MIN_HEIGHT = 'min-h-[34rem]'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const { play } = useSound()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    // Validate on blur rather than on every keystroke: telling someone their
    // email is invalid while they are still typing it is just noise.
    mode: 'onBlur',
  })

  const onSubmit = (values: ContactValues) => {
    if (values.website) return // honeypot tripped

    setStatus('submitting')

    // No backend is wired up yet. Handing off to the visitor's mail client is
    // the honest fallback — it never silently drops a message, which a faked
    // success state would. Replace with a POST once an endpoint exists.
    const subject = encodeURIComponent(`Portfolio enquiry from ${values.name}`)
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name}\n${values.email}`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`

    setStatus('sent')
    play('success')
    reset()
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-labelledby="contact-heading"
      className={cn(
        'rounded-2xl border border-hairline bg-bg-elevated p-8 shadow-soft-sm md:p-10',
        CONTACT_FORM_MIN_HEIGHT,
      )}
    >
      <div className="grid gap-8 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message} autoComplete="name" {...register('name')} />
        <Field
          label="Email"
          type="email"
          error={errors.email?.message}
          autoComplete="email"
          {...register('email')}
        />
      </div>

      <div className="mt-8">
        <Field
          label="What are you building?"
          multiline
          error={errors.message?.message}
          {...register('message')}
        />
      </div>

      {/* Honeypot. Hidden from sight and from assistive tech, and out of the
          tab order — only an automated submission will fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-6">
        <Button type="submit" size="lg" disabled={isSubmitting || status === 'submitting'}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={status}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={transitions.fast}
              className="inline-flex items-center gap-2"
            >
              {status === 'submitting' && (
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              )}
              {status === 'sent' && <Check size={16} aria-hidden="true" />}
              {status === 'sent' ? 'Opening your mail client' : 'Send message'}
            </motion.span>
          </AnimatePresence>
        </Button>

        <p aria-live="polite" className="text-caption text-text-tertiary">
          {status === 'sent'
            ? 'Your message is ready to send from your mail app.'
            : 'Or write to me directly — whichever you prefer.'}
        </p>
      </div>
    </form>
  )
}

interface FieldProps extends React.ComponentPropsWithRef<'input'> {
  label: string
  error?: string | undefined
  multiline?: boolean
}

/**
 * Text input with a persistent label above the control.
 *
 * Not a floating label: those hide the field's purpose the moment someone
 * starts typing, which is exactly when a form is easiest to get wrong.
 */
function Field({ label, error, multiline = false, ref, ...props }: FieldProps) {
  const generatedId = useId()
  const id = props.id ?? generatedId
  const errorId = `${id}-error`

  const controlClasses = cn(
    'w-full rounded-lg border bg-bg px-4 py-3.5 text-base text-text',
    'placeholder:text-text-tertiary transition-[border-color,box-shadow] duration-200',
    'focus:outline-none focus-visible:border-accent',
    error ? 'border-red-500/70' : 'border-hairline hover:border-hairline-strong',
  )

  return (
    <div>
      <label htmlFor={id} className="block text-eyebrow uppercase text-text-tertiary">
        {label}
      </label>
      <div className="mt-3">
        {multiline ? (
          <textarea
            {...(props as unknown as React.ComponentPropsWithRef<'textarea'>)}
            id={id}
            ref={ref as unknown as React.Ref<HTMLTextAreaElement>}
            rows={6}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error ? errorId : undefined}
            className={cn(controlClasses, 'resize-y')}
          />
        ) : (
          <input
            {...props}
            id={id}
            ref={ref}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error ? errorId : undefined}
            className={controlClasses}
          />
        )}
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            id={errorId}
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={transitions.fast}
            className="overflow-hidden pt-2 text-caption text-red-500"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
