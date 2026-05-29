import { useEffect, useRef, useState } from 'react'
import { hoerTasks, lesenTasks, sbTasks, schreibenTopics, sprechenTopics } from '../content'
import { Button, PageHeader } from '../components/ui'
import DragGaps from '../components/exercises/DragGaps'
import SbGapText from '../components/exercises/SbGapText'
import ChoiceQuestions from '../components/exercises/ChoiceQuestions'
import HoerGapFill from '../components/exercises/HoerGapFill'
import Teil2Zuordnung from '../components/exercises/Teil2Zuordnung'
import Teil3Rfx from '../components/exercises/Teil3Rfx'
import AudioPlayer from '../components/AudioPlayer'
import HighlightableText from '../components/HighlightableText'
import { makeId, useAttempts } from '../hooks'
import type { ExerciseResult } from '../components/exercises/result'
import type { HoerTask, LesenTask, SbTask, SchreibenTopic, SprechenTopic } from '../types'

const TOTAL_MINUTES = 90

const STEPS = [
  { key: 'lv1', label: 'Lesen Teil 1' },
  { key: 'lv2', label: 'Lesen Teil 2' },
  { key: 'lv3', label: 'Lesen Teil 3' },
  { key: 'sb', label: 'Sprachbausteine' },
  { key: 'hv', label: 'Hörverstehen' },
  { key: 'schreiben', label: 'Schriftlicher Ausdruck' },
  { key: 'sprechen', label: 'Mündlicher Ausdruck' },
] as const

// Steps whose results count toward the automatic score.
const SCORED_KEYS = ['lv1', 'lv2', 'lv3', 'sb', 'hv'] as const

interface ExamSelection {
  t1: LesenTask
  t2: LesenTask
  t3: LesenTask
  sb: SbTask
  hv: HoerTask
  schreib: SchreibenTopic
  sprech: SprechenTopic
}

const pick = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]

function buildExam(): ExamSelection {
  const teil = (n: string) => lesenTasks.filter((t) => t.id.includes(n))
  return {
    t1: pick(teil('teil1')),
    t2: pick(teil('teil2')),
    t3: pick(teil('teil3')),
    sb: pick(sbTasks),
    hv: pick(hoerTasks),
    schreib: pick(schreibenTopics),
    sprech: pick(sprechenTopics),
  }
}

function fmt(sec: number) {
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
}

/** Renders a Leseverstehen task by its exercise kind. */
function LesenExercise({
  task,
  onChecked,
}: {
  task: LesenTask
  onChecked: (r: ExerciseResult) => void
}) {
  if (task.exercise.kind === 'drag-gaps') {
    return (
      <div className="h-[calc(100%-3rem)]">
        <DragGaps exercise={task.exercise} onChecked={onChecked} />
      </div>
    )
  }
  return (
    <div className="grid h-[calc(100%-3rem)] grid-cols-1 gap-6 lg:grid-cols-2">
      <HighlightableText text={task.passage} />
      <div className="overflow-y-auto">
        {task.exercise.kind === 'rfx' ? (
          <Teil3Rfx exercise={task.exercise} onChecked={onChecked} />
        ) : task.exercise.kind === 'zuordnung' ? (
          <Teil2Zuordnung exercise={task.exercise} onChecked={onChecked} />
        ) : (
          <ChoiceQuestions questions={task.exercise.questions} onChecked={onChecked} />
        )}
      </div>
    </div>
  )
}

