import { ArrowUpRight, Mail, MapPin, MessageCircle, PenLine, PhoneCall } from 'lucide-react'
import { mapLinkProps, phoneUrl, shop, whatsappUrl } from '@/lib/shop-config'
import { CallbackForm } from './callback-form'

export const options = [
  { label: 'Call the shop', href: phoneUrl, icon: PhoneCall, tint: 'bg-indigo-50 text-indigo-700' },
  { label: 'WhatsApp us', href: whatsappUrl, icon: MessageCircle, tint: 'bg-emerald-50 text-emerald-800' },
  { label: 'Email the shop', href: shop.email && 'mailto:' + shop.email, icon: Mail, tint: 'bg-violet-50 text-violet-700' },
  { label: 'Send an enquiry', href: '#contact-form', icon: PenLine, tint: 'bg-sky-50 text-sky-800' },
  { label: shop.directions ? 'Get directions' : 'Plan a visit', href: shop.directions ?? '#visit', icon: MapPin, tint: 'bg-orange-50 text-orange-800' },
].filter((item): item is typeof item & { href: string } => Boolean(item.href))

export function QuickContact() {
  const columns = options.length === 2 ? 'sm:grid-cols-3' : options.length === 3 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'
  return (
    <section data-reveal aria-label="Quick contact" className={'grid gap-3 py-9 ' + columns}>
      <CallbackForm />
      {options.map(({ label, href, icon: Icon, tint }) => (
        <a data-motion-item key={label} {...mapLinkProps(href)} className="flex min-h-20 items-center gap-3 rounded-2xl border border-border bg-white p-4 font-bold">
          <Icon aria-hidden className={'size-11 shrink-0 rounded-xl p-2.5 ' + tint} />
          {label}
          <ArrowUpRight aria-hidden className="ml-auto size-5 shrink-0 text-slate-500" />
        </a>
      ))}
    </section>
  )
}
