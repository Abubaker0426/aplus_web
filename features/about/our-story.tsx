import Image from 'next/image'
import { SectionHeading, width } from '@/components/common/section-heading'
import { about } from './data/about'

export function OurStory() {
  return (
    <section data-reveal id="story" className={width + ' grid scroll-mt-24 items-center gap-8 section-space md:grid-cols-2 lg:gap-16'}>
      <div className="relative aspect-[1.32] overflow-hidden rounded-3xl bg-tint md:aspect-square lg:aspect-[1.25]">
        <Image src={about.photos[0]?.src ?? '/images/software-help-editorial.webp'} alt={about.photos[0]?.caption ?? ''} fill sizes="(max-width: 767px) 90vw, 42vw" className="object-cover object-top" />
      </div>
      <div>
        <SectionHeading label="Our story" title="It starts with a conversation." />
        <div data-stagger className="mt-5 space-y-4 text-base leading-relaxed text-body lg:text-lg">
          {about.history && <p>{about.history}</p>}
          <p>People come to A-Plus with questions like “Is this phone still worth fixing?” or “Can I keep my photos if I switch phones?” That’s a good place to start.</p>
          <p>Tell us what matters to you and what you want to spend. We’ll talk through the cost of a repair, show you a pre-loved alternative or help you get more out of the phone you already have.</p>
        </div>
      </div>
    </section>
  )
}