export default function Simulation() {
  const [exam, setExam] = useState<ExamSelection | null>(null)
  const [step, setStep] = useState(0)
  const [done, setDone] = useState(false)
  const [results, setResults] = useState<Record<string, ExerciseResult>>({})
  const [essay, setEssay] = useState('')
  const [remaining, setRemaining] = useState(TOTAL_MINUTES * 60)
  const timerRef = useRef<number | null>(null)
  const { save } = useAttempts()

  const running = exam !== null && !done

  useEffect(() => {
    if (running) {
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
  }, [running])

  function start() {
    setExam(buildExam())
    setStep(0)
    setDone(false)
    setResults({})
    setEssay('')
    setRemaining(TOTAL_MINUTES * 60)
  }

  function record(
    stepKey: string,
    section: string,
    taskId: string,
    taskTitle: string,
    r: ExerciseResult,
  ) {
    setResults((prev) => ({ ...prev, [stepKey]: r }))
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
    if (exam && essay.trim()) {
      void save({
        id: makeId('att'),
        section: 'schreiben',
        taskId: exam.schreib.id,
        taskTitle: `[Simulation] ${exam.schreib.title}`,
        date: Date.now(),
        score: 0,
        maxScore: 0,
        wrongIds: [],
        detail: { text: essay, words: essay.trim().split(/\s+/).length },
      })
    }
    setDone(true)
  }

  // ── Start screen ──────────────────────────────────────────────────────────
  if (!exam) {
    return (
      <div className="flex min-h-screen flex-col">
        <PageHeader title="Симуляция экзамена" titleRu="Prüfungssimulation" />
        <div className="grid flex-1 place-items-center px-8 py-10">
          <div className="max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Alle Prüfungsteile am Stück</h2>
            <p className="mt-3 text-slate-600">
              Leseverstehen (Teil 1–3), Sprachbausteine, Hörverstehen, Schriftlicher und
              Mündlicher Ausdruck nacheinander — mit{' '}
              <strong>einem gemeinsamen Timer ({TOTAL_MINUTES} Minuten)</strong>. Bei jedem Start
              werden die Aufgaben <strong>neu zusammengestellt</strong>.
            </p>
            <Button className="mt-6" onClick={start}>
              Simulation starten
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // ── Result screen ─────────────────────────────────────────────────────────
  if (done) {
    const scored = SCORED_KEYS.map((k) => results[k]).filter(Boolean) as ExerciseResult[]
    const score = scored.reduce((s, r) => s + r.score, 0)
    const max = scored.reduce((s, r) => s + r.max, 0)
    const pct = max > 0 ? Math.round((score / max) * 100) : 0
    const lesen = (['lv1', 'lv2', 'lv3'] as const).map((k) => results[k]).filter(Boolean)
    const lesenScore = lesen.reduce((s, r) => s + r.score, 0)
    const lesenMax = lesen.reduce((s, r) => s + r.max, 0)
    const line = (label: string, r?: ExerciseResult) =>
      r ? (
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">{label}</span>
          <span className="font-medium text-slate-800">
            {r.score}/{r.max}
          </span>
        </div>
      ) : null
    return (
      <div className="flex min-h-screen flex-col">
        <PageHeader title="Симуляция экзамена" titleRu="Ergebnis" />
        <div className="grid flex-1 place-items-center px-8 py-10">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Simulation beendet</h2>
            <div className="my-6 text-5xl font-bold text-brand-600">{pct}%</div>
            <p className="text-slate-600">
              Automatisch bewertet: <strong>{score}</strong> von <strong>{max}</strong> Punkten.
            </p>
            <div className="mx-auto mt-5 max-w-xs space-y-1 rounded-lg bg-slate-50 p-4 text-left">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Leseverstehen (Teil 1–3)</span>
                <span className="font-medium text-slate-800">
                  {lesenScore}/{lesenMax}
                </span>
              </div>
              {line('Sprachbausteine', results.sb)}
              {line('Hörverstehen', results.hv)}
            </div>
            <p className="mt-4 text-sm text-slate-500">
              Essay und Aufnahme findest du im Verlauf zur Selbstkorrektur.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <Button variant="secondary" onClick={() => setExam(null)}>
                Zurück
              </Button>
              <Button onClick={start}>Neue Simulation</Button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── Exam in progress ──────────────────────────────────────────────────────
  const cur = STEPS[step].key

  return (
    <div className="flex h-screen flex-col">
      <PageHeader title="Симуляция экзамена" titleRu={STEPS[step].label}>
        <span
          className={`rounded-md px-3 py-1.5 font-mono text-sm ${
            remaining < 300 ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'
          }`}
        >
          ⏱ {fmt(remaining)}
        </span>
      </PageHeader>

      {/* Stepper */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200 bg-white px-8 py-3">
        {STEPS.map((s, i) => (
          <div key={s.key} className="flex shrink-0 items-center gap-2">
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
              className={`hidden text-sm lg:inline ${
                i === step ? 'font-medium text-slate-800' : 'text-slate-400'
              }`}
            >
              {s.label}
            </span>
            {i < STEPS.length - 1 && <span className="text-slate-300">→</span>}
          </div>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-8 py-5">
        {cur === 'lv1' && (
          <div className="h-full">
            <p className="mb-3 text-sm text-slate-600">{exam.t1.instructions}</p>
            <LesenExercise
              task={exam.t1}
              onChecked={(r) => record('lv1', 'lesen', exam.t1.id, exam.t1.title, r)}
            />
          </div>
        )}

        {cur === 'lv2' && (
          <div className="h-full">
            <p className="mb-3 text-sm text-slate-600">{exam.t2.instructions}</p>
            <LesenExercise
              task={exam.t2}
              onChecked={(r) => record('lv2', 'lesen', exam.t2.id, exam.t2.title, r)}
            />
          </div>
        )}

        {cur === 'lv3' && (
          <div className="h-full">
            <p className="mb-3 text-sm text-slate-600">{exam.t3.instructions}</p>
            <LesenExercise
              task={exam.t3}
              onChecked={(r) => record('lv3', 'lesen', exam.t3.id, exam.t3.title, r)}
            />
          </div>
        )}

        {cur === 'sb' && (
          <div className="h-full">
            <p className="mb-3 text-sm text-slate-600">{exam.sb.instructions}</p>
            <div className="h-[calc(100%-3rem)]">
              <SbGapText
                task={exam.sb}
                onChecked={(r) => record('sb', 'sprachbausteine', exam.sb.id, exam.sb.title, r)}
              />
            </div>
          </div>
        )}

        {cur === 'hv' && (
          <div className="mx-auto max-w-3xl space-y-4">
            <p className="text-sm text-slate-600">{exam.hv.instructions}</p>
            <AudioPlayer src={exam.hv.audioSrc} transcript={exam.hv.transcript} />
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              {exam.hv.part.kind === 'choice' ? (
                <ChoiceQuestions
                  questions={exam.hv.part.questions}
                  onChecked={(r) => record('hv', 'hoeren', exam.hv.id, exam.hv.title, r)}
                />
              ) : (
                <HoerGapFill
                  part={exam.hv.part}
                  onChecked={(r) => record('hv', 'hoeren', exam.hv.id, exam.hv.title, r)}
                />
              )}
            </div>
          </div>
        )}

        {cur === 'schreiben' && (
          <div className="mx-auto flex h-full max-w-3xl flex-col gap-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <h2 className="font-semibold text-slate-900">{exam.schreib.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{exam.schreib.prompt}</p>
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
                {exam.sprech.type === 'praesentation' ? 'Präsentation' : 'Diskussion / Zitat'}
              </span>
              <h2 className="mt-3 text-xl font-semibold text-slate-900">{exam.sprech.title}</h2>
              <p className="mt-2 text-slate-700">{exam.sprech.prompt}</p>
            </div>
            <p className="text-sm text-slate-500">
              Die Aufnahme machst du auf der Seite „Mündlicher Ausdruck". Zum Abschluss der
              Simulation klicke auf „Beenden".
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
        {step < STEPS.length - 1 ? (
          <Button onClick={() => setStep((s) => s + 1)}>Weiter →</Button>
        ) : (
          <Button onClick={finish}>Simulation beenden</Button>
        )}
      </div>
    </div>
  )
}
