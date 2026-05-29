import type { LesenTask } from '../types'

// Leseverstehen Teil 1 — "Sätze in Lücken einsetzen": drag the lettered
// sentences a–h into the numbered gaps 1–6. 13 real telc C1 texts imported from
// LV1 with their answer keys. Two sentences per text are distractors. Add more
// by appending objects of the same shape.

export const lesenTasks: LesenTask[] = [
  {
    "id": "lv-teil1-01",
    "title": "Alternative Heilmethode",
    "titleRu": "Альтернативные методы лечения",
    "instructions": "Lesen Sie den Text und die Sätze a–h. Ziehen Sie die passenden Sätze in die Lücken (1–6) — oder anklicken und dann die Lücke wählen. Zwei Sätze passen in keine Lücke. Lücke (0) ist ein Beispiel.",
    "passage": "",
    "exercise": {
      "kind": "drag-gaps",
      "example": {
        "gap": 0,
        "optionText": "Aber was ist eigentlich „Alternativmedizin“?"
      },
      "segments": [
        {
          "text": "Immer häufiger werden Ärzte und Apotheker nach alternativen Heilmethoden gefragt. Eine Studie ergab, dass fast zwei Drittel der erwachsenen Deutschen mindestens einmal eine Alternative oder Ergänzung zur klassischen Medizin genutzt haben."
        },
        {
          "gap": 0
        },
        {
          "text": "Eine allgemein gültige Definition gibt es nicht. Häufig werden auch die Begriffe Ganzheitsmedizin oder Naturheilkunde synonym gebraucht. Meist versteht man darunter eine Vielzahl verschiedener medizinischer Praktiken, die genutzt werden, um die körperliche und geistige Gesundheit zu erhalten oder zu verbessern, Erkrankungen vorzubeugen, zu diagnostizieren oder zu heilen. Allen Verfahren gemeinsam ist, dass ihre Vertreter sich abgrenzen wollen von der klassischen „Schulmedizin“. Doch auch hier sind die Grenzen fließend."
        },
        {
          "gap": 1
        },
        {
          "text": "Zu den alternativen Heilmethoden zählt man zum Beispiel: Akupunktur, Homöopathie oder die traditionelle chinesische Medizin. Dabei ist die Wirksamkeit vieler dieser Heilverfahren mindestens umstritten, wenn nicht sogar widerlegt und nicht wenige Mediziner sehen den Trend zu immer mehr „alternativen“ Behandlungsmethoden mit Sorge."
        },
        {
          "gap": 2
        },
        {
          "text": "Warum aber setzen dennoch so viele modern denkende Menschen Hoffnungen auf alternative Therapien? Fallen sie dabei lediglich auf fragwürdige Heilungsversprechen herein? Eine einfache Antwort auf diese Fragen gibt es wohl nicht."
        },
        {
          "gap": 3
        },
        {
          "text": "So handeln Patienten mit eher harmlosen Erkrankungen anders als solche mit ernsten Krankheiten. Auch die zur Verfügung stehenden finanziellen Mittel spielen manchmal eine Rolle. Trotz des komplexen Bildes kristallisierten sich aus Patientenbefragungen drei besonders wichtige Motive heraus: Zum einen legen viele Patienten Wert auf ein persönliches Verhältnis zu ihrem Arzt. Sie wünschen sich, dass der Arzt den ganzen Menschen sieht und es nicht allein um das kranke Organ geht. Zum anderen sind Patienten heutzutage informierter, wollen häufig einfach eine zweite Meinung hören und aktiv die Behandlung erweitern. Der dritte Grund: Menschen suchen nach Behandlungsformen mit möglichst wenigen Nebenwirkungen."
        },
        {
          "gap": 4
        },
        {
          "text": "Aber dies ist offenbar den wenigsten Patienten bekannt. Viele Patienten geben an, nach der alternativen Behandlung gehe es ihnen besser. Schmerzen und andere Symptome hätten abgenommen und die Behandlung wirke bei ihnen besser als Methoden der klassischen Medizin."
        },
        {
          "gap": 5
        },
        {
          "text": "Psychologen erklären dies so: Wenn man sich für eine Therapie entscheidet, die zu einem passt, wird diese Therapieform positiv bewertet, was schließlich zu einem positiven Effekt für die Heilung führt. Dieser sogenannte „Placebo-Effekt“ stellt sich auch bei Behandlungsmethoden ein, deren Wirksamkeit wissenschaftlich widerlegt wurde. An dieser Stelle zeigt sich der Unterschied zwischen der wissenschaftlichen Herangehensweise und der Erfahrung der Patienten:"
        },
        {
          "gap": 6
        },
        {
          "text": "Hauptsache, es geht ihm besser."
        }
      ],
      "options": [
        {
          "id": "a",
          "text": "Allerdings können einzelne Methoden der alternativen Medizin auch massiv in den Organismus eingreifen."
        },
        {
          "id": "b",
          "text": "Andererseits habe aber auch die alternative Medizin einige Nachteile, die jedoch weitgehend unbekannt seien."
        },
        {
          "id": "c",
          "text": "Diese Entwicklung, die man mit dem Spruch „Wer heilt, hat recht“ umschreiben könnte, weise geradezu den Weg zurück ins Mittelalter."
        },
        {
          "id": "d",
          "text": "Darüber hinaus gibt es klare Gründe für die wachsende Beliebtheit der alternativen Behandlungsmethoden."
        },
        {
          "id": "e",
          "text": "Nicht selten sind diese vermeintlichen Erfolge aber nicht auf die tatsächliche Wirksamkeit der alternativen Therapien zurückzuführen, sondern auf die innere Einstellung der Patienten."
        },
        {
          "id": "f",
          "text": "Denn die Entscheidung der Patienten wird in der Regel von einer Vielzahl von Faktoren beeinflusst."
        },
        {
          "id": "g",
          "text": "Was bei einigen als Alternativmedizin gilt, wie etwa einige Zweige der Pflanzenheilkunde, fällt bei anderen unter die Schulmedizin."
        },
        {
          "id": "h",
          "text": "Wenn er z.B. ein Schmerzmittel einnimmt, ist ihm die Funktionsweise des Wirkstoffes nicht so wichtig."
        }
      ],
      "solution": {
        "1": "g",
        "2": "c",
        "3": "f",
        "4": "a",
        "5": "e",
        "6": "h"
      }
    }
  },
  {
    "id": "lv-teil1-02",
    "title": "Der Lift – Eine Würdigung",
    "titleRu": "Лифт — дань уважения",
    "instructions": "Lesen Sie den Text und die Sätze a–h. Ziehen Sie die passenden Sätze in die Lücken (1–6) — oder anklicken und dann die Lücke wählen. Zwei Sätze passen in keine Lücke. Lücke (0) ist ein Beispiel.",
    "passage": "",
    "exercise": {
      "kind": "drag-gaps",
      "example": {
        "gap": 0,
        "optionText": "5,9 Jahre verbringen alle Büroangestellten New Yorks zusammengenommen jedes Jahr mit Fahrten im Lift, errechneten Forscher von IBM unlängst."
      },
      "segments": [
        {
          "text": "Wer vom Aufzug spricht, redet meist über dessen Ausbleiben: Auf dem Weg in ein wichtiges Meeting verpasst man ihn, und in der morgendlichen Rushhour, wenn der Lift an jedem einzelnen Stockwerk anhält, beschließt so mancher, demnächst wieder die Treppen zu nutzen."
        },
        {
          "gap": 0
        },
        {
          "text": "Die Wartezeiten vor New Yorker Liften allerdings summieren sich im Lauf eines Jahres auf 16,6 Jahre. Daran mag es liegen, dass der Fahrstuhl als technisches Hilfsmittel für gewöhnlich weniger geliebt als bloß geduldet wird. Dabei wäre ohne den Aufzug die Eroberung der Vertikalen in unseren Städten wohl ausgeblieben. Die Idee des Aufzugs an sich ist mit einiger Sicherheit schon ziemlich alt."
        },
        {
          "gap": 1
        },
        {
          "text": "Im großen Stil kam der Aufzug allerdings erst im 19. Jahrhundert in Mode, als Dampfmaschinen das Hochhieven der Plattformen übernehmen konnten. Doch beschränkte sich das maschinelle Liften vorerst auf Waren. Erst Elisha Graves Otis, Gründer der Otis Elevator Company, bereitete dem Fahrstuhl als Verkehrssystem in der Vertikalen den Weg."
        },
        {
          "gap": 2
        },
        {
          "text": "Die Entwicklung besserer Seile und Dampfmaschinen sowie der Zustrom von Arbeitskräften in die Städte machten schließlich den Fahrstuhl zum unverzichtbaren Requisit urbanen Lebens. Bald lösten Elektromotoren die Dampfmaschinen ab, so dass schon um 1900 Liftkabinen bis in eine Höhe von 30 Stockwerken fuhren."
        },
        {
          "gap": 3
        },
        {
          "text": "Mit dem Bauboom des beginnenden zwanzigsten Jahrhunderts tauchte indes ein neues Problem auf:"
        },
        {
          "gap": 4
        },
        {
          "text": "Zugleich wünschten Bauherren einen niedrigen Energieverbrauch bei möglichst hoher Transportkapazität. Deshalb zogen auf das Elevatoren spezialisierte Ingenieure bald ein ganzes Dickicht mathematischer Gleichungen zur Optimierung von Liftanlagen heran. Heute mischt die Fahrstuhlmathematik live bei der Steuerung der Liftkabinen mit, und zwar dann, wenn Wartende dem Lift via Zielruftaste mitteilen, in welches Stockwerk die Fahrt gehen soll. Dann ermittelt der Steuercomputer, welche Kabine idealerweise wo anhält."
        },
        {
          "gap": 5
        },
        {
          "text": "Eine Kabine pro Schacht – das ist so, als würden Eisenbahnen entlang jeder Gleisstrecke jeweils nur einen Zug fahren lassen. Große und hohe Gebäude müssten mit mindestens sechs Fahrstuhlschächten versehen werden, um die Flut an Fahrgästen bewältigen zu können. Doch könnte eine neue Technologie die Vorherrschaft der seilbetriebenen Aufzüge beenden."
        },
        {
          "gap": 6
        },
        {
          "text": "So können mehrere Kabinen im gleichen Schacht fahren. Eine Modellanlage gibt es bereits, bald soll der neue Fahrstuhl in einem eigens dafür errichteten Turm getestet werden."
        }
      ],
      "options": [
        {
          "id": "a",
          "text": "Magnete sollen die Seile ersetzen, die Kabine wie eine Magnetschwebebahn in der Vertikalen auf und abgleiten."
        },
        {
          "id": "b",
          "text": "All diesen Neuerungen zum Trotz ist der Fahrstuhl im Grunde selbst heutzutage noch eine ziemlich ineffiziente Sache."
        },
        {
          "id": "c",
          "text": "Die bequeme Fahrt im Aufzug muss mit langen Wartezeiten erkauft werden – und je mehr Fahrgäste, desto komplizierter die Berechnung der günstigen Fahrwege."
        },
        {
          "id": "d",
          "text": "Dieses bahnbrechende Hochhausprojekt erforderte technische Neuerungen."
        },
        {
          "id": "e",
          "text": "Einfach Glocken oder Summer besorgten in diesen frühen Kabinen die Kommunikation über die Fahrtrichtung und demnächst anzusteuernde Haltestellen."
        },
        {
          "id": "f",
          "text": "1853 stellte er eine Fangvorrichtung vor, die bei einem Riss des Seils verhinderte, dass die Kabine ungebremst in die Tiefe stürzte."
        },
        {
          "id": "g",
          "text": "Trotz dieser Rückschläge glaubte er fest an seine Idee."
        },
        {
          "id": "h",
          "text": "So fanden Archäologen in altrömischen Ruinen Überreste von Schächten, in denen Plattformen auf und abfahren konnten."
        }
      ],
      "solution": {
        "1": "h",
        "2": "f",
        "3": "d",
        "4": "c",
        "5": "b",
        "6": "a"
      }
    }
  },
  {
    "id": "lv-teil1-03",
    "title": "Die Brüder Grimm",
    "titleRu": "Братья Гримм",
    "instructions": "Lesen Sie den Text und die Sätze a–h. Ziehen Sie die passenden Sätze in die Lücken (1–6) — oder anklicken und dann die Lücke wählen. Zwei Sätze passen in keine Lücke. Lücke (0) ist ein Beispiel.",
    "passage": "",
    "exercise": {
      "kind": "drag-gaps",
      "example": {
        "gap": 0,
        "optionText": "Das Buch erzählt die Geschichte der Grimms in Form einer politischen Biografie."
      },
      "segments": [
        {
          "text": "In seinem Werk „Grimms Wörter“ macht sich Günter Grass auf die Spuren der Gebrüder Grimm."
        },
        {
          "gap": 0
        },
        {
          "text": "Dabei skizziert Grass gekonnt die Geschichte der damaligen Zeit und schlägt die Brücke zu den eigenen Begrifflichkeiten, wie Arbeitsbeschaffungsmaßnahme, Angst um den Arbeitsplatz oder Abwrackprämie. Als wir an diesem warmen Junitag zum ersten Mal sein Haus in Lübeck betreten, sind wir gespannt, was uns erwartet."
        },
        {
          "gap": 1
        },
        {
          "text": "Grass bietet Tee an, vor ihm liegen seine obligatorische Pfeife, ein Aschenbecher und Streichhölzer. Der Raum legt nicht nur Zeugnis von unterschiedlichen Schaffensperioden ab, er offenbart auch die unterschiedlichen Kunstformen, in denen er tätig ist:"
        },
        {
          "gap": 2
        },
        {
          "text": "Der gelernte Steinmetz studierte an der Kunstakademie Düsseldorf Grafik und Bildhauerei und schrieb nebenbei Gedichte. In der Öffentlichkeit steht seit dem Erscheinen von „Die Blechtrommel“ 1959 klar der Schriftsteller im Vordergrund. Für Grass kein Problem. Im gesamten Haus ist diese künstlerische Begegnung greifbar."
        },
        {
          "gap": 3
        },
        {
          "text": "Etwas weiter hinten stehen violette Lavendelstauden und duftende Rosenbüsche. All diese Beispiele für Grass' Arbeit in unterschiedlichen künstlerischen Disziplinen bringen eine eigene Dynamik in dessen Schaffensprozess. Wir sprechen eine Weile miteinander. Bedächtig klopft Grass seine Pfeife aus, stopft sie nach, greift nach den Streichhölzern, hält die Flamme an den Pfeifenkopf und pafft."
        },
        {
          "gap": 4
        },
        {
          "text": "Während er raucht, scheint er seine Gedanken zu ordnen und über eine Antwort nachzudenken. Nach wenigen Zügen jedoch legt er die Pfeife wieder beiseite und fängt an zu sprechen – wach, präzise und überlegt. Was fasziniert dieses Multitalent am Medium Sprache? Wieder greift Grass bedächtig nach seiner Pfeife und lässt sich mit der Antwort Zeit."
        },
        {
          "gap": 5
        },
        {
          "text": "Wie schön klingt im Deutschen ein Konjunktiv klinge. In seinem Buch „Grimms Wörter“ spürt Grass dem Reichtum der deutschen Sprache nach. Bei Grass steht das sprachwissenschaftliche Schaffen der Brüder im Fokus seines Buches."
        },
        {
          "gap": 6
        },
        {
          "text": "Mit „Grimms Wörter“ verfolge er, Grass, die Absicht, ältere deutsche Sprache sichtbar zu machen, verbunden mit ihrer Geschichte."
        }
      ],
      "options": [
        {
          "id": "a",
          "text": "An den Wänden hängen Aquarelle und Radierungen, auf Regalen stehen Skulpturen."
        },
        {
          "id": "b",
          "text": "Nach kurzer Zeit sitzen wir in einem großräumigen Dachatelier an einem Holztisch."
        },
        {
          "id": "c",
          "text": "Es sei aber kein Lexikon, sondern ein kritisches Wörterbuch."
        },
        {
          "id": "d",
          "text": "Im Hof steht eine große Bronzeplastik mit dem Titel „Butt im Griff“."
        },
        {
          "id": "e",
          "text": "Immer wieder wiederholt sich diese Szene im Laufe unseres Gesprächs."
        },
        {
          "id": "f",
          "text": "Schließlich entgegnet er, dass das mit Ästhetik zu tun habe."
        },
        {
          "id": "g",
          "text": "Das Buch erzählt die Geschichte der Grimms in Form einer politischen Biografie."
        },
        {
          "id": "h",
          "text": "Er beschreibt die Entstehung des „Deutschen Wörterbuchs“, an dem die Brüder ab 1838 arbeiteten."
        }
      ],
      "solution": {
        "1": "b",
        "2": "a",
        "3": "d",
        "4": "e",
        "5": "f",
        "6": "c"
      }
    }
  },
  {
    "id": "lv-teil1-04",
    "title": "Die Maus als Stimmungsbarometer",
    "titleRu": "Мышь как барометр настроения",
    "instructions": "Lesen Sie den Text und die Sätze a–h. Ziehen Sie die passenden Sätze in die Lücken (1–6) — oder anklicken und dann die Lücke wählen. Zwei Sätze passen in keine Lücke. Lücke (0) ist ein Beispiel.",
    "passage": "",
    "exercise": {
      "kind": "drag-gaps",
      "example": {
        "gap": 0,
        "optionText": "So verraten schon wenige Likes in Facebook, wer wir sind und was wir mögen."
      },
      "segments": [
        {
          "text": "Unser Computer und auch das Internet kennen uns besser als jeder Psychiater:"
        },
        {
          "gap": 0
        },
        {
          "text": "Erst kürzlich haben Forscher ein Programm entwickelt, das anhand unserer Tastaturanschläge erkennt, ob wir mal wieder wütend über die langsame Internetverbindung sind oder entspannt vor uns hin tippen. Inzwischen gibt es bereits eine Weiterentwicklung dieser Technologie:"
        },
        {
          "gap": 1
        },
        {
          "text": "Jeffrey Jenkins von der Brigham Young University in Provo und seine Kollegen haben ein Programm entwickelt, das anhand unserer Mausbewegung erkennt, ob wir wütend oder gefrustet sind oder aber entspannt und gut gestimmt. Die typischen Parameter ermittelten die Forscher dabei anhand eines Online-Experiments. In diesem Experiment absolvierten die Probanden einen mehrteiligen Test, der angeblich ihre Eignung und Intelligenz testen sollte. Was sie jedoch nicht wussten:"
        },
        {
          "gap": 2
        },
        {
          "text": "sie luden extrem langsam und ließen den Testteilnehmern daher nur wenig Zeit, die Fragen korrekt zu beantworten."
        },
        {
          "gap": 3
        },
        {
          "text": "Dies steigerte Frustration noch zusätzlich. Der Ärger über diesen Test wirkte sich messbar auf die Mausbewegungen der Teilnehmer aus. Statt wie normalerweise in gerade oder leicht gekrümmten Kurven bewegten sie den Cursor nun in eckigen, abrupten Bewegungen über den Bildschirm."
        },
        {
          "gap": 4
        },
        {
          "text": "„Das erscheint zunächst kontraintuitiv“, sagt Jenkins, „man würde eher annehmen, dass ich die Maus schneller bewege, wenn ich ärgerlich bin, aber das ist nicht der Fall“. Das neuentwickelte Programm kennt diese typischen Eigenheiten ärgerlicher Nutzer und wertet sie entsprechend aus. „Mit Hilfe dieser Technologie sind Websites nicht länger dumm“, so Jenkins. „Sie registrieren nicht nur, was wir explizit eingeben, sondern auch, was wir fühlen“,"
        },
        {
          "gap": 5
        },
        {
          "text": "Die Software könnte beispielsweise dazu beitragen, nutzerunfreundliche Webseiten und Formulare aufzuspüren. „Bisher war es sehr schwer, genau festzustellen, wann ein Nutzer so frustriert ist, dass er die Seite verlässt“, erklärt Jenkins."
        },
        {
          "gap": 6
        },
        {
          "text": "Webentwickler können dann die Webseite gezielt optimieren. Die Forscher haben bereits ein Patent für die neue Software angemeldet und eine Start-up-Firma arbeitet an der Marktreife des Programms. Jenkins und seine Kollegen arbeiten zudem an einer Version, mit der die Technologie auch auf Touchscreen und mobile Geräte übertragen werden kann."
        }
      ],
      "options": [
        {
          "id": "a",
          "text": "Die Forscher sammelten zunächst Daten, indem sie die Probanden ihren Gemütszustand notieren ließen."
        },
        {
          "id": "b",
          "text": "Die im Browser gezeigten Seiten waren so manipuliert, dass sie absichtlich Frustration und Ärger hervorriefen."
        },
        {
          "id": "c",
          "text": "Gleichzeitig bewegten sie die Maus langsamer."
        },
        {
          "id": "d",
          "text": "Indem wir die negative Stimmung registrieren, können wir diesen Punkt nun genau bestimmen."
        },
        {
          "id": "e",
          "text": "Jetzt wird nämlich nicht nur die Tastatur, sondern auch die Maus zum Verräter unserer Befindlichkeiten."
        },
        {
          "id": "f",
          "text": "Trotz aller technologischen Fortschritte hinken Computer in diesem Bereich hinterher."
        },
        {
          "id": "g",
          "text": "Während wir dann vielleicht eher ein unliebsames Spionieren sehen, hat diese Technologie auch Vorteile."
        },
        {
          "id": "h",
          "text": "Zudem erhielten die Probanden für jede falsche Antwort einen Abzug und damit schlechtere Ergebnisse."
        }
      ],
      "solution": {
        "1": "e",
        "2": "b",
        "3": "h",
        "4": "c",
        "5": "g",
        "6": "d"
      }
    }
  },
  {
    "id": "lv-teil1-05",
    "title": "Ein Edelmetall mit langer Geschichte (Gold)",
    "titleRu": "Золото — драгоценный металл с долгой историей",
    "instructions": "Lesen Sie den Text und die Sätze a–h. Ziehen Sie die passenden Sätze in die Lücken (1–6) — oder anklicken und dann die Lücke wählen. Zwei Sätze passen in keine Lücke. Lücke (0) ist ein Beispiel.",
    "passage": "",
    "exercise": {
      "kind": "drag-gaps",
      "example": {
        "gap": 0,
        "optionText": "Heim auf, Gummistiefel an,dann geht es hinein in den sagenumwobenen Goldberg."
      },
      "segments": [
        {
          "text": "Herzlich willkommen am Eisenberg in Korbach, Deutschlands größter Goldlagerstätte."
        },
        {
          "gap": 0
        },
        {
          "text": "Gänge, Schichten und Mineralien erzählen von Jahrmillionen Erdgeschichte, der kräftezehrenden Arbeit mittelalterlicher Bergleute und wiederkehrenden Versuchen moderner Glücksritter aus aller Welt, das edle Erz des Waldecker Landes zu bergen."
        },
        {
          "gap": 1
        },
        {
          "text": "Schon der römische Geschichtsschreiber Tacitus erwähnt angeblich einen goldführenden Fluss, den die hier wohnenden Menschen Eder genannt haben sollen, die heutige Eder. Die Bewohner der Gegend machten sich im Laufe der Jahrhunderte auf die Suche, woher das Gold in der Eder kommt. Sie entdeckten den Eisenberg als Lagerstätte."
        },
        {
          "gap": 2
        },
        {
          "text": "Später, um 1200, stießen die Goldgräber in die Tiefe vor und durchlöcherten den Eisenberg in den folgenden 400 Jahren wie einen Schweizer Käse."
        },
        {
          "gap": 3
        },
        {
          "text": "Schließlich rühmte auch der große deutsche Philosoph und Naturforscher Albertus Magnus das Gold vom Eisenberg, zugleich die älteste schriftliche Erwähnung. Zentimeterweise trieben sich die Bergleute in den Fels, um das erzhaltige Gestein zu bergen. Die Blütezeit lag im 16. Jahrhundert, aber zu Beginn des Dreißigjährigen Krieges (1618-1648) schlief der Bergbau wieder ein. Im 20. Jahrhundert entfachte Carl Theodor Rauschenbusch aus dem Siegerland einen neuen Goldrausch am Eisenberg."
        },
        {
          "gap": 4
        },
        {
          "text": "Seit 1917 ging Rauschenbusch ans Werk, entdeckte alte Stollen, erschloss bis in die 30er Jahre neue Gruben, doch wurden auch seine Hoffnungen enttäuscht. Von 1974 bis in die 90er Jahre war es dann der Geologe Dr. Jens Kulick, der auf Rauschenbuschs Spuren die Zeugnisse des Goldbergbaus dokumentierte. Kurz vor seinem Tode ließ Kulick den Eisenberg als herausragendes mittelalterliches Industriedenkmal durch das Land Hessen schützen."
        },
        {
          "gap": 5
        },
        {
          "text": "Mit Hilfe erfahrener Bergleute und Wissenschaftler hat der 2002 gegründete Verein ‚Historischer Goldbergbau Eisenberg‘ diese Pläne schon kurze Zeit später, in den Jahren 2003/2004, verwirklichen können. Die Spuren der Goldgräber auf der Suche nach dem begehrten Edelmetall sind an vielen Stellen auf dem Eisenberg sichtbar. Mit Stollen und Schächten durchlöcherten die Bergmänner den 562 Meter hohen Berg und rangen entlang goldführender Gesteinsschichten dem Berg das begehrte Edelmetall in mühevoller Kleinarbeit ab."
        },
        {
          "gap": 6
        },
        {
          "text": "Und auch heute noch steckt über eine Tonne Gold im Eisenberg. Wirtschaftlich lässt sich das edle Metall indes nicht mehr gewinnen. Das Interesse an Gold und die Faszination für das Edelmetall sind aber nach wie vor ungebrochen."
        }
      ],
      "options": [
        {
          "id": "a",
          "text": "Anfangs wurde dort nur oberirdisch gegraben, sodass die Spuren dieses Tagebaus noch heute in der Landschaft zu sehen sind."
        },
        {
          "id": "b",
          "text": "Dadurch sorgte der Goldsucher in ganz Deutschland für Schlagzeilen."
        },
        {
          "id": "c",
          "text": "Es gibt vor allem hohe Goldgehalte, die in seltenen Fällen bis über ein Kilo pro Tonne reichen."
        },
        {
          "id": "d",
          "text": "Insgesamt rund 1,2 Tonnen reines Gold entlockten ihm die Bergleute in harter Arbeit über die Jahrhunderte."
        },
        {
          "id": "e",
          "text": "Mit diesem Wanderweg ist neben der Gold- und Bergbauabteilung im Museum Korbach ein weiteres attraktives Freizeitangebot in der Region Korbach geschaffen worden."
        },
        {
          "id": "f",
          "text": "Nicht weniger als rund 20 Kilometer Höhlen und Gänge aus dieser Zeit sind auf engem Raum nachgewiesen."
        },
        {
          "id": "g",
          "text": "Schnell reiften danach die Pläne, einen Teil des Goldbergbaus auch für Besucher zu erschließen."
        },
        {
          "id": "h",
          "text": "Sehen Sie selbst: Das Besucherbergwerk bietet Ihnen, liebe Gäste, in der früheren Bergbausiedlung ein spannendes und lehrreiches Abenteuer."
        }
      ],
      "solution": {
        "1": "h",
        "2": "a",
        "3": "f",
        "4": "b",
        "5": "g",
        "6": "d"
      }
    }
  },
  {
    "id": "lv-teil1-06",
    "title": "Die Hamburger-Hypothese",
    "titleRu": "Гамбургер-гипотеза",
    "instructions": "Lesen Sie den Text und die Sätze a–h. Ziehen Sie die passenden Sätze in die Lücken (1–6) — oder anklicken und dann die Lücke wählen. Zwei Sätze passen in keine Lücke. Lücke (0) ist ein Beispiel.",
    "passage": "",
    "exercise": {
      "kind": "drag-gaps",
      "example": {
        "gap": 0,
        "optionText": "Weil der Burger eine amerikanische Ikone ist, haben in der Vergangenheit etliche US-Städte Anspruch auf die Vaterschaft erhoben."
      },
      "segments": [
        {
          "text": "„Heißen Leute aus Hamburg wirklich Hamburger?“ Jeder Hanseat, der die Vereinigten Staaten bereist, muss sich diese Frage früher oder später stellen lassen. Anders als bei den angelsächsischen Leihwörtern Frankfurter (Würstchen), Dresdner (Porzellan) oder Holsteiner (gefleckte Kuh) ist beim Hamburger jedoch weitgehend unklar, warum er heißt, wie er heißt – und wer ihn erfunden hat."
        },
        {
          "gap": 0
        },
        {
          "text": "Das Städtchen Seymour in Wisconsin etwa verweist stolz darauf, der Imbiss-Betreiber Charlie Nagreen habe anlässlich einer örtlichen Messe 1885 die weltweit ersten flachgedrückten Fleischbällchen serviert. Eine ähnliche Geschichte tischt die Gemeinde Hamburg (Bundesstaat New York) der Öffentlichkeit auf:"
        },
        {
          "gap": 1
        },
        {
          "text": "Dokumente, die das beweisen, haben Hamburg und Seymour bislang allerdings ebenso wenig vorlegen können wie zahlreiche weitere Städte, die sich ebenfalls rühmen, den ersten Burger gebraten zu haben."
        },
        {
          "gap": 2
        },
        {
          "text": "Dafür spricht vor allem, dass es bereits 50 Jahre zuvor ein Gericht namens Hamburg Steak gab, das der Vorläufer des Hamburgers gewesen sein dürfte. In New Yorks einstmals feinstem Restaurant Delmonico's soll bereits 1834 ein solches auf der Karte gestanden haben – wofür es viele Sekundärquellen, aber leider keinen direkten Beleg gibt. Als gesichert gilt hingegen, dass das Hamburg Steak Anfang des 20. Jahrhunderts in den USA ein gängiges Gericht war."
        },
        {
          "gap": 3
        },
        {
          "text": "Man gebe es zweimal durch die Schneidemaschine und salze es leicht. Mitunter füge man etwas gezuckerten Speck hinzu, um den Geschmack zu verbessern. „Das beste Hamburg kommt aus magerem Fleisch der Hüfte“, heißt es etwa in der Cyclopedia of American Agriculture aus dem Jahr 1908. In einer Rezeptsammlung von 1911 ist das Hamburg Steak hingegen eine zu Kugeln geformte Hackmasse, die in Semmelbröseln gewendet wird."
        },
        {
          "gap": 4
        },
        {
          "text": "Das Oxford English Dictionary von 1802 definierte Hamburg Steak seinerzeit schlicht als gepökeltes Rindfleisch. Es ist durchaus plausibel anzunehmen, dass die Hunderttausende von Auswanderern, die über die Hansestadt in die USA verschifft wurden, das mit Salz haltbar gemachte Fleisch als Proviant mit sich führten. Die Verpflegung an Bord war miserabel, zumindest für die weniger betuchten Zwischendeck-Passagiere."
        },
        {
          "gap": 5
        },
        {
          "text": "Was lag da näher, als es in Streifen oder Stücke zu schneiden und diese – mangels Teller und Besteck – zwischen zwei Scheiben Brot zu klemmen? Wurde der Hamburger so vielleicht aus der Not geboren, als Reiseproviant armer Leute?"
        },
        {
          "gap": 6
        },
        {
          "text": "Die Immigranten-Notverpflegung wäre dann zwischenzeitlich bei Delmonico's zum Gourmet-Schmankerl der US-Oberschicht aufgestiegen, um hundert Jahre später bei McDonald's und Burger King wieder das zu werden, was sie vielleicht einst war: unkomplizierter Proviant für zwischendurch."
        }
      ],
      "options": [
        {
          "id": "a",
          "text": "Beweisen lässt sich das bislang nicht, aber es ist die vielleicht plausibelste Hamburger-Hypothese."
        },
        {
          "id": "b",
          "text": "Damals übernahmen auch die genannten Fast-Food-Ketten den Begriff."
        },
        {
          "id": "c",
          "text": "Der Schluss liegt nahe, dass gehacktes oder geschnetzeltes Fleisch generell als Hamburg bezeichnet wurde – und dass der Name Hamburger definitiv nicht auf das Wort ham (Englisch für Schinken) zurückzuführen ist, sondern tatsächlich etwas mit der Stadt Hamburg zu tun hat."
        },
        {
          "id": "d",
          "text": "Die Gebrüder Frank und Charles Menches sollen angeblich den Beef-Bratling Ende des 19. Jahrhunderts ersonnen und nach ihrer Heimatstadt benannt haben."
        },
        {
          "id": "e",
          "text": "Fast unbestritten ist: Keine dieser Städte erhebt ihren Anspruch zu Recht."
        },
        {
          "id": "f",
          "text": "Gänzlich unbestritten ist hingegen, dass das Rezept unverändert übernommen wurde."
        },
        {
          "id": "g",
          "text": "In etlichen Kochbüchern dieser Ära taucht es auf."
        },
        {
          "id": "h",
          "text": "Kochen war dort vermutlich schwierig – das zähe Pökelfleisch pur zu verspeisen, muss eine eher unerfreuliche Erfahrung gewesen sein."
        }
      ],
      "solution": {
        "1": "d",
        "2": "e",
        "3": "g",
        "4": "c",
        "5": "h",
        "6": "a"
      }
    }
  },
  {
    "id": "lv-teil1-07",
    "title": "Piraten früher und heute",
    "titleRu": "Пираты раньше и сегодня",
    "instructions": "Lesen Sie den Text und die Sätze a–h. Ziehen Sie die passenden Sätze in die Lücken (1–6) — oder anklicken und dann die Lücke wählen. Zwei Sätze passen in keine Lücke. Lücke (0) ist ein Beispiel.",
    "passage": "",
    "exercise": {
      "kind": "drag-gaps",
      "example": {
        "gap": 0,
        "optionText": "Bereits im Jahr 1200 v. Chr. überfielen Seevölker im Mittelmeer vor allem Schiffe, aber auch Städte in Küstennähe."
      },
      "segments": [
        {
          "text": "Sobald die Menschen begannen, Waren über die Meere in andere Länder zu verschiffen, waren die gefürchteten Piraten nicht mehr weit."
        },
        {
          "gap": 0
        },
        {
          "text": "In der Antike raubten die Piraten zum Beispiel Getreide, das aus Ägypten nach Rom verschifft wurde. Bei der so genannten Strandpiraterie wiederum handelte es sich um Plünderungen von gestrandeten Schiffen und Angriffe auf küstennahe Fahrzeuge von Land aus. Ziel der Seeräuber waren vor allem Handelsschiffe, während sie Kriegsschiffe aller Art mieden. Diese"
        },
        {
          "gap": 1
        },
        {
          "text": "waren zum einen größer und besser bewaffnet. Das Symbol der Piraten ist bis heute der Totenkopf mit den gekreuzten Knochen oder Entermessern. Die erste Fahne, auf der ein Totenkopf abgebildet war, stammte vermutlich von dem französischen Piraten Emanuel Wynne um 1700. Nicht immer dienten die Fahnen aber zur sofortigen Abschreckung der Gegner. Ihre Totenkopf-Flagge zeigten viele Piraten erst, wenn sie ein Schiff erfolgreich übernommen hatten."
        },
        {
          "gap": 2
        },
        {
          "text": "So setzten sie beispielsweise den Union Jack, also die britische Flagge, um britische Schiffe in Sicherheit zu wiegen. Die Fahne sollte auch die Verachtung der anderen Nationalflaggen ausdrücken. Seeräuber-Legenden wurden weitererzählt und über die Jahrhunderte immer mehr ausgeschmückt. Oder sie wurden als besonders grausam dargestellt und man schuf gruselige"
        },
        {
          "gap": 3
        },
        {
          "text": "Schauergeschichten. Auch unzählige Piraten-Filme, die sich auch heute noch großer Beliebtheit erfreuen, handeln von heldenhaften Seeleuten und dem abenteuerlichen Leben der \"Herren der sieben Meere\"."
        },
        {
          "gap": 4
        },
        {
          "text": "Auch Matrosen, die sonst keine Arbeit fanden, heuerten auf Piratenschiffen an. Piraten gibt es auch heute noch. Vor den Küsten einiger afrikanischer und asiatischer Länder überfallen Kriminelle immer wieder fremde Schiffe und verdienen mit dem Verkauf der Beute Geld."
        },
        {
          "gap": 5
        },
        {
          "text": "Seit der Jahrtausendwende hat Piraterie wieder zugenommen und sich zunehmend zu einem kritischen Faktor in Bezug auf den Welthandel entwickelt."
        },
        {
          "gap": 6
        },
        {
          "text": "Daher nehmen auch heute noch – in Zeiten der modernen Piraterie – Reeder das Risiko überwiegend in Kauf, wenn auch unter dem Druck des Markts."
        }
      ],
      "options": [
        {
          "id": "a",
          "text": "Allerdings waren viele Piraten tatsächlich Helden."
        },
        {
          "id": "b",
          "text": "Allerdings waren die \"heldenhaften Motive\" der meisten Seeräuber nichts anderes als Habgier."
        },
        {
          "id": "c",
          "text": "Viele Piraten wurden zu wahren Helden gemacht und ihr Leben romantisch überhöht."
        },
        {
          "id": "d",
          "text": "Manchmal entführen sie auch Mitglieder der Schiffsbesatzung, um Lösegeld für sie zu erpressen."
        },
        {
          "id": "e",
          "text": "Sie benutzten eine Fahne, die die sieben Weltmeere zeigte."
        },
        {
          "id": "f",
          "text": "Aber gefährliche Seewege zu umfahren, ist mit immensen Kosten verbunden, was sich unmittelbar auf den Verkaufspreis der Waren auswirken würde."
        },
        {
          "id": "g",
          "text": "Außerdem gab es dort im Allgemeinen keine Reichtümer und wertvolle Waren zu holen wie auf Handelsschiffen."
        },
        {
          "id": "h",
          "text": "Zuvor zogen sie nicht selten die \"falsche Flagge\" auf, um andere Schiffe zu täuschen."
        }
      ],
      "solution": {
        "1": "g",
        "2": "h",
        "3": "c",
        "4": "b",
        "5": "d",
        "6": "f"
      }
    }
  },
  {
    "id": "lv-teil1-08",
    "title": "Wie sich das Postwesen entwickelte",
    "titleRu": "Как развивалась почтовая система",
    "instructions": "Lesen Sie den Text und die Sätze a–h. Ziehen Sie die passenden Sätze in die Lücken (1–6) — oder anklicken und dann die Lücke wählen. Zwei Sätze passen in keine Lücke. Lücke (0) ist ein Beispiel.",
    "passage": "",
    "exercise": {
      "kind": "drag-gaps",
      "example": {
        "gap": 0,
        "optionText": "Distanzen spielen für uns keine Rolle mehr."
      },
      "segments": [
        {
          "text": "Im Zeitalter von Internet, E-Mail und Smartphones verschicken und empfangen wir Botschaften und Dokumente in Sekundenschnelle."
        },
        {
          "gap": 0
        },
        {
          "text": "das war nicht immer so einfach, damit Nachrichten überhaupt verlässlich übermittelt werden. Erst Ansätze zu einem geordneten Nachrichtenwesen, das in erster Linie staatspolitischen und militärischen Zwecken diente, gibt es dann in den vorantiken Hochkulturen und in der Antike. So nutzten etwa die alten Ägypter zuerst den Nil, um schriftliche Nachrichten durch Schiffsreisende zu übermitteln. Zusätzlich sandten die ägyptischen Könige Boten, die zunächst zu Fuß unterwegs waren, in die entlegenen Provinzen."
        },
        {
          "gap": 1
        },
        {
          "text": "aus der Zeit um 225 v. Chr. ist das Kontrollbuch eines Briefboten erhalten, in dem jede Auslieferung vom Empfänger bestätigt wurde, auch aus Persien weiß man von einem System der Nachrichtenübermittlung durch berittene Boten mit Zwischenstationen auf den wichtigsten Verkehrsorten. Die Römer entwickelten eine eigene Staatspost, die direkt dem Kaiser unterstand und nicht für private Sendungen zuständig war. In diesem staatlichen System wurden die Sendungen so weit wie möglich auf dem Schiffsweg befördert, für die Weiterbeförderung an Land wurden dann Reiter eingesetzt. Für private Sendungen mussten andere Wege gefunden werden, zum Beispiel reisende Freunde für Nachrichten, die über längere Distanzen übermittelt werden sollten."
        },
        {
          "gap": 2
        },
        {
          "text": "Nach dem Zerfall des Weströmischen Reiches funktionierte die Nachrichtenübermittlung in Europa nur mehr eingeschränkt, vor allem über missionierende Mönche und das Botennetz der Karolinger. Im Hochmittelalter unterhielten die Klöster eigene Botendienste, und auch die deutsch-römischen, französischen und englischen Herrscher setzten eigene Fußboten ein. Die moderne Geschichte des Postwesens beginnt in der frühen Neuzeit mit der Einführung des Stafettensystems mit Reiter und Pferdewechsel,"
        },
        {
          "gap": 3
        },
        {
          "text": "er wurde im Jahr 1490 von Janetto von Tassis zwischen dem Hof Maximilians I. in Innsbruck und jenem seines minderjährigen Sohnes Philipp in den burgundischen Niederlanden eingerichtet. Diese Postkurse wurden in der Folge je nach Bedarf bis Rom, Neapel, Verona und zu anderen Städten ausgedehnt. Zu Beginn war die Post für den privaten Briefverkehr gesperrt. Es durften nur Briefe und Kleingüter aus dem dynastischen Bereich befördert werden. Nach 1520 nahm dann die Beförderung der Privatpost auf dem niederländischen Postkurs unaufhaltsam zu."
        },
        {
          "gap": 4
        },
        {
          "text": "Neben Briefen und ähnlichen Sendungen beförderte die Post nun auch Personen, die mit Begleitung von Poststation zu Poststation reisten und dabei die Reitpferde wechselten. Der zunehmende Postverkehr führte schon früh zu Versuchen administrativer Verbesserungen und Vereinfachungen."
        },
        {
          "gap": 5
        },
        {
          "text": "Außerdem ging es um eine größere Sicherheit für die der Post anvertrauten Briefe und Güter und um die Einstellung zuverlässiger Boten, die ausreichenden Lohn erhalten sollten. Nach dem Ende des Dreißigjährigen Krieges schließlich begann der Einsatz von Postkutschen, zunächst im Personenverkehr."
        },
        {
          "gap": 6
        },
        {
          "text": "Die noch heute bestehenden Bezeichnungen wie „Gasthof zur Post“ erinnern daran. Um 1800 waren alle mitteleuropäischen Städte durch regelmäßige Postverbindungen miteinander verbunden."
        }
      ],
      "options": [
        {
          "id": "a",
          "text": "Später setzten sie auch reitende Briefboten ein."
        },
        {
          "id": "b",
          "text": "Zunächst stillschweigend geduldet, wurde die Beförderung privater Korrespondenz schließlich genehmigt."
        },
        {
          "id": "c",
          "text": "Für kürzere Entfernungen hingegen schickten wohlhabende römische Bürger ihre Sklaven zu Fuß auf den Weg."
        },
        {
          "id": "d",
          "text": "Entlang der Postkurse entstanden an den Poststationen Wirtshäuser, die mit den Postgesellschaften kooperierten."
        },
        {
          "id": "e",
          "text": "Eine solche Gebühr gab es zu jener Zeit noch nicht."
        },
        {
          "id": "f",
          "text": "Diese galten vorwiegend der Abschaffung von Unzulänglichkeiten bei der Zustellung und der Verminderung hoher Verlustquoten der Sendungen."
        },
        {
          "id": "g",
          "text": "Dagegen wurden diese Berufsboten oft sehr schlecht bezahlt."
        },
        {
          "id": "h",
          "text": "Die erste zeitlich und räumlich zentral organisierte Postverbindung war der sogenannte Niederländische Postkurs."
        }
      ],
      "solution": {
        "1": "a",
        "2": "c",
        "3": "h",
        "4": "b",
        "5": "f",
        "6": "d"
      }
    }
  },
  {
    "id": "lv-teil1-09",
    "title": "Kleine Geschichte der deutschen Rechtschreibung",
    "titleRu": "Краткая история немецкой орфографии",
    "instructions": "Lesen Sie den Text und die Sätze a–h. Ziehen Sie die passenden Sätze in die Lücken (1–6) — oder anklicken und dann die Lücke wählen. Zwei Sätze passen in keine Lücke. Lücke (0) ist ein Beispiel.",
    "passage": "",
    "exercise": {
      "kind": "drag-gaps",
      "example": {
        "gap": 0,
        "optionText": "Die Antwort ist einfach."
      },
      "segments": [
        {
          "text": "Nicht nur ausländische Deutschlernende, sondern auch deutsche Schüler und Studenten empfinden die deutsche Orthographie mitunter als verwirrend. Warum brauchen wir überhaupt eine einheitliche Schriftform, wenn sie Probleme bereitet?"
        },
        {
          "gap": 0
        },
        {
          "text": "Meistens lesen wir ein Wort nicht Buchstabe für Buchstabe, sondern das Schriftbild als Ganzes. Würde die Schreibung beständig wechseln, müssten wir jedes Wort neu „lernen“ und ein schnelles Lesen wäre nur noch sehr eingeschränkt möglich. Auch beim Schreiben müssten wir uns ständig überlegen, wie wir ein Wort darstellen."
        },
        {
          "gap": 1
        },
        {
          "text": "Mit der Herrschaft Karls des Großen (800 n. Chr.) begannen die Versuche, das Lateinische als Schriftsprache durch die Landessprache abzulösen. Dazu übernahm man das System der Lautzuordnung aus dem Lateinischen und bemühte sich, Entsprechungen für die deutschen Laute zu finden."
        },
        {
          "gap": 2
        },
        {
          "text": "Im Laufe der Schriftentwicklung fanden sich verschiedene Lösungen. Eine davon war „Schreibe, wie du sprichst“, mit ihrem bedeutendsten Vertreter Johann Christoph Adelung. Problematisch an einer solchen Rechtschreibung waren die unterschiedlichen deutschen Dialekte."
        },
        {
          "gap": 3
        },
        {
          "text": "Sollte eine künstliche Literatursprache oder ein bestimmter Dialekt Vorbild für die richtige Schreibung sein? Da Deutschland bis 1871 politisch in viele Einzelstaaten gegliedert war, blieb die Frage ungelöst. Die zweite war die Festlegung einer einheitlichen Schriftform. Den konsequentesten Versuch hierzu unternahmen Jacob und Wilhelm Grimm ab 1838 in ihrem Deutschen Wörterbuch."
        },
        {
          "gap": 4
        },
        {
          "text": "Das Streben nach einer Einheit Deutschlands im sprachlichen Bereich deckte sich mit den seit Mitte des 19. Jahrhunderts verstärkten Forderungen nach einer politischen Einheit. Eine Regelung für den gesamten deutschen Sprachraum lag jedoch noch in weiter Ferne. Im Januar 1876 tagte erstmals in Berlin die I. Orthographische Konferenz, bei der Repräsentanten aus Deutschland, Österreich und der Schweiz sich bemühten, eine einheitlichere Regelung der deutschen Rechtschreibung zu erreichen."
        },
        {
          "gap": 5
        },
        {
          "text": "Einheitlich geregelt wurde die deutsche Schriftsprache für diese drei Länder auf der II. Orthographischen Konferenz von 1901. Die neue Orthographie nach Duden wurde am 1. April 1903 verbindlich in den Schulen eingeführt. 1996 wurde eine weitere deutsche Rechtschreibreform beschlossen, Regeln und Schreibungen wurden nun von einem halbstaatlichen Gremium, der Zwischenstaatlichen Kommission für deutsche Rechtschreibung mit Sitz am Institut für Deutsche Sprache in Mannheim, geregelt."
        },
        {
          "gap": 6
        },
        {
          "text": "Immer wieder wurde der Start verschoben, Änderungen eingefordert und Beschlossenes wieder umgeworfen. Am 1. August 2006 war es aber dann soweit, dass landesweit eine einheitliche Rechtschreibung verbindlich wurde."
        }
      ],
      "options": [
        {
          "id": "a",
          "text": "Damit folgte Deutschland nun den erwähnten Richtlinien der übrigen deutschsprachigen Länder."
        },
        {
          "id": "b",
          "text": "Der größte Streitpunkt war deshalb auch die Frage nach der „richtigen“ Schriftsprache."
        },
        {
          "id": "c",
          "text": "Es dauerte lange, bis Dialekte Eingang in die Schriftsprache fanden."
        },
        {
          "id": "d",
          "text": "Die Bedeutung dieses Werks lag nicht nur in der Erstellung einer dialektunabhängigen Schrift, sondern auch in der Entwicklung einer deutschen Hochsprache."
        },
        {
          "id": "e",
          "text": "Die Vorschläge dieser Vertreter wurden in den verschiedenen Staaten unterschiedlich umgesetzt."
        },
        {
          "id": "f",
          "text": "Die Umsetzung dieser Reform erwies sich allerdings als schwieriger, als man sich das wünschte."
        },
        {
          "id": "g",
          "text": "Dieses fremde Alphabet bot jedoch nicht für alle deutschen Sprachlaute eine Möglichkeit der schriftlichen Wiedergabe."
        },
        {
          "id": "h",
          "text": "Der Weg zu einer reformierten Rechtschreibung sollte indes lang und steinig werden."
        }
      ],
      "solution": {
        "1": "h",
        "2": "g",
        "3": "b",
        "4": "d",
        "5": "e",
        "6": "f"
      }
    }
  },
  {
    "id": "lv-teil1-10",
    "title": "Was Werbung so treibt",
    "titleRu": "Что движет рекламой",
    "instructions": "Lesen Sie den Text und die Sätze a–h. Ziehen Sie die passenden Sätze in die Lücken (1–6) — oder anklicken und dann die Lücke wählen. Zwei Sätze passen in keine Lücke. Lücke (0) ist ein Beispiel.",
    "passage": "",
    "exercise": {
      "kind": "drag-gaps",
      "example": {
        "gap": 0,
        "optionText": "Nur drei Gründe gibt es, mal was Neues zu kaufen."
      },
      "segments": [
        {
          "text": "Von Natur aus sind Menschen bequeme Gewohnheitstiere, die es im Alltag heute angenehm, lecker oder praktisch mögen wie gestern"
        },
        {
          "gap": 0
        },
        {
          "text": "Erstens müsste es noch angenehmer, leckerer oder praktischer sein, zweitens billiger und drittens mit Gratiszugabe. So kommt es, dass es Joghurts gibt, die man nicht nur essen kann, sondern die ihre eigene Verdauung gleich mit erledigen und währenddessen auch noch vor ansteckenden Krankheiten schützen sollen."
        },
        {
          "gap": 1
        },
        {
          "text": "Doch das Gegenteil ist der Fall: Es herrscht pure Verzweiflung. Erst kommen Qualität, Leistung und Preis, danach überlegen wir, wie wichtig uns das Neue ist. Das ist die Reihenfolge, die über Erfolg und Misserfolg bei Konsumgütern entscheidet. Laut einer Studie bleiben aber trotzdem mehr als zwei Drittel aller neuen Spülmittel, Biere, Pürees und Joghurts in den Regalen liegen."
        },
        {
          "gap": 2
        },
        {
          "text": "Noch schlimmer: Nicht etwa eine falsche Vermarktung ist schuld an diesem Desaster, sondern bei über der Hälfte dieser Produkte ist bereits das grundlegende Konzept fehlerhaft: Qualität, Leistung, Preis, Zielgruppen wurden falsch eingeschätzt."
        },
        {
          "gap": 3
        },
        {
          "text": "Ein Hersteller entwickelt einen Reiniger, nennt ihn „Cillit Bang“ und kommt auf hervorragende Verkaufszahlen. Kurze Zeit später kommt ein anderer Hersteller mit seinem Reiniger namens „Bref“ – auch das geht noch gut. Aber spätestens für einen dritten Reiniger wird es eng: Die Nische im Markt ist bereits geschlossen."
        },
        {
          "gap": 4
        },
        {
          "text": "Eine neue Nische muss her. Es ist also grundsätzlich so, dass nur ein Hersteller sich wirklich Gedanken über das neue Produkt macht, und zwar der erste. Alle anderen laufen hinterher. Die meisten Innovationen sind noch immer für die breite Masse konzipiert – nur lassen sie sich nicht einführen, weil das zu teuer ist. Die schönste Zielgruppe nutzt eben nichts, wenn man sie mit den zur Verfügung stehenden Mitteln nicht erreichen kann."
        },
        {
          "gap": 5
        },
        {
          "text": "Wenn zum Beispiel eine neue Gesichtscreme auf den Markt kommen soll, wird die Zielgruppe so vorgegeben: alle berufstätigen Frauen in Großstädten zwischen 20 und 39 Jahren mit überdurchschnittlichem Einkommen. Klingt gut. Aber damit wird nur ein Prozent aller Personen über 14 Jahre erreicht. Dies ist natürlich alles andere als ein erfolgreiches Marketing. Aber auch wenn die Definition der Zielgruppe stimmt und das Produkt im Regal steht, kann noch der letzte, alles entscheidende Fehler unterlaufen: wenn nämlich Produkt, Marke und Preis nicht zusammenkommen."
        },
        {
          "gap": 6
        },
        {
          "text": "So geschehen bei der durch Kartoffelknödel bekannt gewordenen Marke „Pfanni“. Beispielsweise beschränkte sich die Firma darauf, Kartoffeln zu schälen, in eine Dose abzufüllen und das Etikett von „Pfanni“ aufzukleben. Der Verbraucher vor dem Supermarkt-Regal wunderte sich dann, warum er Kartoffeln in der Dose für das Dreifache des normalen Preises kaufen soll – und griff lieber zum günstigeren Glas weniger prominent."
        }
      ],
      "options": [
        {
          "id": "a",
          "text": "Also denkt sich die Marketingleitung eine Zielgruppe aus, die irgendwie zum Produkt passen könnte."
        },
        {
          "id": "b",
          "text": "Damit sind 70 Prozent der Konsumgüter ein Flop, und das bedeutet eine Fehlinvestition der Unternehmen von zehn Milliarden Euro."
        },
        {
          "id": "c",
          "text": "Eine typische Entwicklung eines neuen Produkts beginnt zum Beispiel so."
        },
        {
          "id": "d",
          "text": "Fast scheint es, regiere im Supermarkt das Spaßprinzip."
        },
        {
          "id": "e",
          "text": "Für jede Zielgruppe gibt es im Supermarkt ein eigenes Produkt."
        },
        {
          "id": "f",
          "text": "Um dieses Problem zu lösen und wieder Erfolg zu haben, müssen Unternehmen ständig Produktpflege betreiben."
        },
        {
          "id": "g",
          "text": "Und wenn dann der Handel noch seine günstigen Eigenmarken dazustellt, wird es ganz eng."
        },
        {
          "id": "h",
          "text": "Viele Marken sind sich zu fein, ihre Waren zu einem marktüblichen Preis anzubieten."
        }
      ],
      "solution": {
        "1": "d",
        "2": "b",
        "3": "c",
        "4": "g",
        "5": "a",
        "6": "h"
      }
    }
  },
  {
    "id": "lv-teil1-11",
    "title": "Werbung in der sozialen Marktwirtschaft",
    "titleRu": "Реклама в социальной рыночной экономике",
    "instructions": "Lesen Sie den Text und die Sätze a–h. Ziehen Sie die passenden Sätze in die Lücken (1–6) — oder anklicken und dann die Lücke wählen. Zwei Sätze passen in keine Lücke. Lücke (0) ist ein Beispiel.",
    "passage": "",
    "exercise": {
      "kind": "drag-gaps",
      "example": {
        "gap": 0,
        "optionText": "Kurz, Werbung schafft Transparenz und damit große Entscheidungsfreiheit."
      },
      "segments": [
        {
          "text": "Werbung, so behauptet die Werbeindustrie, sei der Motor unserer sozialen Marktwirtschaft. Die Werbung reguliere die Preise, führe zu ständiger Verbesserung der Produkte und informiere den Verbraucher."
        },
        {
          "gap": 0
        },
        {
          "text": "Wie jeder andere Wirtschaftszweig funktioniert die Werbung nach dem Prinzip von Angebot und Nachfrage. Das Angebot ist in diesem Fall jedoch nur schwer zu verkaufen. Es ist eine Werbung für ein Produkt und Werbung ist, trotz gegenläufiger Zahlen, in der Meinung vieler immer noch negativ besetzt. Das wissen auch die Werbeschaffenden. Sie müssen die Werbung attraktiv gestalten, so dass sie unterhält, neugierig macht, vielleicht auch erschreckt."
        },
        {
          "gap": 1
        },
        {
          "text": "Ein paar Sekunden Aufmerksamkeit – das ist der maximale Preis, den Zuschauer bereit ist, für gute Werbung zu zahlen. Die Hersteller des beworbenen Produktes wollen, dass ihr Produkt wahrgenommen und für ein paar Sekunden in den Mittelpunkt der Aufmerksamkeit des Verbrauchers gerückt wird. Genau hier liegt das Problem oder vielmehr die Herausforderung für die gesamte Werbeindustrie."
        },
        {
          "gap": 2
        },
        {
          "text": "Ob der Ruf der Werbung vom Konsumenten gehört wird und ob er dessen Kaufverhalten tatsächlich ändert – damit beschäftigen sich seit den 1930er Jahren Generationen von Wissenschaftlern. Durch eigene Studien, Befragungen sowie theoretische Anleihen bei Psychologie und Verhaltensforschung versuchen sie, die optimale Werbeformel zu finden."
        },
        {
          "gap": 3
        },
        {
          "text": "Besonders die Wirtschaft will wissen, ob das Vermögen gut investiert ist, das Jahr für Jahr in die Werbung fließt. Werbung ist jedoch – und das ist das Einzige, worin sich die Forscher bislang einig sind – zu komplex, um sie auf eine simple Wirkungsformel zu bringen. Zu viele Faktoren sind im Spiel. Jeder, der eine Werbung sieht, reagiert aufgrund seiner persönlichen Einstellungen und Erfahrungen anders."
        },
        {
          "gap": 4
        },
        {
          "text": "Werbungen überschreiten nicht nur regionale und soziale Grenzen, sondern häufig auch die des guten Geschmacks und des Gesetzes. Jeder Bürger, der sich durch eine Werbung beleidigt fühlt, hat in Deutschland das Recht, sich zu beschweren."
        },
        {
          "gap": 5
        },
        {
          "text": "Der könnte die Werbegesetze verschärfen und damit die Möglichkeiten der Werbebranche einschränken. Um dies zu verhindern, hat die deutsche Werbeindustrie ein eigenes Kontrollgremium gegründet, um beanstandete Werbungen selbst zu prüfen: Der Deutsche Werberat kann zwar einzelnen Firmen ihre Werbeaktionen nicht verbieten, er kann jedoch die Empfehlung aussprechen, die Werbung nicht mehr zu senden beziehungsweise zu drucken."
        },
        {
          "gap": 6
        },
        {
          "text": "Im letzten Jahr kamen aus der Bevölkerung 606 Beschwerden über Werbungen. Allerdings wurde nur in sieben Fällen eine Rüge ausgesprochen, in immerhin 45 Fällen wurde die Werbung jedoch geändert oder abgesetzt."
        }
      ],
      "options": [
        {
          "id": "a",
          "text": "Kurz, Werbung schafft Transparenz und damit große Entscheidungsfreiheit. (Beispiel 0)"
        },
        {
          "id": "b",
          "text": "Das oberste Ziel der Werbung ist es nämlich, Aufmerksamkeit zu wecken."
        },
        {
          "id": "c",
          "text": "Denn diesen Moment Aufmerksamkeit beansprucht jedes beworbene Produkt für sich und wo viele schreien, werden nur wenige gehört."
        },
        {
          "id": "d",
          "text": "Dies geschieht natürlich nicht allein aus wissenschaftlichem Forschungsdrang."
        },
        {
          "id": "e",
          "text": "Ganz zu schweigen davon, dass Werbebotschaften nicht nur von Land zu Land, sondern sogar schon von Region zu Region anders wahrgenommen werden können."
        },
        {
          "id": "f",
          "text": "Häufig hören die Zeitungsverleger und Fernsehanstalten auf diese Empfehlung."
        },
        {
          "id": "g",
          "text": "Hier interessiert allein die finanzielle Zukunft der Werbebranche."
        },
        {
          "id": "h",
          "text": "Vor diesen Beschwerden fürchten sich die Werbetreibenden, denn sie rufen den Gesetzgeber auf den Plan."
        }
      ],
      "solution": {
        "1": "b",
        "2": "c",
        "3": "d",
        "4": "e",
        "5": "h",
        "6": "f"
      }
    }
  },
  {
    "id": "lv-teil1-12",
    "title": "Ein Meilenstein in der Erforschung des Alten Ägypten",
    "titleRu": "Веха в исследовании Древнего Египта",
    "instructions": "Lesen Sie den Text und die Sätze a–h. Ziehen Sie die passenden Sätze in die Lücken (1–6) — oder anklicken und dann die Lücke wählen. Zwei Sätze passen in keine Lücke. Lücke (0) ist ein Beispiel.",
    "passage": "",
    "exercise": {
      "kind": "drag-gaps",
      "example": {
        "gap": 0,
        "optionText": "Er las der Akademie seinen Entwurf vor."
      },
      "segments": [
        {
          "text": "Am 27. September 1822 musste François Champollion eine demütigende Niederlage hinnehmen."
        },
        {
          "gap": 0
        },
        {
          "text": "Doch kaum hatte er geendet, fielen die Gelehrten über ihn her, nannten ihn einen Scharlatan und Plagiator und fanden überhaupt, dass sich der gerade einmal 31-jährige Philologe zu viel herausnehme. Aber Champollion wollte nicht klein beigeben. Ein paar Tage später bündelte er seine Erkenntnisse in einem Brief an den ständigen Sekretär der Akademie."
        },
        {
          "gap": 1
        },
        {
          "text": "Die Suche nach ihm begann damit, dass am 15. Juli 1799 der französische Pionieroffizier Bouchard, der zum Gefolge Napoleons gehörte, bei Schanzarbeiten nahe Rosette im Nildelta das Fragment einer Steintafel fand."
        },
        {
          "gap": 2
        },
        {
          "text": "Die Wissenschaftler, die Napoleons Expedition begleiteten, konnten weder die Hieroglyphen noch die zweite Schrift, die demotische Schreibschrift, lesen. Wohl aber den dritten Teil: Er war in Griechisch geschrieben. Zuerst brachte der Stein seinen Entdeckern wenig Glück. 1801, nach dem Scheitern des militärischen Unternehmens, geriet er in die Beute, die die Briten nach London schafften."
        },
        {
          "gap": 3
        },
        {
          "text": "Doch Abschriften ermöglichten es ausgerechnet einem Franzosen, den Ruhm der Entschlüsselung einzustreichen. Jean-François Champollion wurde 1790 in Figeac geboren. Bereits als Schüler konnte er neben Latein und Griechisch Hebräisch, Arabisch, Syrisch und Aramäisch. Mit 17 lernte er Koptisch und Persisch und war mit 19 stellvertretender Professor für die Geschichte des Altertums an der Akademie von Grenoble."
        },
        {
          "gap": 4
        },
        {
          "text": "„Je tiens l'affaire!“ – „Ich hab's raus!“ soll er gerufen haben. Die Hieroglyphen stellen keine Bilderschrift dar, wie er lange angenommen hatte, sondern eine Mischung aus ideographischen und phonetischen Zeichen. Damit hatte Champollion die Hieroglyphen im Grundsatz entziffert: vielleicht das älteste und sicherlich am längsten gebrauchte Schriftsystem der Welt. Als Grundlage diente ihm die Inschrift auf dem Stein von Rosette. Der griechische Text stellte klar, dass man es mit einer Dankesadresse eines Priesterkollegiums an König Ptolemaios V. zu tun hatte. Champollion zählte 486 griechische Wörter gegenüber 1419 Hieroglyphen. Daraus folgerte er, dass es sich nicht um eine reine Bilderschrift handeln konnte. Er erkannte, dass manche Zeichen ideografische Bedeutung hatten, das heißt, einen ganzen Begriff ersetzen."
        },
        {
          "gap": 5
        },
        {
          "text": "Daneben gibt es Deutzeichen, die anzeigen, ob ein Wort aus dem Bereich des Hauses, der Tiere oder der Menschen stammt. Wie in der zeitgleichen Keilschrift Mesopotamiens gab es nur Konsonanten. Die Zeichen konnten von rechts nach links, von links nach rechts und von oben nach unten geschrieben werden. Gleich konnte Champollion die Namen von Ptolemaios und seiner Schwester Kleopatra lesen."
        },
        {
          "gap": 6
        },
        {
          "text": "Allmählich vermochte Champollion ein System zu erkennen. Als er 1828/29 Ägypten besuchte, konnte er befriedigt feststellen, dass sein Alphabet richtig war. Es konnte mit Erfolg bei den ägyptischen Denkmälern der Römer- und Ptolemäerzeit und bei sämtlichen Inschriften von Tempeln, Palästen und Gräbern der Pharaonenzeit angewendet werden."
        }
      ],
      "options": [
        {
          "id": "a",
          "text": "Dieses trug eine Inschrift in drei Sprachen."
        },
        {
          "id": "b",
          "text": "Andere dagegen hatten phonetische Bedeutung, bildeten also Dinge ab, meinten aber nur den Lautwert."
        },
        {
          "id": "c",
          "text": "Dort wurde das gute Stück ausgestellt."
        },
        {
          "id": "d",
          "text": "Ihren Namen erhielt die Dynastie von einem seiner Vorgänger, Ptolemaios I."
        },
        {
          "id": "e",
          "text": "Im Alter von 31 Jahren gelang ihm der Durchbruch zur Entschlüsselung."
        },
        {
          "id": "f",
          "text": "Weitere Namen aus der altägyptischen Spätzeit wie Alexander, Tiberius und Trajan folgten."
        },
        {
          "id": "g",
          "text": "Heute gilt dieses Schreiben als entscheidender Wendepunkt der Ägyptologie, wurde doch damit der Schlüssel zur altägyptischen Zivilisation gefunden."
        },
        {
          "id": "h",
          "text": "Damit wurde eines der Rätsel um die berühmte ägyptische Königin gelöst."
        }
      ],
      "solution": {
        "1": "g",
        "2": "a",
        "3": "c",
        "4": "e",
        "5": "b",
        "6": "f"
      }
    }
  },
  {
    "id": "lv-teil1-18",
    "title": "Die besondere Begabung der Gesichtserkennung",
    "titleRu": "Особый дар распознавания лиц",
    "instructions": "Lesen Sie den Text und die Sätze a–h. Ziehen Sie die passenden Sätze in die Lücken (1–6) — oder anklicken und dann die Lücke wählen. Zwei Sätze passen in keine Lücke. Lücke (0) ist ein Beispiel.",
    "passage": "",
    "exercise": {
      "kind": "drag-gaps",
      "example": {
        "gap": 0,
        "optionText": "Er hat ihn zuvor in einer anderen Aufzeichnung eines Diebstahls gesehen."
      },
      "segments": [
        {
          "text": "Flink, professionell, unbemerkt. Auf den Bildern einer Überwachungskamera lässt ein Dieb Schmuck in seiner Tasche verschwinden. Fast wie ein Magier, beschreibt Josh Davis, Psychologe an der englischen University of Greenwich, die Szene. Ein Polizist einer Sondereinheit des Scotland Yard, der Londoner Polizei, sieht die Bilder und erkennt den Täter sofort:"
        },
        {
          "gap": 0
        },
        {
          "text": "Tagelang habe der Beamte weitere Überwachungsvideos durchforstet, erzählt Davis, und dem Unbekannten mehr als 40 Diebstähle zugeordnet. Schließlich wird der Täter gefasst. Der Polizist, der den Dieb auf mehr als 40 Überwachungsvideos erkannte, wird als Super-Recogniser bezeichnet."
        },
        {
          "gap": 1
        },
        {
          "text": "Dass es Leute gibt, die ein Gesicht nicht vergessen oder auf noch so verschwommenen Fotos Personen wiedererkennen, weiß die Wissenschaft erst seit wenigen Jahren. Die Forschung steckt zwar noch in den Kinderschuhen."
        },
        {
          "gap": 2
        },
        {
          "text": "Die Wissenschaftler stolperten eher zufällig über diese besondere Fähigkeit von Menschen. Eigentlich untersuchten sie die sogenannte Prosopagnosie, Gesichtsblindheit."
        },
        {
          "gap": 3
        },
        {
          "text": "Im Extremfall erkennen sie sogar Familienmitglieder nicht. Während der Forschungsarbeit wurden die Wissenschaftler von Menschen kontaktiert, die das Gegenteil von sich behaupteten, nämlich dass sie sich besonders gut Gesichter merken könnten. Einige dieser Personen testeten die Forscher daraufhin: Alle Testpersonen schnitten bei Gesichtserkennungstests deutlich besser ab als der Durchschnitt. „Die meisten Super-Recogniser sind sich ihrer seltenen Begabung gar nicht bewusst“, sagt Davis. „Sie merken z. B., dass sie besonders gut Schauspieler in kleinen Nebenrollen wiedererkennen können, oder berichten von peinlichen Schlüsselerlebnissen, etwa, dass sie auf der Straße jemanden wiedererkannten, der sich überhaupt nicht an sie erinnerte.“"
        },
        {
          "gap": 4
        },
        {
          "text": "Davis schätzt den Anteil auf unter ein Prozent der Bevölkerung. Doch was macht einen Super-Recogniser aus? Sarah Bate, Psychologin an der britischen Bournemouth Universität, hält es für gut möglich, dass diese Menschen durchaus unterschiedliche Stärken haben, wenn es um das Erkennen von Gesichtern geht. So können sich einige sehr gut an Gesichter erinnern, selbst nach flüchtigen Begegnungen."
        },
        {
          "gap": 5
        },
        {
          "text": "Und manche können am besten Personen in einer großen Menschenmenge ausfindig machen. Vor einigen Jahren gründete die Londoner Polizei eine eigene Einheit von Super-Recognisern. Die Polizisten sind den besten Computerprogrammen zur Gesichtserkennung noch weit voraus: Bei 1000 Bildern, auf denen die Beamten Verdächtige identifizieren, erkenne die Software derzeit nur einen. Die besonderen Begabungen der Super-Recogniser sind weitgehend unerforscht."
        },
        {
          "gap": 6
        },
        {
          "text": "Auch haben sie nach dem derzeitigen Wissensstand weder etwas mit einem guten Gedächtnis noch mit einem hohen Intelligenzquotienten zu tun, sondern mit jenem Hirnareal, das Gesichter verarbeitet. Genaueres ist aber noch nicht bekannt. Hier wird die Wissenschaft hoffentlich noch spannende Erkenntnisse erlangen."
        }
      ],
      "options": [
        {
          "id": "a",
          "text": "Andere hingegen sind besonders gut darin, Gesichter zuzuordnen, wenn sie mehrere Fotos vor sich haben."
        },
        {
          "id": "b",
          "text": "Bei diesem Verfahren werden die charakteristischen Merkmale der Gesichtszüge anhand eines digitalisierten Bildes bestimmt."
        },
        {
          "id": "c",
          "text": "Betroffene sind nicht dazu in der Lage, Menschen anhand ihres Gesichts zu identifizieren."
        },
        {
          "id": "d",
          "text": "Doch schon jetzt eröffnet sie viele Perspektiven in der Psychologie und in der kriminalistischen Praxis."
        },
        {
          "id": "e",
          "text": "Man vermutet, dass sie genetisch weitergegeben werden."
        },
        {
          "id": "f",
          "text": "So lokalisiert die Erkennungssoftware das Gesicht und berechnet seine charakteristische Eigenschaften."
        },
        {
          "id": "g",
          "text": "So nennt man Menschen, die sich außerordentlich gut Gesichter merken können."
        },
        {
          "id": "h",
          "text": "Wie viele Menschen man wirklich als Super-Recogniser bezeichnen könne, sei unklar."
        }
      ],
      "solution": {
        "1": "g",
        "2": "d",
        "3": "c",
        "4": "h",
        "5": "a",
        "6": "e"
      }
    }
  }
]
