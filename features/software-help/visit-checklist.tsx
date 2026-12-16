import { useState } from 'react'

const items = [
  'Bring your phone and charging cable.',
  'For a transfer, bring both phones.',
  'Charge your devices before you leave.',
  'Back up important files if you can.',
  'Have access to your registered number or recovery email.',
  'Bring proof of ownership for account assistance.',
]

export function VisitChecklist() {
  const [checked, setChecked] = useState<string[]>([])
  return (
    <section data-reveal className="site-width grid gap-8 section-space md:grid-cols-[2fr_3fr]">
      <div>
        <h2 data-motion-heading className="section-title">Before you visit</h2>
        <p className="mt-3 text-body">Tick the items that apply to your visit.</p>
        <p className="mt-5 font-semibold text-primary-dark" aria-live="polite">{checked.length} of {items.length} checked</p>
        <progress data-motion-item className="mt-2 block h-2 w-full max-w-xs accent-blue-700" aria-label="Preparation progress" value={checked.length} max={items.length} />
        <button data-motion-action type="button" disabled={!checked.length} onClick={() => setChecked([])}
          className="mt-2 min-h-11 cursor-pointer text-sm font-bold text-primary-dark disabled:cursor-default disabled:text-slate-500">Reset checklist</button>
      </div>
      <div data-stagger className="divide-y divide-slate-200 border-y border-border">
        {items.map(item => (
          <label key={item} className="flex cursor-pointer items-center gap-4 py-4 font-medium has-checked:text-blue-800">
            <input type="checkbox" checked={checked.includes(item)} className="size-5 shrink-0 accent-blue-700"
              onChange={() => setChecked(previous => previous.includes(item) ? previous.filter(value => value !== item) : [...previous, item])} />
            {item}
          </label>
        ))}
      </div>
    </section>
  )
}
