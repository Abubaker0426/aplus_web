import { heading, width } from '@/components/common/section-heading'
import { ContactCta } from '@/components/common/contact-cta'
import { BatteryFull, Fingerprint, ShieldCheck, Smartphone, Waves } from 'lucide-react'
import { FaqAccordion } from '@/components/common/faq-accordion'
import { grades } from './devices'

const checks = [
  { icon: BatteryFull, name: 'Battery', text: 'Check the reported battery health and ask about replacements.' },
  { icon: Smartphone, name: 'Screen', text: 'Test touch response and look for scratches or discolouration.' },
  { icon: Fingerprint, name: 'Unlocking', text: 'Try face or fingerprint unlocking where supported.' },
  { icon: Waves, name: 'Calls & sound', text: 'Test the network, speakers and microphone with a call.' },
  { icon: ShieldCheck, name: 'Ownership', text: 'Confirm documentation, device identity and account removal.' },
]

const questions = [
  ['How do I check that a phone is genuine?', 'Ask to see the device information and available purchase documents. Confirm the model and ask about previous part replacements.'],
  ['What does the battery percentage mean?', 'Battery health is an estimate of remaining capacity compared with a new battery. It is different from the current charge level. Ask how the figure was measured.'],
  ['Does every phone include a warranty?', 'Coverage can vary. Ask for the duration, exclusions and claim process for the specific phone before paying.'],
  ['Can I inspect a phone before buying?', 'Contact the shop to confirm the phone is available and arrange a visit. Use the five checks above while inspecting it.'],
  ['Are the box and charger included?', 'Check the device details. If the contents are unconfirmed, ask the shop what comes with that phone.'],
  ['Can I exchange my current phone?', 'Yes. Request a valuation above. The final offer depends on an in-person inspection.'],
  ['Does sending an enquiry reserve a phone?', 'No. Wait for the shop to confirm availability and any hold arrangements before travelling.'],
  ['Can you help move my data?', 'Ask about software help when enquiring. Tell us your current and new phone models so we can discuss transfer options.'],
  ['What if the phone develops a fault?', 'Contact the shop with your purchase date and a description of the issue. We’ll check the terms agreed at purchase.'],
  ['How current are the listings?', 'Confirm the price and stock with the shop before visiting. Listings marked as samples are examples only.'],
] as const


export function BuyingGuide() {
  return (
    <>
      <section data-reveal className={width + ' section-space'}>
        <h2 data-motion-heading className={heading}>Understanding condition grades</h2>
        <p data-motion-item className="mt-3 text-body">A guide to cosmetic wear. Check the actual phone separately for battery health and repair history.</p>
        <div data-stagger className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {Object.entries(grades).map(([grade, text]) => (
            <div key={grade} className="rounded-2xl bg-surface p-5">
              <h3 className="text-xl font-bold text-primary-dark">{grade}</h3>
              <p className="mt-2 text-body">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section id="inspection-section" data-reveal className="scroll-mt-24 bg-tint section-space">
        <div className={width}>
          <h2 data-motion-heading className={heading}>Five checks before you buy</h2>
          <div data-stagger className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {checks.map(({icon: Icon, name, text}) => (
              <div key={name}>
                <Icon aria-hidden className="size-8 text-primary-dark" />
                <h3 className="mt-3 text-xl font-bold">{name}</h3>
                <p className="mt-2 leading-relaxed text-body">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function PurchaseHelp() {
  return (
    <>
      <section data-reveal className={width + ' grid gap-8 section-space md:grid-cols-[2fr_3fr]'}>
        <div>
          <h2 data-motion-heading className={heading}>Warranty & purchase FAQs</h2>
          <p data-motion-item className="mt-4 max-w-sm leading-relaxed text-body">Before paying, confirm the warranty, return terms, included accessories and proof of purchase for your device.</p>
        </div>
        <FaqAccordion questions={questions} />
      </section>
      <ContactCta title="Want to see a phone in person?" />
    </>
  )
}
