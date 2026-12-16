import { shop } from './shop-config'

export const topics = [
  'Phone repair', 'Accessories', 'Pre-loved phone', 'Sell or exchange a phone',
  'Setup and software help', 'Product availability', 'Warranty and after-sales',
  'Request a callback', 'General enquiry', 'Directions',
] as const
export type Topic = (typeof topics)[number]
export const methods = ['Call', ...(shop.whatsapp ? ['WhatsApp'] : []), 'Email']
export const times = ['Any time during shop hours', 'Morning', 'Afternoon', 'Evening']
export type Errors = Partial<Record<'name' | 'phone' | 'email' | 'message' | 'topic' | 'method' | 'model' | 'callbackTime', string>>

export function parseEnquiry(data: FormData) {
  const get = (field: string) => String(data.get(field) ?? '').trim()
  const topic = get('topic')
  const callback = topic === 'Request a callback'
  const method = callback ? 'Call' : get('method')
  const name = get('name')
  const phone = get('phone').replace(/[\s().-]/g, '')
  const email = get('email').toLowerCase()
  const message = callback ? 'Please call me back.' : get('message')
  const model = callback ? '' : get('model')
  const callbackTime = method === 'Call' ? get('callbackTime') || times[0] : ''
  const errors: Errors = {}
  if (name.length < 2 || name.length > 120) errors.name = 'Enter your name (at least two characters).'
  if (!topics.some(value => value === topic)) errors.topic = 'Choose an enquiry type.'
  if (!methods.includes(method)) errors.method = 'Choose how we should reply.'
  if ((method !== 'Email' || phone) && !/^\+?\d{7,15}$/.test(phone)) errors.phone = 'Enter a phone number with 7 to 15 digits.'
  if ((method === 'Email' || email) && (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254)) errors.email = 'Enter a valid email address.'
  if (model.length > 100) errors.model = 'Use at most 100 characters.'
  if (callbackTime && !times.includes(callbackTime)) errors.callbackTime = 'Choose a callback time.'
  if (message.length < 3 || message.length > 2000) errors.message = 'Enter a message of 3 to 2,000 characters.'
  return { errors, values: { name, topic, method, phone: phone || null, email: email || null, model: model || null, message, callbackTime: callbackTime || null } }
}
