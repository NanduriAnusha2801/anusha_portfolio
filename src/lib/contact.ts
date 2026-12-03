/**
 * The contact form's fields and their rules, shared by the form (to guide the visitor) and the API route (which
 * never trusts the browser and checks everything again).
 */

export type ContactFields = {
  name: string
  email: string
  subject: string
  message: string
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  subject: 150,
  messageMin: 10,
  message: 5000
} as const

// Deliberately simple: something@something.tld, no spaces
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

// Control characters, except tab and line breaks (kept in the message only)
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g

/** Trims the fields, drops control characters, and keeps name, email and subject on one line */
export function cleanContact(input: Partial<Record<keyof ContactFields, unknown>>): ContactFields {
  const text = (value: unknown) => (typeof value === 'string' ? value : '').replace(CONTROL_CHARS, '')
  const line = (value: unknown) => text(value).replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' ').trim()

  return {
    name: line(input.name),
    email: line(input.email),
    subject: line(input.subject),
    message: text(input.message).replace(/\r\n?/g, '\n').trim()
  }
}

/** Every rule a field breaks, as a message for the visitor; empty when the form is valid */
export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {}

  if (!fields.name) errors.name = 'Please enter your name.'
  else if (fields.name.length > CONTACT_LIMITS.name) errors.name = `Please keep your name under ${CONTACT_LIMITS.name} characters.`

  if (!fields.email) errors.email = 'Please enter your email address.'
  else if (fields.email.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(fields.email))
    errors.email = 'Please enter a valid email address, like name@example.com.'

  if (!fields.subject) errors.subject = 'Please enter a subject.'
  else if (fields.subject.length > CONTACT_LIMITS.subject)
    errors.subject = `Please keep the subject under ${CONTACT_LIMITS.subject} characters.`

  if (!fields.message) errors.message = 'Please enter a message.'
  else if (fields.message.length < CONTACT_LIMITS.messageMin)
    errors.message = `Please write at least ${CONTACT_LIMITS.messageMin} characters.`
  else if (fields.message.length > CONTACT_LIMITS.message)
    errors.message = `Please keep the message under ${CONTACT_LIMITS.message} characters.`

  return errors
}

/** The hidden field real visitors never see or fill in; bots that fill every input reveal themselves */
export const HONEYPOT_FIELD = 'website'
