import { useState } from 'react'
import { Link } from 'react-router-dom'
import { sections } from '../content'
import { PageHeader } from '../components/ui'
import { useAttempts, useRecordings } from '../hooks'
import { clearSession } from '../db'
import { computeProgress, overallAvg } from '../progress'
import type { SectionProgress } from '../progress'

function Ring({ percent }: { percent: number | null }) {
  const r = 52
  const c = 2 * Math.PI * r
  const p = percent ?? 0
  const offset = c - (p / 100) * c
  return (
    <svg viewBox="0 0 120 120" className="h-32 w-32 -rotate-90">
      <circle cx="60" cy="60" r={r} fill="none" stroke="#e2e8f0" strokeWidth="12" />
      <circle
        cx="60"
        cy="60"
        r={r}
        fill="none"
        stroke="#1f43f5"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
      />
      <text
        x="60"
        y="60"
        textAnchor="middle"
        dominantBaseline="central"
        className="rotate-90"
        transform="rotate(90 60 60)"
        fontSize="22"
        fontWeight="700"
        fill="#1e293b"
      >
        {percent === null ? '—' : `${percent}%`}
      </text>
    </svg>
  )
}

function SectionCard({ p, path }: { p: SectionProgress; path: string }) {
  const pct = p.total > 0 ? Math.round((p.done / p.total) * 100) : 0
  return (
    <Link
      to={path}
      className="block rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex items-baseline justify-between">
        <h3 className="font-semibold text-slate-900">{p.title}</h3>
        <span className="text-xs text-slate-400">{p.titleRu}</span>
      </div>
      <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
        <span>
          {p.done} / {p.total} Aufgaben
        </span>
        <span>
          {p.avgPercent === null ? 'kein Score' : `Ø ${p.avgPercent}%`}
        </span>
      </div>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-brand-500 transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </Link>
  )
}

export default function Dashboard() {
  const { attempts, loading, refresh } = useAttempts()
  const { refresh: refreshRecordings } = useRecordings()
  const [confirming, setConfirming] = useState(false)
  const [clearing, setClearing] = useState(false)

  async function handleClear() {
    setClearing(true)
    await clearSession()
    await Promise.all([refresh(), refreshRecordings()])
    setClearing(false)
    setConfirming(false)
  }

  const progress = computeProgress(attempts)
  const avg = overallAvg(progress)
  const totalAttempts = attempts.length
  const totalDone = progress.reduce((s, p) => s + p.done, 0)
  const totalTasks = progress.reduce((s, p) => s + p.total, 0)

  return (
    <div className="flex min-h-screen flex-col">
      <PageHeader title="Личный кабинет" titleRu="Dashboard · telc Deutsch C1 Hochschule">
        <div className="flex items-center gap-3">
          {confirming ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-600">Весь прогресс будет удалён. Точно?</span>
              <button
                type="button"
                onClick={handleClear}
                disabled={clearing}
                className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {clearing ? 'Удаление…' : 'Да, очистить'}
              </button>
              <button
                type="button"
                onClick={() => setConfirming(false)}
                disabled={clearing}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Отмена
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
            >
              Очистить сессию
            </button>
          )}
          <Link
            to="/simulation"
            className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Симуляция экзамена →
          </Link>
        </div>
      </PageHeader>

      <div className="px-8 py-6">
        {/* Top: overview */}
        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="flex items-center gap-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
            <Ring percent={avg} />
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Dein Durchschnitt
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Über alle bewerteten Aufgaben (Lesen, Sprachbausteine, Hören).
                Schreiben und Sprechen werden nicht automatisch benotet.
              </p>
              <div className="mt-3 flex gap-6 text-sm">
                <div>
                  <div className="text-2xl font-bold text-slate-900">{totalDone}</div>
                  <div className="text-slate-500">bearbeitet</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900">{totalAttempts}</div>
                  <div className="text-slate-500">Versuche gesamt</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-900">{totalTasks}</div>
                  <div className="text-slate-500">Aufgaben geladen</div>
                </div>
              </div>
            </div>
          </div>

          <Link
            to="/simulation"
            className="flex flex-col justify-between rounded-xl border border-brand-200 bg-brand-600 p-6 text-white shadow-sm transition-transform hover:scale-[1.01]"
          >
            <div>
              <h2 className="text-lg font-semibold">Симуляция экзамена</h2>
              <p className="mt-1 text-sm text-brand-100">
                Alle Teile nacheinander mit einem gemeinsamen Timer — wie unter
                echten Prüfungsbedingungen.
              </p>
            </div>
            <span className="mt-4 inline-block font-semibold">Jetzt starten →</span>
          </Link>
        </div>

        {/* Section progress */}
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-400">
          Fortschritt nach Prüfungsteil
        </h2>
        {loading ? (
          <p className="text-sm text-slate-400">Lade…</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {progress.map((p, i) => (
              <SectionCard key={p.id} p={p} path={sections[i].path} />
            ))}
          </div>
        )}

        <p className="mt-6 text-xs text-slate-400">
          Hinweis: Die App enthält ausgewählte Beispielaufgaben aus dem 276-Seiten-Buch.
          Weitere Aufgaben lassen sich als Daten in <code className="rounded bg-slate-100 px-1">src/content</code> ergänzen.
        </p>
      </div>
    </div>
  )
}
