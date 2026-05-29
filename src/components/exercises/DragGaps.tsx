import { useMemo, useState } from 'react'
import type { DragGapExercise } from '../../types'
import type { ExerciseResult } from './result'
import { Button } from '../ui'

// Drag the lettered sentence chips into the numbered gaps in the text.
// Also supports click-to-place: select a chip, then click a gap.

export default function DragGaps({
  exercise,
  onChecked,
}: {
  exercise: DragGapExercise
  /** Restrict interaction to these gap numbers (Arbeit an Fehlern). */
  onChecked?: (r: ExerciseResult) => void
}) {
  const gapNumbers = useMemo(
    () =>
      exercise.segments
        .filter((s): s is { gap: number } => 'gap' in s && s.gap !== 0)
        .map((s) => s.gap),
    [exercise],
  )

  const [placement, setPlacement] = useState<Record<number, string | undefined>>({})
  const [selected, setSelected] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)

  const placedIds = new Set(Object.values(placement).filter(Boolean) as string[])
  const pool = exercise.options.filter((o) => !placedIds.has(o.id))

  function place(optionId: string, gap: number) {
    setPlacement((prev) => {
      const next: Record<number, string | undefined> = { ...prev }
      // remove option from any gap it currently occupies
      for (const k of Object.keys(next)) {
        if (next[Number(k)] === optionId) next[Number(k)] = undefined
      }
      next[gap] = optionId
      return next
    })
    setSelected(null)
  }

  function clearGap(gap: number) {
    setPlacement((prev) => ({ ...prev, [gap]: undefined }))
  }

  function onGapClick(gap: number) {
    if (checked) return
    if (selected) place(selected, gap)
    else if (placement[gap]) clearGap(gap)
  }

  function check() {
    setChecked(true)
    const wrongIds: string[] = []
    let score = 0
    for (const gap of gapNumbers) {
      if (placement[gap] && placement[gap] === exercise.solution[gap]) score++
      else wrongIds.push(String(gap))
    }
    onChecked?.({ score, max: gapNumbers.length, wrongIds })
  }

  function reset() {
    setPlacement({})
    setSelected(null)
    setChecked(false)
  }

  const optionText = (id: string | undefined) =>
    exercise.options.find((o) => o.id === id)?.text ?? ''

  function gapState(gap: number): 'empty' | 'filled' | 'correct' | 'wrong' {
    if (!checked) return placement[gap] ? 'filled' : 'empty'
    return placement[gap] === exercise.solution[gap] ? 'correct' : 'wrong'
  }

  const gapClasses: Record<string, string> = {
    empty: 'border-dashed border-brand-300 bg-brand-50 text-brand-700',
    filled: 'border-brand-400 bg-white text-slate-700',
    correct: 'border-green-400 bg-green-50 text-green-800',
    wrong: 'border-red-400 bg-red-50 text-red-800',
  }

  const allPlaced = gapNumbers.every((g) => placement[g])

  return (
    <div className="grid h-full grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Left half: reading text with inline drop zones */}
      <div className="reading space-y-3 overflow-y-auto rounded-lg border border-slate-200 bg-white p-5 text-[15px] leading-relaxed text-slate-800">
        {exercise.segments.map((seg, i) => {
          if ('text' in seg) return <span key={i}>{seg.text} </span>
          if (seg.gap === 0) {
            return (
              <span
                key={i}
                className="mx-1 inline-block rounded-md border border-slate-300 bg-slate-100 px-2 py-1 text-sm text-slate-600"
              >
                (0) {exercise.example?.optionText}
              </span>
            )
          }
          const gap = seg.gap
          const state = gapState(gap)
          return (
            <span
              key={i}
              onClick={() => onGapClick(gap)}
              onDragOver={(e) => {
                if (!checked) e.preventDefault()
              }}
              onDrop={(e) => {
                e.preventDefault()
                if (checked) return
                const id = e.dataTransfer.getData('text/plain')
                if (id) place(id, gap)
              }}
              className={`mx-1 inline-flex min-h-[2.25rem] min-w-[7rem] max-w-full cursor-pointer items-center gap-1 rounded-md border px-2 py-1 align-middle text-sm transition-colors ${gapClasses[state]}`}
              title={checked ? '' : 'Klicken oder Satz hierher ziehen'}
            >
              <span className="font-semibold">({gap})</span>
              {placement[gap] ? (
                <span>
                  <span className="mr-1 font-semibold uppercase">{placement[gap]}.</span>
                  {optionText(placement[gap])}
                </span>
              ) : (
                <span className="italic opacity-70">Lücke</span>
              )}
              {checked && state === 'wrong' && (
                <span className="ml-1 text-xs font-semibold text-green-700">
                  → richtig: {exercise.solution[gap].toUpperCase()}
                </span>
              )}
            </span>
          )
        })}
      </div>

      {/* Right half: sentence pool + controls */}
      <div className="flex flex-col gap-4 overflow-y-auto">
        <div className="mb-1 text-sm font-semibold text-slate-500">
          Sätze {checked ? '(geprüft)' : '— ziehen oder anklicken, dann Lücke wählen'}
        </div>
        <div className="flex flex-col gap-2">
          {pool.map((o) => (
            <button
              key={o.id}
              draggable={!checked}
              onDragStart={(e) => e.dataTransfer.setData('text/plain', o.id)}
              onClick={() => !checked && setSelected(selected === o.id ? null : o.id)}
              disabled={checked}
              className={`max-w-md rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                selected === o.id
                  ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-200'
                  : 'border-slate-300 bg-white hover:border-brand-400'
              }`}
            >
              <span className="mr-1 font-semibold uppercase text-brand-600">{o.id}.</span>
              {o.text}
            </button>
          ))}
          {pool.length === 0 && (
            <span className="text-sm italic text-slate-400">Alle Sätze platziert.</span>
          )}
        </div>

        <div className="flex items-center gap-3">
        {!checked ? (
          <Button onClick={check} disabled={!allPlaced}>
            Prüfen
          </Button>
        ) : (
          <Button variant="secondary" onClick={reset}>
            Noch einmal
          </Button>
        )}
          {!checked && !allPlaced && (
            <span className="text-sm text-slate-400">Alle Lücken füllen, um zu prüfen.</span>
          )}
        </div>
      </div>
    </div>
  )
}
