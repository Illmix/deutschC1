import { useEffect, useRef, useState } from 'react'
import { sprechenTopics } from '../content'
import { Button, PageHeader, TaskPicker } from '../components/ui'
import { makeId, useAttempts, useRecordings } from '../hooks'
import type { Recording } from '../types'

function fmt(ms: number): string {
  const total = Math.round(ms / 1000)
  const m = Math.floor(total / 60)
  const s = total % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function Sprechen() {
  const [topicId, setTopicId] = useState(sprechenTopics[0].id)
  const topic = sprechenTopics.find((t) => t.id === topicId)!
  const { recordings, save: saveRecording, remove } = useRecordings()
  const { save: saveAttempt } = useAttempts()

  const [recording, setRecording] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<BlobPart[]>([])
  const startRef = useRef<number>(0)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current)
    }
  }, [])

  async function start() {
    setError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mime = MediaRecorder.isTypeSupported('audio/webm')
        ? 'audio/webm'
        : 'audio/mp4'
      const rec = new MediaRecorder(stream, { mimeType: mime })
      chunksRef.current = []
      rec.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data)
      }
      rec.onstop = () => {
        const durationMs = Date.now() - startRef.current
        const blob = new Blob(chunksRef.current, { type: mime })
        stream.getTracks().forEach((t) => t.stop())
        const rid = makeId('rec')
        void saveRecording({
          id: rid,
          topicId: topic.id,
          topicTitle: topic.title,
          date: Date.now(),
          durationMs,
          blob,
          mimeType: mime,
        })
        void saveAttempt({
          id: makeId('att'),
          section: 'sprechen',
          taskId: topic.id,
          taskTitle: topic.title,
          date: Date.now(),
          score: 0,
          maxScore: 0,
          wrongIds: [],
          detail: { recordingId: rid, durationMs },
        })
      }
      rec.start()
      recorderRef.current = rec
      startRef.current = Date.now()
      setElapsed(0)
      setRecording(true)
      timerRef.current = window.setInterval(
        () => setElapsed(Date.now() - startRef.current),
        200,
      )
    } catch {
      setError(
        'Kein Zugriff auf das Mikrofon. Bitte erlauben Sie den Zugriff in den Browsereinstellungen.',
      )
    }
  }

  function stop() {
    recorderRef.current?.stop()
    setRecording(false)
    if (timerRef.current) window.clearInterval(timerRef.current)
  }

  const mine = recordings.filter((r) => r.topicId === topic.id)

  return (
    <div className="flex h-screen flex-col">
      <PageHeader title="Mündlicher Ausdruck" titleRu="Устная часть">
        <TaskPicker
          tasks={sprechenTopics}
          current={topicId}
          onChange={setTopicId}
          label={(t) => t.title}
        />
      </PageHeader>

      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="mx-auto max-w-2xl space-y-6">
          {/* Topic card */}
          <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-brand-50 p-8 shadow-sm">
            <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
              {topic.type === 'praesentation' ? 'Präsentation' : 'Diskussion / Zitat'}
            </span>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">{topic.title}</h2>
            <p className="mt-3 text-lg leading-relaxed text-slate-700">{topic.prompt}</p>
            <p className="mt-4 text-sm text-slate-500">
              Zielzeit: ca. {Math.round(topic.targetSeconds / 60)} Minuten
            </p>
          </div>

          {/* Recorder */}
          <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-6">
            {recording ? (
              <>
                <div className="flex items-center gap-2 text-red-600">
                  <span className="h-3 w-3 animate-pulse rounded-full bg-red-600" />
                  <span className="font-mono text-lg">{fmt(elapsed)}</span>
                </div>
                <Button variant="danger" onClick={stop}>
                  ■ Aufnahme beenden
                </Button>
              </>
            ) : (
              <Button onClick={start}>● Начать ответ / Aufnahme starten</Button>
            )}
            {error && <p className="text-sm text-red-600">{error}</p>}
          </div>

          {/* Saved recordings */}
          <div>
            <h3 className="mb-2 text-sm font-semibold text-slate-700">
              Meine Aufnahmen zu diesem Thema ({mine.length})
            </h3>
            {mine.length === 0 ? (
              <p className="text-sm text-slate-400">Noch keine Aufnahmen.</p>
            ) : (
              <ul className="space-y-2">
                {mine.map((r) => (
                  <RecordingRow key={r.id} rec={r} onDelete={() => remove(r.id)} />
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function RecordingRow({ rec, onDelete }: { rec: Recording; onDelete: () => void }) {
  const url = useObjectUrl(rec.blob)
  const ext = rec.mimeType.includes('mp4') ? 'm4a' : 'webm'
  return (
    <li className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-3">
      <div className="flex-1">
        <div className="text-sm font-medium text-slate-700">
          {new Date(rec.date).toLocaleString('de-DE')}
        </div>
        <div className="text-xs text-slate-400">Dauer: {fmt(rec.durationMs)}</div>
      </div>
      <audio controls src={url} className="h-9" />
      <a
        href={url}
        download={`aufnahme-${rec.id}.${ext}`}
        className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
      >
        ↓ Download
      </a>
      <button
        onClick={onDelete}
        className="rounded-lg px-2 py-1.5 text-sm text-red-500 hover:bg-red-50"
      >
        Löschen
      </button>
    </li>
  )
}

function useObjectUrl(blob: Blob): string {
  const [url, setUrl] = useState('')
  useEffect(() => {
    const u = URL.createObjectURL(blob)
    setUrl(u)
    return () => URL.revokeObjectURL(u)
  }, [blob])
  return url
}
