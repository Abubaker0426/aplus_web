import { LockKeyhole, MessagesSquare, ScanLine } from 'lucide-react'
import { SectionHeading, width } from '@/components/common/section-heading'

const benefits = [
  { icon: ScanLine, title: 'Free repair diagnosis', text: 'Find out what’s wrong and what it would cost to fix before you decide.' },
  { icon: MessagesSquare, title: 'Advice in plain language', text: 'Describe the problem in your own words. We’ll explain the choices and what each one means for your phone.' },
  { icon: LockKeyhole, title: 'Control of your accounts', text: 'Enter your own passwords and verification codes. Keep them out of messages and enquiries.' },
]

export function WhyChooseUs() {
  return (
    <section id="why-aplus" data-reveal className="scroll-mt-24 bg-surface section-space">
      <div className={width + ' grid gap-8 md:grid-cols-[2fr_3fr] lg:gap-16'}>
        <SectionHeading label="Why A-Plus" title="What to expect at the counter" />
        <div data-stagger className="divide-y divide-slate-200">
          {benefits.map(({icon: Icon, title, text}) => (
            <div key={title} className="flex gap-4 py-5 first:pt-0 last:pb-0">
              <Icon aria-hidden className="size-11 shrink-0 rounded-xl bg-blue-100 p-2.5 text-blue-800" />
              <div>
                <h3 className="card-title">{title}</h3>
                <p className="mt-1 leading-relaxed text-body">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
