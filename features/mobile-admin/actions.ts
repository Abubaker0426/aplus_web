'use server'

import { maxPhotos, maxPhotoBytes } from './photo-limits'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { sql } from 'drizzle-orm'
import { getDb } from '@/lib/db'
import { grades } from '@/features/pre-loved/devices'
import { authorized, cookieName, lifetime, matches, sign } from './session'

const path = '/admin/mobiles'

export async function login(data: FormData) {
  const secret = process.env.MOBILE_ADMIN_PASSWORD
  if (!secret || secret.length < 20 || !matches(String(data.get('password')), secret)) {
    await new Promise(resolve => setTimeout(resolve, 800))
    redirect(path + '?error=login')
  }
  const expiry = String(Date.now() + lifetime * 1000)
  ;(await cookies()).set(cookieName, expiry + '.' + sign(expiry), {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: lifetime,
  })
  redirect(path)
}

export async function logout() {
  ;(await cookies()).delete(cookieName)
  redirect(path)
}

export async function savePhone(data: FormData): Promise<string> {
  if (!await authorized()) return 'Session expired. Sign in again.'
  const read = (key: string) => String(data.get(key) ?? '').trim()
  const id = read('id') || 'phone-' + crypto.randomUUID()
  const brand = read('brand'), model = read('model'), grade = read('condition')
  const storage = Number(read('storage')), ram = Number(read('ram')), price = Number(read('price'))
  const battery = read('battery') ? Number(read('battery')) : null
  const status = read('status'), published = read('published') === 'on'
  const extras = ['colour','wear','history','included','documents','warranty','inspection'].map(key => read(key) || null)
  if (!/^phone-[a-z0-9-]+$/.test(id) || !brand || !model || !Object.hasOwn(grades, grade)
    || !['Available','Sold'].includes(status) || [brand,model,...extras].some(v => v && v.length > 300)
    || [storage,ram,price].some(n => !Number.isInteger(n) || n < 1 || n > 10000000)
    || (battery !== null && (!Number.isInteger(battery) || battery < 0 || battery > 100))) return 'Check the phone details.'
  const files = data.getAll('photo')
  if (files.length > maxPhotos) return 'Choose up to six photos.'
  const photos: { filename: string; bytes: Buffer }[] = []
  for (const file of files) {
    if (!(file instanceof File) || file.size > maxPhotoBytes) return 'Photo too large.'
    const bytes = Buffer.from(await file.arrayBuffer())
    if (bytes.length < 3 || bytes.readUIntBE(0, 3) !== 0xffd8ff) return 'Invalid photo.'
    photos.push({ filename: crypto.randomUUID() + '.jpg', bytes })
  }
  const [colour,wear,history,included,documents,warranty,inspection] = extras
  try {
    const saved = await getDb().transaction(async tx => {
      let existing: string[] = []
      if (read('id')) {
        const result = await tx.execute<{ images: string[] }>(sql`SELECT images FROM phone_inventory WHERE id=${id} FOR UPDATE`)
        if (!result.rows.length) throw new Error('Missing listing')
        if (!read('clear')) existing = result.rows[0].images
        if (photos.length && existing.length + photos.length > maxPhotos) return false
      } else {
        await tx.execute(sql`INSERT INTO phone_inventory(id,brand,model,storage,ram,condition,status,price)
          VALUES(${id},${brand},${model},${storage},${ram},${grade},${status},${price})`)
      }
      await tx.execute(sql`UPDATE phone_inventory SET brand=${brand}, model=${model}, storage=${storage}, ram=${ram},
        condition=${grade}, status=${status}, price=${price}, published=${published}, battery_health=${battery},
        colour=${colour}, wear=${wear}, history=${history}, included=${included}, documents=${documents},
        warranty=${warranty}, inspection=${inspection} WHERE id=${id}`)
      if (photos.length || read('clear')) {
        if (read('clear')) await tx.execute(sql`DELETE FROM phone_photos WHERE phone_id=${id}`)
        for (const photo of photos) {
          await tx.execute(sql`INSERT INTO phone_photos(filename,phone_id,content)
            VALUES(${photo.filename},${id},decode(${photo.bytes.toString('base64')},'base64'))`)
        }
        const paths = existing.concat(photos.map(p => '/images/phones/' + p.filename))
        await tx.execute(sql`UPDATE phone_inventory SET images=ARRAY(SELECT jsonb_array_elements_text(${JSON.stringify(paths)}::jsonb)) WHERE id=${id}`)
      }
      return true
    })
    return saved ? '' : 'Maximum six photos. Refresh to see current photos.'
  } catch {
    return 'Could not save this phone. Check the database connection and try again.'
  }
}
