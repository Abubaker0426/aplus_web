import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button'
import { Brand } from './brand'
import { navigation } from './navigation'

export function Navbar() {
  return (
    <>
      <div className="bg-navy text-white">
        <div className="site-width flex min-h-10 items-center justify-center gap-2 py-1 text-center text-xs sm:text-sm">
          <span aria-hidden className="size-2 shrink-0 rounded-full bg-emerald-300" />
          Your neighbourhood mobile repair &amp; phone shop
          <a className="ml-1 hidden items-center gap-1 font-bold text-emerald-200 sm:inline-flex" href="/services">
            How we can help <ArrowRight aria-hidden className="size-4" />
          </a>
        </div>
      </div>
      <header className="sticky top-0 z-20 border-b border-border bg-white">
        <div className="site-width flex h-17 items-center justify-between gap-4 md:h-20">
          <Brand />
          <nav className="hidden items-center gap-4 text-sm font-semibold text-body min-[1120px]:flex xl:gap-6" aria-label="Main navigation">
            {navigation.map(item => <a className="inline-flex min-h-11 items-center" href={item.href} key={item.href}>{item.label}</a>)}
          </nav>
          <ButtonLink size="sm" className="ml-auto hidden sm:inline-flex min-[1120px]:ml-0" href="/contact">
            Get in Touch <ArrowUpRight aria-hidden className="size-4" />
          </ButtonLink>
          <details className="group relative min-[1120px]:hidden">
            <summary className="flex min-h-11 list-none items-center gap-2 rounded-control border border-border px-3 text-sm font-bold [&::-webkit-details-marker]:hidden">
              <Menu aria-hidden className="size-5 group-open:hidden" />
              <X aria-hidden className="hidden size-5 group-open:block" /> Menu
            </summary>
            <nav className="absolute top-full right-0 mt-3 grid max-h-[70dvh] w-[min(320px,90vw)] divide-y divide-border overflow-auto rounded-card border border-border bg-white px-5 py-2 text-[15px] font-semibold shadow-xl" aria-label="Mobile navigation">
              {navigation.map(item => <a className="flex min-h-12 items-center" href={item.href} key={item.href}>{item.label}</a>)}
              <a className="flex min-h-12 items-center justify-between text-primary-dark" href="/contact">Get in Touch <ArrowUpRight aria-hidden className="size-4" /></a>
            </nav>
          </details>
        </div>
      </header>
    </>
  )
}
