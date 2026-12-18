import { connection } from 'next/server'
import { sql } from 'drizzle-orm'
import { samples, type Device, type Inventory } from './devices'

export async function getInventory(): Promise<Inventory> {
  // Cloudflare supplies the inventory mode at request time, after the Next.js build.
  await connection()
  if (process.env.PHONE_INVENTORY !== 'postgres') return { devices: samples, source: 'sample' }
  try {
    const { getDb } = await import('@/lib/db')
    const { rows } = await getDb().execute<Device>(sql`
      SELECT id, brand, model, storage, ram, condition, battery_health AS "batteryHealth",
             price, status, images, colour, wear, history, included, documents, warranty, inspection
      FROM phone_inventory WHERE published ORDER BY brand, model, id
    `)
    return { source: 'shop', devices: rows.map(row => ({
      ...row, images: row.images.filter(path => /^\/images\/[\w/-]+\.(webp|avif|png|jpe?g)$/i.test(path)),
    })) }
  } catch {
    console.error('Phone inventory unavailable. Check DATABASE_URL and the phone_inventory migration.')
    return { source: 'offline', devices: [] }
  }
}
