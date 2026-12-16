'use client'

import { useState } from 'react'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { repairs } from '../services/repairs'
import { SectionHeading, width } from '@/components/common/section-heading'

export function PopularRepairs() {
  const [active, setActive] = useState(repairs[0])
  const Icon = active.icon
  return (
    <section className="bg-[#eff5ff]">
      <div className={width + ' section-space'}>
        <SectionHeading label="Popular repairs" title="What’s wrong with your phone?" />
        <div className="mt-8 grid items-center gap-6 md:grid-cols-2 lg:gap-14">
          <div className="grid grid-cols-2 gap-2 md:grid-cols-1" role="group" aria-label="Select a repair">
            {repairs.map(repair => (
              <button data-motion-item key={repair.id} type="button" aria-pressed={active.id === repair.id}
                className="flex cursor-pointer flex-col gap-2 rounded-2xl bg-white p-3 text-left text-sm font-semibold motion-safe:transition-colors aria-pressed:bg-primary-dark aria-pressed:text-white md:flex-row md:items-center md:gap-4 md:p-4 lg:text-base"
                onClick={() => setActive(repair)}>
                <repair.icon aria-hidden className="size-5 shrink-0" />
                {repair.title}
                <ChevronRight aria-hidden className="ml-auto hidden size-5 shrink-0 md:block" />
              </button>
            ))}
          </div>
          <div data-motion-item aria-live="polite" className="flex min-h-70 flex-col items-center justify-center rounded-3xl bg-navy px-5 py-7 text-center text-white md:min-h-105">
            <div key={active.id} className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300 relative mb-5 grid aspect-[.58] w-16 place-items-center rounded-2xl border-2 border-blue-300 bg-blue-500/20 shadow-[0_0_60px_#3984ff55] md:w-20">
              <span className="absolute top-2 h-1 w-5 rounded-full bg-blue-200" />
              <Icon aria-hidden className="size-8 text-blue-200" />
            </div>
            <h3 className="text-2xl leading-tight font-bold">{active.title}</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-blue-100">{active.detail}</p>
            <a data-motion-action href={'/services#' + active.id} className="mt-5 inline-flex items-center gap-2 font-bold">
              View repair details <ArrowRight aria-hidden className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
