import { steps } from '../services/repairs'
import { SectionHeading, width } from '@/components/common/section-heading'

export function HowItWorks() {
  return (
    <section className="bg-surface section-space">
      <div className={width}>
        <SectionHeading label="How it works" title="From diagnosis to pickup" />
        <ol data-stagger className="mt-9 grid md:grid-cols-3">
          {steps.map(step => (
            <li key={step.number} className="relative border-l border-blue-200 pb-8 pl-7 last:pb-0 md:border-t md:border-l-0 md:pt-8 md:pr-7 md:pb-0 md:pl-0">
              <span className="absolute -top-1 -left-3.5 grid size-8 place-items-center rounded-full bg-primary-dark text-sm font-bold text-white md:-top-4 md:left-0">{step.number}</span>
              <h3 className="text-xl font-bold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-body">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
