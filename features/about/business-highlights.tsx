import { shop } from '@/lib/shop-config'
import { width } from '@/components/common/section-heading'

export function BusinessHighlights() {
  return (
    <aside aria-label="Shop highlights" className="bg-blue-50">
      <dl data-stagger className={width + ' grid gap-6 py-9 sm:grid-cols-3 sm:divide-x sm:divide-blue-200 sm:text-center'}>
        {[
          ['7 days a week', 'Open on holidays too'],
          [shop.hours, 'Regular shop hours'],
          ['Flexible visits', 'Call ahead for earlier or later visits'],
        ].map(([title, text]) => (
          <div key={title} className="sm:px-2">
            <dt className="font-display text-2xl font-bold tracking-tight text-blue-800 lg:text-3xl">{title}</dt>
            <dd className="mt-1 text-body">{text}</dd>
          </div>
        ))}
      </dl>
    </aside>
  )
}
