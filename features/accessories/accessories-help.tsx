import { ContactCta } from '@/components/common/contact-cta'
import { shop } from '@/lib/shop-config'
import { CalendarDays, PackageCheck, Smartphone } from 'lucide-react'
import { FaqAccordion } from '@/components/common/faq-accordion'

const benefits = [
  { icon: Smartphone, title: 'Help with the fit', text: 'Bring your phone or share the exact model so we can check cases, cables and screen protectors.' },
  { icon: PackageCheck, title: 'Check before visiting', text: 'Ask about stock, colours and the current price from any product card.' },
  { icon: CalendarDays, title: 'Open every day', text: 'Visit from ' + shop.hours + ', including holidays. Call ahead to arrange an earlier or later visit.' },
]

const questions = [
  ['How do I find a case that fits?', 'Check the exact model in your phone settings, including any Plus, Pro or Max suffix. Use the compatibility form to ask us to check the fit.'],
  ['Can you fit tempered glass for me?', 'Send your model and ask about fitting availability and any installation charge before visiting.'],
  ['How do I know which charger to choose?', 'Tell us your phone model and which cable you have. We can check the connector and supported charging options with you.'],
  ['Can I check prices and stock before visiting?', 'Select Enquire on the product card. Add your preferred colour and phone model, then send the form for confirmation.'],
  ['Do accessories come with a warranty?', 'Terms vary by product and brand. Ask us to confirm the coverage and proof of purchase needed for your chosen item.'],
  ['Can I exchange an accessory?', 'Contact us with the product name, purchase date and condition so we can check whether an exchange is possible.'],
  ['Can I ask about an older phone or an item that isn’t listed?', 'Yes. Type your model into the compatibility form and choose Other accessories. Describe the item you need in the message.'],
] as const

export function AccessoriesHelp() {
  return (
    <>
      <section data-reveal className="site-width pb-12 md:pb-16 lg:pb-20">
        <h2 data-motion-heading className="section-title">Why shop at A-Plus?</h2>
        <div data-stagger className="mt-7 grid gap-7 md:grid-cols-3">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <Icon aria-hidden className="size-11 rounded-xl bg-tint p-2.5 text-primary-dark" />
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-body">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <section data-reveal className="bg-surface">
        <div className="site-width grid gap-7 section-space md:grid-cols-[2fr_3fr]">
          <h2 data-motion-heading className="section-title">Accessory FAQs</h2>
          <FaqAccordion questions={questions} />
        </div>
      </section>
      <ContactCta id="accessories-visit-cta" title="Looking for something else?" />
    </>
  )
}
