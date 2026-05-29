import type { SbTask } from '../types'

// Sprachbausteine — one continuous text, 4 options per gap. Answers solved at
// C1 level; each gap carries a short grammar rule shown on the side panel.
const wetterphaenomene: SbTask = {
  id: 'sb-wetterphaenomene',
  title: 'Wetterphänomene und ihre Namen',
  instructions:
    'Lesen Sie den Text. Welche Lösung (a, b, c oder d) passt in jede Lücke? Klicken Sie auf eine Lücke, wählen Sie eine Lösung und drücken Sie „Prüfen". Lücke (0) ist ein Beispiel.',
  example: { n: 0, text: 'Während' },
  text:
    '{{0}} die Sturmtiefs Karl und Günther im letzten Frühjahr für zahlreiche entwurzelte Bäume und blockierte Straßen sorgten, {{25}} uns Hoch Lisa einen überdurchschnittlich {{26}} Spätsommer.\n\n' +
    'Wetterereignissen Namen zu geben hat eine lange Tradition. {{27}} Zweiten Weltkrieg begann der US-Wetterdienst, Taifune im Pazifik mit weiblichen Vornamen zu benennen, um sie – besonders wenn mehrere {{28}} auftraten – besser {{29}}.\n\n' +
    'In Deutschland vergibt die Freie Universität Berlin die Namen für alle Hoch- und Tiefdruckgebiete, die das Wetter in Mitteleuropa {{30}}. 1954 regte die damalige Studentin und spätere ZDF-Wettermoderatorin Karla Wege an, die Druckgebiete zu benennen, um sie leichter {{31}} abzugrenzen. Dafür erstellten die Meteorologen zunächst Listen, {{32}} die Namen in alphabetischer Reihenfolge {{33}}: männliche Namen für Hochs, weibliche für Tiefs.\n\n' +
    'In den folgenden Jahrzehnten war diese Praxis der Namensvergabe {{34}} die Stadtgrenzen Berlins hinaus bekannt. Erst 1990, als ungewöhnlich viele und heftige Stürme über Deutschland {{35}}, wurden die Medien durch die Orkantiefs Vivian und Wiebke auf die Namensgebung aufmerksam. Seitdem {{36}} die Verbreitung der von der FU Berlin getauften Druckgebilde und {{37}} Verwendung in den Medien zum Standard.\n\n' +
    '{{38}}, dass Frauennamen ursprünglich immer mit Tiefdruckgebieten in Verbindung {{39}} wurden, kam Ende der 90er Jahre eine hitzige Diskussion über die Vergaberegeln wegen einer möglichen Diskriminierung von Frauen {{40}}. Der Streit konnte jedoch bald beigelegt {{41}}, indem {{42}} in Absprache mit dem Deutschen Wetterdienst auf einen jährlich wechselnden Turnus einigte. Seither erhalten die Hochs und Tiefs abwechselnd weibliche und männliche Vornamen.\n\n' +
    'Im November 2002 wurde schließlich die Aktion „Wetterpate" {{43}}, die bis heute existiert. Wer gerne eine Patenschaft übernehmen oder verschenken möchte, kann dies {{44}} festgelegten Termin, der auf Ende September oder Anfang Oktober des Vorjahres fällt, bei der FU Berlin beantragen. Der Preis dafür hängt von der persönlichen Vorliebe ab: Die Patenschaft für eines der {{45}} Hochdruckgebiete kostet mehr als diejenige für ein Tief. Die vergebenen Namen werden allen Wetterdiensten und Medien {{46}}. Neben dem US-Wetterdienst ist die FU Berlin weltweit die einzige Institution, die Namen für Hoch- und Tiefdruckgebiete vergibt.',
  gaps: [
    {
      n: 25,
      options: [
        { id: 'a', text: 'beglückte' },
        { id: 'b', text: 'belohnte' },
        { id: 'c', text: 'beschenkte' },
        { id: 'd', text: 'bescherte' },
      ],
      answer: 'd',
      rule: 'Feste Wendung „jemandem etwas bescheren" = jdm etw (oft Unerwartetes/Schönes) zukommen lassen. „Hoch Lisa bescherte uns einen Spätsommer."',
    },
    {
      n: 26,
      options: [
        { id: 'a', text: 'warme' },
        { id: 'b', text: 'warmem' },
        { id: 'c', text: 'warmen' },
        { id: 'd', text: 'warmer' },
      ],
      answer: 'c',
      rule: 'Adjektivdeklination nach unbestimmtem Artikel im Akkusativ Maskulinum: „einen … warmen Spätsommer" → Endung -en.',
    },
    {
      n: 27,
      options: [
        { id: 'a', text: 'Im Verlauf von' },
        { id: 'b', text: 'Schon im' },
        { id: 'c', text: 'Seitdem' },
        { id: 'd', text: 'Während des' },
      ],
      answer: 'b',
      rule: '„im Zweiten Weltkrieg" (Dativ, ohne Genitiv-s). „Schon im …" betont den frühen Zeitpunkt. „Während des" verlangt „Weltkriegs".',
    },
    {
      n: 28,
      options: [
        { id: 'a', text: 'zeitgemäß' },
        { id: 'b', text: 'zeitgleich' },
        { id: 'c', text: 'zeitlich' },
        { id: 'd', text: 'zeitweise' },
      ],
      answer: 'b',
      rule: '„zeitgleich" = gleichzeitig. Mehrere Taifune traten gleichzeitig auf → man musste sie unterscheiden können.',
    },
    {
      n: 29,
      options: [
        { id: 'a', text: 'unterscheiden können' },
        { id: 'b', text: 'unterscheiden zu können' },
        { id: 'c', text: 'unterschieden werden' },
        { id: 'd', text: 'unterschieden werden können' },
      ],
      answer: 'b',
      rule: 'Finalsatz „um … besser unterscheiden zu können" — Infinitiv mit „zu" in der „um … zu"-Konstruktion.',
    },
    {
      n: 30,
      options: [
        { id: 'a', text: 'beeinflussen' },
        { id: 'b', text: 'beeinflußen' },
        { id: 'c', text: 'beinflussen' },
        { id: 'd', text: 'beinflußen' },
      ],
      answer: 'a',
      rule: 'Rechtschreibung: „beeinflussen" (zwei e: be + einflussen; nach kurzem Vokal -ss-, kein ß).',
    },
    {
      n: 31,
      options: [
        { id: 'a', text: 'aneinander' },
        { id: 'b', text: 'beinander' },
        { id: 'c', text: 'füreinander' },
        { id: 'd', text: 'voneinander' },
      ],
      answer: 'd',
      rule: '„etwas voneinander abgrenzen/unterscheiden" = das eine vom anderen trennen.',
    },
    {
      n: 32,
      options: [
        { id: 'a', text: 'denen' },
        { id: 'b', text: 'dessen' },
        { id: 'c', text: 'in denen' },
        { id: 'd', text: 'in dessen' },
      ],
      answer: 'c',
      rule: 'Relativsatz mit Präposition: „Listen, in denen die Namen aufgeführt waren" (Dativ Plural + lokales „in").',
    },
    {
      n: 33,
      options: [
        { id: 'a', text: 'aufführten' },
        { id: 'b', text: 'aufgeführt hatten' },
        { id: 'c', text: 'aufgeführt waren' },
        { id: 'd', text: 'zuführen' },
      ],
      answer: 'c',
      rule: 'Zustandspassiv: „die Namen waren aufgeführt" (Resultat). „auflisten/aufführen" — die Namen standen bereits in der Liste.',
    },
    {
      n: 34,
      options: [
        { id: 'a', text: 'auswärts' },
        { id: 'b', text: 'außerhalb von' },
        { id: 'c', text: 'jenseits' },
        { id: 'd', text: 'kaum über' },
      ],
      answer: 'd',
      rule: 'Wendung „über … hinaus". Inhaltlich: vor 1990 war die Praxis „kaum über die Stadtgrenzen hinaus bekannt".',
    },
    {
      n: 35,
      options: [
        { id: 'a', text: 'durchquerten' },
        { id: 'b', text: 'hinausliefen' },
        { id: 'c', text: 'hinwegfegten' },
        { id: 'd', text: 'vorübergingen' },
      ],
      answer: 'c',
      rule: '„über etwas hinwegfegen" = (Sturm) heftig darüberziehen. Passt zu „heftige Stürme über Deutschland".',
    },
    {
      n: 36,
      options: [
        { id: 'a', text: 'war' },
        { id: 'b', text: 'waren' },
        { id: 'c', text: 'wurde' },
        { id: 'd', text: 'wurden' },
      ],
      answer: 'd',
      rule: 'Zwei Subjekte (Verbreitung … und … Verwendung) → Plural; Vorgang „zum Standard werden" → „wurden".',
    },
    {
      n: 37,
      options: [
        { id: 'a', text: 'deren' },
        { id: 'b', text: 'dessen' },
        { id: 'c', text: 'ihren' },
        { id: 'd', text: 'ihres' },
      ],
      answer: 'a',
      rule: 'Genitivattribut „deren Verwendung" bezieht sich auf die „Druckgebilde" (Plural) → „deren".',
    },
    {
      n: 38,
      options: [
        { id: 'a', text: 'Aufgrund der Tatsache' },
        { id: 'b', text: 'In diesem Fall' },
        { id: 'c', text: 'Trotz allem' },
        { id: 'd', text: 'Ungeachtet dessen' },
      ],
      answer: 'a',
      rule: '„Aufgrund der Tatsache, dass …" leitet einen Kausalzusammenhang mit „dass"-Satz ein.',
    },
    {
      n: 39,
      options: [
        { id: 'a', text: 'assoziiert' },
        { id: 'b', text: 'bezogen' },
        { id: 'c', text: 'gebracht' },
        { id: 'd', text: 'gestellt' },
      ],
      answer: 'c',
      rule: 'Feste Wendung „etwas mit etwas in Verbindung bringen" → Passiv: „in Verbindung gebracht wurden".',
    },
    {
      n: 40,
      options: [
        { id: 'a', text: 'an' },
        { id: 'b', text: 'auf' },
        { id: 'c', text: 'los' },
        { id: 'd', text: 'nach' },
      ],
      answer: 'b',
      rule: 'Trennbares Verb „aufkommen": „eine Diskussion kam auf" = entstand.',
    },
    {
      n: 41,
      options: [
        { id: 'a', text: 'gewesen sein' },
        { id: 'b', text: 'sein' },
        { id: 'c', text: 'werden' },
        { id: 'd', text: 'worden sein' },
      ],
      answer: 'c',
      rule: 'Vorgangspassiv mit Modalverb: „konnte … beigelegt werden" (Infinitiv Passiv).',
    },
    {
      n: 42,
      options: [
        { id: 'a', text: 'alle sich' },
        { id: 'b', text: 'er sich' },
        { id: 'c', text: 'ihn' },
        { id: 'd', text: 'man sich' },
      ],
      answer: 'd',
      rule: 'Reflexiv „sich einigen"; unpersönliches Subjekt „man": „indem man sich … einigte".',
    },
    {
      n: 43,
      options: [
        { id: 'a', text: 'aufs Spiel gesetzt' },
        { id: 'b', text: 'in Kauf genommen' },
        { id: 'c', text: 'ins Leben gerufen' },
        { id: 'd', text: 'zur Rede gestellt' },
      ],
      answer: 'c',
      rule: 'Idiom „etwas ins Leben rufen" = etwas gründen/starten. Die Aktion „Wetterpate" wurde ins Leben gerufen.',
    },
    {
      n: 44,
      options: [
        { id: 'a', text: 'an einen' },
        { id: 'b', text: 'bei einer' },
        { id: 'c', text: 'für ein' },
        { id: 'd', text: 'zu einem' },
      ],
      answer: 'd',
      rule: 'Temporal: „zu einem festgelegten Termin" (zeitlicher Zeitpunkt) → Präposition „zu" + Dativ.',
    },
    {
      n: 45,
      options: [
        { id: 'a', text: 'begehrteren' },
        { id: 'b', text: 'begehrtern' },
        { id: 'c', text: 'begerteren' },
        { id: 'd', text: 'begherteren' },
      ],
      answer: 'a',
      rule: 'Komparativ + Deklination: „eines der begehrteren Hochdruckgebiete". Schreibweise mit „h": begehrt → begehrteren.',
    },
    {
      n: 46,
      options: [
        { id: 'a', text: 'in Anspruch genommen' },
        { id: 'b', text: 'zu Nutze gemacht' },
        { id: 'c', text: 'zum Einsatz gebracht' },
        { id: 'd', text: 'zur Verfügung gestellt' },
      ],
      answer: 'd',
      rule: 'Wendung „jdm etwas zur Verfügung stellen" = bereitstellen. Die Namen werden den Medien zur Verfügung gestellt.',
    },
  ],
}

export const sbTasks: SbTask[] = [wetterphaenomene]
