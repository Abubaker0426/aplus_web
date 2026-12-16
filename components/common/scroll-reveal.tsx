'use client'

import { animate } from 'framer-motion/dom/mini'
import { useEffect, useRef, type ReactNode } from 'react'

type Props = { children: ReactNode; staggerItems?: boolean }

const staggerTargets = [
  ':scope > section', ':scope > aside', ':scope > header', 'section[data-reveal]', 'form[data-reveal]', '[data-motion-heading]',
  '[data-stagger] > *', '[data-motion-item]', '[data-motion-action]', 'img', '[data-motion-image]',
].join(', ')

function staggerEntrance(item: Element, index: number, delays: Map<Element, number>) {
  if (item.matches('section, aside, header, form')) {
    return { delay: 0, duration: 0.5, opacity: 0.65, transform: 'translateY(18px)' }
  }
  if (item.matches('img, [data-motion-image]')) {
    const card = item.closest('[data-motion-item], [data-stagger] > *')
    const delay = card ? delays.get(card) ?? 0 : 0
    return { delay: delay + 0.05, duration: 0.55, opacity: 0.85, transform: 'scale(0.96)' }
  }
  const heading = item.matches('[data-motion-heading], h1, h2')
  const action = item.hasAttribute('data-motion-action')
  const delay = action ? 0.48 : heading ? 0.06 : 0.16 + index * 0.1
  return { delay, duration: 0.42, opacity: 0.15, transform: 'translateY(10px)' }
}

export function ScrollReveal({ children, staggerItems = false }: Props) {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const page = root.current
    if (!page || !window.IntersectionObserver || !Element.prototype.animate) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduce.matches) return

    const running = new Set<ReturnType<typeof animate>>()
    const revealed = new WeakSet<Element>()
    const observer = new IntersectionObserver(entries => {
      // Stagger siblings entering together, without delaying unrelated sections.
      const groups = new Map<Element, number>()
      const delays = new Map<Element, number>()
      for (const entry of entries) {
        if (!entry.isIntersecting || reduce.matches) continue
        observer.unobserve(entry.target)
        revealed.add(entry.target)
        if (entry.target.matches(':focus-within, :target')) continue
        const parent = entry.target.parentElement ?? page
        const index = groups.get(parent) ?? 0
        groups.set(parent, index + 1)
        const entrance = staggerItems
          ? staggerEntrance(entry.target, index, delays)
          : { delay: Math.min(index, 3) * 0.045, duration: 0.36, opacity: 0.6, transform: 'translateY(10px)' }
        delays.set(entry.target, entrance.delay)
        const effect = animate(entry.target, {
          opacity: [entrance.opacity, 1],
          transform: [entrance.transform, 'none'],
        }, { duration: entrance.duration, delay: entrance.delay, ease: 'easeOut' })
        running.add(effect)
        effect.then(() => running.delete(effect))
      }
    })

    const selector = staggerItems ? staggerTargets : '[data-reveal]'
    page.querySelectorAll(selector).forEach(item => {
      if (staggerItems || (!item.parentElement?.closest('[data-reveal]') && item.getBoundingClientRect().top >= window.innerHeight)) {
        observer.observe(item)
      }
    })

    // Filters can mount fresh cards. Sorting existing cards should not replay them.
    const lists = page.querySelectorAll('[data-motion-list]')
    const changes = lists.length ? new MutationObserver(records => {
      for (const record of records) {
        for (const node of [...record.removedNodes, ...record.addedNodes]) {
          if (!(node instanceof Element)) continue
          const targets = [node, ...node.querySelectorAll(selector)]
          for (const target of targets) {
            if (!page.contains(target)) observer.unobserve(target)
            else if (!revealed.has(target)) observer.observe(target)
          }
        }
      }
    }) : null
    lists.forEach(list => changes?.observe(list, { childList: true }))

    function stop() {
      changes?.disconnect()
      observer.disconnect()
      running.forEach(effect => effect.complete())
      running.clear()
    }
    reduce.addEventListener('change', stop)
    return () => {
      reduce.removeEventListener('change', stop)
      stop()
    }
  }, [staggerItems])

  return <main ref={root} id="top" className="bg-white text-heading">{children}</main>
}
