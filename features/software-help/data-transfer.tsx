import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { TransferAnimation } from './transfer-animation'
import type { Enquire } from './data/services'

export function DataTransfer({ enquire }: { enquire: Enquire }) {
  const [from, setFrom] = useState('Android')
  const [to, setTo] = useState('iPhone')

  return (
    <section data-reveal id="data-transfer" aria-labelledby="transfer-title" className="site-width scroll-mt-24 section-space">
      <div className="grid items-center justify-items-center gap-10 rounded-3xl bg-navy px-5 py-10 text-white md:grid-cols-2 lg:p-14">
        <div>
          <h2 data-motion-heading id="transfer-title" className="section-title">Switching phones?</h2>
          <p data-motion-item className="mt-4 leading-relaxed text-blue-100">Choose your old and new phones. We’ll check which contacts, photos, videos, documents and WhatsApp chats can move.</p>
          <div data-stagger className="mt-6 grid grid-cols-2 gap-3">
            <label className="grid min-w-0 gap-2 font-semibold">Old phone
              <select className="form-control" value={from} onChange={event => setFrom(event.target.value)}>
                <option>Android</option><option>iPhone</option>
              </select>
            </label>
            <label className="grid min-w-0 gap-2 font-semibold">New phone
              <select className="form-control" value={to} onChange={event => setTo(event.target.value)}>
                <option>Android</option><option>iPhone</option>
              </select>
            </label>
          </div>
          <p data-motion-item className="mt-4 text-sm leading-relaxed text-blue-100" aria-live="polite">
            {from === to ? 'Bring both phones so we can check your backup and available space.' : 'Before setting up your new phone, ask which apps can transfer between platforms.'}
            {' '}Options depend on device condition, software versions and account access.
          </p>
          <Button data-motion-action className="mt-6"
            onClick={() => enquire('Hi A-Plus, I’m switching from ' + from + ' to ' + to + '. Can you help transfer my files and WhatsApp chats? What should I prepare before visiting?')}>
            Ask about transfer
          </Button>
        </div>
        <TransferAnimation from={from} to={to} />
      </div>
    </section>
  )
}
