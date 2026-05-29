import { useState } from 'react'
import { sections } from '../content'
import { PageHeader } from '../components/ui'
import ChoiceQuestions from '../components/exercises/ChoiceQuestions'
import ResultBanner from '../components/exercises/ResultBanner'
import { useAttempts } from '../hooks'
import { buildRetryQuestions } from '../retry'
import type { Attempt, MultipleChoiceQuestion } from '../types'
import type { ExerciseResult } from '../components/exercises/result'

const sectionTitle = (id: string) => sections.find((s) => s.id === id)?.title ?? id

function fmtDate(ms: number) {
  return new Date(ms).toLocaleString('de-DE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function Verlauf() {
  const { attempts, loading, remove } = useAttempts()
  const [modal, setModal] = useState<
    | { type: 'essay'; title: string; text: string; words: number }
    | { type: 'retry'; title: string; questions: MultipleChoiceQuestion[] }
    | null
  >(null)
  const [retryResult, setRetryResult] = useState<ExerciseResult | null>(null)

  function openEssay(a: Attempt) {
    const d = a.detail as { text?: string; words?: number } | undefined
    setModal({ type: 'essay', title: a.taskTitle, text: d?.text ?? '', words: d?.words ?? 0 })
  }

  function openRetry(a: Attempt) {
    const qs = buildRetryQuestions(a)
    if (!qs || qs.length === 0) return
    setRetryResult(null)
    setModal({ type: 'retry', title: a.taskTitle, questions: qs })
  }

  return (
    <div className="flex min-h-screen flex-col">
      <PageHeader title="История и анализ" titleRu="Verlauf & Analyse" />

      <div className="px-8 py-6">
        {loading ? (
          <p className="text-sm text-slate-400">Lade…</p>
        ) : attempts.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            Noch keine Versuche. Bearbeite eine Aufgabe, um deinen Verlauf zu sehen.
          </div>
        ) : (
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-400">
                <tr>
                  <th className="px-4 py-3">Datum</th>
                  <th className="px-4 py-3">Teil</th>
                  <th className="px-4 py-3">Aufgabe</th>
                  <th className="px-4 py-3">Ergebnis</th>
                  <th className="px-4 py-3 text-right">Aktionen</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attempts.map((a) => {
                  const hasScore = a.maxScore > 0
                  const pct = hasScore ? Math.round((a.score / a.maxScore) * 100) : null
                  const isEssay = a.section === 'schreiben'
                  const canRetry = (buildRetryQuestions(a)?.length ?? 0) > 0
                  return (
                    <tr key={a.id} className="hover:bg-slate-50">
                      <td className="whitespace-nowrap px-4 py-3 text-slate-500">
                        {fmtDate(a.date)}
                      </td>
                      <td className="px-4 py-3 text-slate-600">{sectionTitle(a.section)}</td>
                      <td className="px-4 py-3 font-medium text-slate-800">{a.taskTitle}</td>
                      <td className="px-4 py-3">
                        {hasScore ? (
                          <span
                            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                              (pct ?? 0) >= 60
                                ? 'bg-green-100 text-green-700'
                                : 'bg-amber-100 text-amber-700'
                            }`}
                          >
                            {a.score}/{a.maxScore} · {pct}%
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">
                            {a.section === 'sprechen' ? 'Aufnahme' : 'Text'}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-2">
                          {isEssay && (
                            <button
                              onClick={() => openEssay(a)}
                              className="text-brand-600 hover:underline"
                            >
                              Essay öffnen
                            </button>
                          )}
                          {canRetry && (
                            <button
                              onClick={() => openRetry(a)}
                              className="text-brand-600 hover:underline"
                            >
                              Работа над ошибками
                            </button>
                          )}
                          <button
                            onClick={() => remove(a.id)}
                            className="text-red-500 hover:underline"
                          >
                            Löschen
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setModal(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between">
              <h2 className="text-lg font-semibold text-slate-900">
                {modal.type === 'retry' ? 'Работа над ошибками — ' : ''}
                {modal.title}
              </h2>
              <button
                onClick={() => setModal(null)}
                className="rounded-lg px-2 py-1 text-slate-400 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            {modal.type === 'essay' ? (
              <div>
                <p className="mb-2 text-xs text-slate-400">{modal.words} Wörter</p>
                <div className="whitespace-pre-wrap rounded-lg border border-slate-200 bg-slate-50 p-4 font-serif text-[15px] leading-relaxed text-slate-800">
                  {modal.text || <span className="italic text-slate-400">Kein Text.</span>}
                </div>
              </div>
            ) : (
              <div>
                <p className="mb-3 text-sm text-slate-500">
                  Nur die Aufgaben, die du falsch hattest ({modal.questions.length}).
                </p>
                {retryResult && <ResultBanner result={retryResult} className="mb-3" />}
                <ChoiceQuestions
                  key={modal.title}
                  questions={modal.questions}
                  onChecked={setRetryResult}
                />
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
