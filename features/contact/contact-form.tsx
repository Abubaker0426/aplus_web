'use client'

import { Button } from '@/components/ui/button'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2, LoaderCircle } from 'lucide-react'
import { submitContact } from '@/lib/actions/contact'
import { methods, parseEnquiry, times, topics, type Errors, type Topic } from '@/lib/enquiries'

const field = 'form-control'
const label = 'grid min-w-0 content-start gap-2 text-[15px] font-semibold text-slate-800'

type ContactFormProps = {
  initialTopic?: '' | Topic
  initialMessage?: string
  callbackOnly?: boolean
  reveal?: true
}

export function ContactForm({ initialTopic = '', initialMessage = '', callbackOnly = false, reveal }: ContactFormProps) {
  const [method, setMethod] = useState('Call')
  const [topic, setTopic] = useState<string>(callbackOnly ? 'Request a callback' : initialTopic)
  const [pending, setPending] = useState(false)
  const [errors, setErrors] = useState<Errors>({})
  const [failure, setFailure] = useState('')
  const [reference, setReference] = useState('')
  const requestId = useRef('')
  const busy = useRef(false)
  const callback = topic === 'Request a callback'
  const prefix = callbackOnly ? 'callback-' : 'contact-'

  useEffect(() => {
    if (callbackOnly || initialTopic) return
    function directions() {
      if (location.hash !== '#directions') return
      setTopic('Directions')
      setErrors({})
      requestId.current = ''
      const message = document.getElementById('contact-message') as HTMLTextAreaElement | null
      if (message && !message.value) message.value = 'Please send me directions to the shop.'
      document.getElementById('contact-form')?.scrollIntoView()
      history.replaceState(history.state, '', location.pathname + location.search + '#contact-form')
    }
    directions()
    window.addEventListener('hashchange', directions)
    return () => window.removeEventListener('hashchange', directions)
  }, [callbackOnly, initialTopic])

  function validation(key: keyof Errors) {
    return {
      id: prefix + key,
      'aria-invalid': Boolean(errors[key]),
      'aria-describedby': errors[key] ? prefix + key + '-error' : undefined,
    }
  }

  function hint(key: keyof Errors) {
    return errors[key] && <span id={prefix + key + '-error'} className="text-sm font-medium text-red-700">{errors[key]}</span>
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    const { errors: invalid } = parseEnquiry(data)
    setErrors(invalid)
    setFailure('')
    const first = Object.keys(invalid)[0]
    if (first) {
      form.querySelector<HTMLElement>('[name="' + first + '"]')?.focus()
      return
    }
    busy.current = true
    setPending(true)
    try {
      if (!requestId.current) {
        requestId.current = Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2, '0')).join('')
      }
      data.set('requestId', requestId.current)
      data.set('source', window.location.pathname)
      const result = await submitContact(data)
      if ('reference' in result) {
        setReference(result.reference)
        requestId.current = ''
      } else {
        setErrors(result.fields ?? {})
        setFailure(result.error)
      }
    } catch {
      setFailure('We couldn’t confirm delivery. Please retry with the same details.')
    } finally {
      busy.current = false
      setPending(false)
    }
  }

  if (reference) return (
    <div id={callbackOnly ? 'callback-form' : 'contact-form'} role="status" className="rounded-3xl bg-tint p-8 text-center motion-safe:animate-in motion-safe:fade-in">
      <CheckCircle2 aria-hidden className="mx-auto size-12 text-emerald-700" />
      <h2 className="mt-4 text-2xl font-bold">Enquiry received</h2>
      <p className="my-4">Keep your reference <strong>{reference}</strong> for follow-up.</p>
      <button className="min-h-11 cursor-pointer font-bold text-primary-dark" onClick={() => {
        setReference('')
        setTopic(callbackOnly ? 'Request a callback' : initialTopic)
        setMethod('Call')
      }}>New enquiry</button>
    </div>
  )

  return (
    <form data-reveal={reveal} id={callbackOnly ? 'callback-form' : 'contact-form'} noValidate onSubmit={send}
      onChange={() => { setErrors({}); setFailure(''); requestId.current = '' }}
      className="min-w-0 scroll-mt-28 rounded-3xl border border-border bg-white p-5 text-heading shadow-sm md:p-8">
      <h2 data-motion-heading={reveal} className="mb-6 text-2xl font-bold tracking-tight md:text-3xl">{callbackOnly ? 'Request a call' : 'Send an enquiry'}</h2>
      <fieldset data-stagger={reveal} disabled={pending} className="grid min-w-0 gap-5">
        {callbackOnly ? <input type="hidden" name="topic" value={topic} /> : (
          <label className={label}>What do you need help with?
            <select {...validation('topic')} name="topic" className={field} required value={topic} onChange={e => {
              setTopic(e.target.value)
              if (e.target.value === 'Request a callback') setMethod('Call')
            }}>
              <option value="" disabled>Choose an enquiry type</option>
              {topics.map(item => <option key={item}>{item}</option>)}
            </select>
            {hint('topic')}
          </label>
        )}
        {!callback && (
          <fieldset>
            <legend className="mb-2 font-semibold">How should we reply?</legend>
            <div className="flex flex-wrap gap-2">
              {methods.map(item => (
                <label key={item} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-border px-4 font-medium has-checked:border-blue-600 has-checked:bg-blue-50">
                  <input type="radio" name="method" value={item} checked={item === method} onChange={() => setMethod(item)} className="accent-blue-700" />{item}
                </label>
              ))}
            </div>
            {hint('method')}
          </fieldset>
        )}
        <div className={'grid min-w-0 gap-4 ' + (callbackOnly ? '' : 'sm:grid-cols-2')}>
          <label className={label}>Your name
            <input {...validation('name')} className={field} name="name" autoComplete="name" maxLength={120} required />
            {hint('name')}
          </label>
          <label className={label}>{method === 'WhatsApp' ? 'WhatsApp number' : 'Phone number'}{method === 'Email' && ' (optional)'}
            <input {...validation('phone')} className={field} name="phone" type="tel" autoComplete="tel" maxLength={32} required={method !== 'Email'} />
            {hint('phone')}
          </label>
          {!callback && <label className={label}>Email address{method !== 'Email' && ' (optional)'}
            <input {...validation('email')} className={field} name="email" type="email" autoComplete="email" maxLength={254} required={method === 'Email'} />
            {hint('email')}
          </label>}
          {method === 'Call' && <label className={label}>Preferred time (optional)
            <select {...validation('callbackTime')} className={field} name="callbackTime">
              {times.map(time => <option key={time}>{time}</option>)}
            </select>
            {hint('callbackTime')}
          </label>}
        </div>
        <label className={callback ? 'hidden' : label}>Phone model (optional)
          <input {...validation('model')} className={field} name="model" maxLength={100} disabled={callback} />
          {hint('model')}
        </label>
        <label className={callback ? 'hidden' : label}>Message
          <textarea {...validation('message')} className={field} name="message" rows={4} maxLength={2000} defaultValue={initialMessage} required={!callback} disabled={callback} />
          {hint('message')}
        </label>
        <input name="companyWebsite" type="text" hidden tabIndex={-1} autoComplete="off" aria-hidden />
        <p className="text-sm leading-relaxed text-body">{callback ? 'We’ll use your number to return your call. Your preferred time is a request.' : 'Keep passwords, PINs and verification codes out of your message.'}</p>
        {failure && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{failure}</p>}
        <Button type="submit">
          {pending ? <>Sending… <LoaderCircle aria-hidden className="size-5 motion-safe:animate-spin" /></> : <>{callback ? 'Request callback' : 'Send enquiry'} <ArrowRight aria-hidden className="size-5" /></>}
        </Button>
      </fieldset>
    </form>
  )
}
