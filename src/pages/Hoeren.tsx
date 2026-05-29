import { useState } from 'react'
import { hoerTasks } from '../content'
import { PageHeader, TaskPicker } from '../components/ui'
import AudioPlayer from '../components/AudioPlayer'
import ChoiceQuestions from '../components/exercises/ChoiceQuestions'
import HoerGapFill from '../components/exercises/HoerGapFill'
import ResultBanner from '../components/exercises/ResultBanner'
import { useAttempts, makeId } from '../hooks'
import type { ExerciseResult } from '../components/exercises/result'

export default function Hoeren() {
  const [taskId, setTaskId] = useState(hoerTasks[0].id)
  const [result, setResult] = useState<ExerciseResult | null>(null)
  const { save } = useAttempts()
  const task = hoerTasks.find((t) => t.id === taskId)!

  function onChecked(r: ExerciseResult) {
    setResult(r)
    void save({
      id: makeId('att'),
      section: 'hoeren',
      taskId: task.id,
      taskTitle: task.title,
      date: Date.now(),
      score: r.score,
      maxScore: r.max,
      wrongIds: r.wrongIds,
    })
  }

  return (
    <div className="flex h-screen flex-col">
      <PageHeader title="Hörverstehen" titleRu="Аудирование">
        <TaskPicker
          tasks={hoerTasks}
          current={taskId}
          onChange={(id) => {
            setTaskId(id)
            setResult(null)
          }}
          label={(t) => `Teil ${t.teil} — ${t.title}`}
        />
      </PageHeader>

      <div className="flex-1 overflow-y-auto px-8 py-5" key={task.id}>
        <div className="mx-auto max-w-3xl space-y-5">
          <div>
            <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
              Hörverstehen · Teil {task.teil}
            </span>
            <p className="mt-2 text-sm text-slate-600">{task.instructions}</p>
          </div>

          <AudioPlayer src={task.audioSrc} transcript={task.transcript} />

          {result && <ResultBanner result={result} />}

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            {task.part.kind === 'choice' ? (
              <ChoiceQuestions questions={task.part.questions} onChecked={onChecked} />
            ) : (
              <HoerGapFill part={task.part} onChecked={onChecked} />
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
