'use client'

import { Button } from '@/components/ui/button'
import { Dialog } from '@/components/ui/dialog'
import { useEffect, useRef } from 'react'
import { PhoneCall, X } from 'lucide-react'
import { ContactForm } from './contact-form'

export function CallbackForm() {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    function openFromLink() {
      if (location.hash === '#callback' && !ref.current?.open) ref.current?.showModal()
    }
    openFromLink()
    window.addEventListener('hashchange', openFromLink)
    return () => window.removeEventListener('hashchange', openFromLink)
  }, [])

  return (
    <>
      <Button data-motion-item type="button" id="callback" aria-haspopup="dialog" onClick={() => ref.current?.showModal()}
        className="flex min-h-20 cursor-pointer scroll-mt-28 items-center gap-3 rounded-2xl border border-blue-200 bg-tint p-4 text-left font-bold text-blue-900">
        <PhoneCall aria-hidden className="size-11 shrink-0 rounded-control bg-primary-dark p-2.5 text-white" /> Request a call
      </Button>
      <Dialog ref={ref} aria-label="Request a call" onClose={() => {
        if (location.hash === '#callback') history.replaceState(history.state, '', location.pathname + location.search)
      }} className="max-w-md">
        <div className="sticky top-0 z-10 flex justify-end bg-white px-3 pt-2">
          <button type="button" aria-label="Close callback" className="grid size-11 cursor-pointer place-items-center rounded-full bg-slate-100" onClick={() => ref.current?.close()}><X aria-hidden /></button>
        </div>
        <ContactForm callbackOnly />
      </Dialog>
    </>
  )
}
