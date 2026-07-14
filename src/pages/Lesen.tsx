import { useState } from 'react'
import { lesenTasks } from '../content'
import { PageHeader, TaskPicker } from '../components/ui'
import HighlightableText from '../components/HighlightableText'
import DragGaps from '../components/exercises/DragGaps'
import ChoiceQuestions from '../components/exercises/ChoiceQuestions'
import Teil2Zuordnung from '../components/exercises/Teil2Zuordnung'
import Teil3Rfx from '../components/exercises/Teil3Rfx'
import ResultBanner from '../components/exercises/ResultBanner'
import { useAttempts, makeId } from '../hooks'
import type { ExerciseResult } from '../components/exercises/result'

export default function Lesen() {
  const [taskId, setTaskId] = useState(lesenTasks[0].id)
  const [result, setResult] = useState<ExerciseResult | null>(null)
  const { save } = useAttempts()
  const task = lesenTasks.find((t) => t.id === taskId)!

  function onChecked(r: ExerciseResult) {
    setResult(r)
    void save({
      id: makeId('att'),
      section: 'lesen',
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
      <PageHeader title="Leseverstehen" titleRu="Чтение">
        <TaskPicker
          tasks={lesenTasks}
          current={taskId}
          onChange={(id) => {
            setTaskId(id)
            setResult(null)
          }}
          label={(t) =>
            `${t.id.includes('teil2') ? 'T2' : t.id.includes('teil3') ? 'T3' : 'T1'} · ${t.title}`
          }
        />
      </PageHeader>

      <div className="flex flex-1 flex-col overflow-hidden px-8 py-5" key={task.id}>
        <p className="mb-3 text-sm text-slate-600">{task.instructions}</p>
        {result && <ResultBanner result={result} className="mb-3" />}

        {task.exercise.kind === 'drag-gaps' ? (
          <div className="min-h-0 flex-1">
            <DragGaps exercise={task.exercise} onChecked={onChecked} />
          </div>
        ) : (
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-6 lg:grid-cols-2">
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
        )}
      </div>
    </div>
  )
}
