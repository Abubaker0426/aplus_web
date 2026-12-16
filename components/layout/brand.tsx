import { shop } from '@/lib/shop-config'

﻿export function Brand({ light = false }: { light?: boolean }) {
  return (
    <a href="/" aria-label={shop.name + ' home'} className="inline-flex min-h-11 shrink-0 items-center gap-2.5 font-display font-extrabold tracking-tight">
      <span aria-hidden className="flex size-10 items-center justify-center rounded-control bg-primary text-lg leading-none tracking-[-.08em] text-white">
        A<span className="text-blue-200">+</span>
      </span>
      <span className={light ? 'text-2xl text-white' : 'text-lg text-heading sm:text-xl'}>{shop.name}</span>
    </a>
  )
}
