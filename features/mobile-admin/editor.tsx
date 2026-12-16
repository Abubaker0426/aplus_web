'use client'

import { maxPhotos, maxPhotoBytes } from './photo-limits'
import { useState, type FormEvent } from 'react'
import type { Device } from '@/features/pre-loved/devices'
import { grades } from '@/features/pre-loved/devices'
import { Button, ButtonLink } from '@/components/ui/button'
import { savePhone } from './actions'

async function compress(file: File) {
  const image = await createImageBitmap(file)
  try {
    const canvas = document.createElement('canvas')
    const scale = Math.min(1, 1200 / Math.max(image.width, image.height))
    for (const factor of [1, .8, .6, .4]) {
      canvas.width = Math.round(image.width * scale * factor)
      canvas.height = Math.round(image.height * scale * factor)
      const ctx = canvas.getContext('2d')!
      ctx.fillStyle = 'white'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', .8))
      if (blob && blob.size <= maxPhotoBytes) return blob
    }
    throw new Error()
  } finally { image.close() }
}

export function Editor({ phone }: { phone?: Device & { published: boolean } }) {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const files = (data.getAll('uploads') as File[]).filter(f => f.size)
    data.delete('uploads')
    const kept = data.has('clear') ? 0 : phone?.images.length ?? 0
    if (files.length + kept > maxPhotos) return setError('Maximum six photos including existing photos.')
    setBusy(true)
    setError('')
    try {
      for (const file of files) data.append('photo', await compress(file), 'phone.jpg')
      const message = await savePhone(data)
      if (!message) return location.assign('/admin/mobiles?saved=1')
      setError(message)
    } catch { setError('Save failed. Check your connection and try JPEG or PNG photos.') }
    setBusy(false)
  }
  return (
    <form onSubmit={submit} className="rounded-panel border border-border bg-white p-5 md:p-8">
      <input type="hidden" name="id" value={phone?.id ?? ''} />
      <fieldset disabled={busy} className="grid min-w-0 gap-5 text-sm font-semibold sm:grid-cols-2">
        {(['brand','model','price','storage','ram','battery','colour','warranty'] as const).map((key,i) => (
          <label key={key}>{['Brand','Model','Price (INR)','Storage (GB)','RAM (GB)','Battery health (%)','Colour','Warranty'][i]}
            <input name={key} required={i<5} type={i>=2 && i<=5?'number':'text'} min={i===5?0:1} max={i===5?100:10000000}
              maxLength={300} className="form-control mt-2" defaultValue={phone?.[key==='battery'?'batteryHealth':key] ?? ''}/>
          </label>
        ))}
        <label>Condition<select required name="condition" className="form-control mt-2" defaultValue={phone?.condition ?? ''}>
          <option value="" disabled>Choose grade</option>{Object.keys(grades).map(g=><option key={g}>{g}</option>)}
        </select></label>
        <label>Status<select name="status" className="form-control mt-2" defaultValue={phone?.status}>
          <option>Available</option><option>Sold</option>
        </select></label>
        <details className="sm:col-span-2"><summary className="py-2 text-primary-dark">More details (optional)</summary>
          {(['wear','history','included','documents','inspection'] as const).map((key,i)=>
            <label key={key} className="mt-3 block">{['Visible wear','Repair history','Included accessories','Documents available','Inspection results'][i]}
              <input name={key} maxLength={300} className="form-control mt-1" defaultValue={phone?.[key] ?? ''}/>
            </label>)}
        </details>
        <div className="min-w-0 sm:col-span-2">
          <label>Photos (up to {maxPhotos})
            <input type="file" multiple name="uploads" accept="image/jpeg,image/png,image/webp" className="form-control mt-2 file:mr-3 file:text-primary-dark"/>
          </label>
          <p className="mt-2 font-normal text-body">First photo is the cover. Keep serial numbers, IMEIs and personal details out of listings.</p>
          {!!phone?.images.length && <>
            <div className="my-3 flex flex-wrap gap-2">{phone.images.map(src=><img key={src} alt="Current phone" src={src} className="size-16 rounded-lg object-contain"/>)}</div>
            <p>New photos are added after the existing ones.</p>
            <label className="mt-2 block"><input name="clear" type="checkbox"/> Remove existing photos before saving</label>
          </>}
        </div>
        <label className="flex items-center gap-3 rounded-control bg-tint p-4 sm:col-span-2">
          <input type="checkbox" name="published" className="size-5" defaultChecked={phone?.published}/> Show on website
        </label>
        {error && <p role="alert" className="text-red-700 sm:col-span-2">{error}</p>}
        <Button type="submit">{busy?'Saving...':'Save phone'}</Button>
        <ButtonLink variant="outline" href="/admin/mobiles">Cancel</ButtonLink>
      </fieldset>
    </form>
  )
}
