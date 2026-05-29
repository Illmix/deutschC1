// ── Domain types for the telc Deutsch C1 trainer ──────────────────────────
// Every exercise is plain data. Adding more content from the 276-page book
// means appending objects of these shapes — no component changes required.

export type SectionId =
  | 'lesen'
  | 'sprachbausteine'
  | 'hoeren'
  | 'schreiben'
  | 'sprechen'

export interface SectionMeta {
  id: SectionId
  /** German exam name */
  title: string
  /** Russian helper label */
  titleRu: string
  /** Short description shown on the dashboard */
  blurb: string
  path: string
}

// ── Leseverstehen ──────────────────────────────────────────────────────────
// Teil 1: a continuous text with numbered gaps; drag lettered sentences in.
// Teil 3: several short texts, each matched to a statement (single choice).

export interface DragGapExercise {
  kind: 'drag-gaps'
  /** Text split into segments; a `gap` marks where a sentence belongs. */
  segments: Array<{ text: string } | { gap: number }>
  /** The lettered sentence options to place into gaps. */
  options: Array<{ id: string; text: string }>
  /** gap number -> correct option id */
  solution: Record<number, string>
  /** Optional worked example sentence already shown for gap 0. */
  example?: { gap: number; optionText: string }
}

export interface MultipleChoiceQuestion {
  id: string
  prompt: string
  options: Array<{ id: string; text: string }>
  /** correct option id */
  answer: string
  explanation?: string
}

export interface ChoiceExercise {
  kind: 'choice'
  questions: MultipleChoiceQuestion[]
}

// Teil 3: read the text, decide for each statement whether it is Richtig (R),
// Falsch (F) or Nicht im Text (X). A final headline question (24) asks which
// title fits the text best.
export type RfxValue = 'R' | 'F' | 'X'

export interface RfxStatement {
  /** statement number as printed (13–23) */
  n: number
  text: string
  answer: RfxValue
}

export interface HeadlineQuestion {
  n: number // 24
  prompt: string
  options: Array<{ id: string; text: string }>
  answer: string
}

export interface RfxExercise {
  kind: 'rfx'
  statements: RfxStatement[]
  headline?: HeadlineQuestion
}

// Teil 2: a text in paragraphs A–E. Each question (7–12) asks whether the
// authors do something; the answer is the paragraph letter that addresses it.
export interface ZuordnungQuestion {
  n: number
  prompt: string
  answer: string // a paragraph letter, e.g. 'C'
  /** true if the answer was resolved by analysis (source key was unclear) */
  resolved?: boolean
}

export interface ZuordnungExercise {
  kind: 'zuordnung'
  /** available paragraph letters, e.g. ['A','B','C','D','E'] */
  letters: string[]
  questions: ZuordnungQuestion[]
}

export interface LesenTask {
  id: string
  title: string
  titleRu?: string
  instructions: string
  /** The reading passage shown in the left pane. */
  passage: string
  exercise: DragGapExercise | ChoiceExercise | RfxExercise | ZuordnungExercise
}

// ── Sprachbausteine ─────────────────────────────────────────────────────────
// One text, inline gaps, each gap a 4-option dropdown. Check reveals right/wrong
// plus a grammar rule.

export interface SbGap {
  /** gap number as printed in the exam (e.g. 25) */
  n: number
  options: Array<{ id: string; text: string }> // a,b,c,d
  answer: string
  rule: string // grammar explanation shown on the side
}

export interface SbTask {
  id: string
  title: string
  instructions: string
  /** Text with `{{n}}` placeholders for each gap. */
  text: string
  example?: { n: number; text: string }
  gaps: SbGap[]
}

// ── Hörverstehen ─────────────────────────────────────────────────────────────
// Audio + questions. Teil 1/2 choice; Teil 3 type-in word cells.

export interface HoerChoicePart {
  kind: 'choice'
  questions: MultipleChoiceQuestion[]
}

export interface HoerGapPart {
  kind: 'gap-fill'
  /** Each item: a printed lead-in plus the expected word(s). */
  items: Array<{ id: string; label: string; answer: string; accept?: string[] }>
}

export interface HoerTask {
  id: string
  title: string
  teil: 1 | 2 | 3
  instructions: string
  /** Audio source URL. Empty string => no audio yet (player shows a notice). */
  audioSrc: string
  /** Optional transcript for self-study / Arbeit an Fehlern. */
  transcript?: string
  part: HoerChoicePart | HoerGapPart
}

// ── Schriftlicher Ausdruck ───────────────────────────────────────────────────

export interface SchreibenTopic {
  id: string
  title: string
  prompt: string
  /** Optional quotes the candidate may use as orientation. */
  quotes?: string[]
  minWords: number
  /** minutes */
  timeLimit: number
}

export interface ConnectorGroup {
  label: string
  phrases: string[]
}

// ── Mündlicher Ausdruck ──────────────────────────────────────────────────────

export interface SprechenTopic {
  id: string
  type: 'praesentation' | 'diskussion'
  title: string
  prompt: string
  /** seconds the candidate should aim to speak */
  targetSeconds: number
}

// ── Persistence ──────────────────────────────────────────────────────────────

export interface Attempt {
  id: string
  section: SectionId
  taskId: string
  taskTitle: string
  /** epoch ms */
  date: number
  /** 0..max */
  score: number
  maxScore: number
  /** ids of questions/gaps answered incorrectly, for "Работа над ошибками" */
  wrongIds: string[]
  /** free-form payload: essay text, gap-fill answers, etc. */
  detail?: unknown
}

export interface Recording {
  id: string
  topicId: string
  topicTitle: string
  date: number
  durationMs: number
  blob: Blob
  mimeType: string
}
