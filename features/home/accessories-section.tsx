import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { heading, width } from '@/components/common/section-heading'

export function AccessoriesSection() {
  return (
    <section className={width + ' grid items-center overflow-hidden rounded-3xl bg-navy text-white md:grid-cols-2'}>
      <div data-stagger className="p-7 lg:p-14">
        <h2 className={heading}>Cases, cables & everyday essentials.</h2>
        <p className="mt-4 max-w-md leading-relaxed text-blue-100">Tell us your phone model. We’ll help you choose a case, screen protector or charger that fits.</p>
        <a data-motion-action href="/accessories" className="mt-6 inline-flex items-center gap-3 rounded-xl bg-white px-5 py-3 font-bold text-heading!">
          Browse accessories <ArrowRight aria-hidden className="size-5" />
        </a>
      </div>
      <div data-stagger className="grid h-full min-h-56 grid-cols-2 grid-rows-2 gap-1">
        {['wireless-earbuds', 'magsafe-case', 'usb-c-charger'].map((item, index) => (
          <div key={item} className={'relative bg-white ' + (index === 0 ? 'row-span-2' : '')}>
            <Image src={'/images/accessories/' + item + '.webp'} alt="" fill sizes="25vw" className="object-contain" />
          </div>
        ))}
      </div>
    </section>
  )
}
