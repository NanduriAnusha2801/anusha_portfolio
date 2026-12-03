'use client'

import { useId, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle } from 'lucide-react'
import {
  cleanContact,
  CONTACT_LIMITS,
  HONEYPOT_FIELD,
  validateContact,
  type ContactErrors,
  type ContactFields
} from '@/lib/contact'

/**
 * The contact form: name, email, subject and message, posted to /api/contact. It checks the fields first (the
 * server checks them again), sends once at a time, and reports success only when the server confirms the email was
 * accepted for delivery; otherwise it shows the server's error. Layout and field styling after scrollxui's
 * "Contact with Globe" form card.
 */

type Status = { state: 'idle' | 'sending' } | { state: 'sent'; email: string } | { state: 'error'; message: string }

const FIELDS: {
  name: keyof ContactFields
  label: string
  placeholder: string
  type?: string
  autoComplete?: string
  max: number
}[] = [
  { name: 'name', label: 'Name', placeholder: 'Your name', autoComplete: 'name', max: CONTACT_LIMITS.name },
  {
    name: 'email',
    label: 'Email Address',
    placeholder: 'you@example.com',
    type: 'email',
    autoComplete: 'email',
    max: CONTACT_LIMITS.email
  },
  { name: 'subject', label: 'Subject', placeholder: 'What is it about?', max: CONTACT_LIMITS.subject },
  { name: 'message', label: 'Message', placeholder: 'Write your message here', max: CONTACT_LIMITS.message }
]

const fieldClass =
  'bg-ea-paper text-ea-ink placeholder:text-ea-muted/70 border-ea-ink/12 focus:border-ea-accent focus:ring-ea-accent/15 aria-invalid:border-ea-accent w-full rounded-xl border px-4 text-[14px] transition-[border-color,box-shadow] duration-200 outline-none focus:ring-4'

export default function ContactForm() {
  const formId = useId()
  const sending = useRef(false)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>({ state: 'idle' })

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    // One request at a time, however often the button is pressed
    if (sending.current) return

    const form = event.currentTarget
    const data = new FormData(form)
    const fields = cleanContact(Object.fromEntries(data))
    const found = validateContact(fields)
    setErrors(found)

    const firstInvalid = FIELDS.find(field => found[field.name])
    if (firstInvalid) {
      setStatus({ state: 'idle' })
      // Take the visitor to the first field that needs attention
      form.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus()
      return
    }

    sending.current = true
    setStatus({ state: 'sending' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, [HONEYPOT_FIELD]: data.get(HONEYPOT_FIELD) ?? '' })
      })
      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean
        error?: string
        fields?: ContactErrors
      }

      if (response.ok && result.ok) {
        setStatus({ state: 'sent', email: fields.email })
        setErrors({})
        form.reset()
      } else {
        if (result.fields) setErrors(result.fields)
        setStatus({
          state: 'error',
          message: result.error ?? 'Your message could not be sent. Please try again, or email me directly.'
        })
      }
    } catch {
      setStatus({
        state: 'error',
        message: 'Your message could not be sent. Please check your connection and try again.'
      })
    } finally {
      sending.current = false
    }
  }

  // Clear a field's error as soon as it is edited
  const onInput = (name: keyof ContactFields) => {
    if (errors[name]) setErrors(current => ({ ...current, [name]: undefined }))
    if (status.state === 'sent' || status.state === 'error') setStatus({ state: 'idle' })
  }

  const isSending = status.state === 'sending'

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby={`${formId}-status`} className='flex flex-col gap-5'>
      <div className='grid gap-5 sm:grid-cols-2'>
        {FIELDS.slice(0, 2).map(field => (
          <Field key={field.name} formId={formId} field={field} error={errors[field.name]} onInput={onInput} />
        ))}
      </div>
      {FIELDS.slice(2).map(field => (
        <Field key={field.name} formId={formId} field={field} error={errors[field.name]} onInput={onInput} />
      ))}

      {/* Spam trap: invisible and unreachable for people, so only bots fill it in */}
      <div aria-hidden className='absolute -left-[9999px] h-px w-px overflow-hidden'>
        <label htmlFor={`${formId}-${HONEYPOT_FIELD}`}>Leave this field empty</label>
        <input id={`${formId}-${HONEYPOT_FIELD}`} name={HONEYPOT_FIELD} type='text' tabIndex={-1} autoComplete='off' />
      </div>

      {/* The button, then the confirmation or error on its own row underneath */}
      <div className='flex flex-col items-start gap-3'>
        <button
          type='submit'
          disabled={isSending}
          aria-disabled={isSending}
          className='group bg-ea-accent text-ea-on-accent focus-visible:outline-ea-accent inline-flex h-12 w-fit items-center gap-3 rounded-full ps-6 pe-1.5 text-[14px] font-semibold transition-[background-color,opacity] duration-200 outline-offset-4 hover:bg-[#df6a4f] focus-visible:outline-2 disabled:cursor-wait disabled:opacity-80'
        >
          {isSending ? 'Sending…' : 'Send Message'}
          <span className='bg-ea-page text-ea-accent grid size-9 place-items-center rounded-full'>
            {isSending ? (
              <LoaderCircle aria-hidden className='size-4 animate-spin motion-reduce:animate-none' />
            ) : (
              <ArrowRight
                aria-hidden
                className='size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none'
              />
            )}
          </span>
        </button>

        <p id={`${formId}-status`} role='status' aria-live='polite' className='min-h-5 text-[13px] leading-snug'>
          {status.state === 'sent' && (
            <span className='text-ea-ink inline-flex items-start gap-2'>
              <CircleCheck aria-hidden className='text-ea-accent mt-px size-4 shrink-0' />
              Thank you, your message has been sent. I&apos;ll reply to {status.email}.
            </span>
          )}
          {status.state === 'error' && (
            <span className='text-ea-ink inline-flex items-start gap-2'>
              <CircleAlert aria-hidden className='text-ea-accent mt-px size-4 shrink-0' />
              {status.message}
            </span>
          )}
        </p>
      </div>
    </form>
  )
}

function Field({
  formId,
  field,
  error,
  onInput
}: {
  formId: string
  field: (typeof FIELDS)[number]
  error?: string
  onInput: (name: keyof ContactFields) => void
}) {
  const id = `${formId}-${field.name}`
  const errorId = `${id}-error`
  const shared = {
    id,
    name: field.name,
    placeholder: field.placeholder,
    maxLength: field.max,
    required: true,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    onInput: () => onInput(field.name)
  }

  return (
    <div className='flex flex-col gap-2'>
      <label htmlFor={id} className='text-ea-muted text-[11px] font-semibold tracking-[0.2em] uppercase'>
        {field.label}
        <span aria-hidden className='text-ea-accent'>
          {' '}
          *
        </span>
      </label>
      {field.name === 'message' ? (
        <textarea {...shared} rows={5} className={`${fieldClass} resize-y py-3 leading-relaxed`} />
      ) : (
        <input {...shared} type={field.type ?? 'text'} autoComplete={field.autoComplete} className={`${fieldClass} h-11`} />
      )}
      {error && (
        <p id={errorId} className='text-ea-ink flex items-start gap-1.5 text-[12px] font-medium'>
          <CircleAlert aria-hidden className='text-ea-accent mt-px size-3.5 shrink-0' />
          {error}
        </p>
      )}
    </div>
  )
}
