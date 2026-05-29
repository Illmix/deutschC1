import { useState } from 'react'
import type { MultipleChoiceQuestion } from '../../types'
import type { ExerciseResult } from './result'
import { Button } from '../ui'

// Multiple-choice question list with a single "Prüfen" check that reveals
// correctness and explanations. Used by Leseverstehen and Hörverstehen.

export default function ChoiceQuestions({
  questions,
  onChecked,
}: {
  questions: MultipleChoiceQuestion[]
  onChecked?: (r: ExerciseResult) => void
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [checked, setChecked] = useState(false)

  function check() {
    setChecked(true)
    const wrongIds: string[] = []
    let score = 0
    for (const q of questions) {
      if (answers[q.id] === q.answer) score++
      else wrongIds.push(q.id)
    }
    onChecked?.({ score, max: questions.length, wrongIds })
  }

  function reset() {
    setAnswers({})
    setChecked(false)
  }

  const allAnswered = questions.every((q) => answers[q.id])

  return (
    <div className="space-y-5">
      {questions.map((q, qi) => (
        <div key={q.id} className="rounded-lg border border-slate-200 p-4">
          <div className="mb-3 font-medium text-slate-800">
            <span className="mr-2 text-brand-600">{qi + 1}.</span>
            {q.prompt}
          </div>
          <div className="space-y-2">
            {q.options.map((o) => {
              const picked = answers[q.id] === o.id
              const isCorrect = q.answer === o.id
              let cls = 'border-slate-300 hover:border-brand-400'
              if (checked) {
                if (isCorrect) cls = 'border-green-400 bg-green-50'
                else if (picked) cls = 'border-red-400 bg-red-50'
                else cls = 'border-slate-200 opacity-70'
              } else if (picked) {
                cls = 'border-brand-500 bg-brand-50 ring-1 ring-brand-200'
              }
              return (
                <label
                  key={o.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2 text-sm transition-colors ${cls}`}
                >
                  <input
                    type="radio"
                    name={q.id}
                    checked={picked}
                    disabled={checked}
                    onChange={() => setAnswers((p) => ({ ...p, [q.id]: o.id }))}
                    className="mt-0.5"
                  />
                  <span>
                    <span className="mr-1 font-semibold uppercase text-slate-500">{o.id})</span>
                    {o.text}
                  </span>
                </label>
              )
            })}
          </div>
          {checked && q.explanation && (
            <p className="mt-3 rounded-md bg-slate-50 p-3 text-sm text-slate-600">
              <span className="font-semibold text-slate-700">Erklärung: </span>
              {q.explanation}
            </p>
          )}
        </div>
      ))}

      <div className="flex items-center gap-3">
        {!checked ? (
          <Button onClick={check} disabled={!allAnswered}>
            Prüfen
          </Button>
        ) : (
          <Button variant="secondary" onClick={reset}>
            Noch einmal
          </Button>
        )}
        {!checked && !allAnswered && (
          <span className="text-sm text-slate-400">Bitte alle Fragen beantworten.</span>
        )}
      </div>
    </div>
  )
}
