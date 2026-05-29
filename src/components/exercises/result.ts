export interface ExerciseResult {
  score: number
  max: number
  /** ids of items answered incorrectly (gap numbers, question ids…) */
  wrongIds: string[]
  detail?: unknown
}
