import { ArrowUpRight } from 'lucide-react'
import { services, type Enquire } from './data/services'

export function SoftwareServices({ enquire }: { enquire: Enquire }) {
  return (
    <section data-reveal id="software-services" className="scroll-mt-24 bg-surface section-space" aria-labelledby="services-title">
      <div className="site-width">
        <h2 data-motion-heading id="services-title" className="section-title">Software services</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map(({id, anchor, title, icon: Icon, description, tint}) => (
            <article key={id} data-motion-item id={anchor}
              className="flex scroll-mt-28 flex-col rounded-3xl border border-border bg-white p-5 target:ring-2 target:ring-blue-600 lg:p-6">
              <Icon data-motion-image aria-hidden className={'size-12 rounded-2xl p-3 ' + tint} />
              <h3 className="mt-5 card-title">{title}</h3>
              <p className="mt-2 mb-5 leading-relaxed text-body">{description}</p>
              <button data-motion-action onClick={() => enquire('Hi A-Plus, I’d like help with ' + title + '. What should I bring and how much might it cost?')}
                aria-label={'Ask about ' + title} className="mt-auto flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-xl bg-tint px-4 font-bold text-blue-800">
                Ask about this <ArrowUpRight aria-hidden className="size-5" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
