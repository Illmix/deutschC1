import { hoerTasks, lesenTasks, sbTasks } from './content'
import type { Attempt, MultipleChoiceQuestion } from './types'

// Build a "work on your mistakes" quiz from an attempt: only the items the user
// got wrong, rendered as multiple-choice questions. Returns null when the
// section can't be retried as MC (e.g. free-text writing/speaking).

export function buildRetryQuestions(attempt: Attempt): MultipleChoiceQuestion[] | null {
  const wrong = new Set(attempt.wrongIds)
  if (wrong.size === 0) return null

  if (attempt.section === 'lesen') {
    const task = lesenTasks.find((t) => t.id === attempt.taskId)
    if (!task) return null
    if (task.exercise.kind === 'choice') {
      return task.exercise.questions.filter((q) => wrong.has(q.id))
    }
    if (task.exercise.kind === 'zuordnung') {
      const ex = task.exercise
      const opts = ex.letters.map((L) => ({ id: L, text: `Abschnitt ${L}` }))
      return ex.questions
        .filter((q) => wrong.has(String(q.n)))
        .map((q) => ({
          id: `zo-${q.n}`,
          prompt: `Frage ${q.n}: ${q.prompt}`,
          options: opts,
          answer: q.answer,
        }))
    }
    if (task.exercise.kind === 'rfx') {
      const ex = task.exercise
      const rfxOpts = [
        { id: 'R', text: 'Richtig' },
        { id: 'F', text: 'Falsch' },
        { id: 'X', text: 'Nicht im Text' },
      ]
      const qs = ex.statements
        .filter((s) => wrong.has(String(s.n)))
        .map((s) => ({
          id: `rfx-${s.n}`,
          prompt: `Aussage ${s.n}: ${s.text}`,
          options: rfxOpts,
          answer: s.answer as string,
        }))
      if (wrong.has('h24') && ex.headline) {
        qs.push({
          id: 'rfx-h24',
          prompt: ex.headline.prompt,
          options: ex.headline.options,
          answer: ex.headline.answer,
        })
      }
      return qs
    }
    // drag-gaps → one MC per wrong gap, options are all sentences
    const ex = task.exercise
    return [...wrong].map((gapStr) => {
      const gap = Number(gapStr)
      return {
        id: `gap-${gap}`,
        prompt: `Lücke (${gap}) — welcher Satz passt?`,
        options: ex.options,
        answer: ex.solution[gap],
      }
    })
  }

  if (attempt.section === 'sprachbausteine') {
    const task = sbTasks.find((t) => t.id === attempt.taskId)
    if (!task) return null
    return task.gaps
      .filter((g) => wrong.has(String(g.n)))
      .map((g) => ({
        id: `sb-${g.n}`,
        prompt: `Sprachbaustein — Lücke ${g.n}: Wählen Sie die richtige Lösung.`,
        options: g.options,
        answer: g.answer,
        explanation: g.rule,
      }))
  }

  if (attempt.section === 'hoeren') {
    const task = hoerTasks.find((t) => t.id === attempt.taskId)
    if (!task || task.part.kind !== 'choice') return null
    return task.part.questions.filter((q) => wrong.has(q.id))
  }

  return null
}
