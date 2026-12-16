import { FaqAccordion } from '@/components/common/faq-accordion'
import { SectionHeading, width } from '@/components/common/section-heading'

const questions = [
  ['How much will my repair cost?', 'Diagnosis is free. The quote depends on the model, fault and parts needed. We’ll confirm the price before work begins.'],
  ['Can I get my phone back today?', 'Some screen, charging port and battery repairs can be completed the same day. Contact us with your model so we can check parts and timing.'],
  ['Should I back up my phone first?', 'Yes, if you can. If your phone won’t turn on, tell us which files matter most before we start.'],
  ['What warranty comes with a repair?', 'Coverage depends on the repair and part. Ask for the terms when you receive your quote.'],
  ['Can I exchange my old phone?', 'Bring it in for a valuation. The offer depends on the model, storage and condition.'],
] as const

export function FaqSection() {
  return (
    <section className={width + ' grid gap-8 section-space md:grid-cols-[2fr_3fr]'}>
      <SectionHeading label="FAQ" title="Before you visit" />
      <FaqAccordion questions={questions} />
    </section>
  )
}
