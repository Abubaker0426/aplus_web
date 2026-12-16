import { shop } from '@/lib/shop-config'
import { ClipboardCheck, KeyRound, LockKeyhole, DatabaseBackup } from 'lucide-react'
import { FaqAccordion } from '@/components/common/faq-accordion'

const steps = [
  ['Tell us what happened', 'Show us the problem or the error message. Tell us what you want to keep or move.'],
  ['Review the options', 'Ask about the cost, timing and possible impact on your files before agreeing to any changes.'],
  ['Check the result', 'Try the affected app or feature and check your important files before leaving.'],
]

const privacy = [
  { icon: KeyRound, title: 'Keep codes private', text: 'Never include passwords, PINs or verification codes in an enquiry.' },
  { icon: LockKeyhole, title: 'Stay in control', text: 'Sign in yourself and ask why access is needed before unlocking your phone.' },
  { icon: DatabaseBackup, title: 'Protect your files', text: 'Discuss backup options and what could be lost before a reset or reinstall.' },
  { icon: ClipboardCheck, title: 'Review changes', text: 'Check which files or apps are selected before approving a cleanup.' },
]

const questions = [
  ['Can you move my WhatsApp chats?', 'Bring both phones and make sure you have access to your WhatsApp number. We’ll check the available transfer options before you remove anything from the old phone.'],
  ['Can I switch from Android to iPhone?', 'Yes, we can help with the move. Some apps and data may need separate steps. Ask us before setting up the new phone.'],
  ['Could I lose data during an update?', 'An update can fail and some recovery options erase files. Back up what you can and tell us if you have no recent backup.'],
  ['What if I forgot my account password?', 'We can guide you through official account recovery. Bring access to your recovery phone or email. The account provider decides whether recovery is possible.'],
  ['Can you help if my phone keeps restarting?', 'Yes. We can check for software problems and explain whether the phone may need a hardware assessment.'],
  ['How long does a transfer take?', 'It depends on the amount of data, connection and phone condition. Tell us both models and roughly how much data you want to move for a time estimate.'],
  ['Do I need to share a password or OTP?', 'No. Enter passwords and one-time codes yourself. Keep them out of messages and screenshots.'],
  ['Can you help with unwanted pop-ups?', 'Yes. Show us when they appear so we can review the relevant apps, notifications and browser settings with you.'],
  ['How much does software assistance cost?', 'The cost depends on the device and task. Choose your issue above to request an estimate before visiting.'],
  ['Can I visit outside regular hours?', 'We’re open every day from ' + shop.hours + ', including holidays. Call ahead or request a callback to arrange an earlier or later visit.'],
] as const

export function AssistanceProcess() {
  return (
    <section data-reveal className="site-width pb-12 md:pb-16 lg:pb-20">
      <h2 data-motion-heading className="section-title">How it works</h2>
      <ol data-stagger className="mt-7 grid gap-6 md:grid-cols-3">
        {steps.map(([title,text],index) => (
          <li key={title} className="border-t border-blue-200 pt-4">
            <span className="font-bold text-primary-dark">0{index+1}</span>
            <h3 className="mt-2 text-xl font-bold">{title}</h3>
            <p className="mt-2 leading-relaxed text-body">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function PrivacySection() {
  return (
    <section data-reveal className="bg-navy section-space text-white">
      <div className="site-width">
        <h2 data-motion-heading className="section-title">Your privacy during a visit</h2>
        <div data-stagger className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {privacy.map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <Icon aria-hidden className="size-7 text-blue-300" />
              <h3 className="mt-4 text-xl font-bold">{title}</h3>
              <p className="mt-2 leading-relaxed text-blue-100">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SoftwareFaq() {
  return (
    <section data-reveal className="bg-surface section-space">
      <div className="site-width grid gap-7 md:grid-cols-[2fr_3fr]">
        <h2 data-motion-heading className="section-title">Software help FAQs</h2>
        <FaqAccordion questions={questions} />
      </div>
    </section>
  )
}
