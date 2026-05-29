import type { ConnectorGroup, SchreibenTopic } from '../types'

// Schriftlicher Ausdruck — Seminararbeit topics (real telc C1 Hochschule
// prompts) and a C1 connector / Redemittel cheat-sheet from the study material.

// Real telc C1 Hochschule Seminararbeit themes. Same standard task wording for
// each: erörtern, Beispiele, gliedern in Einleitung/Hauptteil/Schluss.
const seminarThemes: Array<{ id: string; title: string }> = [
  { id: 'sa-ganztagsschulen', title: 'Ganztagsschulen' },
  { id: 'sa-philosophie', title: 'Aktualität von Philosophie' },
  { id: 'sa-wahlpflicht', title: 'Einführung einer Wahlpflicht' },
  { id: 'sa-privatsphaere', title: 'Privatsphäre oder Sicherheit?' },
  { id: 'sa-staat-wirtschaft', title: 'Einflussnahme des Staates auf die Wirtschaft' },
  { id: 'sa-sportunterricht', title: 'Rolle des Sportunterrichts in der Schule' },
  { id: 'sa-urheberrecht', title: 'Urheberrecht für Bücher' },
  { id: 'sa-zugangsbeschraenkungen', title: 'Zugangsbeschränkungen für Studiengänge' },
  { id: 'sa-geisteswissenschaften', title: 'Studium der Geisteswissenschaften' },
  { id: 'sa-egoismus', title: 'Egoismus' },
  { id: 'sa-vegan', title: 'Vor- und Nachteile veganer Ernährung' },
  { id: 'sa-menschenrechte', title: 'Allgemeingültigkeit der Menschenrechte' },
  { id: 'sa-vollzeitarbeit', title: 'Vollzeitarbeit' },
  { id: 'sa-ehrenamt', title: 'Ehrenamtliches Engagement' },
  { id: 'sa-reichtum', title: 'Reichtum' },
  { id: 'sa-quoten', title: 'Quoten für Führungspositionen' },
  { id: 'sa-toleranz', title: 'Toleranz' },
  { id: 'sa-akademisierung', title: 'Akademisierung der Gesellschaft' },
]

export const schreibenTopics: SchreibenTopic[] = [
  {
    id: 'sa-ki',
    title: 'Künstliche Intelligenz',
    prompt:
      'Heutzutage wird viel darüber diskutiert, ob künstliche Intelligenz mehr Vorteile oder Nachteile bringt. Erörtern Sie das Thema, führen Sie Beispiele an und vertreten Sie eine eigene Position. Gliedern Sie Ihren Text in Einleitung, Hauptteil und Schluss.',
    minWords: 200,
    timeLimit: 70,
  },
  ...seminarThemes.map<SchreibenTopic>((t) => ({
    id: t.id,
    title: t.title,
    prompt: `In einer Seminararbeit sollen Sie das Thema „${t.title}" aus unterschiedlichen Perspektiven beleuchten. Argumentieren Sie überzeugend, führen Sie Beispiele an und gliedern Sie Ihren Text in Einleitung, Hauptteil und Schluss.`,
    minWords: 200,
    timeLimit: 70,
  })),
]

export const connectorGroups: ConnectorGroup[] = [
  {
    label: 'Einleitung',
    phrases: [
      'Heutzutage wird oft über das Thema … diskutiert.',
      'In den letzten Jahren hat sich … zu einem wichtigen Thema entwickelt.',
      'Mit der zunehmenden Bedeutung von … stellt sich die Frage, ob …',
      'Im Folgenden werde ich die Argumente für und gegen … erörtern.',
    ],
  },
  {
    label: 'Argumente dafür',
    phrases: [
      'Ein Hauptargument für … ist, dass …',
      'Ein wichtiger Vorteil ist, dass …',
      'Dafür spricht, dass …',
      'Zudem sollte nicht vergessen werden, dass …',
      'Ein weiteres Beispiel hierfür ist …',
    ],
  },
  {
    label: 'Argumente dagegen',
    phrases: [
      'Auf der anderen Seite gibt es auch Nachteile, die nicht übersehen werden sollten.',
      'Ein Gegenargument ist, dass …',
      'Dagegen spricht, dass …',
      'Kritiker sind der Ansicht, dass …',
      'Andererseits muss man bedenken, dass …',
    ],
  },
  {
    label: 'Vergleichen & Abwägen',
    phrases: [
      'Vergleicht man beide Seiten, so wird deutlich, dass …',
      'Trotz der genannten Vorteile sollte man jedoch nicht außer Acht lassen, dass …',
      'Während … zutrifft, darf nicht übersehen werden, dass …',
      'Einerseits …, andererseits …',
    ],
  },
  {
    label: 'Beispiele & Belege',
    phrases: [
      'Dies lässt sich anhand eines Beispiels verdeutlichen: …',
      'Ein gutes Beispiel dafür ist …',
      'Untersuchungen haben gezeigt, dass …',
      'Dies zeigt sich insbesondere daran, dass …',
    ],
  },
  {
    label: 'Schluss / Fazit',
    phrases: [
      'Zusammenfassend lässt sich sagen, dass …',
      'Abschließend kann festgestellt werden, dass …',
      'Alles in allem spricht mehr für … als gegen …',
      'Meiner Meinung nach … / Aus meiner Sicht überwiegen die Vorteile/Nachteile von …',
    ],
  },
]
