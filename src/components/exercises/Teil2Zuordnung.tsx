import { useState } from 'react'
import type { ZuordnungExercise } from '../../types'
import type { ExerciseResult } from './result'
import { Button } from '../ui'

// Leseverstehen Teil 2: match each question (7–12) to the paragraph (A–E) that
// answers it. Pick a letter per question, then "Prüfen".

export default function Teil2Zuordnung({
  exercise,
  onChecked,
}: {
  exercise: ZuordnungExercise
  onChecked?: (r: ExerciseResult) => void
}) {
  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [checked, setChecked] = useState(false)

  const allAnswered = exercise.questions.every((q) => answers[q.n])

  function check() {
    setChecked(true)
    const wrongIds: string[] = []
    let score = 0
    for (const q of exercise.questions) {
      if (answers[q.n] === q.answer) score++
      else wrongIds.push(String(q.n))
    }
    onChecked?.({ score, max: exercise.questions.length, wrongIds })
  }

  function reset() {
    setAnswers({})
    setChecked(false)
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        {exercise.questions.map((q) => (
          <div key={q.n} className="rounded-lg border border-slate-200 p-3">
            <div className="mb-2 flex gap-2 text-sm text-slate-800">
              <span className="font-semibold text-brand-600">{q.n}</span>
              <span>{q.prompt}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {exercise.letters.map((L) => {
                const picked = answers[q.n] === L
                const isCorrect = q.answer === L
                let cls = 'border-slate-300 text-slate-600 hover:border-brand-400'
                if (checked) {
                  if (isCorrect) cls = 'border-green-400 bg-green-50 text-green-800'
                  else if (picked) cls = 'border-red-400 bg-red-50 text-red-800'
                  else cls = 'border-slate-200 text-slate-400'
                } else if (picked) {
                  cls = 'border-brand-500 bg-brand-50 text-brand-700 ring-1 ring-brand-200'
                }
                return (
                  <button
                    key={L}
                    disabled={checked}
                    onClick={() => setAnswers((p) => ({ ...p, [q.n]: L }))}
                    className={`h-9 w-9 rounded-md border text-sm font-bold transition-colors ${cls}`}
                  >
                    {L}
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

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
        {!checked && (
          <span className="text-sm text-slate-400">
            Wähle pro Frage den passenden Abschnitt (A–E).
          </span>
        )}
      </div>
    </div>
  )
}
