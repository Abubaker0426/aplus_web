'use server'

import { and, eq, gt, sql } from 'drizzle-orm'
import { getDb } from '@/lib/db'
import { contactSubmissions as enquiries } from '@/lib/db/schema'
import { parseEnquiry, type Errors } from '@/lib/enquiries'

type Result = { reference: string } | { error: string; fields?: Errors }
const sources = ['/contact', '/', '/services', '/software-help', '/accessories', '/pre-loved', '/pre-loved-mobiles', '/about']

async function notify(reference: string, enquiry: ReturnType<typeof parseEnquiry>['values']) {
  const { RESEND_API_KEY, ENQUIRY_FROM, ENQUIRY_TO } = process.env
  const recipients = [...new Set(ENQUIRY_TO?.split(',').map(address => address.trim()).filter(Boolean))]
  if (!RESEND_API_KEY || !ENQUIRY_FROM || !recipients.length) {
    console.warn('Email settings incomplete for', reference)
    return
  }
  const { name, topic, method, phone, email, model, callbackTime, message } = enquiry
  // Plain text keeps customer input out of HTML and email headers.
  const details = [
    'Reference: ' + reference,
    'Enquiry: ' + topic,
    'Customer: ' + name,
    'Preferred reply: ' + method,
    phone && 'Phone: ' + phone,
    email && 'Email: ' + email,
    model && 'Device: ' + model,
    callbackTime && 'Preferred call time: ' + callbackTime,
  ].filter(Boolean).join('\n')
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + RESEND_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: ENQUIRY_FROM,
        to: recipients,
        subject: 'A-Plus Mobiles | ' + topic + ' | ' + reference,
        text: details + '\n\nMessage:\n' + message,
      }),
      signal: AbortSignal.timeout(5000),
    })
    if (!response.ok) throw new Error('Notification rejected')
  } catch {
    console.error('Shop notification failed for', reference)
  }
}

export async function submitContact(data: FormData): Promise<Result> {
  const { errors, values } = parseEnquiry(data)
  if (Object.keys(errors).length) return { error: 'Please check the highlighted fields.', fields: errors }
  const requestId = String(data.get('requestId') ?? '')
  if (data.get('companyWebsite') || !/^[a-f0-9]{32}$/.test(requestId)) return { error: 'Please refresh the page and try again.' }
  const source = String(data.get('source') ?? '')
  const unavailable = { error: 'Your enquiry could not be saved. Your details are still here. Please try again or contact the shop directly.' }
  if (!process.env.DATABASE_URL) return unavailable

  try {
    const result = await getDb().transaction(async tx => {
      const byEmail = values.method === 'Email'
      const key = byEmail ? values.email! : values.phone!
      // Serialize requests for the same reply address across server instances.
      await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${key}))`)
      const [existing] = await tx.select({ id: enquiries.id }).from(enquiries).where(eq(enquiries.requestId, requestId))
      if (existing) return { id: existing.id, created: false }
      const recent = await tx.select({ id: enquiries.id }).from(enquiries).where(and(
        eq(byEmail ? enquiries.email : enquiries.phone, key),
        gt(enquiries.createdAt, sql`now() - interval '10 minutes'`),
      )).limit(5)
      if (recent.length >= 5) return null
      const [saved] = await tx.insert(enquiries).values({
        ...values, requestId, source: sources.includes(source) ? source : '/contact',
      }).returning({ id: enquiries.id })
      return { id: saved.id, created: true }
    })
    if (!result) return { error: 'Several requests have already been received. Please wait 10 minutes before trying again.' }
    const reference = 'AP-' + String(result.id).padStart(6, '0')
    if (result.created) await notify(reference, values)
    return { reference }
  } catch {
    console.error('Enquiry save failed. Check the database connection and contact-submissions migration.')
    return unavailable
  }
}
