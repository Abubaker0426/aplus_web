import { sql } from 'drizzle-orm'
import { getDb } from '@/lib/db'
import { authorized } from '@/features/mobile-admin/session'

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  if (!/^[a-f0-9-]{36}\.jpg$/.test(file)) return new Response(null, { status: 404 })
  const admin = await authorized()
  const { rows } = await getDb().execute<{ content: Buffer }>(sql`
    SELECT content FROM phone_photos p JOIN phone_inventory i ON i.id=p.phone_id
    WHERE p.filename=${file} AND (i.published OR ${admin})`)
  if (!rows.length) return new Response(null, { status: 404 })
  return new Response(new Uint8Array(rows[0].content), {
    headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' },
  })
}
