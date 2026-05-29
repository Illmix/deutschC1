import { useState } from 'react'
import type { HoerGapPart } from '../../types'
import type { ExerciseResult } from './result'
import { Button } from '../ui'

const norm = (s: string) => s.trim().toLowerCase().replace(/\s+/g, ' ')

// Teil 3: type the missing word(s) into cells. Comparison is case-insensitive
// and accepts listed alternative spellings.

export default function HoerGapFill({
  part,
  onChecked,
}: {
  part: HoerGapPart
  onChecked?: (r: ExerciseResult) => void
}) {
  const [values, setValues] = useState<Record<string, string>>({})
  const [checked, setChecked] = useState(false)

  function isCorrect(id: string): boolean {
    const item = part.items.find((i) => i.id === id)!
    const v = norm(values[id] ?? '')
    if (!v) return false
    const accepted = [item.answer, ...(item.accept ?? [])].map(norm)
    return accepted.includes(v)
  }

  function check() {
    setChecked(true)
    const wrongIds: string[] = []
    let score = 0
    for (const item of part.items) {
      if (isCorrect(item.id)) score++
      else wrongIds.push(item.id)
    }
    onChecked?.({ score, max: part.items.length, wrongIds })
  }

  function reset() {
    setValues({})
    setChecked(false)
  }

  const allFilled = part.items.every((i) => (values[i.id] ?? '').trim())

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {part.items.map((item, idx) => {
          const ok = checked && isCorrect(item.id)
          const bad = checked && !isCorrect(item.id)
          return (
            <div key={item.id} className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-slate-700">
                <span className="mr-2 font-semibold text-brand-600">{idx + 1}.</span>
                {item.label}
              </span>
              <input
                value={values[item.id] ?? ''}
                disabled={checked}
                onChange={(e) => setValues((p) => ({ ...p, [item.id]: e.target.value }))}
                className={`rounded-md border px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200 ${
                  ok
                    ? 'border-green-400 bg-green-50'
                    : bad
                      ? 'border-red-400 bg-red-50'
                      : 'border-slate-300'
                }`}
                placeholder="…"
              />
              {bad && (
                <span className="text-sm font-medium text-green-700">→ {item.answer}</span>
              )}
            </div>
          )
        })}
      </div>

      <div className="flex items-center gap-3">
        {!checked ? (
          <Button onClick={check} disabled={!allFilled}>
            Prüfen
          </Button>
        ) : (
          <Button variant="secondary" onClick={reset}>
            Noch einmal
          </Button>
        )}
      </div>
    </div>
  )
}
