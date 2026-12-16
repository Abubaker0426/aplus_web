import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { ArrowRight, CircleHelp } from 'lucide-react'
import { problems, services, type Enquire } from './data/services'

const quick = ['setup', 'transfer', 'chats', 'performance', 'cleanup', 'other']

export function SoftwareFinder({ enquire }: { enquire: Enquire }) {
  const [platform, setPlatform] = useState('Not sure')
  const [issue, setIssue] = useState('')
  const problem = problems.find(item => item.label === issue)
  const service = services.find(item => item.id === problem?.service)
  const device = platform === 'Not sure' ? 'I’m not sure which system my phone uses.' : 'My device runs ' + (platform === 'iPhone' ? 'iOS (iPhone)' : 'Android') + '.'

  return (
    <section data-reveal className="site-width section-space" aria-labelledby="help-title">
      <h2 data-motion-heading id="help-title" className="section-title">What do you need help with?</h2>
      <div data-stagger className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {quick.map(id => {
          const choice = problems.find(item => item.service === id)!
          const Icon = services.find(item => item.id === id)?.icon ?? CircleHelp
          return (
            <button key={id} type="button" aria-pressed={issue === choice.label}
              className="flex cursor-pointer flex-col items-start gap-3 rounded-2xl border border-border p-4 text-left font-semibold aria-pressed:border-blue-600 aria-pressed:bg-blue-50"
              onClick={() => {
                setIssue(choice.label)
                document.getElementById('software-finder')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
                document.getElementById('software-issue')?.focus({ preventScroll: true })
              }}>
              <Icon aria-hidden className="size-6 text-primary-dark" />{choice.label}
            </button>
          )
        })}
      </div>

      <form data-reveal id="software-finder" className="mt-6 grid scroll-mt-28 gap-6 rounded-3xl bg-tint p-5 md:grid-cols-2 md:p-8"
        onSubmit={event => {
          event.preventDefault()
          enquire('Hi A-Plus, I need help with the following: ' + issue + '. ' + device + ' Could you confirm what to bring, the likely cost and when I can visit?')
        }}>
        <div>
          <fieldset>
            <legend className="text-lg font-bold">Which phone are you using?</legend>
            <div data-stagger className="mt-3 flex flex-wrap gap-2">
              {['Android', 'iPhone', 'Not sure'].map(value => (
                <label key={value} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-border bg-white px-3 text-sm font-semibold has-checked:border-blue-700 has-checked:text-blue-800">
                  <input type="radio" name="platform" className="accent-blue-700" checked={platform === value} onChange={() => setPlatform(value)} />{value}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="mt-5 block font-semibold" htmlFor="software-issue">What’s happening?</label>
          <select data-motion-item id="software-issue" required value={issue} onChange={event => setIssue(event.target.value)}
            className="form-control mt-2">
            <option value="" disabled>Choose your issue</option>
            {problems.map(item => <option key={item.label}>{item.label}</option>)}
          </select>
        </div>
        <div data-motion-item className="flex flex-col items-start justify-center gap-4 rounded-2xl bg-white p-5">
          <div aria-live="polite" aria-atomic="true">
            <h3 className="text-xl font-bold">{service?.title ?? (issue ? 'Talk to the team' : 'Find the right service')}</h3>
            <p className="mt-2 leading-relaxed text-body">{service?.bring ?? (issue ? 'Bring your phone and tell us what changed or when the issue started.' : 'Choose an issue to see what to bring and how to prepare. Choose “Something else” if you’re unsure.')}</p>
            {service && <p className="mt-2 text-sm leading-relaxed text-blue-800">{service.backup}</p>}
          </div>
          <Button data-motion-action type="submit">Get assistance <ArrowRight aria-hidden className="size-5" /></Button>
        </div>
      </form>
    </section>
  )
}
