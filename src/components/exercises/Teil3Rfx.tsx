import { useState } from 'react'
import type { RfxExercise, RfxValue } from '../../types'
import type { ExerciseResult } from './result'
import { Button } from '../ui'

// Leseverstehen Teil 3: for each statement choose Richtig / Falsch / Nicht im
// Text, then answer the headline question. "Prüfen" marks everything and reveals
// the correct values.

const RFX: Array<{ v: RfxValue; label: string; short: string }> = [
  { v: 'R', label: 'Richtig', short: 'R' },
  { v: 'F', label: 'Falsch', short: 'F' },
  { v: 'X', label: 'Nicht im Text', short: 'X' },
]

export default function Teil3Rfx({
  exercise,
  onChecked,
}: {
  exercise: RfxExercise
  onChecked?: (r: ExerciseResult) => void
}) {
  const [answers, setAnswers] = useState<Record<number, RfxValue>>({})
  const [headline, setHeadline] = useState<string>('')
  const [checked, setChecked] = useState(false)

  const total = exercise.statements.length + (exercise.headline ? 1 : 0)
  const allAnswered =
    exercise.statements.every((s) => answers[s.n]) && (!exercise.headline || headline)

  function check() {
    setChecked(true)
    const wrongIds: string[] = []
    let score = 0
    for (const s of exercise.statements) {
      if (answers[s.n] === s.answer) score++
      else wrongIds.push(String(s.n))
    }
    if (exercise.headline) {
      if (headline === exercise.headline.answer) score++
      else wrongIds.push('h24')
    }
    onChecked?.({ score, max: total, wrongIds })
  }

  function reset() {
    setAnswers({})
    setHeadline('')
    setChecked(false)
  }

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        {exercise.statements.map((s) => {
          const picked = answers[s.n]
          return (
            <div key={s.n} className="rounded-lg border border-slate-200 p-3">
              <div className="mb-2 flex gap-2 text-sm text-slate-800">
                <span className="font-semibold text-brand-600">{s.n}</span>
                <span>{s.text}</span>
              </div>
              <div className="flex gap-2">
                {RFX.map((o) => {
                  const isPicked = picked === o.v
                  const isCorrect = s.answer === o.v
                  let cls = 'border-slate-300 text-slate-600 hover:border-brand-400'
                  if (checked) {
                    if (isCorrect) cls = 'border-green-400 bg-green-50 text-green-800'
                    else if (isPicked) cls = 'border-red-400 bg-red-50 text-red-800'
                    else cls = 'border-slate-200 text-slate-400'
                  } else if (isPicked) {
                    cls = 'border-brand-500 bg-brand-50 text-brand-700 ring-1 ring-brand-200'
                  }
                  return (
                    <button
                      key={o.v}
                      disabled={checked}
                      onClick={() => setAnswers((p) => ({ ...p, [s.n]: o.v }))}
                      className={`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${cls}`}
                      title={o.label}
                    >
                      <span className="font-bold">{o.short}</span>
                      <span className="ml-1 hidden text-xs sm:inline">{o.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>

      {exercise.headline && (
        <div className="rounded-lg border border-brand-200 bg-brand-50/40 p-4">
          <div className="mb-2 font-medium text-slate-800">
            <span className="mr-2 text-brand-600">{exercise.headline.n}</span>
            {exercise.headline.prompt}
          </div>
          <div className="space-y-2">
            {exercise.headline.options.map((o) => {
              const picked = headline === o.id
              const isCorrect = exercise.headline!.answer === o.id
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
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border bg-white px-3 py-2 text-sm transition-colors ${cls}`}
                >
                  <input
                    type="radio"
                    name="headline"
                    checked={picked}
                    disabled={checked}
                    onChange={() => setHeadline(o.id)}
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
        </div>
      )}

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
          <span className="text-sm text-slate-400">
            R = Richtig · F = Falsch · X = Nicht im Text
          </span>
        )}
      </div>
    </div>
  )
}
