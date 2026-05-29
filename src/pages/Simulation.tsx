import { useEffect, useRef, useState } from 'react'
import { hoerTasks, lesenTasks, sbTasks, schreibenTopics, sprechenTopics } from '../content'
import { Button, PageHeader } from '../components/ui'
import DragGaps from '../components/exercises/DragGaps'
import SbGapText from '../components/exercises/SbGapText'
import ChoiceQuestions from '../components/exercises/ChoiceQuestions'
import HoerGapFill from '../components/exercises/HoerGapFill'
import AudioPlayer from '../components/AudioPlayer'
import { makeId, useAttempts } from '../hooks'
import type { ExerciseResult } from '../components/exercises/result'

const TOTAL_MINUTES = 90

const steps = [
  { key: 'lesen', label: 'Leseverstehen' },
  { key: 'sprachbausteine', label: 'Sprachbausteine' },
  { key: 'hoeren', label: 'Hörverstehen' },
  { key: 'schreiben', label: 'Schriftlicher Ausdruck' },
  { key: 'sprechen', label: 'Mündlicher Ausdruck' },
] as const

function fmt(sec: number) {
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

export default function Simulation() {
  const [started, setStarted] = useState(false)
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [results, setResults] = useState<Record<string, ExerciseResult>>({})
  const [essay, setEssay] = useState('')
  const [remaining, setRemaining] = useState(TOTAL_MINUTES * 60)
  const timerRef = useRef<number | null>(null)
  const { save } = useAttempts()

  useEffect(() => {
    if (started && !done) {
      timerRef.current = window.setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            window.clearInterval(timerRef.current!)
            setDone(true)
            return 0
          }
          return r - 1
        })
      }, 1000)
    }
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [started, done])

  function record(section: string, taskId: string, taskTitle: string, r: ExerciseResult) {
    setResults((prev) => ({ ...prev, [section]: r }))
    void save({
      id: makeId('att'),
      section: section as never,
      taskId,
      taskTitle: `[Simulation] ${taskTitle}`,
      date: Date.now(),
      score: r.score,
      maxScore: r.max,
      wrongIds: r.wrongIds,
    })
  }

  function finish() {
    // persist essay as an attempt
    if (essay.trim()) {
      void save({
        id: makeId('att'),
        section: 'schreiben',
        taskId: schreibenTopics[0].id,
        taskTitle: `[Simulation] ${schreibenTopics[0].title}`,
        date: Date.now(),
        score: 0,
        maxScore: 0,
        wrongIds: [],
        detail: { text: essay, words: essay.trim().split(/\s+/).length },
      })
    }
    setDone(true)
  }

  if (!started) {
    return (
      <div className="flex min-h-screen flex-col">
        <PageHeader title="Симуляция экзамена" titleRu="Prüfungssimulation" />
        <div className="grid flex-1 place-items-center px-8 py-10">
          <div className="max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">
              Alle Prüfungsteile am Stück
            </h2>
            <p className="mt-3 text-slate-600">
              Du durchläufst Leseverstehen, Sprachbausteine, Hörverstehen,
              Schriftlichen und Mündlichen Ausdruck nacheinander — mit{' '}
              <strong>einem gemeinsamen Timer ({TOTAL_MINUTES} Minuten)</strong>.
              Wie unter echten Bedingungen.
            </p>
            <Button className="mt-6" onClick={() => setStarted(true)}>
              Simulation starten
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (done) {
    const auto = ['lesen', 'sprachbausteine', 'hoeren']
      .map((k) => results[k])
      .filter(Boolean) as ExerciseResult[]
    const score = auto.reduce((s, r) => s + r.score, 0)
    const max = auto.reduce((s, r) => s + r.max, 0)
    const pct = max > 0 ? Math.round((score / max) * 100) : 0
    return (
      <div className="flex min-h-screen flex-col">
        <PageHeader title="Симуляция экзамена" titleRu="Ergebnis" />
        <div className="grid flex-1 place-items-center px-8 py-10">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Simulation beendet</h2>
            <div className="my-6 text-5xl font-bold text-brand-600">{pct}%</div>
            <p className="text-slate-600">
              Automatisch bewertet: <strong>{score}</strong> von <strong>{max}</strong>{' '}
              Punkten (Lesen, Sprachbausteine, Hören).
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Essay und Aufnahme findest du im Verlauf zur Selbstkorrektur.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Button
                variant="secondary"
                onClick={() => {
                  setStarted(false)
                  setDone(false)
                  setStep(0)
                  setResults({})
                  setEssay('')
                  setRemaining(TOTAL_MINUTES * 60)
                }}
              >
                Neue Simulation
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const lesenTask = lesenTasks[0]
  const sbTask = sbTasks[0]
  const hoerTask = hoerTasks[0]
  const schreibTopic = schreibenTopics[0]
  const sprechTopic = sprechenTopics[0]
  const cur = steps[step].key

  return (
    <div className="flex h-screen flex-col">
      <PageHeader title="Симуляция экзамена" titleRu={steps[step].label}>
        <span
          className={`rounded-md px-3 py-1.5 font-mono text-sm ${
            remaining < 300 ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'
          }`}
        >
          ⏱ {fmt(remaining)}
        </span>
      </PageHeader>

      {/* Stepper */}
      <div className="flex items-center gap-2 border-b border-slate-200 bg-white px-8 py-3">
        {steps.map((s, i) => (
          <div key={s.key} className="flex items-center gap-2">
            <span
              className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                i === step
                  ? 'bg-brand-600 text-white'
                  : i < step
                    ? 'bg-green-100 text-green-700'
                    : 'bg-slate-100 text-slate-400'
              }`}
            >
              {i < step ? '✓' : i + 1}
            </span>
            <span
              className={`hidden text-sm md:inline ${
                i === step ? 'font-medium text-slate-800' : 'text-slate-400'
              }`}
            >
              {s.label}
            </span>
            {i < steps.length - 1 && <span className="text-slate-300">→</span>}
          </div>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-5">
        {cur === 'lesen' && (
          <div className="h-full">
            <p className="mb-3 text-sm text-slate-600">{lesenTask.instructions}</p>
            {lesenTask.exercise.kind === 'drag-gaps' && (
              <div className="h-[calc(100%-3rem)]">
                <DragGaps
                  exercise={lesenTask.exercise}
                  onChecked={(r) => record('lesen', lesenTask.id, lesenTask.title, r)}
                />
              </div>
            )}
          </div>
        )}

        {cur === 'sprachbausteine' && (
          <div className="h-full">
            <p className="mb-3 text-sm text-slate-600">{sbTask.instructions}</p>
            <div className="h-[calc(100%-3rem)]">
              <SbGapText
                task={sbTask}
                onChecked={(r) => record('sprachbausteine', sbTask.id, sbTask.title, r)}
              />
            </div>
          </div>
        )}

        {cur === 'hoeren' && (
          <div className="mx-auto max-w-3xl space-y-4">
            <p className="text-sm text-slate-600">{hoerTask.instructions}</p>
            <AudioPlayer src={hoerTask.audioSrc} transcript={hoerTask.transcript} />
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              {hoerTask.part.kind === 'choice' ? (
                <ChoiceQuestions
                  questions={hoerTask.part.questions}
                  onChecked={(r) => record('hoeren', hoerTask.id, hoerTask.title, r)}
                />
              ) : (
                <HoerGapFill
                  part={hoerTask.part}
                  onChecked={(r) => record('hoeren', hoerTask.id, hoerTask.title, r)}
                />
              )}
            </div>
          </div>
        )}

        {cur === 'schreiben' && (
          <div className="mx-auto flex h-full max-w-3xl flex-col gap-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-semibold text-slate-900">{schreibTopic.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{schreibTopic.prompt}</p>
            </div>
            <div className="text-sm text-slate-500">
              {essay.trim() ? essay.trim().split(/\s+/).length : 0} Wörter
            </div>
            <textarea
              value={essay}
              onChange={(e) => setEssay(e.target.value)}
              placeholder="Schreiben Sie hier Ihr Essay…"
              className="min-h-[40vh] flex-1 resize-none rounded-xl border border-slate-200 bg-white p-6 font-serif text-[15px] leading-relaxed shadow-sm focus:border-brand-400 focus:outline-none"
            />
          </div>
        )}

        {cur === 'sprechen' && (
          <div className="mx-auto max-w-2xl space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-brand-50 p-8">
              <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
                Präsentation
              </span>
              <h2 className="mt-3 text-xl font-semibold text-slate-900">{sprechTopic.title}</h2>
              <p className="mt-2 text-slate-700">{sprechTopic.prompt}</p>
            </div>
            <p className="text-sm text-slate-500">
              Die Aufnahme machst du auf der Seite „Mündlicher Ausdruck". Zum Abschluss
              der Simulation klicke auf „Beenden".
            </p>
          </div>
        )}
      </div>

      {/* Footer nav */}
      <div className="flex items-center justify-between border-t border-slate-200 bg-white px-8 py-3">
        <Button
          variant="ghost"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
        >
          ← Zurück
        </Button>
        {step < steps.length - 1 ? (
          <Button onClick={() => setStep((s) => s + 1)}>Weiter →</Button>
        ) : (
          <Button onClick={finish}>Simulation beenden</Button>
        )}
      </div>
    </div>
  )
}
