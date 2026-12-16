import { ArrowRight } from 'lucide-react'
import { heading, width } from '@/components/common/section-heading'

export function CustomerPromise() {
  return (
    <section data-reveal className="bg-navy section-space text-white">
      <div className={width + ' grid items-center gap-7 lg:grid-cols-[3fr_2fr] lg:gap-16'}>
        <div>
          <p className="mb-4 text-xs font-bold tracking-[.14em] text-blue-200 uppercase">Our promise</p>
          <h2 data-motion-heading className={heading}>You decide <span className="text-blue-300">before we repair.</span></h2>
        </div>
        <div>
          <p data-motion-item className="text-lg leading-relaxed text-blue-100">We’ll explain the work, the price and any warranty that applies. We’ll ask for your approval before we start.</p>
          <a data-motion-action className="mt-5 inline-flex min-h-11 items-center gap-3 font-bold" href="/services#finder">Request a repair quote <ArrowRight aria-hidden className="size-5" /></a>
        </div>
      </div>
    </section>
  )
}
