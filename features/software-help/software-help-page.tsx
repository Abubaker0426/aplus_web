'use client'

import { Dialog } from '@/components/ui/dialog'
import { ContactCta } from '@/components/common/contact-cta'
import { Button } from '@/components/ui/button'
import { shop } from '@/lib/shop-config'
import { useEffect, useRef, useState } from 'react'
import { PhoneCall, X } from 'lucide-react'
import { PageHero } from '@/components/common/page-hero'
import { ScrollReveal } from '@/components/common/scroll-reveal'
import { ContactForm } from '@/features/contact/contact-form'
import { services } from './data/services'
import { SoftwareFinder } from './software-finder'
import { SoftwareServices } from './software-services'
import { DataTransfer } from './data-transfer'
import { AssistanceProcess, PrivacySection, SoftwareFaq } from './software-guide'
import { VisitChecklist } from './visit-checklist'

function AssistanceDialog({ message, close }: { message: string; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    ref.current?.showModal()
  }, [])

  return (
    <Dialog ref={ref} onClose={close} aria-label="Software help enquiry">
      <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b border-border bg-white px-5 py-2">
        <strong>Software help enquiry</strong>
        <button type="button" aria-label="Close enquiry" onClick={() => ref.current?.close()} className="grid size-11 cursor-pointer place-items-center rounded-full bg-slate-100">
          <X aria-hidden />
        </button>
      </div>
      <p className="bg-tint px-5 py-3 font-medium text-blue-900">Please leave passwords, PINs and verification codes out of your message.</p>
      <ContactForm initialTopic="Setup and software help" initialMessage={message} />
    </Dialog>
  )
}

export function SoftwareHelpPage() {
  const [message, setMessage] = useState('')
  return (
    <ScrollReveal staggerItems>
      <PageHero
        label="Software help"
        title="Software &"
        accent="data assistance"
        description="Switching phones, running out of space or stuck on an update? Tell us what’s happening and we’ll help you work out the next step."
        action={{ label: 'Find the right help', href: '#software-finder' }}
        carousel={{
          label: 'Software services',
          slides: services.map(({ title, icon: Icon, anchor }) => ({
            title, href: '#' + anchor, icon: <Icon aria-hidden />,
          })),
        }}
        image="/images/software-help-editorial.webp"
      />
      <SoftwareFinder enquire={setMessage} />
      <SoftwareServices enquire={setMessage} />
      <DataTransfer enquire={setMessage} />
      <AssistanceProcess />
      <PrivacySection />
      <VisitChecklist />
      <SoftwareFaq />
      <ContactCta title="Still having trouble?" description={'Open every day, ' + shop.hours + ', including holidays.'}>
        <Button variant="light" onClick={() => setMessage('Hi A-Plus, I need help with my phone. Here’s what’s happening: ')}>Ask for help</Button>
        <Button variant="inverse" onClick={() => setMessage('Hi A-Plus, please call me back about software assistance for my phone.')}>
          <PhoneCall aria-hidden className="size-5" /> Request a call
        </Button>
      </ContactCta>
      {message && <AssistanceDialog message={message} close={() => setMessage('')} />}
    </ScrollReveal>
  )
}
