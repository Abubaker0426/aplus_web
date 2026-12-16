import { ArrowRight, Clock3, Mail, MapPin, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react'
import { PageHero } from '@/components/common/page-hero'
import { ScrollReveal } from '@/components/common/scroll-reveal'
import { OpeningStatus } from '@/components/common/opening-status'
import { FaqAccordion } from '@/components/common/faq-accordion'
import { StoreLocation } from '@/components/common/store-location'
import { width } from '@/components/common/section-heading'
import { shop, phoneUrl, whatsappUrl } from '@/lib/shop-config'
import { ContactForm } from './contact-form'
import { QuickContact, options } from './quick-contact'
import { contactPage as page, questions } from './page-content'

export function ContactPage() {
  return (
    <ScrollReveal staggerItems>
      <PageHero
        label="Contact"
        title={page.title}
        accent={page.accent}
        description={page.description}
        carousel={{
          label: 'Contact options',
          slides: [
            ...options.map(({ label, href, icon: Icon }) => ({ title: label, href, icon: <Icon aria-hidden /> })),
            { title: 'Request a call', href: '#callback', icon: <PhoneCall aria-hidden /> },
          ],
        }}
        image="/images/software-help-editorial.webp"
        action={{ label: 'Send an enquiry', href: '#contact-form' }}
      />
      <div className={width}>
        <QuickContact />
        <div className="grid items-start gap-6 pb-12 md:pb-16 lg:pb-20 lg:grid-cols-[.8fr_1.2fr]">
          <section data-reveal className="rounded-3xl bg-navy p-6 text-white md:p-9">
            <OpeningStatus />
            <h2 data-motion-heading className="mt-5 text-3xl font-bold leading-tight tracking-tight md:text-4xl">Get in touch with {shop.name}</h2>
            <div data-stagger className="mt-7 grid gap-5 leading-relaxed [&_svg]:mt-1 [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-blue-300">
              <div className="flex gap-3">
                <Clock3 aria-hidden />
                <div>
                  <strong>Every day, {shop.hours} IST</strong>
                  <p className="mt-1 text-blue-100">Sundays and holidays included. Call ahead to arrange an earlier or later visit.</p>
                </div>
              </div>
              {phoneUrl && <a href={phoneUrl} className="flex gap-3"><PhoneCall aria-hidden />{shop.phone}</a>}
              {whatsappUrl && <a className="flex gap-3" href={whatsappUrl}><MessageCircle aria-hidden />Message us on WhatsApp</a>}
              {shop.emails.map(email => (
                <a key={email} className="flex min-w-0 gap-3 wrap-anywhere" href={'mailto:' + email}><Mail aria-hidden />{email}</a>
              ))}
              {shop.address && <a href="#visit" className="flex gap-3"><MapPin aria-hidden />{shop.address}</a>}
              <div className="flex gap-3 border-t border-white/20 pt-5 text-blue-100">
                <ShieldCheck aria-hidden />
                <p>Include your phone model and what happened. Keep passwords, PINs and verification codes private.</p>
              </div>
            </div>
          </section>
          <ContactForm reveal />
        </div>
      </div>
      <StoreLocation />
      <section data-reveal className={width + ' grid gap-8 section-space md:grid-cols-[2fr_3fr]'}>
        <div>
          <h2 data-motion-heading className="section-title">Before you get in touch</h2>
          <a data-motion-action href="/services#finder" className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-primary-dark!">
            Find your repair <ArrowRight aria-hidden className="size-5" />
          </a>
        </div>
        <FaqAccordion questions={questions} />
      </section>
    </ScrollReveal>
  )
}
