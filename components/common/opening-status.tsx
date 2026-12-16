'use client'

import { useEffect, useState } from 'react'
import { openingStatus } from '@/lib/shop-config'

export function OpeningStatus() {
  const [status, setStatus] = useState<ReturnType<typeof openingStatus>>()
  useEffect(() => {
    const update = () => setStatus(openingStatus(new Date()))
    update()
    const timer = setInterval(update, 30000)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  return (
    <span className="inline-flex items-center gap-2 text-sm font-bold" role="status">
      <span aria-hidden className={'size-2.5 shrink-0 rounded-full ' + (status?.state === 'open' ? 'bg-emerald-400' : status?.state === 'soon' ? 'bg-amber-400' : 'bg-slate-300')} />
      {status?.label ?? 'Daily shop hours'}
    </span>
  )
}
