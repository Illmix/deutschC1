import type { LesenTask, SbTask, SectionMeta } from '../types'
import { lesenTasks as lesenTeil1Tasks } from './lesen'
import { lesenTeil2Tasks } from './lesenTeil2'
import { lesenTeil3Tasks } from './lesenTeil3'
import { sbTasks as sbBaseTasks } from './sprachbausteine'
import { sbSolvedTasks } from './sbSolved'

export const lesenTasks: LesenTask[] = [
  ...lesenTeil1Tasks,
  ...lesenTeil2Tasks,
  ...lesenTeil3Tasks,
]
export const sbTasks: SbTask[] = [...sbBaseTasks, ...sbSolvedTasks]
export { hoerTasks } from './hoeren'
export { schreibenTopics, connectorGroups } from './schreiben'
export { sprechenTopics } from './sprechen'

export const sections: SectionMeta[] = [
  {
    id: 'lesen',
    title: 'Leseverstehen',
    titleRu: 'Чтение',
    blurb: 'Lange Texte lesen, Sätze in Lücken ziehen, Multiple-Choice.',
    path: '/lesen',
  },
  {
    id: 'sprachbausteine',
    title: 'Sprachbausteine',
    titleRu: 'Грамматика',
    blurb: 'Lückentext mit 4 Optionen pro Lücke, sofortige Korrektur + Regel.',
    path: '/sprachbausteine',
  },
  {
    id: 'hoeren',
    title: 'Hörverstehen',
    titleRu: 'Аудирование',
    blurb: 'Audioplayer mit Fragen; Teil 3 mit Lückentext zum Eintippen.',
    path: '/hoeren',
  },
  {
    id: 'schreiben',
    title: 'Schriftlicher Ausdruck',
    titleRu: 'Письмо',
    blurb: 'Essay schreiben mit Wortzähler, 70-Minuten-Timer und Redemitteln.',
    path: '/schreiben',
  },
  {
    id: 'sprechen',
    title: 'Mündlicher Ausdruck',
    titleRu: 'Устная часть',
    blurb: 'Themenkarte, Sprachaufnahme über das Mikrofon, speichern & anhören.',
    path: '/sprechen',
  },
]
