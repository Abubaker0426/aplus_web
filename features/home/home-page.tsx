import { getInventory } from '../pre-loved/inventory'
import { ScrollReveal } from '@/components/common/scroll-reveal'
import { HomeHero } from './home-hero'
import { TrustStrip } from './trust-strip'
import { ServicesSection } from './services-section'
import { PopularRepairs } from './popular-repairs'
import { FeaturedPhones } from './featured-phones'
import { AccessoriesSection } from './accessories-section'
import { WhyChooseUs } from './why-choose-us'
import { HowItWorks } from './how-it-works'
import { Testimonials } from '@/components/common/testimonials'
import { FaqSection } from './faq-section'
import { StoreLocation } from '@/components/common/store-location'

export async function HomePage() {
  return (
    <ScrollReveal staggerItems>
      <HomeHero />
      <TrustStrip />
      <ServicesSection />
      <PopularRepairs />
      <FeaturedPhones inventory={await getInventory()} />
      <AccessoriesSection />
      <WhyChooseUs />
      <HowItWorks />
      <Testimonials />
      <FaqSection />
      <StoreLocation />
    </ScrollReveal>
  )
}
