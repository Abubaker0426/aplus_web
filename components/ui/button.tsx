import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-control border border-transparent text-center text-[15px] font-bold leading-tight disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-primary text-white',
        primary: 'bg-primary text-white',
        secondary: 'bg-tint text-primary-dark',
        outline: 'border-slate-300 bg-white text-heading',
        ghost: 'text-inherit',
        light: 'bg-white text-primary-dark',
        inverse: 'border-white/50 bg-navy/45 text-white',
        whatsapp: 'bg-success text-white',
        destructive: 'bg-red-700 text-white',
        link: 'text-primary-dark underline-offset-4',
      },
      size: {
        default: 'min-h-12 px-5 py-3',
        sm: 'min-h-11 px-3 py-2 text-sm',
        lg: 'min-h-[52px] px-6 py-3 text-base',
        icon: 'size-11 shrink-0 rounded-full',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
)

type Variants = VariantProps<typeof buttonVariants>

export function Button({ className, variant, size, type = 'button', ...props }: ComponentProps<'button'> & Variants) {
  return <button {...props} type={type} className={cn(buttonVariants({ variant, size }), className)} />
}

export function ButtonLink({ className, variant, size, ...props }: ComponentProps<'a'> & Variants) {
  return <a {...props} className={cn(buttonVariants({ variant, size }), className)} />
}
