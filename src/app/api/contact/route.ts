import { Resend } from 'resend'
import { cleanContact, HONEYPOT_FIELD, validateContact, type ContactFields } from '@/lib/contact'
import { createRateLimiter } from '@/lib/rate-limit'

/**
 * POST /api/contact: the contact form's backend. Checks the submission again on the server, rejects spam (a
 * honeypot field and a per-IP rate limit), then sends it to Anusha's inbox through Resend with the visitor as
 * Reply-To. It answers success only once Resend has accepted the email.
 *
 * Configuration (server-side environment variables, never sent to the browser):
 *   RESEND_API_KEY      required, from resend.com/api-keys
 *   CONTACT_FROM_EMAIL  required, a sender on a domain verified in Resend, e.g. "Portfolio <contact@your-domain.com>"
 *   CONTACT_TO_EMAIL    optional, the inbox to deliver to (defaults to Anusha's address)
 */

const DEFAULT_TO = 'srianushananduri2801@gmail.com'

// Five messages per visitor in ten minutes is plenty for a person and stops a script
const rateLimit = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 })

const json = (body: Record<string, unknown>, status: number, headers?: HeadersInit) =>
  Response.json(body, { status, headers })

export async function POST(request: Request) {
  // 1. Spam: rate limit by client address
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown'
  const limited = rateLimit(ip)
  if (!limited.allowed) {
    return json(
      { error: 'Too many messages in a short time. Please try again in a few minutes.' },
      429,
      { 'Retry-After': String(limited.retryAfterSeconds) }
    )
  }

  // 2. Parse (a real message is a few kilobytes at most)
  let body: Record<string, unknown>
  try {
    const raw = await request.text()
    if (raw.length > 20_000) return json({ error: 'That message is too long to send.' }, 413)
    const parsed: unknown = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object')
    body = parsed as Record<string, unknown>
  } catch {
    return json({ error: 'The message could not be read. Please try again.' }, 400)
  }

  // 3. Spam: the honeypot is hidden from people, so anything in it came from a bot. Nothing is sent.
  if (typeof body[HONEYPOT_FIELD] === 'string' && body[HONEYPOT_FIELD].trim() !== '') {
    return json({ error: 'Your message could not be sent.' }, 400)
  }

  // 4. Validate and sanitise, independently of the browser
  const fields = cleanContact(body)
  const errors = validateContact(fields)
  if (Object.keys(errors).length > 0) {
    return json({ error: 'Please check the highlighted fields.', fields: errors }, 422)
  }

  // 5. Configuration
  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM_EMAIL
  const to = process.env.CONTACT_TO_EMAIL || DEFAULT_TO
  if (!apiKey || !from) {
    console.error('[contact] RESEND_API_KEY and CONTACT_FROM_EMAIL must be set to send contact emails.')
    return json({ error: 'The contact form is not available right now. Please email me directly instead.' }, 503)
  }

  // 6. Send
  try {
    const resend = new Resend(apiKey)
    const sentAt = new Date()
    const { data, error } = await resend.emails.send({
      from,
      to,
      replyTo: fields.email,
      subject: `Portfolio Contact – ${fields.subject}`,
      text: emailText(fields, sentAt),
      html: emailHtml(fields, sentAt)
    })

    if (error || !data?.id) {
      console.error('[contact] Resend rejected the email:', error)
      return json({ error: 'Your message could not be sent. Please try again, or email me directly.' }, 502)
    }

    return json({ ok: true, id: data.id }, 200)
  } catch (error) {
    console.error('[contact] Sending failed:', error)
    return json({ error: 'Your message could not be sent. Please try again, or email me directly.' }, 502)
  }
}

/** When the message arrived, in Hyderabad time and UTC */
function formatSentAt(date: Date) {
  const ist = date.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'long',
    timeStyle: 'short'
  })
  return `${ist} IST (${date.toISOString()})`
}

function emailText(fields: ContactFields, sentAt: Date) {
  return [
    'New message from your portfolio contact form',
    '',
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Subject: ${fields.subject}`,
    `Sent: ${formatSentAt(sentAt)}`,
    '',
    'Message:',
    fields.message,
    '',
    '—',
    'Reply to this email to answer the sender directly.'
  ].join('\n')
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

function emailHtml(fields: ContactFields, sentAt: Date) {
  const row = (label: string, value: string) =>
    `<tr><td style="padding:6px 16px 6px 0;color:#6e6762;font-size:13px;vertical-align:top;white-space:nowrap">${label}</td><td style="padding:6px 0;color:#1f1a17;font-size:14px">${value}</td></tr>`

  return `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f5efe6;font-family:Arial,Helvetica,sans-serif">
  <div style="max-width:600px;margin:0 auto;background:#fdfcfa;border:1px solid #e6ddd0;border-radius:12px;padding:28px">
    <p style="margin:0 0 4px;color:#e8755a;font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase">Portfolio contact</p>
    <h1 style="margin:0 0 20px;color:#1f1a17;font-size:20px;font-weight:600">${escapeHtml(fields.subject)}</h1>
    <table role="presentation" style="border-collapse:collapse;margin-bottom:20px">
      ${row('Name', escapeHtml(fields.name))}
      ${row('Email', `<a href="mailto:${escapeHtml(fields.email)}" style="color:#e8755a">${escapeHtml(fields.email)}</a>`)}
      ${row('Subject', escapeHtml(fields.subject))}
      ${row('Sent', escapeHtml(formatSentAt(sentAt)))}
    </table>
    <div style="border-top:1px solid #e6ddd0;padding-top:16px;color:#1f1a17;font-size:15px;line-height:1.6;white-space:pre-wrap">${escapeHtml(fields.message)}</div>
    <p style="margin:24px 0 0;color:#6e6762;font-size:12px">Reply to this email to answer ${escapeHtml(fields.name)} directly.</p>
  </div>
</body></html>`
}
