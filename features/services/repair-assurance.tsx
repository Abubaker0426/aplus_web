import { LockKeyhole, ReceiptText, ShieldCheck } from 'lucide-react'

const assurances = [
  {
    icon: ShieldCheck,
    title: 'Repair warranty',
    text: 'Coverage varies by part and repair. Before you decide, we’ll explain whether a warranty applies, how long it lasts and what it covers.',
  },
  {
    icon: LockKeyhole,
    title: 'Your data and privacy',
    text: 'Keep passwords and verification codes to yourself. If a test requires an unlocked phone, ask what needs checking and enter the passcode yourself.',
  },
  {
    icon: ReceiptText,
    title: 'Your approval comes first',
    text: 'Diagnosis is free. We’ll explain the fault, compare repair options and confirm the price with you before we start work.',
  },
]

export function RepairAssurance() {
  return (
    <section data-reveal aria-labelledby="assurance-title" className="bg-white text-heading">
      <div className="site-width section-space">
        <h2 data-motion-heading id="assurance-title" className="section-title">Before you hand over your phone</h2>
        <div data-stagger className="mt-8 grid gap-7 md:grid-cols-3 md:gap-8">
          {assurances.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <div className="flex items-center gap-3 md:flex-col md:items-start">
                <Icon aria-hidden className="size-12 shrink-0 rounded-2xl bg-tint p-3 text-primary-dark" />
                <h3 className="card-title">{title}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-body">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
