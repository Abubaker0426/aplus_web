'use client'

import { mapLinkProps } from '@/lib/shop-config'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowDownRight, ChevronLeft, ChevronRight } from 'lucide-react'

const controlClass = 'grid size-11 cursor-pointer place-items-center rounded-full border border-[#ffffff55] bg-[#07182edb]'

type Slide = { title: string; href: string; icon: ReactNode }

export type HeroCarouselProps = {
  label: string
  slides: Slide[]
  intervalMs?: number
}

export function HeroCarousel({ label, slides, intervalMs = 5000 }: HeroCarouselProps) {
  const [playing, setPlaying] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [index, setIndex] = useState(0)
  const start = useRef<number | null>(null)
  const swiped = useRef(false)
  const count = slides.length
  const rotating = playing && !focused && !hovered && !hidden && count > 1

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const visibility = () => setHidden(document.hidden)
    const syncMotion = () => setPlaying(!motion.matches)
    syncMotion()
    visibility()
    motion.addEventListener('change', syncMotion)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      motion.removeEventListener('change', syncMotion)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [])

  useEffect(() => {
    if (!rotating) return
    const timer = window.setInterval(() => {
      setIndex(previous => (previous + 1) % count)
    }, intervalMs)
    return () => window.clearInterval(timer)
  }, [rotating, count, intervalMs])

  if (!count) return null
  const current = index % count
  const slide = slides[current]

  function move(step: number) {
    setIndex(previous => (previous + step + count) % count)
  }

  return (
    <section
      className="absolute inset-0 flex touch-pan-y touch-pinch-zoom flex-col justify-between bg-[linear-gradient(180deg,#05132b55,#05132b10_25%,#061632eb_83%)] p-[clamp(16px,2vw,28px)] text-white select-none [&_svg]:shrink-0 [&_:focus-visible]:outline-3 [&_:focus-visible]:outline-offset-3 [&_:focus-visible]:outline-white"
      aria-label={label}
      aria-roledescription="carousel"
      onPointerEnter={event => {
        if (event.pointerType === 'mouse') setHovered(true)
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={event => setFocused(event.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
      onKeyDown={event => {
        setFocused(true)
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
      onPointerDown={event => {
        swiped.current = false
        start.current = event.clientX
      }}
      onPointerCancel={() => { start.current = null }}
      onPointerUp={event => {
        if (start.current === null) return
        const delta = event.clientX - start.current
        start.current = null
        if (Math.abs(delta) > 42) {
          swiped.current = true
          move(delta < 0 ? 1 : -1)
        }
      }}
      onClickCapture={event => {
        if (swiped.current && event.detail) {
          event.preventDefault()
          event.stopPropagation()
        }
      }}
    >
      <div className="mb-auto flex justify-end items-center gap-2.5">
        <button className={controlClass} type="button" aria-label="Previous slide" onClick={() => move(-1)}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <button className={controlClass} type="button" aria-label="Next slide" onClick={() => move(1)}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <div aria-live={rotating ? 'off' : 'polite'} aria-atomic="true">
        <a {...mapLinkProps(slide.href)} className="flex items-center justify-between gap-2.5">
          <span key={current} className="flex items-center gap-2.5 text-[clamp(19px,1.8vw,28px)] leading-[1.17] font-bold tracking-[-0.035em] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-1.5 motion-safe:duration-[220ms] motion-safe:ease-out [&_svg]:size-10 [&_svg]:rounded-xl [&_svg]:bg-[#dcecff] [&_svg]:p-2 [&_svg]:text-[#1954b7]">
            {slide.icon}
            <span>{slide.title}</span>
          </span>
          <ArrowDownRight aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
