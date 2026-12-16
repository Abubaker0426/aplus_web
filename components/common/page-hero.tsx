import { ButtonLink } from '@/components/ui/button'
import { HeroCarousel, type HeroCarouselProps } from './hero-carousel'
import Image from 'next/image'
import { ArrowRight, ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'

type PageHeroProps = {
  label: string
  title: string
  accent?: string
  description: string
  image: string
  carousel?: HeroCarouselProps
  action?: { label: string; href: string }
  children?: ReactNode
}

export function PageHero({ label, title, accent, description, image, carousel, action, children }: PageHeroProps) {
  return (
    <header className="border-b border-border bg-surface bg-[radial-gradient(ellipse_at_90%_80%,#dae9ff,transparent_60%)] text-heading">
      <div className="site-width grid grid-cols-1 items-center gap-6 py-6 min-[761px]:grid-cols-[1.15fr_1fr] min-[761px]:gap-[6%] min-[761px]:py-[clamp(36px,4vw,64px)]">
        <div className="min-w-0 motion-safe:animate-in motion-safe:fade-in-75 motion-safe:slide-in-from-bottom-3 motion-safe:duration-500 motion-safe:ease-enter">
          <nav className="mb-2 flex items-center gap-2.5 text-sm font-[650] text-primary-dark min-[761px]:mb-3" aria-label="Breadcrumb">
            <a className="inline-flex min-h-11 items-center text-body" href="/">Home</a>
            <ChevronRight className="size-[15px]" aria-hidden="true" />
            <span aria-current="page">{label}</span>
          </nav>
          <h1 className="text-[clamp(32px,8.6vw,48px)] leading-[1.04] font-extrabold tracking-[-0.055em] text-balance min-[761px]:text-[clamp(38px,4.25vw,64px)]">{title}{accent && <span className="text-primary"> {accent}</span>}</h1>
          <p className="mt-3.5 max-w-[52ch] text-[clamp(16px,1.25vw,19px)] leading-[1.6] text-body min-[761px]:mt-4.5">{description}</p>
          {children}
          {action && (
            <ButtonLink data-motion-action className="mt-6" href={action.href}>
              {action.label} <ArrowRight className="size-4.5" aria-hidden="true" />
            </ButtonLink>
          )}
        </div>
        <div className="relative motion-safe:animate-in motion-safe:fade-in-75 motion-safe:slide-in-from-bottom-2 motion-safe:duration-500 motion-safe:delay-75 motion-safe:fill-mode-backwards motion-safe:ease-enter aspect-[2.35] min-h-[145px] w-full overflow-hidden rounded-[18px] shadow-[0_18px_44px_#193c781a] data-[interactive=true]:aspect-[1.65] data-[interactive=true]:min-h-[225px] data-[interactive=true]:bg-navy min-[761px]:aspect-[1.55] min-[761px]:min-h-[235px] min-[761px]:rounded-3xl min-[761px]:data-[interactive=true]:aspect-[1.55] min-[761px]:data-[interactive=true]:min-h-[270px]" data-interactive={!!carousel?.slides.length}>
          <Image className="object-cover" src={image} alt="" fill priority sizes="(max-width: 760px) 100vw, 40vw" />
          {carousel && <HeroCarousel {...carousel} />}
        </div>
      </div>
    </header>
  )
}
