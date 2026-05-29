import type { LesenTask } from '../types'

// Leseverstehen Teil 3 — Richtig/Falsch/Nicht im Text. 17 real telc C1 texts
// imported from LV3 with their answer keys. Statements whose source key was
// blank or ambiguous were dropped, so every answer here is unambiguous.

export const lesenTeil3Tasks: LesenTask[] = [
  {
    "id": "lv-teil3-01",
    "title": "Auswanderung von Ärzten nach Schweden",
    "titleRu": "Эмиграция врачей в Швецию",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) 100 Stühle stehen im Tagungsraum des SwissHotel am Berliner Ku'damm bereit, gleich werden sie alle besetzt sein. Dalarna, eine Region in Mittelschweden, deren Markenzeichen rote Holzpferde sind, hat an diesem Samstagvormittag geladen. Ärzte sollen rekrutiert werden, die bereit sind, dorthin auszuwandern. Assistenz- oder Fachärzte wie Hans-Joachim Haubold.\n\n2) Zwei unterschriftsreife Verträge aus der Schweiz liegen ihm bereits vor, aber die Schweden will er sich auch noch anschauen, da ist er flexibel. Sicher ist für ihn nur, dass er im Juli auswandern wird. Hauptsache weg, irgendwohin, „wo meine Fähigkeiten mehr geschätzt werden.“ Zehn Jahre als niedergelassener Facharzt in Bad Kreuznach, zehn Jahre Kampf mit der Bürokratie hätten ihn mürbe gemacht, sagt er: „Die Bedingungen werden immer schlechter, und ich will nicht zehn weitere Jahre darüber lamentieren.“\n\n3) Die Entscheidung sei ein langer Prozess gewesen, doch nun sei das Maß voll: „Ich warte nicht mehr auf bessere Zustände. Sie werden nicht kommen, egal, was die Politiker sagen.“ Ein Diaprojektor wirft bis zum Beginn der Veranstaltung schwedische Bilderbuchimpressionen auf die Leinwand: Blaubeeren, Braunbären, Wälder, rote Blockhütten an wilden Seeufern; die Holzpferdchen gibt es in verschiedenen Größen. Das Spektrum der hundert Auswanderungsinteressierten reicht vom Studienanfänger bis zur Mittfünfzigerin, die sich erkundigt, ob sie auch in ihrem Alter noch Chancen in Schweden hätte.\n\n4) Die Antwort: Ja, unbedingt; das Durchschnittsalter der Ärzte in Dalarna liege bei 57 Jahren. Sebastian Böttcher, 24, studiert noch zwei Jahre Medizin an der Charité: „Ein Klinikarzt, der dieses Jahr nach Schweden gehen wird, hat so davon geschwärmt, dass ich mal mit einem Kumpel hierhergekommen bin.“ Nelli Fock, 20, die ihr Medizinstudium gerade erst begonnen hat, sagt, sie wollte „immer schon ins Ausland gehen.“ Das kann Schweden sein, muss es aber nicht. Die Veranstaltung beginnt. Christiane Schmidt, 34, studierte Romanistin und Germanistin, wird sie moderieren. Sie ist extra aus Schweden angereist und hat einige Vertreter des dalarnischen Gesundheitswesens mitgebracht. Personalchef Robert Carlson kommentiert eine Diashow.\n\n5) Besonders gefragt sind Allgemeinmediziner, Radiologen, Gastroenterologen, Psychiater. Und nicht nur in Dalarna. Auch andere schwedische Regionen werben deutsche Mediziner an, die Recruiting-Veranstaltungen werden beispielsweise im Deutschen Ärzteblatt vermeldet. Schon jetzt gibt es im schwedischen Gesundheitswesen viele unbesetzte Stellen, weil der Staat in der Vergangenheit zu wenig ausgebildet hat.\n\n6) Die anstehenden Pensionierungen werden die Situation deutlich verschärfen. Derzeit kommen in Dalarna 2396 Patienten auf einen Arzt; die Zielvorgabe liegt bei 1600. Was nicht gesagt wird: Viele schwedische Ärzte wandern nach Norwegen aus, weil sie dort mehr verdienen. So wird ein großer Teil der Stellen von Ärzten aus Osteuropa gefüllt. Die Verdienstmöglichkeiten, die der Diaprojektor an die Leinwand wirft, sehen auch für deutsche Arztverhältnisse zunächst einmal wenig berauschend aus: 2549 bis 2722 Euro netto bringt ein Assistenzarzt nach Hause, ein Facharzt 3172 bis 3555 Euro. Das sei jedoch „ein gutes schwedisches Gehalt“, versichert Christiane Schmidt. „Die Einkommensverhältnisse lassen sich nicht eins zu eins übertragen, so ist beispielsweise die Kinderbetreuung sehr viel günstiger. Ein Ganztagskindergartenplatz inklusive Essen für 100 Euro im Monat bei einem Rechtsanspruch schon für Einjährige – davon können deutsche Eltern allerdings nur träumen.“\n\n7) Das erzählt ein Arztehepaar aus dem Rheinland, 30 und 29 Jahre alt. Sie möchten nicht namentlich genannt werden, weil der Arbeitgeber des Mannes noch nichts von den Auswanderungsplänen weiß. Ihre Kinder sind dreieinhalb und anderthalb Jahre alt. Seit einem Jahr versucht die Mutter, eine Stelle als Assistenzärztin zu bekommen: „Als Assistenzärzte ist es für uns beide nur möglich, in Teilzeit zu arbeiten. Es gibt viele Angebote – aber keines, das sich mit Familie vereinbaren lässt.“\n\n8) Da klingen die schwedischen Arbeitsbedingungen in deutschen Ohren paradiesisch. Selbstständige Praxen kennt man dort nicht, alle Ärzte sind festangestellt, arbeiten wochentags von 7.45 bis 16.15 Uhr. Wer Wochenenddienst hat, bekommt sechs bis acht Stunden Anwesenheit pro Tag mit 240 Prozent des Normallohnes entgolten oder mit 200 Prozent Stundenausgleich. Fünf Minuten Telefonieren im Bereitschaftsdienst von zu Hause aus werden mit 30 Minuten Arbeitszeit verrechnet. Deutsche Ärzte sind in Schweden gefragt, weil die Ausbildung einen guten Ruf hat, sich die beiden Völker kulturell und geografisch nahe sind und auch die Sprachen nicht zu weit auseinanderliegen. Florian Klär, 36, ist seit August 2007 als Allgemeinmediziner in Schweden und berichtet von seinen Erfahrungen. Dass als Hausarzt im Angestelltenverhältnis die finanzielle und die personelle Verantwortung wegfallen. Dass er nicht mehr in den Interessenkonflikt zwischen wirtschaftlichen und medizinischen Aspekten kommt. „Man hat mehr Zeit für die ärztliche Tätigkeit. Weiterbildung zählt als Arbeitszeit“, sagt Klär.\n\n9) „Und Sprechstunden sind anders organisiert: In der Akutsprechstunde habe ich 20 Minuten Zeit für den Patienten. Hinzu kommen terminierte Sprechstunden mit 30 Minuten pro Patient und Telefonsprechzeiten. Ein Facharzt kommt so auf 12 bis 14 Patientenkontakte pro Tag.“ Ungläubiges Gelächter im Publikum. „Lachen Sie ruhig, das ist die natürliche Reaktion“, sagt Christiane Schmidt souverän lächelnd. Nachdem sie rund 30 Fragen beantwortet hat, löst sie die Runde auf: „Der Warteraum für die Bewerbungsgespräche ist ausgeschildert.“\n\n10) Das Ärzteehepaar aus dem Rheinland hat die Bewerbungsunterlagen schon parat und muss sie nur noch abgeben. Und was nehmen die beiden nun nach Hause mit? „Wir hatten uns schon vorher eingehend informiert, aber es gab noch einige interessante Details, beispielsweise zur Kinderbetreuung.“ Insgesamt habe die Veranstaltung einen sehr netten Eindruck gemacht. Und es sei eine wichtige Information, dass man die Kosten für den viermonatigen Intensiv-Sprachkurs nicht zurückzahlen müsse, falls einen das Heimweh überwältigt und man zurück nach Deutschland geht. Das sei in der mittelschwedischen Region Gävle, die sich am Tag zuvor präsentiert habe, anders gewesen. Ansonsten spiele die finanzielle Seite aber keine große Rolle, meint der Arzt und junge Vater: „Wir wollen einfach Lebensqualität gewinnen.“",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "Bei der Veranstaltung im Berliner Hotel wird Werbung für ganz Schweden gemacht.",
          "answer": "F"
        },
        {
          "n": 14,
          "text": "Hans Joachim Haubold ist fest zur Auswanderung entschlossen.",
          "answer": "R"
        },
        {
          "n": 15,
          "text": "Ärzte sind in Schweden im Durchschnitt wesentlich jünger als in Deutschland.",
          "answer": "X"
        },
        {
          "n": 16,
          "text": "In Schweden studieren heute mehr Menschen Medizin als früher.",
          "answer": "X"
        },
        {
          "n": 17,
          "text": "Da viele Ärzte in Schweden bald in den Ruhestand gehen, benötigt man dort meistens viele neue Ärzte.",
          "answer": "R"
        },
        {
          "n": 18,
          "text": "In Deutschland ist alles teurer als in Schweden.",
          "answer": "F"
        },
        {
          "n": 19,
          "text": "In Deutschland ist es für Assistenzärzte schwierig, eine familienfreundliche Stelle zu finden.",
          "answer": "R"
        },
        {
          "n": 20,
          "text": "Ärzte sind in Schweden wie in Deutschland überwiegend selbstständig.",
          "answer": "F"
        },
        {
          "n": 21,
          "text": "Manche deutschen Ärzte betonen die Vorteile des Angestelltenverhältnisses.",
          "answer": "R"
        },
        {
          "n": 22,
          "text": "Die Patienten sind in Schweden zufriedener mit den Ärzten als in Deutschland.",
          "answer": "X"
        },
        {
          "n": 23,
          "text": "In manchen Regionen muss man die Kosten für den Schwedischkurs zurückzahlen, wenn man nicht in Schweden bleibt.",
          "answer": "F"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Auswanderer in Schweden."
          },
          {
            "id": "b",
            "text": "Immer weniger Ärzte in Deutschland."
          },
          {
            "id": "c",
            "text": "Schweden umwirbt deutsche Ärzte."
          }
        ],
        "answer": "c"
      }
    }
  },
  {
    "id": "lv-teil3-02",
    "title": "Betrug an der Uni",
    "titleRu": "Обман в университете",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Fast jedes Seminar beginnt heute mit einem Verdacht. Er hat die Größe eines DIN-A4-Zettels und wandert von vorne nach hinten durch die Hörsaalreihen: per Anwesenheitsliste wird kontrolliert, ob auch wirklich alle da sind. Die Verdächtigungen ziehen sich weiter durchs Semester: Die Hausarbeit scannt nicht nur ein scharfer Professorenblick, sondern inzwischen auch eine Software, die prüft, ob sich nicht Passagen aus dem Internet oder der Arbeit eines Kommilitonen darin finden.\n\n2) Studenten scheinen an den Unis kein sonderlich großes Vertrauen zu genießen. Auf der anderen Seite des Hörsaals stehen dagegen die Hüter der Wahrheit – kaum eine Berufsgruppe ist mit so viel Prestige gesegnet wie die Hochschulprofessoren.\n\n3) Doch dieses Image hat Kratzer bekommen. Da hat ein ehemaliger Professor der Uni Frankfurt versucht, eine wertvolle Sammlung prähistorischer Affenschädel auf dem Schwarzmarkt zu verkaufen. Um an Fördergelder zu gelangen, sollen Mitarbeiter der Uni Göttingen die Anträge mit falschen Angaben versehen haben. Es geht dabei nicht um einige wenige, sondern um über hundert Dozenten aus Tübingen, Leipzig, Ingolstadt und weiteren Unistädten. Und die Studenten, die selbst bis zur Peinlichkeit kontrolliert werden, fragen sich: Wo bin ich hier bloß gelandet?\n\n4) Wer sich an deutschen Unis umsieht, stößt nicht nur auf akademische Wahrheitssuche, sondern auch auf Betrug. Woran liegt das? Wer Antworten sucht, kann die Uni für einen Moment als das betrachten, was sie zuweilen ist... als Kulisse für Kriminalfälle.\n\n5) Das Labor steht für die Forschung wie kaum ein anderer Ort. Hier bauen Wissenschaftler Experimente auf, hier sammeln sie die Daten, die sie später veröffentlichen und diskutieren. Je aufsehenerregender die Messdaten, desto besser für die Forscher. Und so kommt es, dass immer wieder spektakuläre Ergebnisse genauer unter die Lupe genommen werden – und sich als falsch herausstellen. Da wurden Werte veröffentlicht, die niemand gemessen hatte, ganze Messreihen wurden erfunden. Und die überführten Forscher beteuern, sie hätten nie jemanden in die Irre führen oder Vertrauen missbrauchen wollen.\n\n6) Niemand weiß tatsächlich, wie viele solcher massiver Fälschungen es gibt, denn gezählt werden kann nur, was bekannt wird. Im Mai 2009 erschien die Studie eines Wissenschaftlers der Uni Edinburgh, in der er einige Umfragen unter Forschern zusammenfasste. Im Schnitt gaben zwei Prozent der Befragten zu, dass sie [Betrug] schon bei ihren Kollegen beobachtet haben. Allerdings bleiben solche Studien umstritten. Wie zuverlässig kann eine Umfrage sein, bei der Lügner ehrliche Selbstauskunft geben sollen?\n\n7) Aber der Kriminalfall bleibt nicht auf das Labor beschränkt. Im Sitzungsraum entscheidet sich die Zukunft von Forschungsprojekten, hier werden Karrieren angeschoben oder ausgebremst. Wer sich um eine Professorenstelle bemüht oder Fördergeld beantragt, wird im schlechtesten Fall nur nach der Zahl der Fachaufsätze beurteilt – und nicht nach ihrem Inhalt. Ein zynischer Spruch von Wissenschaftlern heißt „schreib oder stirb“ (publish or perish). Wer in der Wissenschaft Karriere machen will, muss eine möglichst lange Liste von Veröffentlichungen vorlegen können. Besonders in den Naturwissenschaften und in der Medizin gilt: Je mehr Publikationen die angesehenen Fachmagazine gedruckt haben, je mehr diese Arbeiten zitiert werden, desto größer ist die Reputation.\n\n8) Und je länger die Publikationslisten werden, desto weniger kommt eine Berufungskommission dazu, die Aufsätze überhaupt zu lesen. Warum also nicht gleich die eigene Publikationsliste durch Tricks ein bisschen „verlängern“? Warum nicht etwas als die Arbeit von Studierenden ausgeben, ohne inhaltlich etwas beigesteuert zu haben? Oder zusammenhängende Forschungsergebnisse in getrennten Arbeiten publizieren? So werden aus einer Publikation drei. Wissenschaftler haben für dieses Phänomen spaßeshalber eine eigene Messgröße erfunden, die LPU (Least Publishable Unit) – die „kleinste publizierbare Einheit“. Das alles entspricht so gar nicht dem Ideal von der sauberen Wissenschaft und mag manchen desillusionieren. Gleichzeitig aber handelt es sich doch um extreme Einzelfälle, und die sind weit weg vom kleinen Studenten – oder?\n\n9) Von wegen. Mit wenig Aufwand viel erreichen zu wollen, dieses Motiv treibt nicht nur Daten- und Publikationslisten-Fälscher an, sondern manchmal auch schon Studenten. In Hausarbeiten und Klausuren wird abgeschrieben, geschummelt – und wenn es klappt, wird es noch einmal gemacht, vielleicht noch umfangreicher. Es muss nicht gleich der ganz große Betrug sein. Die allermeisten Studenten etwa kämen gar nicht auf die Idee, sich bei einer Ghostwriting-Agentur eine ganze Haus-, Seminar- oder Doktorarbeit schreiben zu lassen. Trotzdem bleiben genug Kunden übrig, um mehr als ein Dutzend solcher Agenturen in Deutschland mit Aufträgen zu versorgen. Für Preise ab 30 Euro pro Seite schreiben sie jede gewünschte Arbeit, und vor allem Juristen, BWLer und Geisteswissenschaftler greifen darauf zurück. Aber Studierende bedienen sich auch gerne in Hausarbeitendatenbanken im Internet. Sich dort einzelne Sätze, Gedanken, vielleicht auch einen kurzen Absatz für die eigene Arbeit zu holen – natürlich ohne Quellenangabe – erscheint vielen Studenten nicht verwerflich. Eine Umfrage an der Uni Leipzig zeigte: Neun von zehn waren grundsätzlich zu Plagiaten bereit. An der elitären Cambridge University in England gab in einer Umfrage jeder zweite Student zu, schon einmal die Arbeit von Fremden abgegeben oder einen Essay lediglich aus Wikipedia-Passagen zusammengemixt zu haben – ausgerechnet unter den Jura-Studenten waren es sogar 62 Prozent. Meist würden die zusammengewürfelten Essays sogar sehr gut bewertet, hieß es. Es sind diese „kleinen“ Schmuggeleien, mit deren Hilfe Studenten gern einmal eine kleine Abkürzung nehmen.\n\n10) Zwischen der kleinen Schummelei und dem großen Fälschungsskandal scheinen doch Welten zu liegen. Aber die Gefahr, abzurutschen, ist größer, als man zunächst annehmen würde. Wenn man beispielsweise eine seltene Krankheit untersucht und weitere Messreihen durchführen müsste – diese aber nicht durchführen kann, weil entsprechende Patienten fehlen. Dann sagt man dem Betreuer vielleicht, dass der Fortgang oder Abschluss der Arbeit noch Zeit in Anspruch nimmt. Aber nicht selten bekommt man Druck von seinem Betreuer. Man soll Patienten bedrängen oder als Kontrollwerte einfach die Ergebnisse einer Vorgängerin verwenden. Wie vermittelt man dem Betreuer dann, dass man so nicht arbeiten will, dass dies den wissenschaftlichen Standards nicht entspricht? Es gibt Fälle – die die Betreffenden nur anonym schildern –, in denen der Betreuer dann deutlich macht, dass man so nicht ans Ziel kommen werde.\n\n11) Die für Betrug in der Wissenschaft zuständige Ombudsfrau der Deutschen Forschungsgemeinschaft (DFG), Ulrike Beisiegel, kennt etliche solcher Fälle. „In der Medizin ist das leider keine Ausnahme“, sagt sie. Den Grund dafür sieht sie in einer „ungesunden Beschleunigung der Wissenschaft“: Von den Forschern würden mehr Publikationen in kürzerer Zeit verlangt, sodass keine Zeit mehr bleibe zum Nachdenken. Also gebe man sich mit weniger zufrieden, unklare Ergebnisse würden künstlich eindeutig gemacht. „Druck erzeugt Unredlichkeit.“\n\n12) Kann man dagegen überhaupt etwas tun? Beisiegel und ihre Mitstreiter versuchen es. Ihnen geht es nicht nur darum, die großen Skandale aufzudecken, sie wollen die Atmosphäre an den Unis verändern und Studenten dafür sensibilisieren, was Recht ist und was Unrecht auf dem Campus. Sie hat dafür ein „Curriculum für gute wissenschaftliche Praxis“ entwickelt, mit dessen Hilfe sich Studenten im Seminar auch mit den ethischen Aspekten der Forschung befassen sollen. Wer ein Zitat von einem Plagiat unterscheiden kann, schreibt eher ehrliche Hausarbeiten. Wer weiß, was Professoren dürfen und was nicht, traut sich eher, Nein zu unlauterer Forschungspraxis zu sagen.",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "Studierende werden heute im Studium per Video überwacht.",
          "answer": "F"
        },
        {
          "n": 14,
          "text": "In einem Fall wollte ein Wissenschaftler Forschungsmaterial widerrechtlich verkaufen.",
          "answer": "R"
        },
        {
          "n": 15,
          "text": "In letzter Zeit versuchten Mitarbeiter von Universitäten, mit gefälschten Unterlagen zu Geld zu kommen.",
          "answer": "R"
        },
        {
          "n": 16,
          "text": "Bei Täuschungsverdacht werden Experimente wiederholt.",
          "answer": "X"
        },
        {
          "n": 17,
          "text": "Das Ansehen eines Wissenschaftlers hängt nur unwesentlich von der Anzahl seiner Publikationen ab.",
          "answer": "F"
        },
        {
          "n": 18,
          "text": "Wissenschaftliche Forschungsergebnisse werden immer kleinteiliger publiziert.",
          "answer": "R"
        },
        {
          "n": 19,
          "text": "Ein hoher Prozentsatz der Studierenden lässt Hausarbeiten von Agenturen schreiben.",
          "answer": "F"
        },
        {
          "n": 20,
          "text": "Nach einer Umfrage halten fast alle Studierenden eine Täuschung oder unwissenschaftliches Arbeiten für in Ordnung.",
          "answer": "R"
        },
        {
          "n": 21,
          "text": "Durch Abschreiben entstandene wissenschaftliche Arbeiten werden überwiegend schlecht bewertet.",
          "answer": "F"
        },
        {
          "n": 22,
          "text": "Die Betreuer wissenschaftlicher Arbeiten wenden sich strikt gegen Täuschung oder unwissenschaftliches Arbeiten.",
          "answer": "F"
        },
        {
          "n": 23,
          "text": "Mit einem Projekt soll unter Studierenden das Bewusstsein für Kriterien wissenschaftlichen Arbeitens geschärft werden.",
          "answer": "R"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Der Druck auf Studierende wächst."
          },
          {
            "id": "b",
            "text": "Kriminelle Machenschaften an der Uni."
          },
          {
            "id": "c",
            "text": "Wissenschaftliche Arbeiten gegen Bezahlung."
          }
        ],
        "answer": "b"
      }
    }
  },
  {
    "id": "lv-teil3-03",
    "title": "Mensa (Essen in der Mensa)",
    "titleRu": "Еда в студенческой столовой",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Gutes Essen ist auch an den Unis kein kurzfristiger Trend mehr. Viele Menschen achten darauf, dass ihre Produkte aus biologischem Anbau stammen. Und setzen zusätzlich auf Qualitätsstandards und Gütesiegel.\n\n2) Mittags um zwölf in der Hamburger Mensa: Studenten stehen in langen Warteschlangen, um sich Steaks, Pommes oder Pasta abzuholen. Einige mäkeln über das Essen, finden nicht das passende Gericht und ahnen dabei gar nicht, wie viel Aufwand und Koordination eigentlich hinter jeder Mahlzeit steckt. „Schon morgens um sieben treffen wir uns zur ersten Besprechung“, sagt Mensaleiter Udo Klein, „und dann wird gekocht, was das Zeug hält. Schließlich müssen einige hundert Kilogramm Nahrungsmittel durch die Töpfe und Pfannen, bis pünktlich um elf Uhr in der Hauptmensa auf dem Uni-Campus das Essen für rund 3500 hungrige Studenten in den Warmwannen steht.“ „Dann sind die Köche aber noch längst nicht fertig“, sagt Udo Klein, „wir bereiten ja alles frisch zu, denn auch die Gäste, die erst kurz vor Schluss in die Mensa kommen, wollen ja noch ein knusprig gebratenes Schnitzel essen.“ Und so geht es in der Küche hektisch zu. An einem ganz gewöhnlichen Tag brutzeln die Köche rund 1200 Currywürste, 600 Steaks und 500 Wok-Gerichte. Dazu kommen je 500 Portionen Nudeln und Suppe. Den Speiseplan tüfteln die Mensaleiter schon Wochen vorher aus. Schließlich müssen sie bis zum Verkaufstag einwandfreie Ware besorgt haben, da reicht es nicht, einen Tag vorher mit einem Einkaufszettel durch die Großmärkte zu schlendern. „Die Planung des Essens ist unheimlich komplex“, sagt Michael Gradtke, der für 13 Hamburger Mensen und ihre 170 Mitarbeiter verantwortlich ist.\n\n3) Das fängt schon bei den Vorlieben der Studenten an. „Für jeden Tag bieten wir unseren zwölf Mensachefs verschiedene Gerichte an, aus denen sie ihre Speisenkarte zusammenstellen können“, sagt Gradtke. Welche ausgewählt werden, hängt davon ab, wie sich die Kundschaft überhaupt zusammensetzt. „Frauen achten eher auf gesunde Ernährung“, hat der Mensaleiter beobachtet. Liegt eine Mensa jedoch in der Umgebung von ingenieurwissenschaftlichen und technischen Instituten, müssen die Verantwortlichen umdenken: „Diese Studenten essen natürlich am liebsten Currywurst und Schnitzel.“\n\n4) Haben sich die Mensaleiter für ihre Gerichte entschieden, geht der Einkauf los. Und auch hier sind einige Feinheiten zu beachten. Ein EDV-System ermittelt die genauen Mengen und verschickt die Bestellungen automatisch an die Lieferanten. Die Mensen haben dabei exakte Vorstellungen davon, wie etwa ein Stück Fleisch aussehen soll. Zum Beispiel beim Gulasch: die Stücke müssen an den Kanten jeweils exakt zwei Zentimeter messen. Wichtig ist zudem, wie hoch der Fettanteil ist und von welchem Teil des Tieres das Fleisch kommt. „Auf diese Weise können wir garantieren, dass wir nur einwandfreie Produkte verwerten“, sagt Gradtke. Deshalb müssen auch die Betriebe, die die Mensen beliefern, eine Reihe von Qualitätsstandards einhalten. „Grundsätzlich unterliegt die Warenlieferung einer strengen Kontrolle“, sagt Birgit Bornemann, Geschäftsführerin des Studentenwerks Osnabrück, dessen Mensa in diesem Jahr Sieger des Unicum-Wettbewerbs „Mensa des Jahres“ wurde. „Wir arbeiten grundsätzlich nur mit Partnern zusammen, die über erforderliche Qualifikationen verfügen und bei denen wir nachvollziehen können, woher die Produkte stammen.“\n\n5) Die Betriebe benötigen eine Zertifizierung, das heißt, dass sie in regelmäßigen Abständen von Lebensmittelchemikern kontrolliert werden. Die Wissenschaftler analysieren dabei alle Zutaten, die für die Herstellung der Mahlzeiten benötigt werden. Durch dieses Vorgehen gelingt es den Unternehmen, gegenüber den Mensen ihre hohen Standards nachzuweisen, ein Aufwand, der sich rechnet, denn die studentischen Kantinen nehmen große Warenmengen ab.\n\n6) Immer mehr Menschen achten außerdem darauf, dass die Lebensmittel von Anbietern aus der Region kommen – um zu garantieren, dass täglich frisches Essen auf dem Tablett der Studenten landet. „Leider kann das nicht bei allen Produkten gewährleistet werden“, sagt Birgit Bornemann vom Osnabrücker Studentenwerk. „Manche Anbieter können solche großen Mengen einfach nicht bewältigen.“ Und so kooperieren viele Studentenwerke, um in Sammelbestellungen Nudeln, Reis oder Öl zu beschaffen. Eines hat dabei jedoch immer oberste Priorität: Die Qualität muss bei allen Lebensmitteln stimmen. „Wir legen schon lange Wert auf gesunde Ernährung“, sagt Achim Meyer auf der Heyde, Generalsekretär des Deutschen Studentenwerks. „Viele Studentenwerke vor Ort achten etwa darauf, dass ihre Produkte aus biologischem Anbau stammen. Das bedeutet aber nicht, dass gesunde Ernährung ausschließlich mit Bio-Produkten möglich ist – denn vor allem muss das Essen ja auch immer noch bezahlbar bleiben.“\n\n7) Gekochter Tafelspitz mit Bouillonkartoffeln und Brunnenkressecreme für 3,35 Euro, sieben Köstlichkeiten aus dem Wok für 2,10 Euro oder Hähnchenbrust mit Estragonsauce und Lachs-Risotto sowie Romanesco-Röschen für 1,80 Euro – das Essen in der Hamburger Mensa hört sich nicht nur lecker an, sondern ist auch unschlagbar preiswert. „Seit 1998 haben wir die Preise nicht erhöht“, sagt Mensaleiter Michael Gradtke, „allerdings ist auch klar: Wenn wir nicht subventioniert würden, könnten wir diese Preise nicht halten.“ Die finanzielle Grundausstattung stammt unter anderem aus den Sozialbeiträgen der Studierenden – deswegen müssen die Gäste auch immer mal wieder ihren Studentenausweis vorzeigen.\n\n8) Dass hinter ihrem preiswerten Mittagessen auch exakte Wissenschaft steht, ist den meisten Studenten dabei nicht bewusst. Die Deutsche Gesellschaft für Ernährung (DGE) hat Qualitätsstandards für die Gemeinschaftsverpflegung „Mensa für 19 bis 24 Jährige“ herausgebracht. Ein Mittagessen sollte demnach optimalerweise 733 Kilokalorien enthalten. Und genau definiert ist auch, woher diese Energie stammen soll: zu 20 Prozent aus Proteinen, zu 30 Prozent aus Fetten und zu 50 Prozent aus Kohlehydraten. „Das ist die optimale Aufteilung der Hauptnährstoffe“, sagt Roswitha Girbath von der DGE, „und dazu kommen noch Vitamine und Mineralstoffe. Die Vorstellung vom Koch, der mit ungefähren Rezeptangaben hantiert und intuitiv ein leckeres Essen auf die Teller zaubert, ist also fernab der Realität.“\n\n9) Stattdessen ist präzise Planung nötig, um die Vorgaben der DGE zu erfüllen. „Nur Mensen, die sich über einen längeren Zeitraum für ein Gericht an diese Richtlinien halten, können anschließend mit unserem Logo werben“, sagt die Ernährungswissenschaftlerin Roswitha Girbath. Vor Ort wird dafür überprüft, ob die Rezepte nicht nur plausibel sind, sondern auch genau nach ihnen gekocht wird. „Wir wollen sogar wissen, ob die Köche Auskunft darüber geben können, welche Vitamine und Mineralstoffe in dem Essen enthalten sind“, beschreibt Roswitha Girbath das Verfahren. Als Erste in Deutschland lassen sich im Moment die Köche vom Hamburger Studentenwerk so penibel in die Töpfe gucken. Und sie hoffen, dass sie im Herbst das DGE-Qualitätslogo an ihre Tür hängen können.",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "Einige Studenten sind mit dem Essenangebot nicht zufrieden.",
          "answer": "R"
        },
        {
          "n": 14,
          "text": "Es wird immer erst kurzfristig entschieden, welche Gerichte die Mensa anbietet.",
          "answer": "F"
        },
        {
          "n": 15,
          "text": "Auch das Studienfach gibt Aufschluss über die bevorzugten Gerichte.",
          "answer": "R"
        },
        {
          "n": 16,
          "text": "Die Mitarbeiter der Mensa rechnen selbst aus, wie viel sie von jedem Lebensmittel bestellen müssen.",
          "answer": "F"
        },
        {
          "n": 17,
          "text": "Zulieferer von Lebensmitteln werden sporadisch überprüft.",
          "answer": "F"
        },
        {
          "n": 18,
          "text": "Alle Produkte können in der unmittelbaren Umgebung gekauft werden.",
          "answer": "F"
        },
        {
          "n": 19,
          "text": "Die Bedeutung von Bio-Bauern als Mensa-Lieferanten wächst.",
          "answer": "X"
        },
        {
          "n": 20,
          "text": "Die Mensa der Universität Hamburg wird mit Zuschüssen unterstützt.",
          "answer": "R"
        },
        {
          "n": 21,
          "text": "Studierenden ist in der Regel klar, dass die Zusammensetzung der Mahlzeit in der Mensa genau durchdacht ist.",
          "answer": "F"
        },
        {
          "n": 22,
          "text": "Die Deutsche Gesellschaft für Ernährung schreibt vor, aus welchen Lebensmitteln ein Mensa-Essen bestehen muss.",
          "answer": "F"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Hinter den Kulissen: Wer in der Mensa kocht."
          },
          {
            "id": "b",
            "text": "Qualität um jeden Preis: Warum Mensa-Essen teurer wird."
          },
          {
            "id": "c",
            "text": "Wider die Currywurst – Uni-Mensen setzen auf Qualität."
          }
        ],
        "answer": "c"
      }
    }
  },
  {
    "id": "lv-teil3-04",
    "title": "Geisteswissenschaften (Studium ohne Aussichten?)",
    "titleRu": "Гуманитарные науки",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Ein Witz geht so: Zwei Männer sitzen an einer Kreuzung. Da kommt ein Reisender des Weges. Er spricht sie freundlich auf Englisch an: „Wo bitte der Weg in die nächste Stadt sei?“ Die Männer verstehen nicht. Da versucht es der Fremde auf Italienisch und Französisch, auf Russisch und Chinesisch, schließlich auf Hochbalinesisch. Kopfschütteln. Enttäuscht kehrt der Fremde um. „Der konnte aber viele Sprachen“, sagt schließlich einer der Männer. „Na und, hat's ihm was genützt?“, sagt der andere und zuckt mit den Schultern.\n\n2) Es könnte auch ein Witz über Geisteswissenschaftler sein, die ins Berufsleben starten. Ihr fachliches Wissen interessiert in der Wirtschaftswelt oft keinen. Darauf, argumentieren Optimisten, komme es ja auch gar nicht an; vielmehr hätten Geisteswissenschaftler die viel gerühmten „Schlüsselqualifikationen“. Sie können sich schnell neues, auch überfachliches Wissen erschließen, können kommunizieren, organisieren und analysieren. Damit bringen sie genau das mit, was in der globalen Wissensgesellschaft gefragt ist, die den klugen Umgang mit immer neuen Fragen verlangt und nicht das Abrufen fester Wissensbestände.\n\n3) Geisteswissenschaftler sind in dieser Perspektive die Avantgarde am Arbeitsmarkt der Wissensgesellschaft; die Unternehmen müssten sie demzufolge eigentlich umwerben und bestens entlohnen. Tun sie aber nicht. Im Gegenteil. Geisteswissenschaftler haben es bei Berufsstart und Karriere viel schwerer als zum Beispiel Betriebswirte und Ingenieure. Das ist nicht nur eine Sorge von Eltern, die zu viel über taxifahrende Germanisten gelesen haben. Es ist die Realität.\n\n4) Als das Hochschul-Informations-System in Hannover Absolventen aller Fachrichtungen zehn Jahre nach Studienende befragte, wie es ihnen ergangen sei, zeigte sich: Die Geisteswissenschaftler verdienten ein Viertel weniger als der Schnitt der Absolventen und weniger als die Hälfte von dem, was der durchschnittliche Wirtschaftsingenieur aufs Konto bekommt. Ein Viertel der befragten Geisteswissenschaftler arbeitete in einem Job, in dem ein Hochschulabschluss nicht die Regel ist, und empfand die berufliche Position als nicht angemessen. Eine andere Untersuchung zeigt, dass Geisteswissenschaftler deutlich länger bis zur ersten regulären Stelle brauchen als andere Absolventen. Zudem fühlen sie sich überdurchschnittlich häufig unterfordert und verdienen auch schon zu Beginn weniger als ihre ehemaligen Kommilitonen.\n\n5) In Untersuchungen zum Thema „Geisteswissenschaftler und Beruf“ kamen Forscher zu ernüchternden Ergebnissen: dass die hochwertige Ausbildung keinen hinreichenden Schutz vor Prekariat biete, dass hinter dem hohen Anteil von Selbstständigen auch Notgründungen vermutet würden und dass Geisteswissenschaftler, um nicht arbeitslos zu werden, häufig erhebliche Flexibilität und Konzessionsbereitschaft aufbringen müssten. Unabhängig vom Geschlecht verspreche ein Studium der Geisteswissenschaften den geringsten beruflichen Erfolg. Das ist bitter. Was ist mit all jenen, die zurzeit für Geschichte, Literatur- oder Kulturwissenschaften eingeschrieben sind? Müssen sie schnell noch umsatteln auf BWL, um sich nicht unglücklich zu machen?\n\n6) Klara Sendler hat Geschichte, Literaturwissenschaften und Französisch studiert. Am Monatsende weiß sie manchmal nicht, wie sie das Essen zahlen soll. Knapp tausend Euro bleiben ihr im Monat zum Leben. Hätte sie sich am Ende des Studiums vorstellen können, dass es einmal so kommen würde mit dem Start ins Arbeitsleben? „Nein“, sagt sie. „Es ist besser gelaufen, als ich dachte.“ Besser? Ja, besser. Von einem „Traumjob“ spricht Klara Sendler. Sie arbeitet als selbstständige Journalistin bei einer großen Tageszeitung. Sie tut das, was sie schon immer tun wollte. Und das Geld? „Es ist nicht gerade toll, aber es reicht“, sagt sie. Auf keinen Fall würde sie mit einem Betriebswirt oder Ingenieur tauschen wollen.\n\n7) Klara Sendlers Haltung ist typisch für viele Geisteswissenschaftler. „Ich will etwas tun, was mir Spaß macht“, lautet das Motto – auch wenn es nicht so gut bezahlt ist. Abiturienten, die Geisteswissenschaften studieren wollen, geben viel häufiger als andere an, die „persönliche Entfaltung“ sei für sie ein wichtiger Grund, um zu studieren. Die Aussicht auf einen sicheren Job und das Gehalt sind ihnen dagegen nicht so wichtig. Allerdings drückt diese Einstellung, wenn viele sie haben, die Preise. Und sie stößt an Grenzen: Irgendwann kommen Kinder, muss man fürs Alter vorsorgen oder will mancher nicht mehr mit der Unsicherheit leben.\n\n8) Die entscheidende Frage aber lautet: Sind Geisteswissenschaftler glücklich mit ihrem Job? Denn nur, weil sie mehr Wert auf spannenden Beruf und weniger Wert aufs Geld legen, heißt ja nicht automatisch, dass ihre Arbeit auch tatsächlich erfüllend ist. Die Zehnjahresstudie des Hochschul-Informations-Systems gibt auch hier eine Antwort. Egal, ob es um die Arbeitsinhalte, das Arbeitsklima oder die Ausstattung des Arbeitsplatzes geht: Immer liegen die Geisteswissenschaftler bei der Frage nach der Zufriedenheit unter dem Schnitt aller Absolventen.\n\n9) Doch bevor man diesen Umstand betrauert, sollte man lieber nochmal genau auf die Zahlen schauen. Denn erstens handelt es sich bei der Abweichung nach unten oft um ein paar Prozentpunkte. Und zweitens sind, absolut betrachtet, 78 Prozent der Geisteswissenschaftler mit den „Tätigkeitsinhalten“ ihrer Arbeit zufrieden. Vier von fünfen machen also das, was sie täglich tun, gerne. Lässt man einmal das Vergleichen mit anderen Fachrichtungen, stehen sie auch beim Einkommen nicht gar so schlecht da. Nach zehn Jahren verdienen sie durchschnittlich immerhin 49.500 Euro. Die Zahlen zeigen: Für den Großteil ist es ganz gut gelaufen.\n\n10) Geisteswissenschaftler zu sein sei ja auch eine Haltung, sagen Betroffene. Wenn etwa Kulturwissenschaftler zusammen mit Betriebswirten Wirtschaftsvorlesungen besuchten, seien es immer die Kulturwissenschaftler, die die kritischen Fragen stellen würden: „Warum ist das so? Sind diese Annahmen realistisch?“ Den Betriebswirten sei das eher egal, die würden das einfach lernen. Es sei aber wichtig, die Dinge zu hinterfragen.\n\n11) Was aber können Geisteswissenschaftler tun, damit der Berufsstart nicht zu hart wird? Praktika während des Studiums – klar! Uta Glaubitz, Philosophin und eine von Deutschlands bekanntesten Berufsberaterinnen, spricht sich radikal dagegen aus: „Gehen Sie in keine Vorlesung, machen Sie kein Praktikum, ehe Sie Ihr Berufsziel definiert haben“, sagt sie. Trotzdem muss man Verschiedenes ausprobieren, um zu wissen...? Meint Uta Glaubitz: Der Weg muss das Ausprobieren sein. Der Weg sei nicht nur die Selbstreflexion. Habe man einmal ernsthaft entschieden, in welche Richtung es gehen solle, könne man alles darauf zuschneiden, nach und nach immer höherwertige Praktika machen und Seminararbeitsthemen entsprechend danach auswählen.\n\n12) Da ist sie mit einem Mal wieder, die leidige Frage: Was will ich einmal werden? Sie stellte sich ja schon mal, nach dem Abi, und für manchen war ein Geisteswissenschaften-Studium eine willkommene Möglichkeit, diese Entscheidung hinauszuzögern. Es ist paradox: Die Geisteswissenschaften ziehen Unentschlossene an, gerade weil sie keine frühe berufliche Festlegung erzwingen. Aber gerade Geisteswissenschaftler brauchen besonders viel Entschlusskraft, einen funktionierenden inneren Kompass wiederum, weil das Fach nicht auf einen bestimmten Beruf vorbereitet. Die stille Hoffnung, ein Entschluss werde schon irgendwie während des Studiums reifen, hält Uta Glaubitz für eine Illusion.\n\n13) Marcellus Menke, Vorsitzender des Dachverbandes der Career Center an den deutschen Hochschulen, vertritt eine entspanntere Perspektive. Er ermutigt Studenten, verschiedene Berufswelten kennenzulernen. Ein Mythos seien die Erfolgsbiografien, die einen glauben machen, alles sei einem stringenten Plan gefolgt. Aber auch Menke erzählt, wie er mit den ratsuchenden Studenten an den Anfang zurückgeht. Er versuche, den Prozess der Entscheidung für den Studiengang bewusst zu machen. Da würden Motivationen sichtbar, an die man dann anknüpfen könne. Dass die Ratsuchenden immer wieder auf sich selbst verwiesen werden, sei kein Zufall. Es gebe einfach keine andere Antwort. Jeder müsse bereits im Studium ein persönliches Forschungsprojekt mit der Fragestellung starten: Wo will ich hin?",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "Absolventen geisteswissenschaftlicher Studien haben häufig wertvolle überfachliche Kompetenzen.",
          "answer": "R"
        },
        {
          "n": 14,
          "text": "Geisteswissenschaftler werden zunehmend auch von Wirtschaftsunternehmen umworben.",
          "answer": "F"
        },
        {
          "n": 15,
          "text": "Geisteswissenschaftler fühlen sich bei der Arbeit häufiger überfordert als Absolventen technischer oder wirtschaftlicher Studien.",
          "answer": "F"
        },
        {
          "n": 16,
          "text": "Die Qualität der Ausbildung scheint keinen Einfluss auf gute Verdienstmöglichkeiten zu haben.",
          "answer": "R"
        },
        {
          "n": 17,
          "text": "Es ist anzunehmen, dass manche Geisteswissenschaftler sich nur deshalb selbständig machen, weil ihnen nichts Anderes übrig bleibt.",
          "answer": "R"
        },
        {
          "n": 18,
          "text": "Selbstverwirklichung ist bei der Wahl der Geisteswissenschaften nicht wichtig.",
          "answer": "F"
        },
        {
          "n": 19,
          "text": "Sind Geisteswissenschaftler meistens zufriedener als Abgänger anderer Studien?",
          "answer": "F"
        },
        {
          "n": 20,
          "text": "Die Inhalte geisteswissenschaftlicher Studien sind zum Großteil überholt.",
          "answer": "X"
        },
        {
          "n": 21,
          "text": "Wirtschaftsstudenten zeigen eine geringere Tendenz als Geisteswissenschaftler, Annahmen in Frage zu stellen.",
          "answer": "R"
        },
        {
          "n": 22,
          "text": "Ute Glaubitz ist der Meinung, dass das Nachdenken über sich selbst wichtiger sei als das Reinschnuppern in verschiedene Berufe.",
          "answer": "F"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Das Studium der Geisteswissenschaften in Deutschland."
          },
          {
            "id": "b",
            "text": "Immer weniger Geld für geisteswissenschaftliche Studiengänge."
          },
          {
            "id": "c",
            "text": "Geisteswissenschaften – Studium ohne Aussichten?"
          }
        ],
        "answer": "c"
      }
    }
  },
  {
    "id": "lv-teil3-05",
    "title": "Mehrsprachigkeit",
    "titleRu": "Многоязычие",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Andre spricht mit Jegor Russisch, Jegor mit Andre lieber Deutsch. Yukon war in den Ferien bei den Großeltern in Japan und hat seither Probleme mit dem R. Und der dreijährige Simon redet beim Früchtespiel laufend von „Apples“ und „Birnens“. Ein solches Sprachengewirr bereitet Pädagogen gewöhnlich Kopfzerbrechen. In der Kita MultiLingual in Berlin-Charlottenburg ist es ausdrücklich erwünscht. „Wir freuen uns über jedes Kind, das nicht nur Deutsch spricht“, sagt Dina Chubukova.\n\n2) Die 32-jährige Kita-Geschäftsführerin stammt aus Russland, hat dort die deutsche Schule besucht und lebt mit ihrem kanadischen Lebensgefährten in Berlin. Russisch, Englisch, Deutsch: In diesen Sprachen sollte sich auch ihre Tochter heimisch fühlen, zu Hause wie in der Kita. Doch das Paar fand keine trilinguale Einrichtung. Da beschloss die studierte Pädagogin, selbst eine Kita zu eröffnen. Fast vier Jahre ist das jetzt her. Seitdem hat Chubukova die Kita erweitert, und noch immer stehen auf der Warteliste mehr als 100 Namen.\n\n3) Mehrsprachigkeit liegt im Trend, nicht nur bei Eltern und Pädagogen, sondern auch unter Wissenschaftlern. Linguisten, Psychologen und Hirnforscher loten seit einiger Zeit den „kognitiven Nutzen“ der Bilingualität aus. Wer polyglott ist, hat demnach nicht nur bessere Chancen im Job oder beim Eintauchen in fremde Kulturen. Er soll auch schneller im Kopf sein. Selbst die Anfälligkeit für Alzheimer soll der Multilingualismus verringern.\n\n4) Laut EU soll jeder Bürger am Ende der Schullaufbahn drei Sprachen verstehen können. Bei MultiLingual kommen die Kinder diesem Ziel schon vor der Einschulung näher. Als erfolgreichste Lernmethode gilt das sogenannte Immersionskonzept. Dabei bleibt jeder Erzieher bei einer Sprache, an der sich die Kinder orientieren. Am Ende der Kita-Zeit sollen sie dann Deutsch und Englisch so gut beherrschen, dass sie der Schule in beiden Sprachen problemlos folgen können.\n\n5) Lange Zeit wusste man diesen Vorteil in Deutschland kaum zu schätzen. Tief verankert ist hier die Vorstellung, der Mensch könne nur eine Sprache richtig sprechen. Zwar beweisen Milliarden weltweit das Gegenteil. Doch in Deutschland sahen einflussreiche Germanisten die frühe Zweisprachigkeit lange als „nachteilig für das Kind“ an. Bis heute haftet der Bilingualität bei Kindern ein Makel an: Mal gilt sie als Produkt überehrgeiziger Eltern (Englisch, Chinesisch), mal als Indiz für Integrationsprobleme (Türkisch). „Nicht deutscher Herkunftssprache“ heißt die Chiffre der Schulbürokratie. Und es ist nicht lange her, da erhielten Schulen Preise, wenn sie auf dem Pausenhof eine „Deutschpflicht“ forderten.\n\n6) Langsam aber ändert sich etwas. Man akzeptiert nicht nur zunehmend, dass Deutschland ein Einwanderungsland ist, sondern ebenso, dass die Migranten eine andere Sprache mitbringen. Auch das Bildungsniveau der Neudeutschen verändert sich: Viele sind besser qualifiziert, weltgewandter und selbstbewusster als die Gastarbeiter früherer Zeiten. Zugleich zieht es immer mehr Deutsche in die Ferne – zum Schüleraustausch, Studium oder wegen der Arbeit. Einige von ihnen kehren mit einem ausländischen Partner zurück, so wie Johannes Ritter. Er lernte seine Frau Claudia beim Studium in den USA kennen. Sie stammt aus Kolumbien. Heute leben sie in Deutschland. Untereinander spricht das Paar Englisch. Doch als Sohn Adrian auf die Welt kam, redete jeder mit dem Kind auch in der eigenen Muttersprache. „Sonst hätte sich Adrian nicht mit meinen Verwandten in Bogotá unterhalten können“, sagt Claudia Ritter.\n\n7) In der Berliner MultiLingual-Kita gehören die Ritters zur typischen Klientel. „Viele der Eltern haben im Ausland eine Vielfalt erlebt, die sie in Deutschland nicht missen möchten“, sagt Dina Chubukova. Den Ritters gefällt das bunte Flair dort: dass ihr Sohn Freunde mit brasilianischen, italienischen und ukrainischen Wurzeln hat, und dass er den St. Patrick’s Day ebenso feiert wie Thanksgiving oder Chanukka.\n\n8) Tatsächlich geht die Wissenschaft heute davon aus, dass der Mensch von Natur aus mehrsprachig ist. „Wer nur mit einer Sprache aufwächst, bleibt unter seinen Möglichkeiten“, sagt Jürgen Meisel, der seit mehr als dreißig Jahren die Multilingualität erforscht. Dabei erfassen bilinguale Kinder nicht nur nahezu anstrengungslos zwei Sprachen parallel, sie können beide Idiome auch früh unterscheiden. Zwar haben mehrsprachige Kinder in den einzelnen Idiomen im Schnitt ein etwas geringeres Vokabular als monolinguale Altersgenossen. Ansonsten jedoch lernen sie in derselben Zeit fast doppelt so viel; trilinguale sogar das Dreifache. Früher als bislang gedacht verflüchtigt sich allerdings diese Kompetenz. Das Kind verliert die Fähigkeit, die Laute einer Sprache perfekt zu formen, später sperrt sich die Grammatik, dann das Vokabular. „Die ersten fünf bis sechs Lebensjahre dürften ideal zum natürlichen Sprachenlernen sein“, schätzt Harald Clahsen vom Research Institute für Multilingualismus der Universität Potsdam. Danach lässt sich ein Idiom nicht mehr spielend als Muttersprache lernen, sondern nur noch als Fremdsprache.\n\n9) Mit mühevollem Vokabelpauken muss auch das späte Sprachenlernen nicht verbunden sein. Bilinguale Grundschulen belegen das jeden Tag. Hier unterrichten die Lehrer (meist) Englisch fast nebenbei in der Mathestunde, in Sachkunde oder Sport. Bei einem guten bilingualen Unterricht sind die Kinder nach vier Jahren in der Lage, dem Unterricht auf Englisch problemlos zu folgen und sich fließend auszudrücken. Wissenschaftliche Studien belegen, dass die Kinder den anfänglichen Rückstand im Vokabular im Laufe der Jahre meist aufholen. Am Ende der Grundschulzeit lesen und schreiben sie genauso gut Deutsch wie Gleichaltrige aus monolingualen Klassen.\n\n10) Beim Sprachenlernen scheinen sich unterschiedliche Idiome gegenseitig zu befruchten. Für Deutschland hat dies erstmals die Desi-Studie gezeigt: Bilingual aufgewachsene Kinder erlernen eine dritte Sprache überdurchschnittlich gut. Die Lehrer kostet guter Immersionsunterricht allerdings eine große zusätzliche Anstrengung. Sie müssen beide Ausdrucksweisen perfekt beherrschen und wissen, wie man eine fremde Sprache beibringt, ohne deren Regeln zu erklären; sie benötigen spezielles Lehrmaterial und genügend Lernzeit: Mindestens die Hälfte der Stunden sollte nicht auf Deutsch stattfinden. Denn auf die Schnelle lernt sich keine Sprache, egal, wann man damit anfängt. Und wer eine Sprache nicht perfekt kann, sollte seine Kinder mit den eigenen Kenntnissen lieber verschonen.\n\n11) So hält es auch Maria Simon, die ihr Kind jeden Morgen in die Kita MultiLingual bringt. Sie hat wie ihr Mann viele Jahre im Ausland verbracht, kann Finnisch und Französisch und spricht bei ihrer Arbeit täglich Englisch. Zu Hause bleibt man dennoch beim Deutschen, auch wenn die dreijährige Tochter am Frühstückstisch plötzlich mit „Can I have the cheese?“ nach dem Käse fragt. Ist das Ausdruck von elterlichem Förderwahn und Optimierungsdenken? Maria Simon kennt die Vorbehalte gegenüber Eltern, die ihre Sprösslinge zweisprachig erziehen. „Aber was spricht dagegen, wenn ein Kind die Chance hat, ohne Zwang eine andere Sprache zu lernen?“, fragt die 34-Jährige.\n\n12) Noch sind es die gängigen Prestigesprachen wie Englisch, Französisch oder Spanisch, die den Trend zur Mehrsprachigkeit tragen und die Dominanz des Deutschen im Bildungswesen allmählich verdrängen. Andere Sprachen gelten dagegen als problematisch – nicht ganz zu Unrecht. Türkische und arabische Einwandererkinder haben es im Schnitt tatsächlich schwerer in der Schule. Das Problem ist jedoch nicht ihre Muttersprache, sondern die mangelnde Sicherheit im Deutschen. Sie sind eben gerade nicht bilingual. Doch bei aller Bedeutung des Deutschen für Schule und Beruf – es wäre auf jeden Fall unklug, die sprachliche Mitgift der Migranten zu ignorieren.",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "Ursprünglich gründete Dina Chubukova die Kita, um Kinder mit Sprachentwicklungsstörungen zu fördern.",
          "answer": "F"
        },
        {
          "n": 14,
          "text": "Einige Wissenschaftler vermuten, dass Mehrsprachigkeit sogar vor etlichen Erkrankungen schützen könnte.",
          "answer": "F"
        },
        {
          "n": 16,
          "text": "Mehrsprachigkeit wird von der Gesellschaft auch heute zum Teil noch kritisch beurteilt.",
          "answer": "R"
        },
        {
          "n": 17,
          "text": "Die durch die Migration entstandene Mehrsprachigkeit beeinflusst auch die Entwicklung der deutschen Sprache.",
          "answer": "X"
        },
        {
          "n": 18,
          "text": "Die optimale Phase für den natürlichen Spracherwerb ist länger als bislang geglaubt.",
          "answer": "F"
        },
        {
          "n": 19,
          "text": "Verglichen mit einsprachigen ABC-Schützen verfügen mehrsprachige Schulkinder vorübergehend über einen geringeren Wortschatz in den jeweiligen Sprachen.",
          "answer": "R"
        },
        {
          "n": 20,
          "text": "Die Befürchtung, mehrsprachiger Unterricht würde die Deutschkenntnisse beeinträchtigen, wird von der Forschung nicht bestätigt.",
          "answer": "R"
        },
        {
          "n": 21,
          "text": "Die Desi-Studie belegt, dass sich zweisprachige Kinder eine weitere Sprache auffallend mühelos aneignen.",
          "answer": "R"
        },
        {
          "n": 22,
          "text": "Maria Simon steht frühkindlicher Sprachförderung eher kritisch gegenüber.",
          "answer": "F"
        },
        {
          "n": 23,
          "text": "Europäische Fremdsprachen büßen zunehmend an Wertschätzung ein.",
          "answer": "F"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Bilinguale Kitas im Kreuzfeuer der Kritik."
          },
          {
            "id": "b",
            "text": "Fremdsprachenerwerb durch Schüleraustausch."
          },
          {
            "id": "c",
            "text": "Mehrsprachigkeit – ein Vorteil?"
          }
        ],
        "answer": "c"
      }
    }
  },
  {
    "id": "lv-teil3-06",
    "title": "Navigationssysteme (Unserem Orientierungssinn...)",
    "titleRu": "",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) So mancher Autofahrer hat sich schon von seinem Navigationssystem in die Irre führen lassen. In einer Studie befragten wir über 4000 Teilnehmer dazu, ob und wie häufig sie gedruckte Karten, Navigationsgeräte oder Routenplaner nutzen und für wie gut sie ihren Orientierungssinn halten. Egal ob Mann oder Frau, jung oder alt – sich beim Autofahren von einem Navi lotsen zu lassen, ist für die meisten Befragten selbstverständlich.\n\n2) Personen, die sich oft von einem GPS-System leiten lassen, bewerten ihre Fähigkeit, sich zurechtzufinden, jedoch nicht schlechter als jene, die solche Geräte selten verwenden. Forscher bestätigen, dass Menschen ihre Orientierungsfähigkeit in der Regel realistisch beurteilen können. Wer sie für gut hält, gibt in Studien die Richtung zu bestimmten Zielen tatsächlich präziser an. Das lässt erst einmal vermuten, dass Navigationsgeräte die Orientierungsfähigkeit an sich nicht schmälern.\n\n3) Wir verfügen über mehrere Möglichkeiten, um uns zu orientieren. Zum einen können wir uns den zurückgelegten Weg merken. Dabei helfen auffällige Gebäude wie eine Kirche oder ein zentraler Platz. Solche Landmarken kombinieren wir mit Richtungsangaben zu sogenannten Abbiege-Anweisungen: „An der Kirche muss ich rechts abbiegen.“ Aus mehreren Abbiege-Anweisungen entsteht unser Routenwissen. Um von einem Ort zu einem anderen zu kommen, genügt es, eine bekannte Route zu nehmen – solange man sie nicht verlässt. Das Routenwissen enthält jedoch keine Information darüber, wie verschiedene Landmarken zueinander in Beziehung stehen. Dieses Verständnis für die räumliche Konfiguration entwickelt sich unabhängig vom Routenwissen und wird als Überblickswissen oder kognitive Karte bezeichnet. In unserem Kopf bilden wir also aus den Eindrücken der Umgebung und unseren Erinnerungen eine Art mentale Straßenkarte. Sie ermöglicht es uns, alternative Wege zu gehen, etwa wenn eine Route gesperrt ist oder wenn wir doch einmal falsch abgebogen sind.\n\n4) Wie einfach Menschen eine kognitive Karte bilden, hängt von der Umgebung ab. Im New Yorker Stadtteil Manhattan fällt es leicht. Die Straßen dort sind rechtwinklig angeordnet und anhand des Straßennamens (zum Beispiel West 57th Street) kann man erschließen, wo man sich befindet. In London dagegen ist es schwieriger. Die Straßen sind verwinkelt, ihre Lage zueinander schwer zu durchschauen. Die Ausbildung Londoner Taxifahrer dauert daher mehrere Jahre und ist legendär. Und das besondere Orientierungstraining scheint sich auch in ihrem Gehirn niederzuschlagen. Von Taxifahrern in Manhattan hat man nichts dergleichen gehört.\n\n5) Dass der Orientierungssinn kein umfassendes Talent ist, sondern nur eine von verschiedenen Fähigkeiten, um sich zurechtzufinden, verdeutlichen die Unterschiede: Frauen zeigen in Studien einen schlechteren Orientierungssinn als Männer; sie schneiden weniger gut ab, wenn sie die Richtung einschätzen sollen, in der eine Landmarke, etwa eine Kirche, von ihnen aus liegt. Dafür können sie sich besser als Männer merken, wo genau in der Nähe der Kirche noch andere Orte zu finden sind, beispielsweise ein Bäcker. Das Routenwissen ist bei beiden Geschlechtern etwa gleich ausgeprägt. Frauen sind ebenso gut in der Lage wie Männer, sich anhand einer Straßenkarte zurechtzufinden, und sie fertigen aus dem Gedächtnis vergleichbar lungene Skizzen der Umgebung an. Fragt man Personen nach dem Weg, beschreiben Frauen diesen jedoch vor allem anhand von Landmarken, während Männer ebenso Himmelsrichtungen und Entfernungsangaben heranziehen.\n\n6) Bevor es Navis gab, war man gezwungen, sich anhand von Straßenkarten zu orientieren. Diese bilden die Umgebung allozentrisch ab, stellen also räumliche Informationen unabhängig vom Standort des Benutzers dar. Er muss die nach Norden ausgerichtete Karte zunächst mit der eigenen Position und Blickrichtung vergleichen, um sie korrekt zu lesen. Das ist mental aufwändig, hat aber Vorteile: Man gewinnt dadurch eine genauere kognitive Karte. Wer sich von einem Navigationssystem leiten lässt, kann auf diese mentale Rotation verzichten. Denn die Anzeige auf dem Monitor ist bereits egozentrisch ausgerichtet. Das Gerät nimmt dem Nutzer quasi einen Teil der Arbeit ab und sagt ihm, wo er sich befindet und wo er abzubiegen hat. Das klappt meistens gut. Es kann jedoch passieren, dass der Anwender seine Umgebung nicht so genau wahrnimmt – und es infolgedessen nicht merkt, wenn er doch einmal in die Irre geführt wird.\n\n7) Vor einigen Jahren zeigte ich gemeinsam mit Kollegen, dass Menschen weniger über ihre räumliche Umwelt lernen, wenn sie ein Navi statt einer Karte benutzen. Nicht nur das Überblickswissen, also die kognitive Karte, sondern auch das Routenwissen war bei ihnen beeinträchtigt. Aber verschlechtert die Nutzung eines Navis zwangsläufig das räumliche Lernen? Vielleicht kann es ja sogar dabei helfen, die Umwelt genauer wahrzunehmen. Um herauszufinden, wie die Geräte dafür verändert werden müssen, schickten wir 84 Probanden mit drei verschiedenen technischen Helfern über einen Universitätscampus. Bei einer Gruppe zeigte der Monitor des Navigationssystems immer die Kreuzung, an der sich die Person gerade befand. Ein Abbiegepfeil wies den Weg.\n\n8) Diese Darstellung ist der von heutigen Navigationsgeräten am ähnlichsten und bildet das Routenwissen ab. Eine zweite Teilnehmergruppe sah auf dem Display eine Straßenkarte, die nach Norden ausgerichtet war und nicht mitrotierte, wenn sich die Person drehte – das entspricht einer allozentrischen Darstellung. Ein blauer Punkt zeigte die Position des Probanden an. Und bei einer dritten Gruppe erschien die eigene Position stets in der Mitte des Bildschirms (Kompassbedingung). Um den Punkt herum waren Ziele und Landmarken eingezeichnet. Diese Ansicht vermittelt das egozentrische Überblickswissen.\n\n9) Im Anschluss baten wir die Probanden für einige Tests ins Labor. So konnten wir feststellen, was sie nebenher gelernt hatten. Das Ergebnis: Die Versuchspersonen hatten je nach Navi-Einstellung ganz unterschiedlich erfolgreich nebenbei etwas über die Umgebung gelernt. Im Schnitt fertigten Teilnehmer der Kompassbedingung akkuratere Kartenskizzen als jene, die auf dem Bildschirm ganz klassisch Kreuzungen mit Abbiegepfeil vor sich gesehen hatten. Dafür verliefen sich diese Probanden am seltensten. Im Routenwissen unterschieden sich die Gruppen nicht. Dennoch zeigt die Studie, dass die Darstellung auf dem Bildschirm eines Navis tatsächlich das Überblickswissen und die Orientierung fördern kann.\n\n10) Welche Ansicht auf dem Monitor nun die beste ist, kann man noch nicht sagen. Die klassische Routenanzeige ist gut geeignet, um ohne Umwege zum Ziel zu kommen. Allerdings lernt man bei dieser Darstellung am wenigsten über die räumliche Umgebung. Momentan suchen mein Team und ich nach Displaydarstellungen, die unsere Orientierung fördern. Dafür bitten wir Probanden, einen Stadtplan für einen Freund zu zeichnen, der sich in ihrer Heimat nicht auskennt. Aus den Kartenskizzen leiten wir allgemeine Eigenschaften der mentalen Karten ab, um die Anzeige von Navigationsgeräten zu verbessern. Bisher scheint es am vielversprechendsten, wenn die Ansicht auf dem Bildschirm unserer kognitiven Landkarte stark ähnelt. Dagegen hat sich der Trend, die Karte eines Navigationsgeräts immer mehr an reale Satellitenbilder anzunähern, als wenig sinnvoll erwiesen.\n\n11) Aktuelle Darstellungen auf dem Bildschirm eines Navis sind im Vergleich zur mentalen Karte weniger schematisch. Sie enthalten oft unnötige Angaben, während relevante Überblickinformationen fehlen. Unsere Probanden zeichnen in ihre Kartenskizzen beispielsweise oft Landmarken ein, an denen eine Person gar nicht direkt vorbeiläuft, die aber für das globale Verständnis wichtig sind. Ob Menschen durch ähnliche Anzeigen auf dem Navigationsgerät mehr über die räumliche Umgebung lernen, wird die noch laufende Studie zeigen.",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "Ältere Menschen verlassen sich beim Autofahren nach wie vor ungern auf Navigationsgeräte.",
          "answer": "F"
        },
        {
          "n": 14,
          "text": "Wissenschaftler haben herausgefunden, dass Menschen ihren Orientierungssinn oft richtig einschätzen.",
          "answer": "R"
        },
        {
          "n": 15,
          "text": "Der Begriff „kognitive Karte“ ist gleichbedeutend mit „Routenwissen“.",
          "answer": "F"
        },
        {
          "n": 18,
          "text": "Man gewinnt beim Kartenlesen einen präziseren Überblick über die Umgebung, weil man die Ausrichtung der Karte verstehen muss.",
          "answer": "R"
        },
        {
          "n": 19,
          "text": "Ein Forscherteam konnte zeigen, dass sich durch die Nutzung von Navis zwar das Routenwissen verschlechtert, nicht aber das Überblickswissen.",
          "answer": "F"
        },
        {
          "n": 20,
          "text": "Wissenschaftler haben untersucht, wie sich der Anzeigemodus auf dem Navi auf die Wahrnehmung der Umgebung auswirkt.",
          "answer": "R"
        },
        {
          "n": 21,
          "text": "Die Teilnehmer aus der dritten Gruppe fertigten gelungenere Kartenskizzen an als die Teilnehmer aus der ersten Gruppe.",
          "answer": "R"
        },
        {
          "n": 22,
          "text": "Der Autor und sein Team möchten durch ihre Arbeit die räumliche Informationsverarbeitung der Navi-Nutzer optimieren.",
          "answer": "R"
        },
        {
          "n": 23,
          "text": "Satellitenbilder stellen optimale Orientierungsgröße bei der Konzeption von Navigationsdisplays dar.",
          "answer": "F"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Forscher finden den Tacho im Gehirn."
          },
          {
            "id": "b",
            "text": "Schaden Navis unserem Orientierungssinn?"
          },
          {
            "id": "c",
            "text": "Wie entwickelt sich der Orientierungssinn im Laufe des Lebens?"
          }
        ],
        "answer": "b"
      }
    }
  },
  {
    "id": "lv-teil3-07",
    "title": "Schlangenhaargurken (Aus Nigerien)",
    "titleRu": "Змеиные огурцы из Нигерии",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Die Luftfeuchtigkeit im Gewächshaus ist hoch und es schlägt einem ein eigentümliches Aroma entgegen. Der intensive Duft entströmt den Blüten, Früchten und Blättern von Trichosanthes cucumerina – der Schlangenhaargurke. In ihrer Heimat im Südwesten Nigerias nennt man sie Schlangentomate, weil die reifen Früchte sich rot färben und ähnlich schmecken sollen wie Tomaten. Die Früchte, die in Gewächshäusern in Deutschland angebaut werden, sind allerdings eher blass. Doch das kann auch daran liegen, dass die Anzahl der Sonnenstunden in Deutschland nicht so hoch ist wie in Afrika. Fernab der afrikanischen Sonne wachsen rund hundert Pflanzen im Gewächshaus des Fachbereichs Gartenbauwissenschaft im Institut für Nutzpflanzenwissenschaften und Ressourcenschutz (INRES) der Universität Bonn. Hierher gebracht und aufgezogen hat sie der nigerianische Gartenbauwissenschaftler Odunayo Adebooye. Er will mehr über die bislang kaum erforschte und in seiner Heimat als eine Art „Tomate für arme Leute“ gering geschätzte Pflanze herausfinden.\n\n2) Denn Trichosanthes cucumerina hat es in sich. Ihr Gehalt an Vitamin C, Vitamin A, Rohproteinen, essentiellen Aminosäuren und Kalzium ist dem der bislang bevorzugten und weit verbreiteten Tomate und manch anderen Gemüsesorten weit überlegen. Zugleich stellt sie weniger Ansprüche an den Boden und wäre daher ideal für den humusarmen Grund, dem die Farmer in Südwestnigeria sonst nur mit Mühe Gemüse abtrotzen. Als Grundnahrungsmittel und Vitaminlieferant könnte sie Mangelernährung vorbeugen und etwa dafür sorgen, dass die vor allem bei Kindern häufigen Augenkrankheiten in der Region weniger würden.\n\n3) Zunächst aber müsste mehr über die Schlangentomate bekannt sein und ihre Verwendung populärer gemacht werden. Wenn es einen idealen Botschafter hierfür gibt, dann ist es Adebooye. Die Pflanzen, die hier in Bonn ein halbes Gewächshaus füllen und bis unter die Decke ranken, sind seine Babys. Der Vaterstolz ist nicht zu übersehen, wenn Adebooye mit leuchtenden Augen die Pflanzen präsentiert. „Riechen Sie das Aroma? Sehen Sie sich diese Frucht an. Hier wird sie nur so groß wie eine Gurke, doch in Nigeria kann sie bis zu einem Meter lang werden!“ Wenn der schlaksige Afrikaner mit raschem Schritt in Turnschuhen durch das Institut und die Gewächshäuser federt und Kollegen trifft, merkt man, dass seine Begeisterung ansteckend ist. Jeder an der Bonner Universität kennt Adebooye und seine Pflanzen. Aber auch außerhalb der Uni wächst die Fangemeinde.\n\n4) Dabei war es anfangs nicht einfach. Mochte Bonn, anders als Adebooyes Heitinstitut, die nötigen technischen Voraussetzungen für die Erforschung der optimalen Kultur- und Anbaubedingungen der Wunderpflanze bieten – der Schlangentomate fehlte ihr natürliches Umfeld. Die aus Nigeria mitgebrachten Samen wollten nicht keimen. Selbst im Gewächshaus war der Boden zu kalt. Also bauten die deutschen Kollegen eine spezielle Apparatur, eine Art Fußbodenheizung, die die Anzuchterde auf 25 bis 30 Grad Celsius erwärmt. Im wohlig temperierten Erdreich keimten die Pflanzen sogar schneller als daheim und wuchsen mit Hilfe künstlicher, intensiverer Lichteinstrahlung weiter.\n\n5) Doch das nächste Problem wartete bereits. Die in Deutschland heimischen Insekten konnten die Blüten nicht bestäuben, während dies in Nigeria bestimmte Schmetterlingsarten erledigen. Adebooye musste die Blüten mechanisch befruchten und die Pollen mit einem Pinsel übertragen – ein langwieriges und nicht immer von Erfolg gekröntes Verfahren. Wahrscheinlich können nur Agrarwissenschaftler wirklich das Glücksgefühl nachvollziehen, das sich einstellte, als die Mühen endlich zum Ziel führten und die ersten Pflanzen Früchte trugen.\n\n6) Vieles, was für den Anbau und die Popularisierung der Pflanze wichtig ist, hat Adebooye in Bonn herausgefunden und mit wissenschaftlich fundierten Daten unterlegt. Er weiß, welche Mineralstoffe der optimale Boden enthalten muss, er kennt die Konzentration der verschiedenen Nährstoffe, die Früchte ernährungsphysiologisch so attraktiv machen. Er weiß, wie viel Sonnenlicht die Pflanze für optimales Wachstum braucht und dass sie gegen Schädlinge und Pilze unempfindlich ist. Die Schlangentomate verträgt auch starke UV-Belastungen, wie Adebooye sie mit künstlicher Bestrahlung an einigen Pflanzen simuliert hat.\n\n7) Europäische Obst- und Gemüsearten reagieren unter solchen Bedingungen empfindlicher und bekommen gewissermaßen einen Sonnenbrand. Welche Schutzmechanismen dafür sorgen, dass der Schlangentomate so etwas nicht passiert, interessiert nicht nur Adebooye, sondern auch seinen wissenschaftlichen Gastgeber und Leiter des Fachbereichs, Georg Noga. Wie Pflanzen auf Stress reagieren und wie sie trotzdem hohe Erträge liefern, ist einer seiner Forschungsschwerpunkte. Die Erforschung der Schlangentomate könnte ihm Erkenntnisse liefern, die sich bei der Züchtung neuer, sonnenbrandunempfindlicherer Nutzpflanzen einsetzen ließen.\n\n8) „Oft höre ich, dass Wissenschaftler aus Entwicklungsländern nur hierher kommen, um bei uns etwas zu lernen. Die klassische Entwicklungshilfeeinbahnstraße sozusagen. Doch bei diesem Projekt findet es statt, das viel beschworene Geben und Nehmen. Die Zusammenarbeit führt zu einem Wissensgewinn auch auf unserer Seite“, erläutert Noga. Er leitet den Lehr- und Forschungsbereich Gartenbauwissenschaft im INRES schon seit rund zehn Jahren und ist begeistert von dem gegenseitigen Wissens- und Erfahrungsaustausch, der hier möglich ist.\n\n9) Mit grauen Haaren, Anzug und Schlips entspricht er dem seriösen Bild, das man sich wohl nicht nur in Nigeria von einem deutschen Professor macht. Adebooye spricht ihn nur mit „Prof“ an, beinahe so, als wäre er selbst noch ein Student und als erfordere dies der Respektabstand, den ein 40-jähriger Wissenschaftler aus einem Entwicklungsland zu einem deutschen Professor zu halten habe. Doch wenn Adebooye „Prof“ sagt, hört es sich nicht nur nach Respekt, sondern zugleich nach Vertrautheit an. Sein Gastgeber und er sind ein Team. Welchen Respekt er tatsächlich vor der Erfahrung und dem Know-how des deutschen Kollegen hat, betont Adebooye mit Nachdruck.\n\n10) Dankbar sei er für das, was er hier lernen, und für die ungleich besseren Bedingungen, unter denen er forschen könne. Die Begeisterung ist gegenseitig. „Am liebsten“, sagt Noga, „würde ich ihn hierbehalten. Er ist ein hervorragender Wissenschaftler.“ In wenigen Wochen endet die Kooperation leider vorzeitig. Adebooyes Heimatuniversität hat ihn wegen Personalmangels im Lehrbetrieb zurückgerufen. Die geplanten gemeinsamen Versuche zur UV-Resistenz der Pflanze muss Noga nun allein mit seiner Kollegin Christa Lankes durchführen, die schon die bisherigen Experimente tatkräftig begleitete. Adebooye wird dagegen dort weitermachen, wo er in Nigeria aufgehört hat, nachdem er die Pflanze in einem kleinen Dorf entdeckt und ihr Potenzial zu erforschen begonnen hatte.\n\n11) Damals hatte er eine wissenschaftliche Konferenz veranstaltet und die Werbetrommel gerührt. Jeder der Teilnehmer bekam ein Päckchen mit Samen, um die Schlangentomate in seiner Region anzubauen. Mit den Ergebnissen aus Bonn plant Adebooye nun die nächste Welle zur Verbreitung der Pflanze. Doch noch ist es bis zum Abschied einige Zeit hin. Gemeinsam sitzen Adebooye, Noga und Christa Lankes in Nogas Büro und feiern einen ganz besonderen Augenblick: Die erste Schlangentomate aus Bonner Zucht kommt auf den Tisch. Adebooye schneidet sie mit einer Rasierklinge der Länge nach auf und serviert die tiefroten fleischigen Kerne auf dem herbeigeholten Kaffeegeschirr. Sie schmecken süßlich exotisch und erinnern an eine Kakifrucht. „Nicht schlecht. Aber der Geschmack ist sicher noch ausbaufähig“, meint Noga.\n\n12) Ob die Schlangentomate auch etwas für den deutschen Küchentisch wäre, müssten die Konsumenten entscheiden. Nogas Institut arbeitet mit einem Partner zusammen, der sich um die Vermarktung neuer und optimierter Nutzpflanzen kümmert. Vielleicht liegt Trichosanthes cucumerina L. also irgendwann einmal im Regal des Supermarkts um die Ecke. Möglicherweise dann an Stelle der hierzulande weit überschätzten gemeinen Strauchtomate. Odunayo Adebooye wäre sicher sehr stolz auf sein Baby.",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 14,
          "text": "Die Schlangenhaargurke ist reich an Nährstoffen.",
          "answer": "R"
        },
        {
          "n": 15,
          "text": "Landwirte in Afrika bauen die Schlangenhaargurke häufig an.",
          "answer": "X"
        },
        {
          "n": 16,
          "text": "Die Frucht der Schlangenhaargurke gedeiht in Deutschland nicht so gut wie in Afrika.",
          "answer": "R"
        },
        {
          "n": 17,
          "text": "Adebooye hat ein Verfahren entwickelt, bei dem die Befruchtung der Blüten auch in Deutschland immer gelingt.",
          "answer": "F"
        },
        {
          "n": 18,
          "text": "Adebooye hat den Einfluss von schädlichen Insekten auf die Pflanze noch nicht untersucht.",
          "answer": "F"
        },
        {
          "n": 20,
          "text": "Adebooye studiert bei Professor Noga.",
          "answer": "F"
        },
        {
          "n": 21,
          "text": "Adebooye kann nicht mehr alle begonnenen Versuche in Deutschland zu Ende führen.",
          "answer": "R"
        },
        {
          "n": 22,
          "text": "Die Bonner Schlangenhaargurken sind geschmacklich bereits optimal.",
          "answer": "F"
        },
        {
          "n": 23,
          "text": "Adebooye unterstützt Nogas Institut dabei, die Schlangenhaargurke in deutschen Supermärkten zu verkaufen.",
          "answer": "F"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Austauschprogramme deutscher Universitäten."
          },
          {
            "id": "b",
            "text": "Die Wunderpflanze aus Deutschland"
          },
          {
            "id": "c",
            "text": "Kooperation auf Augenhöhe."
          }
        ],
        "answer": "c"
      }
    }
  },
  {
    "id": "lv-teil3-08",
    "title": "Tulpen",
    "titleRu": "Тюльпаны / тюльпаномания",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Die Königin der Tulpen trug ihr Haupt hoch, so kamen die leuchtenden Farben noch besser zur Geltung: blau am Blütenboden, wo der schlanke Stiel ansetzte, nach oben übergehend in ein reines Weiß, aus dem blutrote Flammen zur Spitze hin züngelten. „Semper Augustus“, „Allzeit erhaben“ tauften die Züchter ihr Wunderwerk. Das Privileg, ein echtes Exemplar betrachten zu dürfen, war nur wenigen Zeitgenossen vergönnt.\n\n2) Von „Semper Augustus“, der seltensten und teuersten Tulpensorte, zirkulierten in ganz Holland zeitweilig nur rund ein Dutzend Tulpenzwiebeln, und die waren unerschwinglich: 10.000 Gulden verlangten Händler zu Beginn des Jahres 1637 für ein Exemplar, eine Summe, mit der sich mühelos ein großes Stadthaus an einer der vornehmsten Grachten Amsterdams erwerben ließ.\n\n3) Es war der Höhepunkt des „Großen Tulpenwahns“, jener Manie, die als frühe und exemplarische Spekulationsblase in die Wirtschaftsgeschichte eingehen sollte. Im Laufe einiger Monate hatten sich die Preise, zu denen die Tulpen in den Wirtshäusern gehandelt wurden, vervielfacht. „Edelleute, Kaufleute, Handwerker, Schiffer, Torfträger, Schornsteinfeger, Knechte, Mägde, Trödelweiber, alle waren von gleicher Sucht befallen“, berichten die Annalen.\n\n4) Nicht Aktien oder Staatsanleihen, nicht Rinderhälften oder Eisenerz, nein: Blumen hatten die Begierde der Investoren in der damals dynamischsten Volkswirtschaft Europas geweckt. Ein hochsensibles und pflegeintensives Spekulationsobjekt: Es dauert fast so lange wie eine menschliche Schwangerschaft, bis aus einer im Herbst eingepflanzten unscheinbaren Zwiebel im Frühjahr eine blühende Tulpe erwächst. Und das Ergebnis war nur nicht immer vorhersehbar. Besonders begehrt waren mehrfarbige Tulpenblüten mit rotem bis dunkelviolettem Muster auf weißem oder gelbem Grund. Diese sehr seltenen Farbkombinationen ließen sich nur schwer nachzüchten. Meist brachten die Mutterzwiebeln nur einfarbige Brutzwiebeln hervor. Es konnte aber auch passieren, dass eine einfarbige Pflanze ihre Besitzer im Frühjahr mit geflammten, zweifarbigen Blütenblättern überraschte. Man verstand damals nicht, wie aus einfarbigen Tulpenzwiebeln plötzlich mehrfarbige Blüten entstehen konnten. Erst zu Beginn des 20. Jahrhunderts entdeckte man, dass keine Erbanomalien, sondern das von Blattläusen übertragene Tulpenmosaikvirus dafür verantwortlich war. Vielleicht war es gerade diese Unberechenbarkeit, die die Sammelleidenschaft der Holländer besonders anspornte.\n\n5) Ursprünglich eine Wildpflanze in den Hochtälern Zentralasiens, gelangte die Gartentulpe um die Mitte des 16. Jahrhunderts aus der Türkei nach Mittel- und Westeuropa. Die ersten wissenschaftlichen Arbeiten über Tulpen stammen vom Botaniker Carolus Clusius, dessen rege Tauschtätigkeit dazu beitrug, die Tulpen in Europa zu verbreiten. Clusius wurde 1593 an die Universität Leiden berufen. In der Folge entwickelte sich Holland zu einem Zentrum der Tulpenzucht.\n\n6) Es entstand eine Vielzahl von Sorten, und bald avancierte die Tulpe zur Modeblume der Reichen und Schönen. Sie verlieh den Gärten ihrer Besitzer eine Aura von Extravaganz und östlicher Exotik. Ein Statussymbol ganz nach dem Geschmack der Holländer, erlaubte sie doch aufstrebenden Bürgern und Kaufleuten, auf botanisch-bescheidene Art den eigenen Reichtum zur Schau zu stellen. Ein kleiner Kreis von findigen Züchtern befriedigte die anspruchsvolle Nachfrage mit immer neuen und prächtigeren Kreationen. Wer sich keine wirklichen Tulpen leisten konnte, ließ sie sich in Öl malen. Auch der große Maler Rembrandt verdiente einen Teil seines Vermögens mit dem Malen von Tulpengemälden.\n\n7) Bald lockten die Gewinnaussichten Quereinsteiger und Abenteurer ins Geschäft. Die Tulpe wurde zum Synonym für leicht verdientes Geld. Die Tulpen-Profis lebten in Saus und Braus, für die Organisatoren der Auktionen fielen reichlich Provisionen ab. Solchen Verheißungen erlagen immer mehr Menschen. Sie vernachlässigten ihre gelernten Berufe und verdingten sich fortan in den Gärtnereien als Tulpenhändler oder legten ihren Besitz in Tulpen an.\n\n8) Der zunächst ungebrochene Boom schien ihnen Recht zu geben und ließ letzte Zauderer als Ewiggestrige erscheinen. 1633 wurde in der Stadt Hoorn bereits ein Haus für drei Tulpenzwiebeln verkauft, in den drei Jahren darauf vervielfachten sich die Preise. Die kostbaren Pflanzen wurden sogar selbst zur Währung. Die Anleger verkauften ihr Hab und Gut und verpfändeten ihre Häuser, in dem sicheren Glauben, dass es in dem Markt nur eine Richtung geben werde: nach oben.\n\n9) Dabei fehlte es schon während des Aufschwungs nicht an Warnzeichen. In den Archiven sind mehrere Fälle von Anlegerbetrug belegt: Manche Händler drehten ihren Kunden als angeblich kostenbare Raritäten Tulpenzwiebeln an, die sich beim Aufblühen als Allerweltsgewächse entpuppten. Andere versuchten sich an Imitaten teurer Sorten oder versprachen extravagante Produkte wie schwarze Tulpen – dabei war es schon biologisch unmöglich, rein schwarze Blütenblätter zu züchten.\n\n10) Von 1635 an dealten die Spekulanten mit Tulpen-Derivaten, es gab Anteilscheine auf Tulpenzwiebeln und handelbare Bezugsrechte. Es wurden ganzjährig Terminkontrakte abgeschlossen und Zwiebeln gehandelt, die noch in der Erde steckten. Schuldscheine und Schilder in den Beeten wiesen die künftigen Besitzer und das Datum des Bezugs aus.\n\n11) Floristen verkauften Tulpen, die sie nicht liefern konnten, an Käufer, die nie die Absicht hatten, diese Zwiebeln einzupflanzen. Manche Tulpen wechselten zehnmal pro Tag den Besitzer, ohne dass auch nur einer von ihnen die Zwiebel, geschweige denn die Blüte, jemals zu Gesicht bekommen hätte. „Windhandel“ nannten die Chronisten diese Phase des Booms, doch die Flaute blieb so lange aus, wie immer neues Kapital in den Spekulationskreislauf floss.\n\n12) Die Katastrophe nahm am ersten Dienstag des Monats Februar im Jahr 1637 ihren Lauf: Bei einer Auktion in Haarlem konnte der Auktionator die geforderten Preise nicht erzielen und musste Abschläge zugestehen. Diejenigen Investoren, die erst spät eingestiegen waren, fuhren nun plötzlich Verluste ein. Die Neuigkeit machte die Runde durch alle Schenken der Stadt und bald darauf durchs ganze Land. Immer mehr Besitzer von Tulpenzwiebeln wollten schnell verkaufen, die Preise fielen ins Bodenlose. Der durchschnittliche Tulpenanleger verzeichnete binnen Wochen ein Minus von 95 Prozent, die meisten Derivate waren plötzlich völlig wertlos geworden. Viele Anleger waren mit einem Schlag ruiniert. Auch Rembrandt zählte zu den vielen Menschen, die ihr ganzes Vermögen in dieser frühesten Finanzkrise der Geschichte verloren.\n\n13) Wie in vielen folgenden Finanzkrisen griff die Obrigkeit ein, um das vollständige Chaos zu vermeiden. Die Städte bildeten Schlichtungskommissionen, die festlegten, dass alle offenen Verpflichtungen durch Zahlung von 3,5 Prozent des ursprünglichen Kaufpreises abgegolten werden konnten. Diese Regelung ging zu Lasten der Züchter und sollte dazu dienen, ein Übergreifen der Krise auf andere Wirtschaftssektoren zu vermeiden.\n\n14) In diesem Ablauf war der Tulpenwahn typisch für viele krisenhafte Finanzzustände: Auf die Phase der Insider, der Kenner und Liebhaber folgte der systematische Ausbau des gewinnträchtigen Sektors, dann das massenhafte Auftreten von Spekulanten mit undurchsichtigen Finanzprodukten und schließlich die Intervention der Ordnungshüter nach dem Crash.\n\n15) Besonders in Zeiten der Rezession wird die Blase von 1637 immer wieder zum Vergleich herangezogen. Ein zeitgenössisches Bild über den Tulpenwahn war erläutert mit dem Satz: „Darstellung des seltsamen Jahres 1637, als der eine und der andere Narr den Plan ausheckte, ohne Fähigkeit reich und ohne Verstand weise werden“.",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "Viele Menschen konnten im 17. Jahrhundert die „Semper Augustus“-Tulpe in der Natur bewundern.",
          "answer": "F"
        },
        {
          "n": 14,
          "text": "Die teuerste Tulpensorte war damals so viel wert wie ein Gebäude in einer guten Gegend.",
          "answer": "R"
        },
        {
          "n": 15,
          "text": "Der Handel mit Tulpen zog Spekulanten aus allen Schichten an.",
          "answer": "R"
        },
        {
          "n": 16,
          "text": "Die Holländer setzten bei der Züchtung Blattläuse ein, um besondere Farbmuster zu erzielen.",
          "answer": "F"
        },
        {
          "n": 17,
          "text": "Der Wissenschaftler Clusius legte den Grundstein für die Tulpenzucht in den Niederlanden.",
          "answer": "R"
        },
        {
          "n": 18,
          "text": "Wertvolle Tulpen wurden für die Bürgerschicht zum Zeichen von Wohlstand.",
          "answer": "R"
        },
        {
          "n": 21,
          "text": "Auf dem Höhepunkt des Tulpenwahns wurden Tulpen zum Objekt fragwürdiger Geschäfte.",
          "answer": "R"
        },
        {
          "n": 22,
          "text": "Die Investition in Tulpen trieb viele Käufer in den Bankrott.",
          "answer": "R"
        },
        {
          "n": 23,
          "text": "Die Hysterie um die Tulpe weist in mancher Hinsicht Parallelen zu modernen Finanzkrisen auf.",
          "answer": "R"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Geschichte der weltweiten Spekulationsgeschäfte."
          },
          {
            "id": "b",
            "text": "Die Hochblüte der Tulpe im 17. Jahrhundert."
          },
          {
            "id": "c",
            "text": "Das große Geschäft mit der Tulpe gestern und heute."
          }
        ],
        "answer": "b"
      }
    }
  },
  {
    "id": "lv-teil3-09",
    "title": "Wie lernen die Kinder eine Sprache?",
    "titleRu": "Как дети учат язык",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Eigentlich ist es ein Wunder! Da kommt ein kleiner Mensch auf die Welt und kann nicht viel mehr als schreien und kaum sind drei, vier Jahre vergangen, macht der kleine Mensch den Mund auf und sagt: „Ich will jetzt Pfannkuchen mit Kirschen darauf essen.“ Er stellt schlaue Fragen: „Ist morgen der Tag nach dem Schlafen?“ und gibt kluge Antworten: „Wenn man vier ist, kann man nicht drei sein.“\n\n2) Was aber passiert in diesen Jahren zwischen erstem Schrei und erster kleiner Nacherzählung? „In dieser Zeit“, sagt der Freiburger Sprachwissenschaftler Professor Jürgen Dittmann, „bewältigt das Kind die komplexeste all seiner Entwicklungsaufgaben.“ Tatsächlich gibt es in der Tierwelt kein Kommunikationssystem, das auch nur annähernd so anspruchsvoll ist wie die menschliche Sprache. Tiere kennen keine ausgefeilte Grammatik. Und sie haben auch anatomisch gar nicht die Möglichkeit, so viele unterschiedliche Laute zu produzieren wie wir Menschen.\n\n3) Babys beginnen schon sehr früh zu testen, was sie mit ihren „Resonanzräumen“ so alles anfangen können: Sie gurren und schmatzen, sie sagen „gagaga“ und „papapap“. Und variieren immer mal die Tonhöhe. Bis zum sechsten Monat sind sie dabei international, also offen für Laute aus allen Sprachen dieser Welt, egal ob es kehliges Arabisch ist oder afrikanische Klicklaute. Erst danach entscheiden sich Babys für das Lautsystem der Sprache, die um sie herum gesprochen wird.\n\n4) Doch wie geht es dann weiter? Wie kommt ein Kind von „gagaga“ und „papapap“ zu „Ich will Pfannkuchen mit Kirschen darauf“? Weitgehend einig sind sich die Experten darüber, dass die ersten Wörter, die ein Kind spricht, vor allem auf Nachahmung beruhen. Die meisten Kinder haben nämlich Menschen in ihrer Nähe, die großzügig mit Worten um sich werfen. Sie sagen Sachen wie: „Du bist aber süß“ – „Guck mal, da ist ein Auto“ – oder: „Uhu, der Apfel ist sauer!“ Und weil die Großen dabei oft ziemlich wichtig gucken, probieren die Kinder dann auch das eine oder andere Wort. Sie nehmen es in den Mund, drehen es mit der Zunge ein bisschen hin und her – und werfen es schließlich zurück. „Apfa“, sagte Leo, als er 13 Monate alt war. Und „daua“. Leos Mutter fing die Wörter wieder auf: „Apfel, mein Süßer, das ist ein Apfel, der ist ganz sauer.“ So ging es hin und her.\n\n5) „Kleine Kinder lernen solche Lautverbindungen bereits, wenn sie sie wenige Male gehört haben“, sagt Jürgen Dittmann. „Dabei vergleichen sie Formen, die sie schon kennen, mit neuen Lautverbindungen und entscheiden dann, ob sie zur Muttersprache gehören oder nicht. Auf diese Weise legen sie sich im Kopf eine Art Wörter-Werkzeugkiste zu, mit der sie im Alltag spielen.“\n\n6) Der nächste Schritt ist anspruchsvoller. Das Kind muss lernen, dass die Wörter in seinem Werkzeugkasten Bedeutungen haben. Dass sie für etwas stehen, also Symbole sind. Und dass man mit Wörtern auch Sachen benennen kann, die gerade nicht da sind – „Objektpermanenz“ sagen die Experten dazu. „Keese?“ fragte Leo seine Mama dann auch mit eineinhalb und meinte damit: „Hast du nirgendwo einen von diesen runden Keksen, die so lecker sind?“ Bald wusste Leo auch, dass die laute Schnurrmaschine „Staubsauger“ heißt. Und dass Sachen, die stinken, Räder haben und krachen, „Autos“ sind – jedenfalls meistens.\n\n7) Denn am Anfang der Benennphase wird schon mal jedes Fahrzeug „Auto“ genannt, auch wenn es sich um einen Traktor handelt. Oder sie nennen jeden Mann „Papa“, der groß ist und eine tiefe Stimme hat. Doch je öfter sie das Wort hören und benützen, umso genauer werden die Listen von Merkmalen, die das Kind dafür im Kopf hat. Leo zum Beispiel wusste ziemlich bald, dass Onkel Kurt zwar groß ist und eine tiefe Stimme hat, dass er aber trotzdem nicht „Papa“ heißt, denn Papa wohnt bei Leo zu Hause und Onkel Kurt nicht.\n\n8) So weit, so logisch. Doch damit ein Kind richtig sprechen lernt, muss es noch mehr können als Dinge benennen und Wörter sortieren. Es muss Sätze bauen. Und genau hier wird es kompliziert. Denn Sätze sind merkwürdig abstrakte Gebilde. Sie haben Strukturen, die das Kind so sonst nirgendwo in seiner Welt wiederfindet, die immer neue Wortkombinationen hervorbringen können. Und die viele Fallstricke haben. Nehmen wir nur Leos Einwand: „Dann haben die Leute hier die Eisse bestimmt alle aufgegessen.“ Woher weiß Leo, dass bei einem Satz, der mit „dann“ beginnt, erst das Hilfsverb „haben“ kommt und dann das Subjekt „Leute“, während bei dem gleichen Satz ohne „dann“ erst das Subjekt kommt und dann das Hilfsverb: „Die Leute haben die Eisse bestimmt alle aufgegessen.“ Dass die Deklination von „Eis“ nicht regelkonform ist, wird Leo auch noch lernen.\n\n9) „In der Spracherwerbsforschung gibt es dazu zwei konträre Theorien“, sagt Jürgen Dittmann. „Es gibt die Annahme, dass Kindern ein sprachliches Universalprogramm in die Wiege gelegt wird. Der Linguist Steven Pinker hat es mal so formuliert: Kinder sind genetisch auf den Grammatikerwerb genauso vorbereitet wie die kleine Spinne auf den Netzbau... Auf der anderen Seite gibt es aber auch die Theorie, dass die Grammatik von außen in das Kind kommt – also durch die Menschen, die mit dem Kind sprechen. Dieser Ansatz würde in Leos Fall davon ausgehen, dass er einen ähnlichen Satz mit ‚dann‘ und Hilfsverb schon öfter gehört hat und sich dabei unbewusst ein Muster gemerkt hat.“\n\n10) Beide Theorien haben Schwächen: Gegen die Instinkt-Theorie spricht, dass bisher noch niemand herausgefunden hat, auf welchem Gen die angenommene Universalgrammatik sitzt. Zwar kennt man seit einigen Jahren ein Gen, dessen Missbildung bei den Betroffenen massive Grammatikprobleme auslöst. Wie jedoch grammatische Regeln vererbt werden können, weiß bisher keiner. Bei der Umwelt-Theorie fragt man sich hingegen: Wie kommt es, dass Kinder ordentliche Sätze mit Nebensatzanschluss oder gar Passivkonstruktionen hinkriegen – obwohl die Menschen um sie herum Endungen verschlucken und zu faul für vollständige Hauptsätze sind?\n\n11) „Um ehrlich zu sein: Wir wissen noch nicht genau, wie die Kinder das mit der Grammatik machen“, sagt Jürgen Dittmann. „Wahrscheinlich liegt die Wahrheit irgendwo in der Mitte.“ Vermutlich kam Leo also mit einer sprachlichen Grundausstattung auf die Welt: der kreativen Lust, die Welt zu begreifen und zu benennen. Mit dem Drang, Kontakt aufzunehmen und sich mitzuteilen. Und mit einem Geflecht von Neuronen im Kopf, die gerade in den ersten Jahren ganz gierig darauf sind, sprachliche Neuigkeiten zu verarbeiten und schon bei Leos Geburt enorme Speicherkapazitäten für all die vielen Laute, Wörter und Sätze seiner Umgebung hatten. Ja, und dann hatte Leo natürlich eine Mama, einen Papa, Omas, Opas, Ziehbrunnen und Kindergartenfreunde, mit denen er geübt hat. Immer und immer wieder. Er hat viele Fehler gemacht, er wurde korrigiert und hat es neu versucht. Er hat sich Ähnlichkeiten gemerkt und Unterschiede. Und irgendwann war er dann eben da, dieser Satz mit Hilfsverb, Partizip, Subjekt, Objekt, und alles in bester Ordnung. Leo, dafür hast du jetzt eigentlich gleich zwei „Eisse“ verdient!",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "Menschliche Sprache ist ein einzigartiges Kommunikationssystem.",
          "answer": "R"
        },
        {
          "n": 14,
          "text": "Einige Tiere kommunizieren mit einer Sprache.",
          "answer": "F"
        },
        {
          "n": 15,
          "text": "Bereits bei der Geburt ist anatomisch festgelegt, welche Sprache ein Mensch sprechen kann.",
          "answer": "F"
        },
        {
          "n": 16,
          "text": "Nachahmung ist bei Schulkindern für den Spracherwerb entscheidend.",
          "answer": "X"
        },
        {
          "n": 17,
          "text": "Kleinkinder wiederholen zuerst Laute und Wörter, die sie in ihrem Umfeld hören.",
          "answer": "R"
        },
        {
          "n": 18,
          "text": "Für ähnliche Gegenstände oder Personen benutzen Kinder zunächst das gleiche Wort.",
          "answer": "R"
        },
        {
          "n": 19,
          "text": "Leo kann sich mehr Wörter merken als andere Kinder in seinem Alter.",
          "answer": "X"
        },
        {
          "n": 20,
          "text": "Steven Pinker zufolge lernen Kinder eine Sprache ausschließlich von den Eltern.",
          "answer": "F"
        },
        {
          "n": 21,
          "text": "Die Genetik konnte bereits eine Ursache für Grammatik-Probleme bei einigen Menschen finden.",
          "answer": "R"
        },
        {
          "n": 22,
          "text": "Über die genauen Mechanismen beim Spracherwerb herrscht bis heute Unklarheit.",
          "answer": "R"
        },
        {
          "n": 23,
          "text": "Die Verwandten haben Leos Grammatikfehler nie korrigiert.",
          "answer": "F"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Gene und Grammatik – wie die Genetik den Spracherwerb entschlüsselt"
          },
          {
            "id": "b",
            "text": "Raus mit der Sprache – wie Kinder Sprechen lernen"
          },
          {
            "id": "c",
            "text": "Sprachenlernen in Kindergarten und Schule"
          }
        ],
        "answer": "b"
      }
    }
  },
  {
    "id": "lv-teil3-10",
    "title": "Zweisprachige Kinder (Finnland als Vorbild)",
    "titleRu": "Двуязычные дети: Финляндия",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Sprachkompetenz gehört auch in der deutschen Bildungsdebatte zu den meistdiskutierten Themen. Kaum jemand bezweifelt die Vorteile der Zweisprachigkeit: Wie von selbst weitet sich der Horizont, die Kinder gewinnen auch intellektuell. Sie reflektieren früh über sprachliche Bedeutungen und kulturelle Unterschiede, lernen leichter weitere Sprachen und haben weniger Schwierigkeiten mit dem Umschalten von einer Tätigkeit zur anderen – mit „Multitasking“.\n\n2) Wie aber kann man Zweisprachigkeit am besten fördern und ab welchem Alter und wie sollen Kinder am besten Englisch lernen? Viele Eltern schicken ihre Kinder in teure Privatschulen oder heuern sogar ein chinesisches Kindermädchen an.\n\n3) Andererseits: Ausgerechnet denen, die von Haus aus die besten Voraussetzungen für eine funktionierende Zweisprachigkeit hätten, nämlich den Migrantenkindern, sagt man, sie sollten in erster Linie Deutsch lernen. So hat Bayern 2004 beschlossen, muttersprachlichen Unterricht zugunsten der Deutschförderung abzuschaffen. Auslaufende Verträge mit ausländischen Lehrkräften werden nicht mehr verlängert. Stattdessen setzt Bayern nun auf von Konsulaten organisierten Unterricht, was aber mit viel Zeitaufwand und Mühe für die Eltern verbunden ist – echte Wertschätzung für die Muttersprache zugewanderter Kinder sieht anders aus.\n\n4) „Es ergibt wenig Sinn, im Kindergarten dem Kind Englisch beizubringen, wenn die Sprache nicht Bestandteil des Alltags des Kindes ist“, sagt Hans Rudolf Leu vom Deutschen Jugendinstitut in München. Ohne Umschweife gelingt dies aber in einer zweisprachigen Familie, in der sich beide Elternteile konsequent jeweils in ihrer Muttersprache an das Kind wenden.\n\n5) „Meine Zweisprachigkeit ist ein endloser Schatz, aus dem man sein Leben lang schöpfen kann. Man lernt andere Sprachen schneller“, so die Deutsch-Finnin Laura Kristiina Diehl, 26, „vor allem muss man nicht lernen, im Kopf zwischen den Sprachen umzuschalten.“ Sie kann in fünf Sprachen fließend parlieren, war die beste Abiturientin ihres Jahrgangs und hat in Finnland, Deutschland und Spanien studiert. Ob Finnisch eher eine unnütze Sprache ist? Diehl antwortet mit einem Augenzwinkern: „Für die Zweisprachigkeit ist Finnisch die nützlichste Sprache der Welt. Wenn man nämlich die deutsche und die finnische Grammatik verstanden hat, dann sind Englisch, Französisch, Spanisch wunderbar leicht dagegen. Selbst Latein, das Deutschen mit dem Ablativ oft Probleme bereitet, ist kinderleicht. Dativ, Genitiv, Akkusativ, Ablativ – das ist wirklich nichts gegen Partitiv, Inessiv, Elativ, Illativ, Adessiv, Ablativ, Essiv, Translativ, Abessiv, Instruktiv und Komitativ.“\n\n6) Kinder können sogar drei Muttersprachen haben, wie die hessische Familie Minovgidis zeigt. „Meine Kinder sprechen Griechisch, Deutsch und Finnisch als Muttersprache. Nur: Von selbst läuft es nicht. Wir haben von Anfang an beide systematisch in unserer Muttersprache mit den Kindern gesprochen, später haben die Jungs einmal in der Woche nachmittags griechische und finnische Grammatik gepaukt“, so Issidoros Minovgidis. Die finnisch-griechische Familie hat einfach nicht auf den Kinderarzt gehört – der hatte geraten, beim zweiten Kind zumindest eine Fremdsprache wegzulassen. Eine kroatische Nachbarin der Familie wiederum redete immer gebrochenes Deutsch mit ihrem Sohn. Und jetzt hat der Junge einen Akzent, obwohl er hier geboren und aufgewachsen ist.\n\n7) Zweisprachigkeit ist wichtig: Die Einsicht ist verbreitet, bei der Förderung hapert es indes an den meisten Schulen und Kindergärten gewaltig. Es fehlt an gut ausgebildetem Personal, die Kindergartengruppen sind viel zu groß. Außerdem erhalten ausländische Eltern von Kinderärzten, Lehrern und Erzieherinnen allzu häufig den Rat, mit ihrem Kind Deutsch statt ihre Muttersprache zu sprechen.\n\n8) Aus den Fehlern anderer Länder lernen. Einer der beliebten Erklärungsversuche für Finnlands Erfolg bei Pisa ist, dass das Land nicht so viele Ausländer hat. Mit 2,3 Prozent ist die Ausländerquote in der Tat eine der geringsten in Europa. Trotzdem ist Finnland ein Einwanderungsland und jeder zehnte Schüler in Helsinki inzwischen ein Migrant; die Zahl der ausländischen Schüler hat sich im ganzen Land in 15 Jahren verdreifacht. Das gerechte Bildungssystem und die Tatsache, dass Finnland nie eine Klassengesellschaft war, bieten einen stabilen Boden für eine gelungene Einwanderungspolitik.\n\n9) Als junges Einwanderungsland kann Finnland aus den Fehlern anderer Nationen lernen. „Wir setzen auf die Vorteile der multikulturellen Gesellschaft, indem wir zum Beispiel die Bedeutung der Muttersprache verstanden haben“, sagt Johanna Suurpää, Minderheitenbeauftragte im Innenministerium. Muttersprachenunterricht gibt es laut Bildungsministerium in 50 verschiedenen Sprachen in 70 verschiedenen Gemeinden. In den Schulen läuft zweieinhalb Stunden Muttersprachenunterricht pro Woche, die Kinder bekommen auch ein ausführliches Zeugnis dafür. Ziele des Unterrichts: das Interesse des Kindes an der Muttersprache wecken, sein Denken fördern, Identität und Selbstbewusstsein stärken. Die Muttersprache ist das A und O für das Erlernen der Zweitsprache.\n\n10) Zudem erhalten alle Eingewanderten, die noch nicht Finnisch können, vorbereitenden Unterricht – nach individuellen Plänen, die in Zusammenarbeit zwischen Eltern, Schule und Kind entstehen. „Vor allem russische Eltern wundern sich häufig, dass es so wenig Hausaufgaben gibt. Ich sage ihnen immer, das Kind ist den ganzen Tag in einer fremden Umgebung und sollte sich deshalb zu Hause erholen“, so Reija Klutse-Toikka, Lehrerin an der Roihuvuori Schule in Helsinki. „Ich habe jetzt ein thailändisches Mädchen in die Klasse bekommen und mich sofort nach ihrer Muttersprache erkundigt. Falls sie Schwierigkeiten mit Finnisch bekommt, weiß ich besser, ob sie eine Lernschwierigkeit hat oder ob es mit ihrer Ursprungssprache zu tun hat.“ Nirgendwo habe sie so motivierte Schüler gesehen wie in der vorbereitenden Klasse – „man kann die Motivation regelrecht riechen“.\n\n11) Findet der vorbereitende oder der Muttersprachenunterricht nicht statt, dann liegt es nie am Geld, sondern daran, dass man keinen Lehrer für diese Sprache gefunden hat. Bildungsministerium und Gemeinden finanzieren den Unterricht. In Finnland werden 7,8 % des Bruttoinlandsprodukts für Bildung aufgewandt, in Deutschland sind es 4,8 Prozent. In Deutschland gilt zwar seit dem Pisa-Schock 2001 mehr denn je das Credo: Alle Kinder müssen in der Schule von Anfang an Deutsch sprechen. Doch für einen systematischen Deutschunterricht fehlt es an Geld und pädagogischen Fachkräften. Und so schieben Lehrer oft die Verantwortung dafür, dass ihre Schüler gut genug Deutsch sprechen, weitgehend den Eltern zu – keine gute Idee, wenn Vater und Mutter damit selbst Schwierigkeiten haben.\n\n12) Dabei wissen auch deutsche Experten längst, welches Potenzial in der konsequenten Förderung zweisprachiger Kinder steckt: „Entweder Deutsch oder Muttersprache, das ist meiner Meinung nach keine Alternative. Nur beides geht und ist eine gute Chance – für uns alle“, sagt die Hamburger Erziehungswissenschaftlerin Ursula Neumann.",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "In Deutschland gibt es erhebliche Zweifel an den Vorteilen von Zweisprachigkeit.",
          "answer": "F"
        },
        {
          "n": 14,
          "text": "Fachleute denken, dass Kinder Englisch am besten an Privatschulen lernen können.",
          "answer": "F"
        },
        {
          "n": 15,
          "text": "Bayern hat seine Strategie bei der kindlichen Sprachförderung geändert.",
          "answer": "R"
        },
        {
          "n": 16,
          "text": "Im Kindergartenalter lernen Kinder eine Zweitsprache am besten zuhause.",
          "answer": "R"
        },
        {
          "n": 17,
          "text": "Frau Diehl findet finnische Grammatik schwieriger als die lateinische.",
          "answer": "R"
        },
        {
          "n": 18,
          "text": "Beim zweiten Kind der Familie Minovgidis lief der zusätzliche Sprachunterricht nicht so gut.",
          "answer": "F"
        },
        {
          "n": 19,
          "text": "Die Bedeutung der Pisa-Studie wird auch in Finnland zunehmend infrage gestellt.",
          "answer": "X"
        },
        {
          "n": 20,
          "text": "Finnland hat nun die dritthöchste Ausländerquote in Europa.",
          "answer": "F"
        },
        {
          "n": 21,
          "text": "Um gut Finnisch lernen zu können, sollten die Migrantenkinder zuerst ihre eigene Sprache verstehen.",
          "answer": "R"
        },
        {
          "n": 22,
          "text": "Fremdsprachige Kinder werden in Finnland auf die finnische Sprache vorbereitet, bevor sie den normalen Unterricht besuchen.",
          "answer": "R"
        },
        {
          "n": 23,
          "text": "In Deutschland herrscht die Meinung, dass Migrantenkinder Deutsch erst allmählich in der Schule lernen sollten.",
          "answer": "F"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Fremdsprachenunterricht in Finnland"
          },
          {
            "id": "b",
            "text": "Pisa-Studie: Deutsche und finnische Ergebnisse im Vergleich"
          },
          {
            "id": "c",
            "text": "Was Deutschland von den Finnen lernen kann"
          }
        ],
        "answer": "c"
      }
    }
  },
  {
    "id": "lv-teil3-11",
    "title": "MINT-Fächer (Nachwuchsmangel)",
    "titleRu": "Технические специальности",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Deutschlands Zukunft ließ sich letzte Woche auf der Hannover Messe besichtigen: Stromerzeugende Rasenmäher, selbstfahrende Autos und sogar Straßenlaternen, die Feinstaubwerte messen. Die Veranstaltung gilt als wichtigstes Industrietreffen weltweit, als globales Schaulaufen für Ingenieurskunst. Wer hat die innovativsten Ideen, wer die besten Maschinen? Deutsche Firmen werben dort aber nicht nur um neue Aufträge, sondern auch um Nachwuchs: Unter dem Motto „Tec2You“ schleust der Bundesverband der Deutschen Industrie jedes Jahr Tausende Schüler durch die Messehallen. Sie können experimentieren, beobachten, Fragen stellen – und sollen im besten Fall als begeisterte Technikfans wieder nach Hause fahren.\n\n2) Messebesuche wie in Hannover, Schnuppertage an Universitäten und bundesweite Imagekampagnen: Seit Jahren werben Politik und Wirtschaftsverbände um mehr Studierende in den sogenannten MINT-Fächern. Was wie eine Zahnpasta für frischen Atem klingt, ist ein Kürzel für Mathematik, Informatik, Naturwissenschaft und Technik. Ohne genügend Fachkräfte in diesen Bereichen kann die deutsche Wirtschaft im globalen Wettbewerb nicht mithalten. Doch junge Menschen für ein Leben im Labor oder auf der Baustelle zu begeistern, ist schwer.\n\n3) Etwa zehn Jahre ist es her, dass das Land der Ingenieure merkte, dass es ihm an Ingenieurnachwuchs mangelt. Die deutsche Wirtschaft rief den Notstand aus, erklärte den Fachkräftemangel in Natur- und Ingenieurwissenschaften zur größten Bedrohung für die wirtschaftliche Stärke des Landes. Und die Politik reagierte: Erstmals schrieben politische Parteien die Förderung der Berufe als erklärtes Ziel in einen Koalitionsvertrag. Seitdem ist eine Fördermaschinerie in Gang gekommen, die selbst vor den Kleinsten nicht haltmacht. Die gemeinnützige Stiftung „Haus der kleinen Forscher“ zum Beispiel tourt derzeit von Kita zu Kita, um die Sieger eines bundesweiten MINT-Wettbewerbs auszuzeichnen. In Essen lernen schon Vorschulkinder, wie Schattenspiele und Magnete funktionieren.\n\n4) Weiter geht es in den Schulen: Jahr für Jahr werden Hunderttausende deutsche Schüler zum „Tag der Technik“ geschleift. Sie besuchen Unternehmen und Forschungseinrichtungen, um Metallgitter zu löten, Molekülmodelle zu basteln oder Pflanzenzellen mit dem Mikroskop zu beobachten. Deutsche Jugendliche besuchen Schnupperkurse an Hochschulen, forschen in Schülerlaboren und lernen in Wochenend-Workshops, wie man Apps programmiert. Besonders motivierte Kandidaten können an bundesweiten Wettbewerben teilnehmen. Wie viel Geld so Jahr für Jahr in die MINT-Förderung gepumpt wird, lässt sich kaum sagen. Klar ist aber: Es ist sehr, sehr viel.\n\n5) Ob Bund, Länder, Kommunen, Stiftungen, Unternehmen – eine MINT-Initiative zu starten gehört in Deutschlands Förderlandschaft schon fast zum guten Ton. Und tatsächlich legen die Studentenzahlen bei den MINT-Fächern inzwischen zu. Im vergangenen Studienjahr haben sich knapp 340.000 Abiturientinnen und Abiturienten für ein MINT-Studium eingeschrieben, rund 40 Prozent aller Studienanfänger in Deutschland. Vor fünfzehn Jahren entschieden sich dagegen nur knapp 34 Prozent aller Erstsemester für ein solches Studium. Ein aktueller OECD-Bericht zeigt, dass Deutschland besser dasteht als viele andere Länder. Welchen Anteil die Förderung der MINT-Fächer daran hat, lässt sich allerdings nicht sicher sagen. So dürfte auch die Tatsache, dass Technik im Alltag immer präsenter wird und somit mehr Anknüpfungspunkte zu anderen Fächern bietet, eine große Rolle spielen. Viele Universitäten bieten inzwischen sogenannte Hybridstudiengänge an wie Bioingenieurwesen, Physikalische Technik oder Elektrochemie.\n\n6) Das zeigt eine aktuelle Untersuchung des Centrums für Hochschulentwicklung (CHE). Manche Hochschulen haben die interdisziplinäre Forschung sogar zu ihrem Alleinstellungsmerkmal gemacht. Die Universität zu Lübeck etwa hat bereits vor einigen Jahren alle Fakultätsgrenzen aufgehoben, damit einzelne Fachbereiche besser zusammenarbeiten können. Das scheint sich auszuzahlen: Insbesondere im Bereich Biologie zählt die Uni aktuell zu den Spitzenreitern im CHE-Hochschulranking.\n\n7) Eine Popularisierung der Technik, die MINT-Förderung – was auch immer für den jüngsten Andrang auf die Fächer verantwortlich sein mag, Grund zur Entwarnung gibt es noch nicht. „Wir sind beim Thema MINT in den vergangenen Jahren deutlich vorangekommen. Aber wir sind noch lange nicht da, wo wir sein müssten“, sagt Irene Seling, Bildungsexpertin bei der Bundesvereinigung der Deutschen Arbeitgeberverbände. Noch immer fehlen in Deutschland derzeit nach Schätzungen des Kölner Instituts der deutschen Wirtschaft rund 161.000 MINT-Fachkräfte, und die Lage wird sich sogar noch verschlimmern. Der immense Bedarf auf dem Arbeitsmarkt kann auch in Zukunft nicht gedeckt werden.\n\n8) Einer der Gründe: Man hat mit mehr Studienanfängerinnen und -anfängern nicht automatisch mehr Absolventinnen und Absolventen. Die Abbruchquote ist bei MINT-Fächern besonders hoch. Nur rund 38 Prozent der Studienanfänger schaffen einen Masterabschluss. Damit weniger Studierende ihr Studium hinschmeißen, sollten Universitäten bei der Auswahl genau hinschauen, rät die Arbeitgebervertreterin Seling, und etwa durch Tests die Eignung oder Neigung eines Schülers abfragen. Schwächeren Schülern könnte ein Vorbereitungskurs helfen. Die erste deutsche Universität, die solche Tests eingeführt hat, war die Rheinisch-Westfälische Technische Hochschule Aachen. Sie gehört laut CHE-Hochschulranking vor allem in Informatik in vielen Bewertungskriterien jeweils zur bundesweiten Spitzengruppe.\n\n9) Doch auch die steigende Zahl der Absolventen dürfte mit einem Verlust an anderer Stelle einhergehen: Der Zulauf auf Hochschulen resultiert zum Teil aus der Akademisierung derjenigen, die sonst eine Ausbildung gemacht hätten – ein Nullsummenspiel. Im vergangenen Jahrzehnt sank die Zahl der MINT-Azubis um acht Prozent. Das sei für die deutsche Wirtschaft ein ernstes Problem, sagt Seling. Was bringe ein toll ausgebildeter Maschinenbauer, wenn es keine Fachkräfte gebe, die seine Entwürfe umsetzen können?\n\n10) Ein weiteres Problem: Noch immer gibt es in MINT-Fächern deutlich weniger Frauen als Männer. Und das, obwohl sie in den vergangenen Jahren am stärksten umworben wurden. Schon vor Jahren hat das Bundesministerium für Bildung und Forschung die Initiative „Komm, mach MINT“ gestartet, speziell um Frauen anzusprechen. Eine digitale Landkarte auf der Internetseite der Initiative nennt bundesweit mehr als tausend Projekte, die ein Ziel verfolgen: Schülerinnen für Schweißarbeiten, Programmieren oder chemische Experimente zu begeistern. In Imagefilmen erzählen lächelnde Physikerinnen und Maschinenbauerinnen von ihren beruflichen Erfolgen – und dennoch ist die Zahl der Frauen, die ein technisches Studium beginnen, in den vergangenen Jahren kaum stärker gestiegen als die der männlichen Studienanfänger.\n\n11) Bei den Studienanfängern in Mathematik und Naturwissenschaft sind immerhin noch 40 Prozent weiblich; in den Ingenieurwissenschaften aber ist es noch nicht einmal ein Viertel. Und in den MINT-Ausbildungsberufen sieht es noch schlechter aus: Dort stagniert der Frauenanteil seit vielen Jahren bei gerade einmal zwölf Prozent. Angesichts der Zeit und des Geldes, die in den vergangenen zehn Jahren investiert wurden, ist das ein mehr als mageres Ergebnis.\n\n12) Ein Grund: Die klassische Vorstellung von Technik als Männerberuf hält sich hartnäckig. Und: Noch immer glauben rund 71 Prozent der Jugendlichen, die Arbeit in Industrieberufen sei kalt, schmutzig, gefährlich und unkommunikativ. Gerade junge Frauen schreckt das oft ab. Dagegen könnte immerhin der bereits erwähnte Fächermix helfen, der in der jüngsten Vergangenheit stark zugenommen hat. Das zeigt auch die Untersuchung des CHE. Vielen Studentinnen scheint die Entscheidung für ein naturwissenschaftliches oder technisches Studium leicht zu fallen, wenn diese Fächer mit anderen, attraktiven Fächern gemischt werden. Im Masterstudiengang Medizintechnik an der Universität Erlangen-Nürnberg und im Bachelorstudiengang Informationstechnologie an der Uni Wuppertal zum Beispiel haben sich bei der letzten Bewerberrunde mehr Frauen als Männer eingeschrieben.",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "Die Unternehmen richten ihre Messeaktivitäten auf das alleinige Ziel aus, Aufträge zu gewinnen.",
          "answer": "F"
        },
        {
          "n": 14,
          "text": "Deutsche Unternehmen können ihren Bedarf an technischen und naturwissenschaftlichen Fachkräften nicht decken.",
          "answer": "R"
        },
        {
          "n": 15,
          "text": "Die Inhalte von Technikstudien sollen stärker an die Bedürfnisse der Wirtschaft angepasst werden.",
          "answer": "X"
        },
        {
          "n": 16,
          "text": "Die Förderung in Richtung MINT-Fächer beginnt bereits im Vorschulalter.",
          "answer": "R"
        },
        {
          "n": 17,
          "text": "Für die MINT-Förderung stehen gut genug Gelder bereit.",
          "answer": "R"
        },
        {
          "n": 18,
          "text": "In der Vergangenheit gab es in vielen Ländern weniger MINT-Studierende als in Deutschland.",
          "answer": "F"
        },
        {
          "n": 19,
          "text": "Die Fördermaßnahmen sind entscheidend für die zunehmende Zahl an MINT-Studierenden.",
          "answer": "F"
        },
        {
          "n": 20,
          "text": "Die Abbruchquote in den MINT-Fächern soll nicht durch Kurse vor dem Studium gesenkt werden.",
          "answer": "F"
        },
        {
          "n": 21,
          "text": "Höhere Studentenzahlen führen zu einer niedrigeren Zahl von MINT-Lehrlingen.",
          "answer": "R"
        },
        {
          "n": 22,
          "text": "Schülerinnen bekunden reges Interesse an den Informationsveranstaltungen der MINT-Initiative.",
          "answer": "F"
        },
        {
          "n": 23,
          "text": "Die Zahl der Studienanfängerinnen an technischen Hochschulen hat jene der männlichen Anfänger überholt/erreicht? (Satz im Original abgeschnitten, aber Kontext sagt \"kaum stärker gestiegen\").",
          "answer": "R"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Eine Kritik an der deutschen Förderlandschaft."
          },
          {
            "id": "b",
            "text": "Dürftiger Erfolg im Bemühen um technischen Nachwuchs."
          },
          {
            "id": "c",
            "text": "Neue Fakultäten an technischen Hochschulen."
          }
        ],
        "answer": "a"
      }
    }
  },
  {
    "id": "lv-teil3-12",
    "title": "Spielzeugindustrie (Trends und Herausforderungen)",
    "titleRu": "Индустрия игрушек",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Ende Januar bot die Internationale Spielzeugmesse eine Woche lang fast 80.000 Fachbesuchern aus 122 Ländern die Gelegenheit, Erfahrungen auszutauschen, Handelsbeziehungen aufzubauen und sich über Neuheiten und Trends zu informieren. Knapp 2700 Aussteller nutzten die Chance, neue Kontakte zu knüpfen, bereits bestehende zu vertiefen und ihre Produkte zu präsentieren. Auch Verkaufszahlen wurden an manchen Ständen diskutiert.\n\n2) Wie aus den kürzlich publizierten Zahlen der Marktforscher ersichtlich, blieb in diesem Jahr das Weihnachtsgeschäft deutlich hinter den Erwartungen zurück. Obwohl die Umsätze im Vergleich zum Vorjahr leicht auf 2,2 Milliarden Euro gestiegen sind, zeigte sich die Branche doch enttäuscht. Schließlich hatte das deutliche Wachstum der ersten drei Quartale auf satte Zugewinne in den zwei Monaten vor Weihnachten hoffen lassen. Denn das Weihnachtsgeschäft macht in der Regel rund 40 Prozent des Jahresumsatzes aus. Diese Hoffnungen wurden jedoch nicht erfüllt: Sowohl im November als auch im Dezember lagen die Verkaufszahlen um einige Prozentpunkte unter den Zahlen vom Vorjahr. Das Jahreswachstum blieb dann mit 1,5 Prozent um die Hälfte hinter den Erwartungen zurück. Vergleichbare Ergebnisse zeigten sich auch in den beiden europäischen Ländern, in denen der Spielzeugmarkt noch größer ist als in Deutschland, nämlich in Großbritannien und in Frankreich.\n\n3) Experten machen für diese Abschwächung des Marktes unterschiedliche Gründe aus. Zum einen fehlte letztes Jahr der große Verkaufsrenner, den alle kleinen (und größeren) Konsumenten unbedingt haben müssen: Man denke etwa an das virtuelle Küken, das Ende der 90er Jahre in wenigen Monaten zu einem wahren Kultobjekt aufstieg, wenngleich nur für relativ kurze Zeit. Zum anderen kamen im vergangenen Jahr auch keine überragend populären Kinderfilme in die Kinos, an deren Erfolg die Spielzeugindustrie durch die Vermarktung damit zusammenhängender Artikel anknüpfen konnte, wie z.B. Sticker, T-Shirts, Tassen, Stifte usw. mit Motiven aus dem Film. Die Bedeutung solcher Lizenzgeschäfte ist nicht zu unterschätzen: so gelangten in der Vergangenheit mit manchen Filmproduktionen mehrere Tausende Verkaufsartikel auf den Markt, viele davon Spielwaren. Diese Art von Lizenzgeschäften war im vergangenen Jahr rückläufig.\n\n4) Nach Aussagen von Marktforschern macht die Spielwarenbranche derzeit rund die Hälfte ihres Jahresumsatzes mit Neuheiten. Dieser Tatsache wurde auf der Fachmesse dadurch Rechnung getragen, dass eine eigene Ausstellungshalle den vorherrschenden Trends gewidmet war. Im Vorfeld war eigens eine Gruppe von Experten einberufen worden, um aus dem weltweiten Angebot die wichtigsten Trends der internationalen Spielzeugindustrie herauszufiltern. Sie haben vier große Themenbereiche ausgemacht, in denen ihrer Meinung nach in den nächsten Jahren die größten Zuwächse zu erwarten sind.\n\n5) Der wichtigste Trend geht eindeutig in Richtung Elektronik, die auch klassisches Spielzeug einholt: Brettspiele werden mit elektronischen Komponenten ausgerüstet und beginnen zu sprechen. Durch intelligente Elektronik wird der Verlauf von Spielrunden geändert und so für Abwechslung gesorgt. Das Smartphone übernimmt die Rolle des Spielleiters und kann bei Bedarf auch die Spielregeln erklären. Autos aus ganz normalen Bausteinen oder Boote aus Papier entwickeln mit der richtigen App am Kindertelefon täuschend echte Motorgeräusche, die Modelleisenbahn wird vom Computer aus gesteuert. Ein Display simuliert sogar den Zustieg von Fahrgästen. Die virtuelle Welt gelangt mit Hybrid-Spielzeugen bis in die Kinderzimmer: vom Sprungbrett einer besonderen Plattform aus können Spielfiguren aus Kunststoff in ein virtuelles Spiel hineinhüpfen. In dieser Verknüpfung der realen und der virtuellen Welt eröffnet sich der Spielwarenindustrie eine Fülle neuer Möglichkeiten. Schien vor einigen Jahren der Siegeszug der Spielekonsole unaufhaltsam, wird heute zunehmend auf dem Handy oder dem Tablet gespielt, und die Anbindung an diese Geräte verhilft klassischem Spielzeug wieder zu neuem Aufschwung.\n\n6) Ist diese Tendenz zur Elektronik ganz zukunftsorientiert, so ist der zweite Trend, die Retrowelle, nach rückwärts gerichtet. Nostalgisch besinnen sich die Eltern auf die Helden ihrer Jugend zurück und greifen zu neu aufgelegtem Spielzeug aus ihrer Vergangenheit, weil sie ihre eigenen angenehmen Erinnerungen an ihre Kinder weitergeben möchten. Gleichzeitig stehen sie dem Einsatz von Elektronik in Spielzeug aufgeschlossen gegenüber. So feiert vergangenes Design eine Wiedergeburt, wenngleich oft mit neuen Funktionen ausgerüstet.\n\n7) Spielen, um zu lernen, so lässt sich ein dritter Trend umschreiben, der besonders bei Eltern gut ankommt. Die Kleinen sollen beim Spielen nicht nur Spaß haben, sondern praktische Fähigkeiten entwickeln. Unter den Begriff „Fit fürs Leben“ fallen Spielsachen, die den Kindern das Handarbeiten, Gärtnern oder Handwerken nahebringen sollen.\n\n8) Als vierten wichtigen Trend haben die Experten den Hang zur Miniaturisierung ausgemacht: Auffallend viele Spielwaren werden immer kleiner. Nach Meinung der Fachleute hat diese Tendenz zu Spielwaren im Miniformat ganz praktische Gründe. Einerseits bietet die urbane Umgebung nur eingeschränkt Wohn- und damit auch Spielraum, und wenn es weniger Platz zum Spielen gibt, muss das Spielzeug eben kleiner werden. Noch wichtiger scheint den Experten in diesem Zusammenhang die zunehmende Mobilität der Kinder. Damit wächst auch das Bedürfnis nach Spielzeug, das leicht und unkompliziert zu transportieren ist. So wurden dieses Jahr vermutlich kleinste ferngesteuerte Fluggeräte ausgezeichnet. Die Schwebeplattform ist vier mal vier Zentimeter klein und 11,5 Gramm leicht. Sie lässt sich auch in Innenräumen starten und fliegt bis zu 50 Meter weit bei einer Flugzeit von bis zu sechs Minuten.\n\n9) Als besonderen Service bot die Messe den Besuchern die Möglichkeit, an kostenlosen Trendführungen über das Ausstellungsgelände teilzunehmen. Während der geführten Tour von eineinhalb Stunden wurde ein guter Überblick über die unterschiedlichen Trends und deren Umsetzung durch verschiedene Anbieter geboten.\n\n10) Ob diese Trends aber tatsächlich die Zukunft des Spielzeugs bestimmen werden, lässt sich nur schwer vorhersagen. Experten geben zu bedenken, dass in der Vergangenheit schon so manche hochgejubelte Neuheit in kürzester Zeit wieder sang- und klanglos vom Markt verschwand. Es herrscht zwar Einigkeit darüber, dass der Siegeszug der Technik nicht aufzuhalten ist, aber auch traditionelles Spielzeug wie Puppen, Plüschtiere oder Puzzles erfreut sich ungebrochenen Zuspruchs. Daran wird sich wohl auch in Zukunft nicht viel ändern.\n\n11) Bei den ausgestellten Spielwaren interessiert übrigens auch der Aspekt Sicherheit. Die Sicherheitsprüfer der Gewerbeaufsicht gelangten nach der Überprüfung an fast 500 von 2.700 Ausstellungsständen zu dem erfreulichen Ergebnis, dass Spielzeug überwiegend sicher ist. Die festgestellten Mängel betrafen vorwiegend fehlende oder unzureichende Gebrauchsinformationen oder Warnhinweise. Die Sicherheitsanforderungen werden in der Regel erfüllt, und damit reagiert die Spielwarenindustrie auch auf Forderungen vieler Eltern. In der Tat legen immer mehr Eltern bei Spielzeug Wert auf unbedenkliche Materialien und ungefährliche Formen, die nicht zu Verletzungen führen können. Sicherheit bleibt eine ständige Herausforderung für die Spielwarenbranche.\n\n12) In einer Rahmenveranstaltung wurde auch eine andere Herausforderung thematisiert: im letzten Jahr wurde bereits jedes fünfte Spielzeug im Internet gekauft. Obgleich der Spielzeugfachhandel mit einem Anteil von knapp 40 Prozent am Gesamtumsatz nach wie vor führend ist, holt der Online-Handel massiv auf und fordert den klassischen Spielwarenhändler heraus. Auf einem im Rahmen der Messe veranstalteten Fachkongress ging es darum, wie der Spielzeugfachhandel auch weiterhin Kunden binden kann, um Geschäftsaufgaben entgegenzuwirken. Dazu wurden mit namhaften Fachleuten Fragen wie Preisgestaltung, Produktpräsentation und Verkaufsmethoden diskutiert.",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "Auf der Fachmesse für Spielzeug konnten Spielzeugproduzenten Geschäftskontakte anbahnen.",
          "answer": "R"
        },
        {
          "n": 14,
          "text": "Die Umsätze der Spielzeugbranche erfüllten insgesamt die Erwartungen.",
          "answer": "F"
        },
        {
          "n": 15,
          "text": "Die Abschwächung des Marktes in der Weihnachtszeit ließ die tatsächliche Jahreswachstumsrate unter die erwartete Wachstumsrate fallen.",
          "answer": "R"
        },
        {
          "n": 16,
          "text": "Die Spielzeugindustrie profitierte in anderen Jahren von Erfolgen in der Filmindustrie.",
          "answer": "R"
        },
        {
          "n": 17,
          "text": "Auf der Fachmesse können die Besucher neue Spielwaren testen.",
          "answer": "X"
        },
        {
          "n": 18,
          "text": "Der Trend zu elektronischem Spielzeug spiegelt sich in der ungebrochenen Beliebtheit der Spielekonsolen wider.",
          "answer": "F"
        },
        {
          "n": 19,
          "text": "Viele Eltern möchten elektronisches Spielzeug aus dem Kinderzimmer verbannen.",
          "answer": "F"
        },
        {
          "n": 20,
          "text": "Mit Spielwaren im Kleinformat passt sich die Branche an die geänderten Lebensbedingungen vieler Kinder an.",
          "answer": "R"
        },
        {
          "n": 21,
          "text": "Die vier vorgestellten Trends werden nach Expertenmeinung bald wieder verschwinden.",
          "answer": "F"
        },
        {
          "n": 22,
          "text": "Wegen Sicherheitsbedenken hat ein großer Hersteller Spielzeug zurückgerufen.",
          "answer": "X"
        },
        {
          "n": 23,
          "text": "Der Spielzeugfachhandel wurde bei den Verkaufszahlen bereits von Internethändlern übertroffen.",
          "answer": "F"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Faszination für das Alte: Die Spielzeugtrends der letzten Jahrzehnte."
          },
          {
            "id": "b",
            "text": "Neuheiten und Trends in der Spielzeugbranche."
          },
          {
            "id": "c",
            "text": "Was sich Kinder wünschen: Retro-Spiele und virtuelle Welten."
          }
        ],
        "answer": "b"
      }
    }
  },
  {
    "id": "lv-teil3-13",
    "title": "Verpackung (Gesicht des Produktes)",
    "titleRu": "Упаковка",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Verbraucher erachten sie als selbstverständlich und nehmen sie oft nicht einmal bewusst wahr: die Verpackung. Sie ist aus Kundensicht nicht nur unerlässlich für einen bequemen und sicheren Transport von Waren aller Art, sondern sie ist auch wesentlich an der Kaufentscheidung beteiligt. Im Unterbewusstsein lenkt die Verpackung nämlich unser Kaufverhalten. Die Verpackung ist das Gesicht des Produktes.\n\n2) Doch die Verpackung ist mehr als eine Verkaufshilfe. Sie ist auch ein bedeutender Wirtschaftsfaktor. Im vergangenen Jahr beschäftigte die deutsche Verpackungsindustrie rund 110.000 Personen und erzielte einen Umsatz von 31,8 Milliarden Euro; die Produktionsmenge lag bei ca. 19 Millionen Tonnen. Wie bereits in den Vorjahren stellen mengenmäßig Verpackungen aus Papier und Pappe mit 48% den größten Anteil. Am umsatzstärksten sind allerdings Kunststoffverpackungen; auf sie entfallen 41% des Gesamtumsatzes der Branche. Gegenüber dem Vorjahr musste die deutsche Verpackungsindustrie zwar einen leichten Rückgang hinnehmen, aber Länder wie Indien und China bieten nach Meinung von Experten in den kommenden Jahren noch beträchtliches Potenzial für Marktzuwächse. Andererseits drängt aus diesen Ländern auch Konkurrenz auf die europäischen Märkte. Um im Wettbewerb mit Ländern bestehen zu können, in denen Personalkosten niedrig und Rohstoffe im Überfluss vorhanden sind, muss die deutsche Verpackungsindustrie auf Innovation setzen. Sonst drohen hohe Verluste.\n\n3) Zunächst soll hier jedoch an die ursprünglichen Aufgaben einer Verpackung erinnert werden. An erster Stelle ist die Transportmöglichkeit zu nennen. Damit Waren zu den Verkaufsstellen geliefert, dort präsentiert und vom Endverbraucher mitgenommen werden können, müssen sie in einer angemessenen Verpackung dargeboten werden. Unmittelbar in Zusammenhang damit steht der Schutz des verpackten Produktes. Je nach der Natur des Produktes gibt es eine ganze Reihe von Schutzanforderungen: Schutz vor Verschmutzung, vor Beschädigung, vor Sauerstoff oder vor Licht. Die Verpackung übernimmt heute noch eine weitere wichtige Rolle, nämlich jene der Information. Verpackungen liefern eine Fülle von Hinweisen über die Beschaffenheit des Produktes, seinen Verwendungszweck, seine Herkunft, zu Inhaltsstoffen oder zu möglichen Risiken. Weiterhin dient die Verpackung der Selbstdarstellung von Marken und damit Werbezwecken. Die Art der Verpackung signalisiert Markenwerte: Zurückhaltend oder betont auffällig, aufwändig oder einfach nur zweckmäßig. Sie transportiert Firmenlogos und sichert den Erkennungswert der Marke.\n\n4) Alle diese Funktionen muss die Verpackung auch in Zukunft wahrnehmen. Zusätzlich stellen Verbraucher ständig wachsende Anforderungen an Hygiene und Qualität. Das Produkt muss frisch sein, natürlich aussehen und darf gleichzeitig keine Krankheitserreger aufweisen. Die Verpackung selbst darf natürlich auch keine gesundheitsschädlichen Stoffe an das Produkt abgeben. Leider sieht die Wirklichkeit oft anders aus. So waren etwa Mineralöle in Schokoladenverpackungen aus Karton gefunden worden. In Lebensmittelverpackungen gelangen Mineralöle in der Regel über Druckfarben, die entweder zum Bedrucken der Verpackung selbst verwendet werden oder direkt im verwendeten Recyclingpapier stecken. Das ließe sich vermeiden, wenn Papier verwendet würde, das keine Mineralöle enthält, oder wenn durch Beschichtungen verhindert würde, dass Mineralöle in Lebensmittel gelangen können. Dies stellt die Verpackungsindustrie vor große Herausforderungen. Dabei lassen sich zwei wesentliche Gruppen unterscheiden: zum einen die Anforderungen an die Verpackungen selbst und zum anderen die Anforderungen an die Unternehmen, die in der Branche tätig sind.\n\n5) Der größte Trend heißt eindeutig Nachhaltigkeit. Die Kunden fordern recycelbare Verpackungen, das heißt Verpackungen, die nicht beim Konsumenten bleiben, sondern wiederverwertet werden können. Zudem soll die Produktion sparsam im Energieverbrauch sein und soweit wie möglich auf erneuerbare Rohstoffe setzen. Auch die Einhaltung sozialer Standards bei der Herstellung ist vielen Kunden ein Anliegen. Neue Verpackungen sollen also den Anforderungen und Bedürfnissen der Konsumenten entsprechen und dabei Umweltverschmutzung und Abfall vermeiden – dass sie wirtschaftlich vernünftig bleiben müssen, versteht sich von selbst. Das bedeutet für die Verpackungsindustrie, dass sie biologisch abbaubare oder wiederverwertbare Materialien und eine Optimierung der Herstellungsprozesse in den Mittelpunkt ihrer Forschungen und Anstrengungen setzen muss.\n\n6) Solange Kunststoffe auf der Basis von Rohöl noch nicht durch Materialien aus nachwachsenden Rohstoffen ersetzt werden können, müssen sie so effizient wie möglich eingesetzt werden. Um weniger Material zu verbrauchen, werden immer dünnere Folien entwickelt, was letztlich Verpackungsmaterial spart. Neue Innenbeschichtungen verhindern das Anhaften, ermöglichen ein nahezu restloses Ausleeren der Verpackungen und sparen so Ressourcen.\n\n7) Die Verpackung der Zukunft soll jedoch nicht nur sparsam und nachhaltig sein, sondern auch neue Funktionen übernehmen. Die Hälfte aller Kunststoffverpackungen sind Lebensmittelverpackungen. In diesem Bereich wird intensiv an innovativen Produkten geforscht. Folien werden mit speziellen Eigenschaften ausgestattet, um zum Beispiel den Eintritt von Sauerstoff oder Wasserdampf zu blockieren. Aktive Verpackungen sind in der Lage, bestimmte Substanzen, die aus dem Lebensmittel entweichen, aufzunehmen, um die Haltbarkeit des Lebensmittels zu verlängern. Künftig wird es auch Folien geben, die anzeigen, ob das Produkt noch genießbar oder bereits verdorben ist, weit genauer als das bisherige Mindesthaltbarkeitsdatum. Schon jetzt gibt es selbsterhitzende Verpackungen für Kaffee und Tee am Markt. Diese Erfindung kann für einen Bereich genutzt werden, in dem der Innovationsdruck besonders groß ist: für den der Fertiggerichte.\n\n8) Innovationen gibt es nicht nur in Bezug auf Bequemlichkeit und Funktionalität. Auch emotional soll die Verpackung den Kunden ansprechen, und zwar über möglichst viele Sinne. Nicht nur das Sehen, sondern auch der Tastsinn ist durch besondere Effekte beim Anfassen an der Wahrnehmung des Produktes beteiligt. Den Geruchssinn sprechen Duftetiketten an, die es bereits, wenngleich nicht unumstritten, am Markt gibt. Die Verpackung kann sich sogar an das Gehör wenden: Letztes Jahr wurde von der Internationalen Vereinigung von Verpackungsinstituten und Verbänden eine sprechende Verpackung ausgezeichnet. Hält der Kunde einen besonderen Stift an eine bestimmte Stelle der Verpackung, wird die Sprachausgabe gestartet, über die der Verbraucher Information zum Produkt bekommt. Für Kunden mit eingeschränkter Sehfähigkeit wäre dies eine große Hilfe. Nur der Geschmackssinn bleibt noch außen vor.\n\n9) Verbraucherinformation ist ein weiterer Aspekt, der die Verpackungsindustrie vor neue Herausforderungen stellt. Der Gesetzgeber hat nicht nur genau festgelegt, was alles auf dem Etikett stehen muss, sondern auch, wie groß die Buchstaben sein müssen. Auch in dieser Hinsicht gibt es neue Entwicklungen. Ein System, das kürzlich auf der internationalen Verpackungsmesse in Tokio vorgestellt wurde, besteht aus zwei Etiketten. Wenn man das äußere Etikett dreht, erscheint ein durchsichtiges Fenster, durch das man die Beschriftung des inneren Etiketts lesen kann. So wird die für Informationen verfügbare Fläche fast verdoppelt.\n\n10) Die Verpackungsindustrie sieht sich also mit zunehmenden Forderungen nach erweiterter Funktionalität und besserer Umweltverträglichkeit der Verpackung konfrontiert. Die Unternehmen müssen sich noch weiteren Herausforderungen stellen. Flexibilität ist hier ein wichtiges Schlagwort. In der Verpackungsindustrie sind relativ lange Lieferzeiten üblich. Diese Lieferzeiten beschränken den wirksamen Einsatz der Verpackung als Werbeinstrument. Die Unternehmen müssen für anpassungsfähige Produktionsprozesse sorgen, damit sie zum Beispiel im Rahmen von Sonderaktionen rasch kleine Mengen neuer Verpackungen liefern können. Die Branche ist also ein spannendes Tätigkeitsfeld: Die Herausforderung besteht darin, umfassenden Produktschutz, Umweltverträglichkeit, Wirtschaftlichkeit, Verbraucherinformation und ein überzeugendes Marketing in der Verpackung der Zukunft zu vereinen.",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "Konsumenten nehmen Verpackungen als gegeben hin.",
          "answer": "R"
        },
        {
          "n": 14,
          "text": "Der Umsatz der deutschen Verpackungsindustrie ist bei Papier und Papierverpackungen am höchsten.",
          "answer": "F"
        },
        {
          "n": 15,
          "text": "Die Konkurrenz aus Niedriglohnländern bescherte der Verpackungsindustrie milliardenschwere Einbußen.",
          "answer": "F"
        },
        {
          "n": 16,
          "text": "Verpackungen dienen ursprünglich dem Schutz vor Verschmutzung.",
          "answer": "R"
        },
        {
          "n": 17,
          "text": "Verbraucherverbände warnen vor Mineralöl in Verpackungen.",
          "answer": "X"
        },
        {
          "n": 18,
          "text": "Verpackungsindustrie muss die Forschung in Mittelpunkt stellen.",
          "answer": "F"
        },
        {
          "n": 19,
          "text": "Immer mehr Forscher versuchen als Alternative zu Plastik... (Satz unvollständig im Original).",
          "answer": "X"
        },
        {
          "n": 20,
          "text": "Innovative Lebensmittelverpackungen werden die Angabe des Mindesthaltbarkeitsdatums überflüssig machen.",
          "answer": "F"
        },
        {
          "n": 21,
          "text": "Um attraktiv zu sein, sprechen Verpackungen alle fünf Sinne an.",
          "answer": "F"
        },
        {
          "n": 22,
          "text": "Verbraucherinformationen brauchen so viel Platz auf der Verpackung.",
          "answer": "F"
        },
        {
          "n": 23,
          "text": "Die Unternehmen müssen an kurzfristigen Bedarf anpassen.",
          "answer": "R"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Die Verpackung der Zukunft: sprechende Tüten, duftende Kartons und innovative Etiketten."
          },
          {
            "id": "b",
            "text": "Nachhaltige Verpackungen auf dem Vormarsch."
          },
          {
            "id": "c",
            "text": "Zukunftsperspektive für die Verpackungsindustrie."
          }
        ],
        "answer": "a"
      }
    }
  },
  {
    "id": "lv-teil3-14",
    "title": "Reisen (Tourismus-Geschichte)",
    "titleRu": "История туризма",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Wollte man einen Anfangspunkt des modernen Tourismus setzen, so läge dieser wohl im 18. Jahrhundert. Denn damals kam es in Adelskreisen und im wohlhabenden Bürgertum immer mehr in Mode, den Nachwuchs auf eine mehrjährige Reise durch Europa zu schicken, wo er seine Bildung und Sprachkenntnisse erweitern, Kunst und Architektur europäischer Städte kennenlernen, Kontakte knüpfen und Weltläufigkeit erwerben sollte. Zwar gehörte die sogenannte „Grand Tour“ schon seit dem 16. Jahrhundert zum Pflichtprogramm vieler junger Adeliger, die dabei die großen europäischen Höfe und städtischen Zentren West- und Südeuropas sowie fremdländische Universitäten und Akademien besuchten. Doch seit dem frühen 18. Jahrhundert erweiterte sich der gesellschaftliche Kreis der Reisenden immer mehr auf das Bürgertum. Die Grand Tour wird dabei nicht nur zu einem Vorläufer der Bildungsreise, sondern sogar des modernen Tourismus.\n\n2) Solche Reisen waren wegen ihrer hohen Kosten und anderer Schwierigkeiten jungen Männern (und selten auch Frauen) aus begütertem Hause vorbehalten. Der typische Reisende stammte etwa aus dem Vereinigten Königreich oder Skandinavien, war jung, männlich und kam gerade frisch von der Universität. Die ausgedehnten Touren gen Süden weckten bei den Söhnen des europäischen Adels und gehobenen Bürgertums große Begeisterung, denn sie lockten mit seltenen Freiheiten: Man konnte sich aus der Heimat Richtung Sonne und Abenteuer verabschieden, und zwar für eine sehr lange Zeit, teils über Jahre – was sogar gesellschaftlich bestens akzeptiert war. Sicher sein konnten die Reisenden jedenfalls, dass sie mit einem Anekdotenschatz zurückkehren würden, mit dem sie wohl sämtliche Abendgesellschaften für den Rest ihres Lebens unterhalten konnten.\n\n3) Denn in diesen Zeiten war auch mitten in Europa Abenteuergeist gefragt. Weder Wellness-Hotels noch Bettenburgen existierten, Straßen waren in teils haarsträubendem Zustand. Während im 16. und 17. Jahrhundert noch zu Pferd gereist wurde, setzte sich im 18. Jahrhundert die Kutsche als Verkehrsmittel durch. Adelige benutzten oft ihre eigene, üppig ausgestattete Kutsche, daneben konnte man noch per Mietkutsche oder in der recht unbequemen Postkutsche reisen. Doch selbst in den luxuriösesten Kutschen war das Reisen schon wegen der schlechten Straßen äußerst strapaziös, selbst die beste Federung konnte nicht alle Stöße abfangen. Verschärft wurde die Situation durch die langen Fahrtzeiten, die auf die geringe Reisegeschwindigkeit von selten mehr als 20 Stundenkilometern zurückzuführen waren, aber auch auf fehlende Brücken. Zumindest bis Anfang des 19. Jahrhunderts bestand die Notwendigkeit, vor Überquerung der Alpen die Kutsche in Einzelteile zu zerlegen, um sie jenseits des Gebirges wieder zusammenzubauen.\n\n4) Bei den Vorbereitungen war große Sorgfalt notwendig. Allein die Organisation der langen Reise mit Schiffen, Kutschen oder streckenweise gar zu Fuß durch unzählige Stadtstaaten, Königreiche und Fürstentümer steigerte Aufwand und Kosten enorm. Die Durchführung der Grand Tour war außerdem mit allerlei Formalitäten verbunden. So mussten Reisepässe und Gesundheitszeugnisse beschafft werden, und zwar wegen der insbesondere in Italien und Deutschland herrschenden Kleinstaaterei häufig in großer Menge. Nicht selten wurden Reisende im Laufe ihrer Grand Tour ausgeraubt oder zumindest von zwielichtigen Bekanntschaften über den Tisch gezogen.\n\n5) Entlang der Reiserouten entwickelte sich rasch eine touristische Infrastruktur. Schlafplätze für die Nacht boten entweder kleinere Gasthöfe, Poststationen, deren Komfort an einen Pferdestall erinnerte, oder aber entfernte Bekannte und Verwandte. Wohlhabenden Reisenden standen auch teure Gasthöfe zur Verfügung, die mit Baldachinbetten, chinesischem Porzellan und erlesenen Weinen aufwarteten. Angehörige der höchsten Kreise konnten oft auf ein Netzwerk von Freunden und Verwandten zurückgreifen und nahmen Quartier in Privathäusern. Ohnehin gehörte es auf der Tour unbedingt dazu, das Netz der Beziehungen zu pflegen und zu erweitern, das einem Eltern oder Gönner vorbereitet hatten.\n\n6) Außerdem war schon angesichts des geringen Alters der Reisenden mindestens ein älterer Begleiter Pflicht, ob in der Variante Diener, väterlicher Freund oder Hauslehrer. Wenn junge Damen der besseren Gesellschaft nach Italien reisten, gehörte eine unverheiratete Tante oder Cousine als Anstandsdame dazu. Besonders wohlhabende Familien gesellten ihren Sprösslingen noch ein großes Gefolge bei, bestehend aus zahlreichen Dienstboten, Kunstexperten oder sogar einem Arzt. Manche nahmen auch einen Maler mit, der sie vor Kulturstätten wie dem Kolosseum porträtierte: Die Lieblingsaccessoires heutiger Touristen, Fotoapparat und Smartphone, waren schließlich noch nicht erfunden.\n\n7) Zu den wichtigsten Reisezielen zählten London und Paris. Viele Reisende besichtigten auch Amsterdam, Zürich, Wien, München, Heidelberg, Berlin oder Athen. Auch der Rhein stand hoch im Kurs. Aber das Herzstück der Reise war zweifelsfrei Italien mit seinen antiken Ruinen, Springbrunnen und Kirchen, Florenz, Rom und der Golf von Neapel mit seinen Inseln, der Vesuv und Pompeji. Nach einem Schlenker über Sizilien konnte man auf der Rückreise Orte wie Venedig mitnehmen. Der Tourismus wurde für Italien zum bedeutenden Wirtschaftsfaktor. Sein Einfluss auf den Kunstmarkt von Rom und Venedig ist nicht zu unterschätzen. Der italienische Maler Pompeo Batoni (1708-1787) etwa, der als Erfinder des Touristenporträts gilt, verdankte seinen Erfolg vor allem seinem Ruf bei den Reisenden.\n\n8) Auch wenn die Vorlieben der Reisenden unterschiedlich waren, etablierten sich bei der Grand Tour doch Pflichtstationen, die jeder unbedingt gesehen haben wollte, während umgekehrt weniger bekannte Orte meist links liegen gelassen wurden. „Kaum ein Engländer“, schimpfte im 18. Jahrhundert der Dichter Giuseppe Baretti, „interessiere sich in Italien für unbekannte Routen.“ Damals wie heute gilt: Je mehr man von den Reisen anderer liest, desto mehr wünscht man sich selbst an fremde Orte. Immer mehr Reiseberichte von Touristen weckten in den höheren Kreisen die Lust auf Bildungsreisen, ein eigenes Genre entstand. Oft wurde dabei versprochen, verlässliches Kartenmaterial zu liefern – der Mangel daran stellte ein Ärgernis dar. Der Handel mit Reisebüchern wuchs, immer mehr Reiseliteratur wurde gedruckt.\n\n9) Obwohl der typische Reisende ein junger Mann war, blieb die Grand Tour keine reine Männersache. Auch Damen machten sich auf den Weg, wie etwa Wilhelmine Markgräfin von Bayreuth (1709-1758), eine Schwester Friedrichs des Großen. Sie wurde mit Anfang 20 verheiratet, ihr Gatte hatte seine Grand Tour zu diesem Zeitpunkt schon unternommen. Sie selbst musste wegen diverser Krankheiten lange warten, bis sie ihre Reise antreten konnte. Erst mit Mitte 40 brach sie mit ihrem Mann nach Frankreich und Italien auf – zwar inkognito unter einem Decknamen, aber doch mit einem Gefolge von mehreren Dutzend Dienstboten.\n\n10) Ausgedehnte Reisen wurden im Laufe der Zeit für wohlhabende Europäer immer üblicher. Je weiter das 19. Jahrhundert voranschritt, desto öfter waren nicht mehr nur reiche, junge Männer mit ihrer Entourage auf großer Fahrt, sondern auch Familien, junge Paare und Ältere. Professionelle Reiseanbieter entwickelten sich, Ratgeber für Reisemode kamen heraus, und in manchen Kleidungsstücken kann man sogar Vorläufer heutiger Outdoorkleidung erkennen. War das Reisen vorher ein Übergangsritus, der die jungen Menschen ins Erwachsenenleben geleiten sollte, veränderte es sich mit dem großflächigen Aufkommen der Eisenbahn in den 1840er Jahren: Es wurde preiswerter, einfacher und sicherer. Neben den Grand-Tour-Klassikern wurden nun auch bis dato unbekanntere Städte beliebter. Viele der europäischen Metropolen, die von den damaligen Reisepionieren erkundet wurden, zählen jedoch auch heute noch zu den meistbesuchten Städten. Das Reisen bekam nun ein neues Gesicht: Ohne nach einem Bildungsideal zu streben, machten sich die Menschen auf in die Fremde. Das Zeitalter des Tourismus begann.",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "Schon im 16. Jahrhundert unternahmen junge Adelige Reisen zum Wissenserwerb.",
          "answer": "R"
        },
        {
          "n": 14,
          "text": "Längere Reisen galten in dieser Zeit noch als gefährlich für Frauen.",
          "answer": "F"
        },
        {
          "n": 15,
          "text": "Die lange Reisedauer bei der Grand Tour rief bei den Zeitgenossen oft Kritik hervor.",
          "answer": "F"
        },
        {
          "n": 16,
          "text": "Der Umstieg auf Kutschen machte das Reisen nicht unbedingt zu einer komfortablen Angelegenheit.",
          "answer": "R"
        },
        {
          "n": 17,
          "text": "Die Reisenden mussten sich alle mit bescheidenen Übernachtungsmöglichkeiten zufriedengeben.",
          "answer": "F"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Die Luxusreisen der Adeligen"
          },
          {
            "id": "b",
            "text": "Eliten auf Bildungsreise"
          },
          {
            "id": "c",
            "text": "Weltenbummler einst und heute"
          }
        ],
        "answer": "b"
      }
    }
  },
  {
    "id": "lv-teil3-15",
    "title": "Schimpanse (Krankheiten und Ökotourismus)",
    "titleRu": "Шимпанзе и экотуризм",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Die Fotos, auf denen Dian Fossey zu sehen ist, wie sie mit ihren Berggorillas kuschelt, sind weltberühmt. Bis zu ihrer Ermordung 1985 machte sich die Amerikanerin für den Schutz der Menschenaffen stark. Die Schimpansenforscherin Jane Goodall verhielt sich nicht anders. Auch von ihr existieren eindrucksvolle Bilder, die sie in engstem Kontakt mit Affen zeigen. Auf Du und Du mit einem Silberrücken oder mit einem Schimpansenbaby – das sieht bei diesen beiden Frauen recht einfach aus, und viele Ökotouristen würden es ihnen am liebsten gleichtun.\n\n2) Das sind Bilder aus der schönen alten Zeit, als wir noch völlig naiv waren und nichts von Infektionen ahnten. Diese Pionierinnen waren stolz darauf, dass es ihnen überhaupt gelungen war, wilde Schimpansen oder Gorillas an Menschen zu gewöhnen. Nur so meinten sie, deren Verhalten besser studieren zu können. Aus der damaligen Perspektive sehr verständlich. Retrospektiv betrachtet, war das unverantwortlich. Denn es besteht die Gefahr, dass Krankheiten übertragen werden. Das wurde unterschätzt. Dabei ist weniger zu befürchten, dass sich die Forscher bei den Tieren anstecken und sich auf diese Weise verheerende Epidemien einhandeln könnten, obwohl auch schon vereinzelt Übertragungen von Primaten auf Menschen vorgekommen sind. Forscher treibt vielmehr die Sorge um, dass Menschen umgekehrt ihre eigenen Erreger auf die Affen übertragen und damit ohnehin bedrohte Arten noch weiter in ihrer Existenz gefährden.\n\n3) Wo Wälder gerodet werden und Äcker, Palmöl-Plantagen oder Minen immer mehr Rückzugsgebiete der Affen verdrängen, rückt ihnen Homo sapiens regelrecht zu Leibe. Er bringt dabei nicht nur Vieh und Haustiere, sondern außerdem auch Viren, Bakterien und Parasiten mit. Vielleicht litten deshalb Berggorillas in Uganda unter Krätze. Sie konnten die parasitäre Hautkrankheit nicht mit ihrem eigenen Immunsystem abwehren, sondern waren auf die Hilfe von Tierärzten angewiesen.\n\n4) Weil dort die meisten Affengruppen inzwischen an Einheimische und Touristen gewöhnt sind, sind solche anthropozoonotischen Übertragungen – das heißt die Übertragung von Infektionskrankheiten zwischen Tier und Mensch – keineswegs überraschend. Dazu reicht es aus, wenn etwa Kleidung im Wald zurückbleibt, mit der die Affen spielen. Sie steckten sich auch schon mit Darmparasiten an, wahrscheinlich, weil sich im Nationalpark nicht jeder an die Hygieneauflagen hielt. Bakterielle Erreger traten ebenfalls mehrfach in Erscheinung. Vermutlich fielen Schimpansen ebenso wie Gorillas bereits Masern und Polio zum Opfer. Befürchtet wird ferner der Ausbruch von Tuberkulose.\n\n5) Seitdem bekannt ist, dass menschliche Viren, die Atemwegsinfekte auslösen, den Menschenaffen heftig zusetzen, herrscht noch größere Aufmerksamkeit. Tatsächlich nehmen respiratorische Epidemien unter Gorillas und Schimpansen in den Schutzgebieten zu, seit die Zahl der Ökotouristen steigt. Sie rangieren neben den Wunden durch Kämpfe oder Verletzungen durch Wilderer weit oben auf der Liste der beobachteten Krankheitssymptome. Einige Affen starben bereits an den Infekten.\n\n6) Die respiratorischen Erreger wurden erstmals bei den Schimpansen im Taï-Nationalpark der Elfenbeinküste nachgewiesen. Inzwischen fand man sie auch bei Populationen in Zentralafrika und bei Berggorillas. Für den Nachweis werden nichtinvasive Methoden angewandt: Es werden vor allem Kotproben der Affen untersucht. Die Forschenden interessieren sich für alles, was Menschenaffen erkranken lässt, sie schwächt oder gar tötet, denn Menschenaffen gelten als wichtige Quellen für Infektionskrankheiten wie Ebola oder Aids. Alles, woran sie erkranken, kann unter Umständen auch uns treffen. Menschenaffen können als Indikatoren für Erkrankungen dienen – mit mildem, schwerem oder fatalem Verlauf – und den Virologen helfen, neue Erreger aufzuspüren, die auch dem Menschen zur Bedrohung werden könnten. Auf diese Weise fand man zum Beispiel einen neuen Milzbranderreger.\n\n7) Nun werden die Analysen vertieft, um herauszufinden, ob der Mensch auch für Sekundärinfektionen verantwortlich ist. Man geht davon aus, dass die Atemwegsinfekte einerseits durch die Luft übertragen werden – deshalb ist ein Mindestabstand von sieben Metern wichtig, wenn Menschen sich den Tieren nähern. Andererseits kann es sich auch um Schmierinfektionen handeln, wenn jemand niest oder hustet und sich die vorgehaltene Hand dann an Blättern abwischt, mit denen die Affen später in Kontakt kommen. Wie es passiert, ist noch unklar. Dass der Mensch Schuld trägt, daran besteht jedoch kein Zweifel: Die Viren entsprechen jenen Stämmen, die weltweit den Menschen plagen und in medizinisch schlecht versorgten Regionen gefährlich werden können.\n\n8) Wo genau die zukünftigen Seuchen lauern, ist kaum vorherzusagen. So ist das Reservoir der Ebola-Viren, denen die Menschenaffen ebenfalls zum Opfer fallen, noch immer nicht gefunden. Erregerreservoirs sind Bereiche der Erde, in denen sich zum Beispiel Viren sammeln und vermehren. Das können der Mensch, Tiere oder auch Biotope sein. Weil die ökologische Nische, wie ein solches Reservoir auch noch genannt wird, für die Ebola-Viren eben noch nicht bekannt ist, wird in Fledermäusen und Nagetieren nach weiteren genetischen Hinweisen gefahndet. In diesem Zusammenhang widmet sich die Forschung verstärkt dem in Afrika begehrten „bushmeat“, also dem Fleisch von Wildtieren, die im Busch erlegt oder verendet gefunden wurden. Niemand weiß so genau, wie häufig Aas als Buschfleisch verzehrt oder auf Märkten teuer verkauft wird.\n\n9) Ein weiteres Ziel der Forschung ist pädagogischer Art: Anhand der wissenschaftlichen Daten soll gezeigt werden, dass Hygienemaßnahmen sinnvoll sind. Und dass die in der Nähe der Menschen lebenden Affen davon profitieren, wenn diese Menschen geimpft sind.\n\n10) Die menschliche Präsenz bringt also deutliche Risiken mit sich, gleichzeitig bietet die Anwesenheit von Forschern und Touristen aber einen größeren Schutz vor Wilderern. Nicht nur im Taï-Nationalpark nimmt die Anzahl der Affen in der Nähe der Camps deutlich zu. Unser Traum von unberührter Natur, wie er noch vor 50 Jahren bestand, ist ein Traum, der sich nicht mehr erfüllen wird. Das ist die traurige Realität. Auch im Taï hat man deshalb inzwischen an zwei Orten mit Ökotourismus angefangen: Aus Sicht des Naturschutzes ist das besser. Die Alternative wäre leider ein leerer Wald.\n\n11) Risiken bleiben bestehen. Nun heißt es, auf die bekannten Fakten zu reagieren und sich stets vor Augen zu halten, dass Krankheiten große Probleme darstellen. Selbst wenn die Übertragungswege noch nicht klar sind, müssen Hygienevorkehrungen ergriffen werden. So wird in der Forschungsgemeinschaft dafür geworben, bestimmte Regeln durchzusetzen, etwa eine Quarantäne zu verhängen oder das Tragen eines Mund-Nasen-Schutzes vorzuschreiben, wie es die Richtlinien der Weltnaturschutzunion vorsehen und wie es in Zoos teilweise seit langem praktiziert wird.\n\n12) Einiges gilt ebenso für den Ökotourismus, wird aber noch nicht überall berücksichtigt, weil man Touristen zum Beispiel die Masken ersparen möchte. Wer erkältet ist, sollte den Tieren auf jeden Fall fernbleiben. Denn Nähe bedeutet Risiken in zweifacher Hinsicht: Denn durch die biologische Nähe, das heißt die enge Verwandtschaft zwischen Mensch und Affe, können Erreger sehr leicht überspringen. Nähe bedeutet eben auch, Krankheiten zu teilen, betonen Primatologen.\n\n13) Solche Risiken kann man durch Schutzmaßnahmen minimieren. Auch gegen Wilderer kann man vorgehen. Viel schlimmer ist es, wenn der Lebensraum von Gorillas und Schimpansen verschwindet. Aus Sicht vieler Forschender haben daher weitere Naturschutzgebiete und mehr Geld für deren Verwaltung die höchste Priorität.",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "Dian Fossey und Jane Goodall lieferten mit ihrer Forschung Vorlagen für Tierdokumentationen.",
          "answer": "X"
        },
        {
          "n": 14,
          "text": "Menschenaffen haben durch Übertragung von Erregern bei Menschen bereits Massenerkrankungen ausgelöst.",
          "answer": "F"
        },
        {
          "n": 15,
          "text": "In Uganda mussten Berggorillas vermutlich wegen des Kontaktes mit Menschen medizinisch behandelt werden.",
          "answer": "R"
        },
        {
          "n": 16,
          "text": "Nach Masern und Polio sind Schimpansen und Gorillas nun auch von Tuberkulose betroffen.",
          "answer": "R"
        },
        {
          "n": 17,
          "text": "In Schutzgebieten gehören Entzündungen der Atemwege bei Menschenaffen zu den häufigsten Erkrankungen.",
          "answer": "F"
        },
        {
          "n": 18,
          "text": "Für ihre Forschungen zu Bakterien, die Milzbrand verursachen, wählten Forscher den Taï-Nationalpark der Elfenbeinküste.",
          "answer": "R"
        },
        {
          "n": 19,
          "text": "Menschenaffen können sich über den Kontakt mit menschlichen Absonderungen anstecken.",
          "answer": "R"
        },
        {
          "n": 20,
          "text": "Fledermäuse und Nagetiere gelten als Sammelbecken für Ebola-Viren.",
          "answer": "F"
        },
        {
          "n": 21,
          "text": "Wenn Menschen sich impfen lassen, kommt das auch den Menschenaffen in ihrer Nähe zugute.",
          "answer": "X"
        },
        {
          "n": 22,
          "text": "In der Nähe von Touristen verringert sich die Affenpopulation.",
          "answer": "F"
        },
        {
          "n": 23,
          "text": "Aus Rücksicht auf Touristen werden nicht alle sinnvollen Schutzmaßnahmen durchgeführt.",
          "answer": "R"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Chancen und Gefahren einer Annäherung"
          },
          {
            "id": "b",
            "text": "Globale Entwicklung des Öko-Tourismus"
          },
          {
            "id": "c",
            "text": "Jagd nach neuen Krankheitserregern"
          }
        ],
        "answer": "a"
      }
    }
  },
  {
    "id": "lv-teil3-16",
    "title": "Sabbatical",
    "titleRu": "Творческий отпуск",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Die Bürotür hinter sich schließen und ganz lange nicht mehr öffnen, das ist laut einer Umfrage der Traum von mehr als der Hälfte aller Arbeitenden. Glaubt man dieser Befragung, so wünschen sich 58 Prozent eine längere Auszeit vom Job. Mit Waisenkindern basteln, um die Welt reisen oder ins Kloster ziehen: In Deutschland träumt jede zweite berufstätige Person vom sogenannten Sabbatjahr. Das Sabbatical ist ein Arbeitszeitmodell für einen längeren Sonderurlaub. Der Begriff kommt von dem hebräischen Wort schabat für aufhören oder ruhen. Er wurde ursprünglich für ein Forschungssemester für Professoren an US-amerikanischen Universitäten geprägt. Später übernahmen auch die europäischen Hochschulen das Modell solcher Auszeiten.\n\n2) Vergleichbare Regelungen entwickeln sich zunehmend auch in der Wirtschaft, insbesondere in größeren Unternehmen. Bei den Chefs hierzulande hält sich die Begeisterung für das Sabbatical allerdings in Grenzen. Im letzten Jahr boten weniger als zehn Prozent der deutschen Unternehmen ihren Angestellten eine längere Auszeit an, ermittelte das Bundesfamilienministerium.\n\n3) Oft scheitern die Pläne aber nicht am Vorgesetzten, sondern schon an der eigenen Risikobereitschaft: Was werden Kollegen, Nachbarn, Freunde sagen? Was passiert, wenn man wieder zurückkommt? Und kann man sich das überhaupt leisten? Im Folgenden erzählen drei, die es gewagt haben, von ihren Erlebnissen. Wie es ist, das Büro gegen die weite Welt zu tauschen, und was passiert, wenn man wieder nach Hause kommt.\n\n4) Lili Pavlovsky reiste zwei Jahre lang allein um die Welt. Sie habe jahrelang wahnsinnig viel gearbeitet. Dabei sei die Arbeit keineswegs ihr Lebensinhalt gewesen. Im Gegenteil, sie habe immer sehr viele andere Interessen und Träume gehabt, erzählt die Managerin. Nach 20 Arbeitsjahren bei einem großen PC- und Druckerhersteller hatten sich ihre gesammelten Urlaubstage und Überstunden auf zwei Jahre summiert. Ihr Vorgesetzter wollte, dass sie mit der Pause noch warten solle, aber für sie galt: jetzt oder nie. Einige prophezeiten ihr einen Karriereknick, andere waren schlicht fassungslos. Aber sie ließ sich nicht von ihrem Vorhaben abbringen. Sie arbeitete einen Nachfolger ein und machte ihren Job frei.\n\n5) Nichtstun stand allerdings nie auf Lilis Programm. Sie hatte die Idee zu einem Malprojekt mit Kindern in SOS-Kinderdörfern entwickelt und dafür sogar ihren Arbeitgeber als Sponsor gewonnen. Mit mehr als 250 Kindern aus vier Ländern entwarf und verkaufte sie Postkarten. Das habe wahnsinnig viel Spaß gemacht, schwärmt Lili. Es sei aber auch unheimlich aufwändig gewesen. Teilweise habe sie genauso häufig vor ihrem Laptop gesessen wie in ihrem alten Job. Zunächst wollte sie ein halbes Jahr unterwegs sein, aber schon bei der ersten Etappe wurde ihr klar, dass sechs Monate nicht ausreichen würden.\n\n6) Schließlich wurden daraus zwei Jahre, unter anderem in Indien, Chile, Bolivien, Peru, Südafrika. Mittlerweile arbeitet sie wieder in ihrem alten Unternehmen. Die Auszeit habe sie verändert, meint Lili. „Nicht, dass ich langsamer geworden wäre, aber ich glaube, dass ich relevante Dinge besser von unnötigen unterscheiden kann.“ Sie denke nun öfter: „Stopp, mach ruhig, es geht hier nicht um Menschenleben.“\n\n7) Dass sie allein gereist sei, sei nicht immer einfach gewesen, zumal sie auch ihren Freund in Deutschland zurückgelassen habe. Aber es sei schön gewesen, eigenständig entscheiden zu können, was man will. Dieses Gefühl sei ihr bei der Arbeit ein wenig abhandengekommen.\n\n8) Florian Maeder arbeitet als Autor fürs Fernsehen. Ihn inspirierte ein Besuch in Uganda zu seiner Auszeit. Sein Arbeitgeber kam seiner Bitte sofort nach. Er bot Florian sechs Monate lang ein halbes Gehalt an. Dafür sollte er drei Monate in Vollzeit arbeiten und drei Monate Auszeit nehmen.\n\n9) Er sei nicht der Typ, der länger als sieben Tage am Strand verbringen könne, meint Florian. Seine Option war ein ehrenamtliches Engagement mit Kindern. Zunächst habe er zwei Monate lang in einem Schulprojekt in Indien gearbeitet. Obwohl die Arbeit dort sehr straff durchorganisiert gewesen sei, habe er noch Zeit gehabt, seinen eigenen Interessen nachzugehen, erzählt er. Unvergesslich sei ihm etwa der Besuch des Taj Mahals geblieben. Nach zwei Monaten sei er weiter nach Nepal gereist. Dort habe er sich einen Monat lang in einem Waisenhaus um 20 Waisenkinder gekümmert. Auch hier kamen Touren in die Region nicht zu kurz: „Eine Woche lang bin ich mit dem Linienbus herumgefahren.“ Schließlich hat Florian in Neu-Delhi 200 Kinder in Englisch, Mathe und Kunst unterrichtet, mit ihnen gespielt und Ausflüge gemacht. Er habe bleibende Kontakte geknüpft: „Viele Eltern haben mich in ihre Hütten eingeladen. Noch heute schreiben wir uns.“\n\n10) Mit der Armut konfrontiert zu sein, sei anfangs eine Belastung gewesen, räumt Florian ein. Aber die Erfahrung habe ihn auch gestärkt. „Ich schätze mein Leben jetzt ganz anders und weiß wieder, dass ich nur Luxusprobleme habe. Gerade im Medienbereich ist es schön, von Zeit zu Zeit geerdet zu werden.“ Und wenn das Sabbatical kein Urlaub im klassischen Sinn gewesen sei, so habe es doch einen Erholungswert gehabt: „Während der gesamten Auszeit habe ich nicht an meine Arbeit gedacht. Die einzige E-Mail, die ich beantwortet habe, war die, in der mein Chef mir bestätigt hat, dass ich nach meiner Rückkehr Chefautor werden würde.“\n\n11) In Florians Umgebung sagen viele, dass seine Auszeit ihn positiv verändert habe. Das empfindet er auch so: „Ich dachte, dass ich spätestens nach drei Monaten wieder in meine alten Muster zurückfallen würde, aber nun wirkt die Auszeit nach sieben Monaten immer noch nach. Ich bin kreativer und gelassener geworden. Eine schlechte Folge oder miese Quoten bringen mich nicht mehr so schnell aus der Ruhe. Wenn ich heute Stress im Büro habe, schaue ich mir die Fotos aus Indien und Nepal an. Die Ausgeglichenheit wird sicherlich nicht ewig halten, aber daran kann man ja arbeiten: Die Pläne für meine nächste Auszeit reifen schon.“\n\n12) Nesrin Yilmaz ist freiberuflich tätig. Während ihrer Auszeit hat sie vier Monate in New York ehrenamtlich für ein Kunstprojekt mit Jugendlichen, das von Politikern und Promis gesponsert wurde, gearbeitet. „Dort habe ich das gemacht, was auch in Deutschland mein Beruf ist: Büros gestalten. In der restlichen Zeit habe ich die Stadt erkundet, bin mit meinen Kollegen auf Vernissagen gegangen und habe viele interessante und liebenswerte Menschen kennengelernt. Anschließend habe ich einen Monat lang in einem Kloster in Tennessee gewohnt. Dort habe ich gegen Kost und Logis im Büro der Nonnen gearbeitet.“\n\n13) Nesrin hat zwei Töchter, 20 und 22 Jahre alt. Sie waren nicht wirklich begeistert, als ihre Mutter ihnen von ihren Plänen erzählte. Einerseits fanden sie es toll, dass sie fünf Monate in den USA leben wollte, andererseits hatten sie das Gefühl, von ihr allein gelassen zu werden. Die Reaktionen von Freunden und Bekannten haben es Nesrin nicht leichter gemacht. Viele hätten sie zwar unterstützt und sie für ihren Mut bewundert, andere seien aber auch neidisch oder entsetzt gewesen: „Wie kannst du deine Kinder allein lassen?“ „Ich bin vor schlechtem Gewissen fast zersprungen, obwohl meine Töchter erwachsen sind und sich gerade ihr eigenes Leben aufbauen.“\n\n14) Der Aufenthalt in New York war sehr teuer, und Nesrin musste ihre Rentenreserven antasten. Bereut hat sie die Auszeit dennoch keine Sekunde. Sie sei mutiger geworden, packe Dinge leichter und schneller an. Und sie werde demnächst ihr erstes Organisationsseminar auf Englisch halten. Das habe sie sich vorher nicht getraut. Nesrin ist dankbar und auch ein wenig stolz auf sich.",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "In Deutschland stehen die meisten großen Firmen dem Sabbatjahr eindeutig positiv gegenüber.",
          "answer": "F"
        },
        {
          "n": 14,
          "text": "Häufig fehlt es den Angestellten an Mut, um eine Auszeit in die Tat umzusetzen.",
          "answer": "R"
        },
        {
          "n": 15,
          "text": "Für Frau Pavlovsky stand jahrelang die Arbeit eindeutig im Vordergrund.",
          "answer": "F"
        },
        {
          "n": 16,
          "text": "Frau Pavlovskys Kinderdorf-Aktion wurde finanziell von ihrer Firma unterstützt.",
          "answer": "R"
        },
        {
          "n": 17,
          "text": "Während der zweijährigen Auszeit lernte Frau Pavlovsky, Prioritäten zu setzen.",
          "answer": "R"
        },
        {
          "n": 18,
          "text": "Florian Maeder sammelte in Uganda Material für einen Dokumentarfilm.",
          "answer": "X"
        },
        {
          "n": 19,
          "text": "Wegen des dichten Arbeitsprogramms blieb Florian Maeder bei dem indischen Schulprojekt zu wenig Zeit für Besichtigungen.",
          "answer": "F"
        },
        {
          "n": 20,
          "text": "Beruflich hat Florian Maeder die Auszeit keineswegs geschadet.",
          "answer": "R"
        },
        {
          "n": 21,
          "text": "Florian Maeder hat seine Vorhaben für ein weiteres Sabbatjahr schon mit seinem Arbeitgeber besprochen.",
          "answer": "X"
        },
        {
          "n": 22,
          "text": "Nesrins Kinder nahmen die Pläne ihrer Mutter mit gemischten Gefühlen auf.",
          "answer": "R"
        },
        {
          "n": 23,
          "text": "Um ihre Auszeit zu finanzieren, musste Nesrin Yilmaz auf ihre Ersparnisse zurückgreifen.",
          "answer": "R"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Arbeitszeitmodelle in deutschen Unternehmen"
          },
          {
            "id": "b",
            "text": "Das Sabbatjahr aus Unternehmersicht"
          },
          {
            "id": "c",
            "text": "Sabbatical - Karriereknick oder Bereicherung?"
          }
        ],
        "answer": "c"
      }
    }
  },
  {
    "id": "lv-teil3-17",
    "title": "Johan Frederich Böttger (Porzellan)",
    "titleRu": "Иоганн Фридрих Бёттгер и фарфор",
    "instructions": "Lesen Sie den Text. Entscheiden Sie für jede Aussage (13–23): Richtig (R), Falsch (F) oder steht das Nicht im Text (X)? Beantworten Sie zum Schluss die Frage zur Überschrift (24).",
    "passage": "1) Bereits seit der Hochblüte der westchinesischen Kulturen (1122 bis 770 v. Chr.) ist Porzellan als Produkt der Chinesen bekannt. Porzellan wurde in China nicht erfunden, sondern gilt als Ergebnis eines langen Entwicklungsprozesses. Auf mühevollen Wegen gelangten Porzellanteile ab dem 13. Jahrhundert durch Kaufleute, Forscher und Weltreisende wie Marco Polo nach Europa. Erst seit dem 17. Jahrhundert wurde Porzellan hauptsächlich über Holland importiert. Die Herstellung des damals sehr kostbaren Materials blieb jedoch das Geheimnis der Chinesen – in Europa musste es daher neu erfunden werden.\n\n2) In Sachsen wurde das erste Porzellan im 18. Jahrhundert hergestellt. Der Porzellanmanufaktur Meißen, die vor 300 Jahren gegründet wurde, kam dabei eine Vorreiterrolle zu. Dieser Erfolg ist Johann Friedrich Böttger zu verdanken, dessen Namen heute kaum einer mehr kennt. Als er 1701 in einer öffentlichen Vorführung zwei Silbermünzen in Gold verwandelte, konnte der damalige Apothekerlehrling noch nicht die Folgen seines Tuns abschätzen. Die Möglichkeit, selbst Gold herstellen zu können, und damit die Hoffnung auf großen Reichtum machten Böttger in den Augen der Mächtigen begehrenswert. Deshalb wurde er zum Gejagten. Da Gold sich aber nach heutiger Erkenntnis nicht künstlich herstellen lässt, ist anzunehmen, dass Böttger an jenem Tag höchstwahrscheinlich nur einen Taschenspielertrick zeigte. Ein Jahr nach der verhängnisvollen Vorführung fand sich Böttger als Gefangener von August dem Starken am sächsischen Hof wieder.\n\n3) Dieser Herrscher war eine schillernde Figur. Der Kunst und den Frauen verfallen, zelebrierte er höfische Prachtentfaltung, baute prunkvolle Schlösser und gab sich einer ausgeprägten Sammelleidenschaft hin. Nicht zu vergessen seine ausgedehnten Kriegszüge, die Unsummen an Geld verschlangen. Die Folgen bekam der bedauernswerte Böttger zu spüren. In einem Labor eingekerkert, experimentierte er verzweifelt, um vielleicht tatsächlich den Stein der Weisen zu finden – das Geheimnis der Golderschaffung.\n\n4) Alle bemühten sich, Böttger den Aufenthalt so angenehm wie möglich zu machen. Im sogenannten „Goldhaus“ nah beim Residenzschloss an der Stadtbefestigung konnte er fürstlich residieren. Er hatte ein eigenes Billardzimmer und wurde direkt aus der Hofküche beliefert. Mittags und abends gab es fünf Gerichte nebst Wein und Bier für den vermeintlichen Goldmacher und seine Gäste. Er galt als gut aussehender, unterhaltsamer Gesellschafter, veranstaltete rauschende Feste und spielte gern um Geld, auch mit den häufiger anwesenden Hofdamen. Nur Gold konnte er nicht machen.\n\n5) Langsam wurde August der Starke ungeduldig. Böttger musste Angst haben, denn Berichte über erfolglose Alchemisten, die man schwer bestraft oder gar gehängt hatte, häuften sich. Böttger machte in diesen Tagen Bekanntschaft mit einem Wissenschaftler namens Tschirnhaus, der sich mit Glas beschäftigte. Für diese drei Männer, August, Böttger und Tschirnhaus, sollte bald schon das Porzellan zur Obsession werden.\n\n6) Bis zum damaligen Zeitpunkt wurde das „weiße Gold“ in millionenfacher Stückzahl über Holland aus China und Japan importiert. Jeder Fürstenhof, der etwas auf sich hielt, brauchte eine eigene Porzellansammlung, für die sogar eigene Gebäude im asiatischen Stil errichtet wurden. Selbst als die einheimischen Porzellanwaren in späteren Jahren die chinesischen an Qualität übertrafen, wurden sie für die chinabegeisterten Fürstenhöfe mit fernöstlichen Motiven wie Pagoden bemalt. Um diesen Markt zu bedienen, suchte man überall in Europa nach einem Weg, Porzellan zu produzieren, um als Erster die vielversprechenden Gewinne einzufahren.\n\n7) Die Aussicht, das asiatische Monopol zu brechen, um seinerseits ein europäisches zu errichten, war für August den Starken ein faszinierender Gedanke. Durch seinen verschwenderischen Lebenswandel und den gescheiterten Traum von Sachsen als Großmacht hatte er den Staat ruiniert. Als schließlich auch noch schwedische Truppen sein Land besetzten, schien der Monarch vor dem Aus zu stehen.\n\n8) Böttger hatte ihm zwar versprochen, Gold zu machen, doch konnte er dieses Versprechen nicht einlösen. Nach einigen Fluchtversuchen und auch um ihn vor den fremden Truppen im Land zu schützen, wurde er nach Meißen auf die Albrechtsburg gebracht. Dort sollte er zusammen mit Tschirnhaus an der Herstellung von Porzellan arbeiten. Wenn er schon kein Gold machen konnte, sollte er wenigstens auf diesem Gebiet Erfolge vorweisen.\n\n9) Als nach einigen Anfangserfolgen klar wurde, dass die Entschlüsselung des Rätsels in greifbare Nähe gerückt war, wurde daher allen Beteiligten strengste Geheimhaltung auferlegt. Während Böttger zunächst in seinem Gefängnis in Meißen blieb, forschte Tschirnhaus in Dresden weiter, und zeitgleich wurden an einem dritten Ort Experimente mit Brennöfen durchgeführt. Spione sollten auf keinen Fall hinter das Geheimnis kommen. 1707 gelang es der Gruppe schließlich zum ersten Mal, ein Gefäß aus Hartporzellan zu erzeugen.\n\n10) Als Tschirnhaus, der die Unternehmungen bisher geleitet hatte, im Jahr darauf verstarb, dauerte es zehn Monate, bis August der Starke Böttger als Nachfolger einsetzte. Es galten weiterhin höchste Geheimhaltungsmaßnahmen: So erfuhren die angestellten Arbeiter immer nur das Nötigste über den Arbeitsschritt, den sie ausführten, damit sie nicht zu viel an Dritte verraten konnten. Die Lehmgrube, in der das verwendete Kaolin gefördert wurde, durfte von Unbefugten nicht betreten werden. Auf den Export des Rohstoffs stand sogar die Todesstrafe.\n\n11) Am 23. Januar 1710 wurde schließlich die „Königlich-Polnische und Kurfürstlich-Sächsische Porzellanmanufaktur“ aus der Taufe gehoben. Die Geheimhaltung wurde nach wie vor aufrechterhalten. Um das erzeugte weiße Gold von Kopien unterscheiden zu können, wurde es mit dem Symbol der gekreuzten Schwerter gekennzeichnet. Die gekreuzten Schwerter standen für die Schwerter, die August der Starke als Oberhaupt des sächsischen Kurstaates im Wappen führte.\n\n12) Böttger, der sich bei der Gründung der Manufaktur noch immer in Haft befand, wurde 1714 schließlich freigelassen, jedoch unter der Auflage, als Geheimnisträger Sachsen nicht verlassen zu dürfen. In seinen letzten Lebensjahren nahm er seine Experimente zur Herstellung von Gold wieder auf, was ihm auch diesmal kein Glück brachte. Er starb am 13. März 1719 an den Folgen einer Vergiftung, die er sich bei den Arbeiten in seinem Labor zugezogen hatte. Auch wenn er mit seinen Versuchen, das Edelmetall Gold künstlich zu erzeugen, gescheitert war, sollte er als Erfinder des „weißen Goldes“ in die Geschichtsbücher eingehen.",
    "exercise": {
      "kind": "rfx",
      "statements": [
        {
          "n": 13,
          "text": "Johann Friedrich Böttger täuschte bei einem Auftritt vor, aus Silber Gold erzeugen zu können.",
          "answer": "R"
        },
        {
          "n": 14,
          "text": "Unter Arrest wurde Böttger zur Erforschung der Goldherstellung gezwungen.",
          "answer": "R"
        },
        {
          "n": 15,
          "text": "Böttger genoss einen ausschweifenden Lebensstil auf Kosten des Herrschers.",
          "answer": "R"
        },
        {
          "n": 16,
          "text": "Asiatisches Porzellan war als Statussymbol bei europäischen Adeligen sehr begehrt.",
          "answer": "R"
        },
        {
          "n": 17,
          "text": "Die Qualität des europäischen Porzellans reichte nicht an die des asiatischen Porzellans heran.",
          "answer": "F"
        },
        {
          "n": 18,
          "text": "August der Starke hoffte darauf, sein Reich durch die Herstellung von Porzellan sanieren zu können.",
          "answer": "R"
        },
        {
          "n": 19,
          "text": "1703 wurde Böttger auf der Flucht in Prag aufgegriffen und zurück in den Kerker gebracht.",
          "answer": "F"
        },
        {
          "n": 20,
          "text": "Schließlich lüftete Böttger im Alleingang das Geheimnis der Porzellanherstellung.",
          "answer": "F"
        },
        {
          "n": 21,
          "text": "Zeitweise wurden die Forschungen in getrennten Laboren durchgeführt.",
          "answer": "R"
        },
        {
          "n": 22,
          "text": "Um das Geheimnis der Porzellanherstellung zu schützen, blieb Böttger bis an sein Lebensende an Sachsen gebunden.",
          "answer": "R"
        },
        {
          "n": 23,
          "text": "Böttger hatte seine Gesundheit durch seine Experimente mit chemischen Substanzen ruiniert.",
          "answer": "R"
        }
      ],
      "headline": {
        "n": 24,
        "prompt": "Welche Überschrift passt am besten zum Text?",
        "options": [
          {
            "id": "a",
            "text": "Die berühmtesten Porzellanmanufakturen Europas"
          },
          {
            "id": "b",
            "text": "Drei Männer und das weiße Gold"
          },
          {
            "id": "c",
            "text": "Goldherstellung im 18. Jahrhundert"
          }
        ],
        "answer": "b"
      }
    }
  }
]
