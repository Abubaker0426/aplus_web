import { redirect } from 'next/navigation'
import { sql } from 'drizzle-orm'
import { Plus, Smartphone } from 'lucide-react'
import { getDb } from '@/lib/db'
import { authorized } from '@/features/mobile-admin/session'
import { login, logout } from '@/features/mobile-admin/actions'
import { Editor } from '@/features/mobile-admin/editor'
import { priceLabel, type Device } from '@/features/pre-loved/devices'
import { Button, ButtonLink } from '@/components/ui/button'

export const metadata = { title: 'Phone inventory', robots: { index: false, follow: false } }
const path = '/admin/mobiles'
type Listing = Device & { published: boolean }

export default async function Mobiles({ searchParams }: { searchParams: Promise<Record<string,string>> }) {
  const query = await searchParams
  if (!await authorized()) return (
    <main className="bg-surface px-4 section-space">
      <form action={login} className="mx-auto grid max-w-md gap-5 rounded-panel border border-border bg-white p-7">
        <p className="eyebrow text-primary-dark">A-Plus Mobiles</p>
        <h1 className="text-3xl font-bold">Inventory sign-in</h1>
        <label>Shop password<input type="password" name="password" autoComplete="current-password" required className="form-control mt-2"/></label>
        {query.error && <p role="alert" className="text-red-700">Sign-in failed. Check your password.</p>}
        <Button type="submit">Sign in</Button>
      </form>
    </main>
  )
  const { rows } = await getDb().execute<Listing>(sql`
    SELECT id,brand,model,price,storage,ram,condition,battery_health AS "batteryHealth",
      status,published,images,colour,wear,history,included,documents,warranty,inspection
    FROM phone_inventory ORDER BY published DESC,brand,model,id`)
  const current = rows.find(p=>p.id===query.edit)
  if (query.edit && !current) redirect(path)
  const editing = current || query.add
  return (
    <main className="bg-surface px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between gap-3">
          <p className="eyebrow text-primary-dark">Shop inventory</p>
          <form action={logout}><Button variant="outline" size="sm" type="submit">Sign out</Button></form>
        </div>
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <h1 className="section-title">{current?'Edit phone':editing?'Add phone':'Pre-loved mobiles'}</h1>
          {!editing && <ButtonLink href={path+'?add=1'}><Plus size={18}/>Add phone</ButtonLink>}
        </div>
        {editing ? <Editor phone={current}/> : <>
          {query.saved && <p role="status" className="mb-4 rounded-control bg-emerald-50 p-4 text-green-900">Phone saved.</p>}
          <p className="mb-5 text-body">{rows.filter(p=>p.published).length} published · {rows.filter(p=>!p.published).length} hidden</p>
          {!rows.length && <p className="rounded-panel border border-dashed border-slate-300 bg-white p-10 text-center">Add your first phone. You can keep it hidden until the photos and price are ready.</p>}
          {rows.map(phone=><article key={phone.id} className="mb-3 flex items-center gap-3 rounded-card border border-border bg-white p-4">
            {phone.images[0]?<img src={phone.images[0]} alt="" className="size-16 rounded-lg object-contain"/>:<Smartphone className="size-12 shrink-0 text-slate-400"/>}
            <div className="min-w-0 flex-1 wrap-anywhere">
              <h2 className="text-lg font-bold">{phone.brand} {phone.model}</h2>
              <p>{priceLabel(phone.price)} · {phone.storage} GB</p>
              <p className="text-sm text-body">{phone.published?'Published':'Hidden'} · {phone.status}</p>
            </div>
            <ButtonLink size="sm" variant="secondary" href={path+'?edit='+phone.id}>Edit</ButtonLink>
          </article>)}
        </>}
      </div>
    </main>
  )
}
