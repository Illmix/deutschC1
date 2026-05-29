import type { HoerTask } from '../types'

// Hörverstehen. No audio files ship yet, so `audioSrc` is empty and the player
// shows a notice — drop an .mp3 into /public/audio and set the path to enable
// playback.
//
// Teil 2 (Citizen Science) uses the REAL telc C1 questions and the printed
// answer key (55 b 56 a 57 b 58 a 59 b 60 a 61 b 62 c 63 a 64 a). OCR typos in
// the options were lightly corrected. There is no transcript in the source,
// so this task needs the original audio to be solvable.
//
// Teil 3 (Gartengeschichte) is an authored example with a self-contained
// transcript, included to demonstrate the type-in word-cell mechanic.

const citizenScience: HoerTask = {
  id: 'hv-citizen-science',
  title: 'Bürgerforschung (Citizen Science)',
  teil: 2,
  instructions:
    'Sie hören eine Radiosendung mit Professor Adler nur einmal. Welche Aussage (a, b oder c) passt am besten? Hinweis: Audio bitte hinterlegen — die Lösungen sind aus dem Original übernommen.',
  audioSrc: '',
  part: {
    kind: 'choice',
    questions: [
      {
        id: 'q55',
        prompt: 'Es ist laut Professor Adler eine weit verbreitete Meinung, dass …',
        options: [
          { id: 'a', text: 'die Wissenschaft zu wenig mit der Öffentlichkeit kommuniziert.' },
          { id: 'b', text: 'Forschung nur eine Sache für Spezialisten ist.' },
          { id: 'c', text: 'mehr Bürger wissenschaftlich arbeiten sollten.' },
        ],
        answer: 'b',
      },
      {
        id: 'q56',
        prompt: 'Die Aufgaben der Bürgerforscher …',
        options: [
          { id: 'a', text: 'bestehen oft darin, Daten zu erheben.' },
          { id: 'b', text: 'lassen sich nur gemeinsam mit Wissenschaftlern erledigen.' },
          { id: 'c', text: 'sind auf wenige Fachgebiete beschränkt.' },
        ],
        answer: 'a',
      },
      {
        id: 'q57',
        prompt: 'Professor Adler begann sich für Bürgerforschung einzusetzen, weil …',
        options: [
          { id: 'a', text: 'er bei seiner Arbeit Hilfe von Laien benötigte.' },
          { id: 'b', text: 'er von Laien wertvolle Anregungen bekam.' },
          { id: 'c', text: 'ihm seine Arbeit an der Hochschule nicht gefiel.' },
        ],
        answer: 'b',
      },
      {
        id: 'q58',
        prompt: 'Professor Adler hat sich schon als Kind …',
        options: [
          { id: 'a', text: 'mit seinem späteren Forschungsgegenstand beschäftigt.' },
          { id: 'b', text: 'für seine spätere berufliche Laufbahn entschieden.' },
          { id: 'c', text: 'für die theoretischen Grundlagen seines Fachs interessiert.' },
        ],
        answer: 'a',
      },
      {
        id: 'q59',
        prompt: 'Professor Adlers Kinder …',
        options: [
          { id: 'a', text: 'lassen sich nur schwer von Computerspielen abhalten.' },
          { id: 'b', text: 'spielen lieber im Freien als mit elektronischen Geräten.' },
          { id: 'c', text: 'zeigen schon jetzt Interesse an den Naturwissenschaften.' },
        ],
        answer: 'b',
      },
      {
        id: 'q60',
        prompt: 'Bürgerforscher …',
        options: [
          { id: 'a', text: 'können auf einer Internetseite nach interessanten Forschungsvorhaben suchen.' },
          { id: 'b', text: 'sollen auf der Internetseite ihre eigenen Projekte eintragen.' },
          { id: 'c', text: 'sollen gemeinsam mit Wissenschaftlern Forschungsvorhaben bekannter machen.' },
        ],
        answer: 'a',
      },
      {
        id: 'q61',
        prompt: 'Wissenschaftler …',
        options: [
          { id: 'a', text: 'können auch ohne fremde Hilfe genug Daten für ihre Forschung gewinnen.' },
          { id: 'b', text: 'können auf die Arbeit von Laien nicht immer verzichten.' },
          { id: 'c', text: 'sorgen sich wegen der Bürgerforschung um ihre Arbeitsplätze.' },
        ],
        answer: 'b',
      },
      {
        id: 'q62',
        prompt: 'Ausschließlich Wissenschaftler …',
        options: [
          { id: 'a', text: 'können die Ergebnisse der Bürgerforscher richtig deuten.' },
          { id: 'b', text: 'können wissenschaftliche Kriterien ausreichend berücksichtigen.' },
          { id: 'c', text: 'werden wohl weiterhin komplexe Versuche durchführen.' },
        ],
        answer: 'c',
      },
      {
        id: 'q63',
        prompt: 'Die Ergebnisse von Laien …',
        options: [
          { id: 'a', text: 'gehen meist aus gewissenhafter Arbeit hervor.' },
          { id: 'b', text: 'sind verlässlicher, wenn Wissenschaftler beteiligt waren.' },
          { id: 'c', text: 'werden in der Regel sofort überprüft.' },
        ],
        answer: 'a',
      },
      {
        id: 'q64',
        prompt: 'In der Vergangenheit …',
        options: [
          { id: 'a', text: 'haben Hobbyforscher einige große Entdeckungen gemacht.' },
          { id: 'b', text: 'waren Wissenschaftler häufig stark spezialisiert.' },
          { id: 'c', text: 'wurden nur unbedeutende Entdeckungen von Laien gemacht.' },
        ],
        answer: 'a',
      },
    ],
  },
}

