import { Clock3, ShieldCheck, PackageCheck, ReceiptText } from 'lucide-react'
import { width } from '@/components/common/section-heading'

const benefits = [
  { icon: Clock3, text: 'Same-day options' },
  { icon: ShieldCheck, text: 'Tested phones' },
  { icon: PackageCheck, text: 'Genuine accessories' },
  { icon: ReceiptText, text: 'Upfront quotes' },
]

export function TrustStrip() {
  return (
    <aside aria-label="Shop benefits" className="border-b border-border bg-surface">
      <ul data-stagger className={width + ' grid grid-cols-2 gap-y-4 py-5 md:grid-cols-4 md:divide-x md:divide-slate-200 md:py-7'}>
        {benefits.map(({ icon: Icon, text }) => (
          <li key={text} className="flex items-center gap-2 text-xs font-semibold md:justify-center lg:gap-3 lg:text-base">
            <Icon aria-hidden className="size-5 shrink-0 text-blue-600 lg:size-6" />{text}
          </li>
        ))}
      </ul>
    </aside>
  )
}
