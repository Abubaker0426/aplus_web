'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useRef, useState } from 'react'

export type GalleryPhoto = { src: string; caption: string }

export function ImageGallery({ photos, label }: { photos: GalleryPhoto[]; label: string }) {
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const start = useRef<number | null>(null)
  const photo = photos[index]
  if (!photo) return null

  function move(step: number) {
    setIndex(current => (current + step + photos.length) % photos.length)
  }

  return (
    <>
      <div data-stagger className={photos.length === 3
        ? 'mt-7 grid gap-3 md:grid-cols-[4fr_5fr]'
        : 'mt-7 grid auto-rows-[175px] grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4'}>
        {photos.map(({ src, caption }, i) => (
          <button key={src} type="button" aria-label={'Enlarge ' + caption} onClick={() => {
            setIndex(i)
            dialog.current?.showModal()
          }} className={'relative cursor-pointer overflow-hidden rounded-2xl bg-slate-100 ' +
            (photos.length === 3
              ? (i === 0 ? 'w-full aspect-[4/5] md:row-span-2 md:aspect-auto' : 'aspect-video w-full')
              : photos.length === 1 ? 'col-span-full row-span-2' : i === 0 && photos.length >= 3 ? 'col-span-2 row-span-2' : photos.length === 2 || i === 3 ? 'md:col-span-2' : '')}>
            <Image src={src} alt={caption} fill sizes="(max-width: 768px) 90vw, 45vw" className={i === 0 ? 'object-cover object-top' : 'object-cover'} />
            <Expand aria-hidden className="absolute right-3 bottom-3 size-10 rounded-full bg-slate-950/70 p-2.5 text-white" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label={label}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-slate-950 p-4 text-white backdrop:bg-slate-950"
        onKeyDown={event => {
          if (event.key === 'ArrowRight') move(1)
          if (event.key === 'ArrowLeft') move(-1)
        }}>
        <div className="flex h-full flex-col gap-4">
          <button type="button" aria-label="Close gallery" onClick={() => dialog.current?.close()} className="ml-auto grid size-12 shrink-0 cursor-pointer place-items-center"><X aria-hidden /></button>
          <div className="relative min-h-0 flex-1 touch-pan-y touch-pinch-zoom"
            onTouchStart={event => { start.current = event.touches.length === 1 ? event.touches[0].clientX : null }}
            onTouchCancel={() => { start.current = null }}
            onTouchEnd={event => {
              if (start.current === null) return
              const delta = event.changedTouches[0].clientX - start.current
              start.current = null
              if (Math.abs(delta) > 45) move(delta < 0 ? 1 : -1)
            }}>
            <Image src={photo.src} alt={photo.caption} fill sizes="100vw" className="object-contain" />
          </div>
          <div className="flex items-center justify-center gap-4 pb-4">
            {photos.length > 1 && <button type="button" aria-label="Previous image" className="grid size-12 shrink-0 cursor-pointer place-items-center" onClick={() => move(-1)}><ChevronLeft aria-hidden /></button>}
            <p aria-live="polite" className="text-center">{photo.caption}</p>
            {photos.length > 1 && <button type="button" aria-label="Next image" className="grid size-12 shrink-0 cursor-pointer place-items-center" onClick={() => move(1)}><ChevronRight aria-hidden /></button>}
          </div>
        </div>
      </dialog>
    </>
  )
}
