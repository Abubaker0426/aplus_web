import { SectionHeading, width } from './section-heading'

// Only publish reviews with permission and a verifiable source.
const reviews: { name: string; quote: string; sourceUrl: string; stars?: number; date?: string }[] = []

export function Testimonials() {
  if (!reviews.length) return null
  return (
    <section data-reveal className={width + ' section-space'}>
      <SectionHeading label="Customer reviews" title="What our customers say" />
      <div data-stagger className="mt-6 grid gap-5 md:grid-cols-3">
        {reviews.map(review => (
          <figure key={review.sourceUrl} className="rounded-2xl bg-tint p-6">
            {review.stars && <p className="mb-2 font-semibold">{review.stars}/5 stars</p>}
            <blockquote>“{review.quote}”</blockquote>
            <figcaption className="mt-4 font-bold"><a className="underline" href={review.sourceUrl}>{review.name}</a>{review.date && <time className="ml-3 text-sm font-normal">{review.date}</time>}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
