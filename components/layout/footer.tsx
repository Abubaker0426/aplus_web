import { ButtonLink } from '@/components/ui/button'
import { ArrowUp, ArrowUpRight, Clock3, MapPin, MessageCircle, PhoneCall } from 'lucide-react'
import { mapLinkProps, phoneUrl, shop, whatsappUrl } from '@/lib/shop-config'
import { OpeningStatus } from '@/components/common/opening-status'
import { Brand } from './brand'
import { navigation } from './navigation'

const repairLinks = [
  { label: 'Screen replacement', href: '/services#screen' },
  { label: 'Battery replacement', href: '/services#battery' },
  { label: 'Charging & audio', href: '/services#charging-audio' },
  { label: 'Water damage', href: '/services#water-damage' },
  { label: 'Motherboard repair', href: '/services#motherboard' },
  { label: 'Camera & back glass', href: '/services#glass-camera' },
]

const contact = '/contact#contact-form'
const titleStyle = 'mb-4 text-xl font-bold tracking-tight text-white'

function FooterLinks({ title, links }: { title: string; links: typeof navigation }) {
  return (
    <nav aria-label={title}>
      <h2 className={titleStyle}>{title}</h2>
      <ul>
        {links.map(({ label, href }) => (
          <li key={href}>
            <a href={href} className="inline-flex min-h-11 items-center py-1 leading-snug">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function Footer() {
  const { address, directions } = shop

  return (
    <>
      <footer className="bg-navy pb-[calc(68px+env(safe-area-inset-bottom))] text-[15px] text-slate-300 min-[641px]:pb-0">
        <div className="site-width">
          <div className="grid grid-cols-2 gap-x-5 gap-y-10 py-11 md:grid-cols-3 md:gap-x-8 lg:grid-cols-[1.3fr_.8fr_1fr_1.1fr] lg:py-16">
            <div className="col-span-2 md:col-span-3 lg:col-span-1">
              <Brand light />
              <div className="mt-4 grid min-w-0 gap-2 wrap-anywhere">
                {phoneUrl && <a href={phoneUrl}>{shop.phone}</a>}
                {shop.emails.map(email => <a key={email} href={'mailto:' + email}>{email}</a>)}
                <a href={shop.instagram} target="_blank" rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 justify-self-start font-semibold text-white">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  Instagram <ArrowUpRight aria-hidden className="size-4" />
                </a>
              </div>
              <p className="mt-5 max-w-sm text-base leading-7">
                Your local mobile shop for repairs, pre-loved phones, accessories and help with everyday tech.
              </p>
              <ButtonLink href={contact} className="mt-6">
                Get in touch <ArrowUpRight aria-hidden className="size-5" />
              </ButtonLink>
            </div>

            <FooterLinks title="Explore" links={navigation} />
            <FooterLinks title="Repairs" links={repairLinks} />

            <section className="col-span-2 border-t border-white/15 pt-7 md:col-span-1 md:border-0 md:pt-0">
              <h2 className={titleStyle}>Visit the shop</h2>
              <div className="flex gap-3 pt-2">
                <Clock3 aria-hidden className="size-5 shrink-0 text-blue-300" />
                <dl className="flex-1 space-y-2">
                  <div><dt className="font-semibold text-white">Open every day</dt><dd>{shop.hours}, including holidays</dd>
                    <dd className="mt-2"><OpeningStatus /></dd>
                    <dd className="mt-2">Call ahead to arrange an earlier or later visit.</dd></div>
                </dl>
              </div>
              <div className="mt-5 flex gap-3">
                <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-blue-300" />
                <div>
                  {address && <address className="mb-2 not-italic">{address}</address>}
                  <a {...mapLinkProps(directions ?? '/contact#directions')} className="font-semibold text-blue-200!">
                    {directions ? 'Get directions' : 'Ask for directions'}
                  </a>
                </div>
              </div>
              <a href="/contact#callback" className="mt-5 inline-flex items-center gap-3 font-semibold text-blue-200!">
                <PhoneCall aria-hidden className="size-5" /> Request a call
              </a>
            </section>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 py-6 text-sm min-[641px]:pr-40">
            <small className="text-sm">© {new Date().getFullYear()} {shop.name.replace(/ Mobiles$/, '')} <a href="/admin/mobiles" className="inline-block py-3">Mobiles</a>. All rights reserved.</small>
            <a href="#top" className="flex min-h-10 items-center gap-2 font-semibold text-white!">
              Back to top <ArrowUp aria-hidden className="size-4" />
            </a>
          </div>
        </div>
      </footer>
      {whatsappUrl && <ButtonLink variant="whatsapp" className="fixed right-6 bottom-6 z-20 hidden shadow-lg min-[641px]:inline-flex" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with A-Plus Mobiles on WhatsApp">
        <MessageCircle aria-hidden className="size-5" /> WhatsApp us
      </ButtonLink>}
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 gap-2 border-t border-border bg-white/95 px-3 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))] backdrop-blur-md min-[641px]:hidden" aria-label="Quick contact">
        <ButtonLink href="/contact#callback" size="sm" className="gap-1 px-1"><PhoneCall aria-hidden className="size-4" /> Request a call</ButtonLink>
        {whatsappUrl ? (
          <ButtonLink variant="whatsapp" size="sm" className="px-1" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle aria-hidden className="size-4" /> WhatsApp us</ButtonLink>
        ) : (
          <ButtonLink size="sm" className="gap-1 bg-navy px-1" href={contact}><MessageCircle aria-hidden className="size-4" /> Send enquiry</ButtonLink>
        )}
      </nav>
    </>
  )
}
