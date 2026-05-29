import { Fragment, useMemo, useState } from 'react'
import type { SbTask } from '../../types'
import type { ExerciseResult } from './result'
import { Button } from '../ui'

// Sprachbausteine: continuous text with clickable gaps. Clicking a gap reveals a
// 4-option dropdown. "Prüfen" marks each gap right/wrong and shows the relevant
// grammar rule in the side panel.

interface Token {
  text?: string
  gap?: number
}

function tokenize(text: string): Token[] {
  const parts: Token[] = []
  const re = /\{\{(\d+)\}\}/g
  let last = 0
  let m: RegExpExecArray | null
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index) })
    parts.push({ gap: Number(m[1]) })
    last = re.lastIndex
  }
  if (last < text.length) parts.push({ text: text.slice(last) })
  return parts
}

export default function SbGapText({
  task,
  onChecked,
}: {
  task: SbTask
  onChecked?: (r: ExerciseResult) => void
}) {
  const tokens = useMemo(() => tokenize(task.text), [task.text])
  const gapById = useMemo(() => new Map(task.gaps.map((g) => [g.n, g])), [task.gaps])

  const [answers, setAnswers] = useState<Record<number, string>>({})
  const [openGap, setOpenGap] = useState<number | null>(null)
  const [activeRule, setActiveRule] = useState<number | null>(null)
  const [checked, setChecked] = useState(false)

  const optText = (n: number, id: string | undefined) =>
    gapById.get(n)?.options.find((o) => o.id === id)?.text ?? ''

  function gapStateClass(n: number): string {
    const g = gapById.get(n)
    if (checked && g) {
      return answers[n] === g.answer
        ? 'border-green-400 bg-green-50 text-green-800'
        : 'border-red-400 bg-red-50 text-red-800'
    }
    if (answers[n]) return 'border-brand-400 bg-brand-50 text-brand-700'
    return 'border-dashed border-slate-400 bg-white text-slate-500 hover:border-brand-400'
  }

  function check() {
    setChecked(true)
    setOpenGap(null)
    const wrongIds: string[] = []
    let score = 0
    for (const g of task.gaps) {
      if (answers[g.n] === g.answer) score++
      else wrongIds.push(String(g.n))
    }
    // open the first wrong rule by default
    setActiveRule(wrongIds.length ? Number(wrongIds[0]) : task.gaps[0].n)
    onChecked?.({ score, max: task.gaps.length, wrongIds })
  }

  function reset() {
    setAnswers({})
    setChecked(false)
    setOpenGap(null)
    setActiveRule(null)
  }

  const allAnswered = task.gaps.every((g) => answers[g.n])
  const ruleGap = activeRule != null ? gapById.get(activeRule) : null

  return (
    <div className="grid h-full grid-cols-1 gap-6 lg:grid-cols-[1fr_20rem]">
      {/* Text with inline gaps */}
      <div className="overflow-y-auto rounded-lg border border-slate-200 bg-white p-6 text-[15px] leading-[2] text-slate-800">
        {tokens.map((tk, i) => {
          if (tk.text != null)
            return (
              <Fragment key={i}>
                {tk.text.split('\n\n').map((para, pi, arr) => (
                  <Fragment key={pi}>
                    {para}
                    {pi < arr.length - 1 && (
                      <>
                        <br />
                        <br />
                      </>
                    )}
                  </Fragment>
                ))}
              </Fragment>
            )
          const n = tk.gap!
          if (n === 0)
            return (
              <span
                key={i}
                className="mx-1 inline-block rounded border border-slate-300 bg-slate-100 px-2 py-0.5 text-sm text-slate-600"
              >
                (0) {task.example?.text}
              </span>
            )
          const g = gapById.get(n)
          if (!g) return null
          const open = openGap === n
          return (
            <span key={i} className="relative mx-1 inline-block align-baseline">
              <button
                onClick={() => {
                  if (checked) {
                    setActiveRule(n)
                  } else {
                    setOpenGap(open ? null : n)
                  }
                }}
                className={`inline-flex min-w-[6rem] items-center justify-between gap-2 rounded border px-2 py-0.5 text-sm transition-colors ${gapStateClass(
                  n,
                )}`}
              >
                <span className="text-xs font-semibold">{n}</span>
                <span>{answers[n] ? optText(n, answers[n]) : '—'}</span>
              </button>
              {checked && answers[n] !== g.answer && (
                <span className="ml-1 text-xs font-semibold text-green-700">
                  ✓ {g.options.find((o) => o.id === g.answer)?.text}
                </span>
              )}
              {open && !checked && (
                <div className="absolute left-0 top-full z-20 mt-1 w-56 rounded-lg border border-slate-200 bg-white p-1 shadow-lg">
                  {g.options.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => {
                        setAnswers((p) => ({ ...p, [n]: o.id }))
                        setOpenGap(null)
                      }}
                      className={`flex w-full items-start gap-2 rounded px-2 py-1.5 text-left text-sm hover:bg-brand-50 ${
                        answers[n] === o.id ? 'bg-brand-50' : ''
                      }`}
                    >
                      <span className="font-semibold uppercase text-brand-600">{o.id})</span>
                      {o.text}
                    </button>
                  ))}
                </div>
              )}
            </span>
          )
        })}
      </div>

      {/* Side panel: instructions / grammar rule */}
      <aside className="flex flex-col gap-3 overflow-y-auto">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-2">
            {!checked ? (
              <Button onClick={check} disabled={!allAnswered}>
                Prüfen
              </Button>
            ) : (
              <Button variant="secondary" onClick={reset}>
                Noch einmal
              </Button>
            )}
          </div>
          {!checked && !allAnswered && (
            <p className="mt-2 text-xs text-slate-400">
              {task.gaps.filter((g) => answers[g.n]).length}/{task.gaps.length} Lücken gefüllt.
            </p>
          )}
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <h3 className="mb-2 text-sm font-semibold text-slate-700">Grammatikregel</h3>
          {ruleGap ? (
            <div className="space-y-2 text-sm">
              <div className="font-medium text-brand-700">Lücke {ruleGap.n}</div>
              <p className="text-slate-600">{ruleGap.rule}</p>
              <p className="text-xs text-slate-500">
                Richtig:{' '}
                <span className="font-semibold">
                  {ruleGap.options.find((o) => o.id === ruleGap.answer)?.text}
                </span>
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-400">
              Nach dem Prüfen erscheint hier die Regel zur angeklickten Lücke.
            </p>
          )}
        </div>
      </aside>
    </div>
  )
}
