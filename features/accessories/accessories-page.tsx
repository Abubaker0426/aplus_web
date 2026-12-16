import { ArrowUpRight, MessageCircle, PackageCheck } from 'lucide-react'
import { PageHero } from '@/components/common/page-hero'
import { ScrollReveal } from '@/components/common/scroll-reveal'
import { AccessoryCatalog } from './accessory-catalog'
import { AccessoriesHelp } from './accessories-help'

export function AccessoriesPage() {
  return (
    <ScrollReveal staggerItems>
      <PageHero
        label="Accessories"
        title="Mobile"
        accent="accessories"
        description="Protect your screen, power up on the go or find your next pair of earbuds. Ask us what fits your phone before you visit."
        action={{ label: 'Browse accessories', href: '#accessories-catalog' }}
        carousel={{
          label: 'Accessories',
          slides: [
            { title: 'Shop by category', href: '#categories', icon: <PackageCheck aria-hidden /> },
            { title: 'Explore brands', href: '#accessory-brands', icon: <ArrowUpRight aria-hidden /> },
            { title: 'Check compatibility', href: '#compatibility', icon: <MessageCircle aria-hidden /> },
          ],
        }}
        image="/images/accessories-editorial.webp"
      />
      <AccessoryCatalog />
      <AccessoriesHelp />
    </ScrollReveal>
  )
}
