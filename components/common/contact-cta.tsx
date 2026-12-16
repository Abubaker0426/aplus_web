import { ButtonLink } from '@/components/ui/button'
import type { ReactNode } from 'react'

type Props = {
  id?: string
  title: string
  description?: string
  children?: ReactNode
}

export function ContactCta({ id, title, description, children }: Props) {
  return (
    <section id={id} data-reveal className="scroll-mt-24 bg-primary-dark section-space text-white">
      <div className="site-width flex flex-wrap items-center justify-between gap-6">
        <div data-motion-heading className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-balance md:text-3xl">{title}</h2>
          {description && <p className="mt-2 leading-relaxed text-blue-100">{description}</p>}
        </div>
        <div data-stagger className="flex flex-wrap gap-3">
          {children ?? <ButtonLink variant="light" href="/contact#contact-form">Contact the shop</ButtonLink>}
        </div>
      </div>
    </section>
  )
}
