import { steps } from './repairs'

export function RepairProcess() {
  return (
    <section data-reveal className="section-space bg-navy text-white" aria-labelledby="process-title">
      <div className="site-width">
        <p className="eyebrow mb-3 text-blue-200">No surprises, just good service</p>
        <h2 data-motion-heading id="process-title" className="section-title">How it works</h2>
        <p data-motion-item className="mt-4 max-w-2xl leading-relaxed text-blue-100">
          From your first question to the final check, we make the repair process straightforward.
        </p>
        <ol data-stagger className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map(({ number, title, description, icon: Icon }) => (
            <li key={number} className="rounded-card border border-white/15 bg-white/5 p-5 lg:p-6">
              <div className="flex items-center justify-between text-blue-200">
                <span className="font-bold tabular-nums">{number}</span>
                <Icon aria-hidden className="size-11 rounded-control bg-blue-300/15 p-2.5" />
              </div>
              <h3 className="card-title mt-5">{title}</h3>
              <p className="mt-3 leading-relaxed text-slate-200">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
