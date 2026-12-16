import { Plus } from 'lucide-react'

type Question = readonly [question: string, answer: string]

export function FaqAccordion({ questions }: { questions: readonly Question[] }) {
  return (
    <div data-stagger className="divide-y divide-slate-200 border-y border-border">
      {questions.map(([question, answer]) => (
        <details key={question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 [&::-webkit-details-marker]:hidden">
            {question}
            <Plus aria-hidden className="size-5 shrink-0 text-primary-dark group-open:rotate-45 motion-safe:transition-transform" />
          </summary>
          <p className="pb-5 leading-relaxed text-body">{answer}</p>
        </details>
      ))}
    </div>
  )
}
