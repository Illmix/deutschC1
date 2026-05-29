import { hoerTasks, lesenTasks, sbTasks, schreibenTopics, sprechenTopics, sections } from './content'
import type { Attempt, SectionId } from './types'

export interface SectionProgress {
  id: SectionId
  title: string
  titleRu: string
  /** number of distinct loaded tasks in this section */
  total: number
  /** number of distinct tasks the user has attempted */
  done: number
  /** average score percentage across attempts (0..100), or null if none */
  avgPercent: number | null
  attemptCount: number
}

export const loadedTaskCount: Record<SectionId, number> = {
  lesen: lesenTasks.length,
  sprachbausteine: sbTasks.length,
  hoeren: hoerTasks.length,
  schreiben: schreibenTopics.length,
  sprechen: sprechenTopics.length,
}

export function computeProgress(attempts: Attempt[]): SectionProgress[] {
  return sections.map((s) => {
    const mine = attempts.filter((a) => a.section === s.id)
    const distinct = new Set(mine.map((a) => a.taskId))
    // Scored attempts only (writing/speaking have maxScore 0 → excluded from avg)
    const scored = mine.filter((a) => a.maxScore > 0)
    const avgPercent =
      scored.length > 0
        ? Math.round(
            (scored.reduce((sum, a) => sum + a.score / a.maxScore, 0) / scored.length) * 100,
          )
        : null
    return {
      id: s.id,
      title: s.title,
      titleRu: s.titleRu,
      total: loadedTaskCount[s.id],
      done: distinct.size,
      avgPercent,
      attemptCount: mine.length,
    }
  })
}

export function overallAvg(progress: SectionProgress[]): number | null {
  const withScore = progress.filter((p) => p.avgPercent !== null)
  if (withScore.length === 0) return null
  return Math.round(
    withScore.reduce((sum, p) => sum + (p.avgPercent as number), 0) / withScore.length,
  )
}
