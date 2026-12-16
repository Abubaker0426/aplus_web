export const width = 'site-width'
export const heading = 'section-title'

export function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div data-motion-heading>
      <p className="eyebrow mb-3 flex items-center gap-2 text-primary-dark">
        <span className="h-0.5 w-6 bg-primary" />{label}
      </p>
      <h2 className={heading}>{title}</h2>
    </div>
  )
}
