import { shop, hourLabel } from '@/lib/shop-config'
import { FaqAccordion } from '@/components/common/faq-accordion'

const questions = [
  ['How much will my repair cost?', 'The price depends on your phone model, the fault and the parts needed. Use the repair finder above to request a quote. We’ll confirm the cost after a free diagnosis.'],
  ['Can I get my phone back today?', 'Some screen, battery and charging repairs can be finished the same day. Share your model before visiting so we can check parts and timing.'],
  ['Will I lose my photos or messages?', 'Some repairs can put stored data at risk. Back up your phone before visiting if you can. If it won’t turn on, tell us which files matter most so we can discuss the risks before proceeding.'],
  ['Can I choose original replacement parts?', 'Original parts depend on your model and current stock. Ask us to compare the available options, their prices and any differences in warranty.'],
  ['What if the same problem comes back?', 'Contact us with your repair date, phone model and a description of the problem. We’ll check the warranty terms for your repair and discuss the next step.'],
  ['Do I need an appointment?', 'You can drop in during regular hours. If you need a specific part or have limited time, call ahead to check availability.'],
  ['Are you open on Sundays and holidays?', 'Yes. We’re open every day from ' + shop.hours + ', including Sundays and public holidays.'],
  ['Can I visit before ' + hourLabel(shop.open) + ' or after ' + hourLabel(shop.close) + '?', 'Yes, by arrangement. Call ahead or use the Request a call link below to agree on an earlier or later time before travelling.'],
] as const

export function RepairFaq() {
  return (
    <section data-reveal id="repair-faq" aria-labelledby="repair-faq-title" className="site-width grid scroll-mt-24 gap-7 section-space text-heading md:grid-cols-[2fr_3fr]">
      <div data-motion-heading>
        <p className="mb-3 text-xs font-bold tracking-widest text-primary-dark uppercase">Repair FAQ</p>
        <h2 id="repair-faq-title" className="section-title">Planning your visit</h2>
        <p className="mt-4 max-w-xs leading-relaxed text-body">Have your phone model handy so we can check parts and give you a more accurate estimate.</p>
      </div>
      <FaqAccordion questions={questions} />
    </section>
  )
}
