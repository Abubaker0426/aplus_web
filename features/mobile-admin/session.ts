import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

export const cookieName = 'aplus-inventory'
export const lifetime = 8 * 3600

export function matches(a: string, b: string) {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  return left.length === right.length && timingSafeEqual(left, right)
}

export function sign(expiry: string) {
  return createHmac('sha256', process.env.MOBILE_ADMIN_PASSWORD!).update('inventory:' + expiry).digest('hex')
}

export async function authorized() {
  if ((process.env.MOBILE_ADMIN_PASSWORD?.length ?? 0) < 20) return false
  const value = (await cookies()).get(cookieName)?.value ?? ''
  const [expiry, signature] = value.split('.')
  return Boolean(signature && Number(expiry) > Date.now() && matches(signature, sign(expiry)))
}
