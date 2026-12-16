import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export function Dialog({ className, children, ...props }: ComponentProps<'dialog'>) {
  return (
    <dialog
      {...props}
      className={cn(
        'fixed inset-0 mx-auto mt-auto mb-0 max-h-[92dvh] w-full max-w-4xl overflow-y-auto overscroll-contain rounded-t-panel bg-white text-heading backdrop:bg-navy/65 md:my-auto md:w-[92%] md:rounded-panel',
        'motion-safe:open:animate-in motion-safe:open:fade-in motion-safe:open:slide-in-from-bottom-2 motion-safe:open:duration-250 motion-safe:open:ease-enter',
        className,
      )}
    >
      {children}
    </dialog>
  )
}
