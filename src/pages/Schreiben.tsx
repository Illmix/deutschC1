import { useEffect, useRef, useState } from 'react'
import { connectorGroups, schreibenTopics } from '../content'
import { Button, PageHeader, TaskPicker } from '../components/ui'
import { useAttempts, makeId } from '../hooks'

function countWords(text: string): number {
  const t = text.trim()
  return t ? t.split(/\s+/).length : 0
}

function fmt(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function Schreiben() {
  const [topicId, setTopicId] = useState(schreibenTopics[0].id)
  const topic = schreibenTopics.find((t) => t.id === topicId)!
  const [text, setText] = useState('')
  const [saved, setSaved] = useState(false)
  const { save } = useAttempts()

  // Countdown timer
  const [remaining, setRemaining] = useState(topic.timeLimit * 60)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef<number | null>(null)

  useEffect(() => {
    // reset when topic changes
    setRemaining(topic.timeLimit * 60)
    setRunning(false)
    setText('')
    setSaved(false)
  }, [topic.id, topic.timeLimit])

  useEffect(() => {
    if (running) {
      intervalRef.current = window.setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            window.clearInterval(intervalRef.current!)
            setRunning(false)
            return 0
          }
          return r - 1
        })
      }, 1000)
    }
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current)
    }
  }, [running])

  const words = countWords(text)
  const timeUp = remaining === 0
  const enoughWords = words >= topic.minWords

  function handleSave() {
    void save({
      id: makeId('att'),
      section: 'schreiben',
      taskId: topic.id,
      taskTitle: topic.title,
      date: Date.now(),
      score: 0,
      maxScore: 0,
      wrongIds: [],
      detail: { text, words },
    })
    setSaved(true)
  }

  return (
    <div className="flex h-screen flex-col">
      <PageHeader title="Schriftlicher Ausdruck" titleRu="Письмо">
        <TaskPicker
          tasks={schreibenTopics}
          current={topicId}
          onChange={setTopicId}
          label={(t) => t.title}
        />
      </PageHeader>

      <div className="grid flex-1 grid-cols-1 gap-6 overflow-hidden px-8 py-5 lg:grid-cols-[20rem_1fr]">
        {/* Left: topic + connector cheat-sheet */}
        <div className="flex flex-col gap-4 overflow-y-auto">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="mb-1 font-semibold text-slate-900">{topic.title}</h2>
            <p className="text-sm leading-relaxed text-slate-600">{topic.prompt}</p>
            {topic.quotes && (
              <ul className="mt-3 space-y-1 border-t border-slate-100 pt-3 text-sm italic text-slate-500">
                {topic.quotes.map((q, i) => (
                  <li key={i}>„{q}"</li>
                ))}
              </ul>
            )}
            <p className="mt-3 text-xs text-slate-400">
              Mindestens {topic.minWords} Wörter · {topic.timeLimit} Minuten
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h3 className="mb-2 text-sm font-semibold text-slate-700">Redemittel (C1)</h3>
            <div className="space-y-3">
              {connectorGroups.map((g) => (
                <div key={g.label}>
                  <div className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                    {g.label}
                  </div>
                  <ul className="mt-1 space-y-0.5 text-sm text-slate-600">
                    {g.phrases.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: editor */}
        <div className="flex flex-col">
          <div className="mb-2 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-sm">
              <span className={enoughWords ? 'font-medium text-green-700' : 'text-slate-500'}>
                {words} Wörter
                {!enoughWords && <span className="text-slate-400"> / {topic.minWords}</span>}
              </span>
              <span
                className={`rounded-md px-2 py-1 font-mono text-sm ${
                  timeUp
                    ? 'bg-red-100 text-red-700'
                    : remaining < 300
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-slate-100 text-slate-600'
                }`}
              >
                ⏱ {fmt(remaining)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {!running && remaining > 0 && (
                <Button variant="secondary" onClick={() => setRunning(true)}>
                  {remaining === topic.timeLimit * 60 ? 'Timer starten' : 'Fortsetzen'}
                </Button>
              )}
              {running && (
                <Button variant="secondary" onClick={() => setRunning(false)}>
                  Pause
                </Button>
              )}
              <Button onClick={handleSave} disabled={!text.trim()}>
                {saved ? 'Gespeichert ✓' : 'Speichern'}
              </Button>
            </div>
          </div>

          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setSaved(false)
            }}
            disabled={timeUp}
            placeholder="Schreiben Sie hier Ihr Essay…"
            className="flex-1 resize-none rounded-xl border border-slate-200 bg-white p-6 font-serif text-[15px] leading-relaxed text-slate-800 shadow-sm focus:border-brand-400 focus:outline-none disabled:bg-slate-50"
          />
          {timeUp && (
            <p className="mt-2 text-sm font-medium text-red-600">
              Zeit abgelaufen — das Textfeld ist gesperrt. Speichern Sie Ihren Text.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
