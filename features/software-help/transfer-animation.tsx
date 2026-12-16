import { useEffect, useRef } from 'react'
import { animate } from 'framer-motion/dom/mini'
import { ArrowRight, Contact, Image, MessageCircle, FileText } from 'lucide-react'

function Phone({ platform, destination }: { platform: string; destination?: boolean }) {
  return (
    <div className="w-[29%] max-w-36 text-center">
      <div className={'relative grid aspect-[.55] place-items-center rounded-[18%/10%] border-4 border-slate-900 shadow-xl ring-1 ring-white/60 ' +
        (destination ? 'bg-linear-to-br from-violet-200 via-indigo-400 to-blue-700' : 'bg-linear-to-br from-sky-100 via-sky-400 to-blue-800')}>
        <span className="absolute top-[4%] h-[4%] w-1/3 rounded-full bg-slate-900" />
        <div className="grid w-3/4 grid-cols-2 gap-1.5">
          {[Contact, Image, MessageCircle, FileText].map((Icon,i) => (
            <Icon key={i} aria-hidden className="aspect-square h-auto w-full rounded-[25%] bg-white/90 p-[16%] text-blue-800" />
          ))}
        </div>
        <span className="absolute bottom-[4%] h-1 w-1/3 rounded-full bg-white/80" />
      </div>
      <p className="mt-4 text-xs text-blue-100">{destination ? 'New phone' : 'Old phone'}</p>
      <strong className="text-sm md:text-base">{platform}</strong>
    </div>
  )
}

export function TransferAnimation({ from, to }: { from: string; to: string }) {
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = track.current
    if (!el || !window.IntersectionObserver || !Element.prototype.animate) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) return
    const effects: ReturnType<typeof animate>[] = []
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      observer.disconnect()
      el.querySelectorAll('span').forEach((dot, i) => {
        effects.push(animate(dot, {
          transform: ['translateX(0px)', 'translateX(' + (el.clientWidth - 10) + 'px)'],
          opacity: [0, 1, 1, 0],
        }, { duration: 1.1, delay: i * 0.19, ease: 'easeInOut' }))
      })
    })
    observer.observe(el)
    function stop() {
      observer.disconnect()
      effects.forEach(effect => effect.cancel())
    }
    reduced.addEventListener('change', stop)
    return () => {
      reduced.removeEventListener('change', stop)
      stop()
    }
  }, [from, to])

  return (
    <div data-motion-image aria-hidden className="flex w-full max-w-lg items-center justify-center gap-3">
      <Phone platform={from} />
      <div className="relative mb-12 w-[28%] text-sky-200">
        <ArrowRight className="mx-auto size-8" />
        <div ref={track} className="relative mt-2 h-2.5">
          <div className="absolute inset-x-0 top-1 border-t border-dashed border-blue-200/50" />
          {[0,1,2].map(i => <span key={i} className="absolute left-0 size-2.5 rounded-full bg-sky-200 opacity-0" />)}
        </div>
      </div>
      <Phone platform={to} destination />
    </div>
  )
}
