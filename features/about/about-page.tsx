import { MapPin, MessageCircle, ShoppingBag, Wrench } from 'lucide-react'
import { PageHero } from '@/components/common/page-hero'
import { ScrollReveal } from '@/components/common/scroll-reveal'
import { StoreLocation } from '@/components/common/store-location'
import { Testimonials } from '@/components/common/testimonials'
import { about } from './data/about'
import { OurStory } from './our-story'
import { BusinessHighlights } from './business-highlights'
import { WhatWeDo } from './what-we-do'
import { WhyChooseUs } from './why-choose-us'
import { MeetTheOwner } from './meet-the-owner'
import { ShopGallery } from './shop-gallery'
import { CustomerPromise } from './customer-promise'

export function AboutPage() {
  return (
    <ScrollReveal staggerItems>
      <PageHero
        label="About us"
        title="Good with phones."
        accent="Great with people."
        description="A-Plus is your local mobile shop. Bring us a cracked screen, a new phone to set up or a question you haven’t found an answer to."
        image={about.photos[1]?.src ?? '/mobile-shop-hero.webp'}
        action={{ label: 'Plan your visit', href: '#visit' }}
        carousel={{
          label: 'About A-Plus',
          slides: [
            { title: 'Our story', href: '#story', icon: <MessageCircle aria-hidden /> },
            { title: 'What we do', href: '#what-we-do', icon: <ShoppingBag aria-hidden /> },
            { title: 'Why A-Plus', href: '#why-aplus', icon: <Wrench aria-hidden /> },
            { title: 'Visit the shop', href: '#visit', icon: <MapPin aria-hidden /> },
          ],
        }}
      />
      <OurStory />
      <BusinessHighlights />
      <WhatWeDo />
      <WhyChooseUs />
      <MeetTheOwner />
      <ShopGallery />
      <CustomerPromise />
      <Testimonials />
      <StoreLocation />
    </ScrollReveal>
  )
}
