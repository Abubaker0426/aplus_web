import Image from 'next/image'
import { ArrowRight, ArrowUpRight, ScanLine, Smartphone } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'

export function HomeHero() {
  return (
    <section className="relative isolate bg-navy text-white" aria-labelledby="hero-title">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[clamp(265px,65vw,355px)] md:inset-y-0 md:left-[28%] md:h-auto">
        <Image
          src="/mobile-shop-hero.webp"
          alt="A technician working on an open phone at the repair counter"
          fill
          priority
          sizes="(max-width: 767px) 100vw, 72vw"
          className="object-cover object-[80%_75%] md:object-[82%_64%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(var(--color-navy),transparent_46%,transparent_68%,#08182f80)] md:bg-[linear-gradient(90deg,var(--color-navy),#08182feb_15%,#08182fa1_34%,transparent_72%),linear-gradient(0deg,#0410248c,transparent_45%)]" />
      </div>
      <div className="site-width relative flex items-center pt-10 pb-[clamp(240px,59vw,330px)] md:min-h-[clamp(510px,43vw,680px)] md:py-[clamp(62px,6vw,100px)]">
        <div data-stagger>
          <div className="eyebrow flex items-center gap-3 text-blue-100">
            <span aria-hidden className="size-2 rounded-full bg-emerald-300 ring-4 ring-emerald-300/10" />A-Plus Mobiles
          </div>
          <h1 id="hero-title" className="mt-5 text-[clamp(32px,10.7vw,62px)] leading-[1.04] font-extrabold tracking-[-.06em] md:mt-6 md:text-[clamp(48px,5.65vw,80px)]">
            Love your phone.<br /><span className="text-blue-300">Keep it longer.</span>
          </h1>
          <p className="mt-4 max-w-[48ch] leading-relaxed text-blue-100 md:mt-5 md:max-w-[min(43vw,490px)] lg:text-lg">
            Visit our mobile repair shop in Palayamkottai, Tirunelveli for screen and battery replacements. Ready to upgrade? Explore our pre-loved phones.
          </p>
          <div data-motion-action className="mt-6 flex flex-wrap gap-2 sm:gap-3 md:mt-8">
            <ButtonLink href="/services" className="max-sm:flex-auto max-sm:gap-1.5 max-sm:px-2 max-sm:text-sm">
              Explore repairs <ArrowRight aria-hidden className="size-5" />
            </ButtonLink>
            <ButtonLink variant="inverse" href="/pre-loved" className="max-sm:flex-auto max-sm:gap-1.5 max-sm:px-2 max-sm:text-sm">
              <Smartphone aria-hidden className="size-5" /> Browse phones
            </ButtonLink>
          </div>
        </div>
        <a data-motion-action className="absolute bottom-5 left-0 flex items-center gap-3 rounded-control border border-white/35 bg-navy/80 p-3 text-sm text-blue-100 backdrop-blur-md md:right-0 md:bottom-[7%] md:left-auto md:px-4" href="/contact#contact-form">
          <ScanLine aria-hidden className="size-10 rounded-control bg-blue-100 p-2 text-primary-dark" />
          <span><strong className="block text-base text-white">Free diagnosis</strong>Ask about your phone</span>
          <ArrowUpRight aria-hidden className="ml-2 size-5" />
        </a>
      </div>
    </section>
  )
}