const gartengeschichte: HoerTask = {
  id: 'hv-gartengeschichte',
  title: 'Historische Gärten — Notizen vervollständigen (Beispiel)',
  teil: 3,
  instructions:
    'Beispielaufgabe: Hören Sie die Sendung über historische Gärten (Transkript verfügbar). Ergänzen Sie pro Lücke ein Wort.',
  audioSrc: '',
  transcript:
    'Sprecher: Der Barockgarten gilt als Ausdruck absolutistischer Macht. Alles ist streng symmetrisch angelegt, und im Zentrum steht oft ein großes Wasserbecken. Im 18. Jahrhundert kam aus England eine ganz andere Mode auf: der Landschaftsgarten, der die Natur bewusst natürlich wirken lassen wollte. Geschwungene Wege ersetzten die geraden Achsen. Eine besondere Rolle spielten dabei sogenannte Staffagebauten — kleine Tempel oder künstliche Ruinen, die dem Spaziergänger ein romantisches Gefühl vermitteln sollten. Gepflegt wurden diese Anlagen von einer großen Zahl an Gärtnern, deren Wissen oft über Generationen weitergegeben wurde.',
  part: {
    kind: 'gap-fill',
    items: [
      { id: 'g1', label: 'Der Barockgarten ist Ausdruck absolutistischer …', answer: 'Macht', accept: ['macht'] },
      { id: 'g2', label: 'Die Anlage des Barockgartens ist streng …', answer: 'symmetrisch', accept: ['symetrisch'] },
      { id: 'g3', label: 'Der Landschaftsgarten kam im 18. Jahrhundert aus …', answer: 'England' },
      { id: 'g4', label: 'Kleine Tempel oder künstliche Ruinen heißen …', answer: 'Staffagebauten', accept: ['staffagebauten'] },
      { id: 'g5', label: 'Das Wissen der Gärtner wurde über … weitergegeben.', answer: 'Generationen', accept: ['generationen'] },
    ],
  },
}

export const hoerTasks: HoerTask[] = [citizenScience, gartengeschichte]
