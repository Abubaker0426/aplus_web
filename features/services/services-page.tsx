import { ScrollReveal } from '@/components/common/scroll-reveal'
import { ContactCta } from '@/components/common/contact-cta'
import { ButtonLink } from '@/components/ui/button'
import { RepairProcess } from './repair-process'
import { RepairAssurance } from './repair-assurance'
import { RepairFaq } from './repair-faq'
import { RepairFinder } from './repair-finder'
import { repairs } from './repairs'
import { PageHero } from '@/components/common/page-hero'
import { Phone } from 'lucide-react'

export function ServicesPage() {
  return (
    <ScrollReveal staggerItems>
      <PageHero
        label="Services"
        title="Mobile phone"
        accent="repairs"
        description="Tell us what's wrong. We'll check your phone for free and explain the cost and repair time before we start."
        action={{ label: 'View all repairs', href: '#repairs' }}
        carousel={{
          label: 'Repair services',
          intervalMs: 5000,
          slides: repairs.map(({ id, title, icon: Icon }) => ({
            title,
            href: '#' + id,
            icon: <Icon aria-hidden="true" />,
          })),
        }}
        image="/mobile-shop-hero.webp"
      />

      <RepairFinder />

      <RepairProcess />

      <RepairAssurance />
      <RepairFaq />

      <ContactCta title="Not sure what’s wrong with your phone?" description="Tell us what you’ve noticed and we’ll help figure out where to start.">
        <ButtonLink variant="light" href="#finder">Find a repair</ButtonLink>
        <ButtonLink variant="inverse" href="/contact#callback"><Phone aria-hidden className="size-5" />Request a call</ButtonLink>
      </ContactCta>
    </ScrollReveal>
  )
}
