import { useState } from 'react'
import { sbTasks } from '../content'
import { PageHeader, TaskPicker } from '../components/ui'
import SbGapText from '../components/exercises/SbGapText'
import ResultBanner from '../components/exercises/ResultBanner'
import { useAttempts, makeId } from '../hooks'
import type { ExerciseResult } from '../components/exercises/result'

export default function Sprachbausteine() {
  const [taskId, setTaskId] = useState(sbTasks[0].id)
  const [result, setResult] = useState<ExerciseResult | null>(null)
  const { save } = useAttempts()
  const task = sbTasks.find((t) => t.id === taskId)!

  function onChecked(r: ExerciseResult) {
    setResult(r)
    void save({
      id: makeId('att'),
      section: 'sprachbausteine',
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
      <PageHeader title="Sprachbausteine" titleRu="Грамматика">
        <TaskPicker
          tasks={sbTasks}
          current={taskId}
          onChange={(id) => {
            setTaskId(id)
            setResult(null)
          }}
          label={(t) => t.title}
        />
      </PageHeader>
      <div className="flex flex-1 flex-col overflow-hidden px-8 py-5" key={task.id}>
        <p className="mb-3 text-sm text-slate-600">{task.instructions}</p>
        {result && <ResultBanner result={result} className="mb-3" />}
        <div className="min-h-0 flex-1">
          <SbGapText task={task} onChecked={onChecked} />
        </div>
      </div>
    </div>
  )
}
