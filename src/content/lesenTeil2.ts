import type { LesenTask } from '../types'

// Leseverstehen Teil 2 — Zuordnung: match each question (7–12) to the paragraph
// (A–E) that answers it. 21 real telc C1 texts from LV2. Answers the source key left
// unclear were resolved by close reading of the text (marked `resolved: true`).

export const lesenTeil2Tasks: LesenTask[] = [
  {
    "id": "lv-teil2-01",
    "title": "Elektroautos (Was ist ein Artega?)",
    "titleRu": "Электромобили",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Die Autos heißen Mia, Stromos oder Think. Nischenanbieter drängen mit rein batteriebetriebenen Kleinstfahrzeugen auf den deutschen Markt. An Forschungsinstituten und in Großkonzernen werden immer noch Prototypen getestet, neue Fahrzeugtechnologien erprobt. Mehrere Hersteller bieten bereits Elektro-Kleinfahrzeuge zum Kauf an. Mit dem sogenannten Tesla ist bereits ein Sportwagen erhältlich. Wenn ein Hersteller mit einer Kleinserie an den Markt geht, bedeutet das noch nicht, dass er das in der Qualität, in der Stückzahl und zu Preisen tun kann, die wir ansonsten gewohnt sind. Richtig und wichtig ist, dass dadurch Elektromobilität erstmalig erfahrbar wird. Vom aktuellen Entwicklungsstatus zu einer wirklichen Serienproduktion ist es noch ein erheblicher Entwicklungsschritt. Die Randbedingungen dafür waren noch nie so günstig wie heute. Heute zwingen uns die Treibstoffpreise, die Umweltsituation und die verfügbaren Energieressourcen dazu, stärker an neue Fahrzeuggenerationen heranzugehen. Mit unserer heutigen Mobilität haben wir einen sehr hohen Standard erreicht. Jeder kann mit seinem Auto morgens zum Brötchenholen fahren, unmittelbar danach eine Strecke von 800 oder 1000 Kilometern zurücklegen und dabei nur ein- oder zweimal tanken. Der Besitz eines Autos ist nach wie vor ein hohes Gut. Es wird aber in den nächsten zwanzig Jahren einen Paradigmenwechsel geben. Gerade die junge Generation wird nicht unbedingt ein Auto besitzen wollen, aber trotzdem mobil sein. Man kann die Strecke, die man täglich zurücklegt, ja auch in einem Auto bewältigen, das man sich mit anderen Fahrern teilt. Für die Urlaubsreise leiht man sich dann entweder ein ganz anderes Auto oder man reist von vornherein mit Bus, Bahn oder Flugzeug.\n\nB) Forscher befassen sich sowohl mit der technologischen Seite von Elektrofahrzeugen als auch mit der Frage, wie der elektomobile Verkehr der Zukunft aussieht. Für das letztgenannte Forschungsfeld steht die Modellregion Bremen-Oldenburg, die über das Fraunhofer-Institut für Fertigungstechnik und Angewandte Materialforschung in Bremen koordiniert wird. Untersucht werden beispielsweise Car-Sharing-Konzepte in Verbindung mit Elektroautos. Wissenschaftler arbeiten dabei an folgendem Phänomen: Von den in bundesdeutschen City-Bereichen vorhandenen Pkws sind im Schnitt lediglich zehn Prozent in Bewegung. 90 Prozent stehen geparkt am Straßenrand und könnten anderweitig genutzt werden.\n\nC) Etablierte Automobilkonzerne testen in Deutschland ihre ersten Elektromobile gemeinsam mit großen Energieversorgern. Denn die Fahrzeuge selbst sind zwar emissionsfrei, nicht aber die Stromerzeugung. Man geht dabei auch der Frage nach, welcher Strommix für Elektrofahrzeuge ideal wäre. Aus umwelttechnischer Sicht ist es am sinnvollsten, wenn der Fahrstrom aus erneuerbaren Quellen stammt. Aber selbst wenn man sich den Strom noch aus anderen Quellen nimmt, entsteht gegenüber fossilen Brennstoffen im Elektroauto noch ein CO2-Vorteil. Wenn es gelingt, die Batterietechnik so weit zu entwickeln, dass der erzeugte Strom unmittelbar gespeichert werden kann, entsteht der kürzeste Weg von der Erzeugung bis zum Rad und damit die beste Wirkungsgradkette. Die derzeit verfügbare Akkutechnologie limitiert die Reichweite bisher realisierter Elektrofahrzeuge, birgt jedoch noch Potenzial. Die Batterie, die derzeit 120 Kilometer schafft, wird auf 250 Kilometer verbessert werden können. Daneben laufen Versuche, die Materialien in den Zellen grundlegend zu verändern. Dabei geht es um die elektrochemische Funktionsweise der Batterie. In Laborversuchen konnten bereits höhere Energiedichten als bisher erreicht werden. Bis diese neuen Konzepte aber marktverfügbar sind, werden nach vorsichtigen Schätzungen noch einmal zehn Jahre vergehen.\n\nD) Das Fraunhofer Institut hat ein sehr sportliches Fahrzeug als Testplattform gewählt – den Artega, der seiner äußeren Form nach einem klassischen Sportwagen ähnelt. Grundsätzlich sollte aber ein Fahrzeug je nach Anwendung entwickelt werden. Viele Firmen nehmen zunächst ein bestehendes Auto und rüsten dieses elektrisch um. Das ist keine langfristige Lösung. Trotzdem ist es richtig, zu sagen: \"Lasst uns sofort anfangen und nicht erst in deutscher Gründlichkeit einige Jahre nur konstruieren und überlegen, was eigentlich herauskommen könnte.\" Künftige Elektrofahrzeuge werden aber nicht mehr so viel mit den Autos zu tun haben, die wir heute kennen. Es stellt sich demnach die Frage, wie Elektrofahrzeuge der Zukunft aussehen. Heutige Elektrofahrzeuge haben meist einen zentralen Elektromotor, der zwei von vier Rädern antreibt. Idealerweise lassen sich alle vier Räder einzeln gezielt beschleunigen oder abbremsen, wodurch die Sicherheit und Fahrdynamik erhöht würde. Ein Radnabenmotor beispielsweise erlaubt einen völlig neuen Fahrzeugaufbau, weil dadurch Platz in der Fahrzeugmitte frei wird.\n\nE) Werfen wir zum Schluss noch einen Blick auf die Entwicklung von Elektroautos in anderen Ländern. In Fernost und Amerika geht man sehr pragmatisch an das Thema Elektromobilität heran. Einzelne Firmen haben in der Batterietechnik derzeit die Nase vorn, in Deutschland werden aber gerade die Kräfte gebündelt. Ich bin überzeugt, dass wir den Rückstand in kurzer Zeit aufholen können. Dazu müssen wir aber sehr konsequent vorgehen. Dass wir Autos und Elektroantriebe bauen können, hat Deutschland in den letzten zehn Jahren gezeigt. Aber das Thema Batterien ist stark vernachlässigt worden, bis hin zum Nachwuchs: Zahlreiche Lehrstühle für Elektrochemie mussten in den vergangenen zwanzig Jahren schließen. Dennoch gehen Experten einhellig davon aus, dass bis zum Jahr 2020 über eine Million Elektroautos in Deutschland zugelassen sein werden.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Beschreiben die Autoren die technischen Spezifikationen zukünftiger Elektroautos?",
          "answer": "D"
        },
        {
          "n": 8,
          "prompt": "Betonen die Autoren, dass die Möglichkeiten der momentan verwendeten Akkus noch nicht ausgeschöpft sind?",
          "answer": "C"
        },
        {
          "n": 9,
          "prompt": "Erläutern die Autoren Varianten moderner Fahrzeugnutzung?",
          "answer": "A"
        },
        {
          "n": 10,
          "prompt": "Geben die Autoren eine Prognose zur Anzahl zukünftig zugelassener Elektroautos?",
          "answer": "E"
        },
        {
          "n": 11,
          "prompt": "Heben die Autoren das ungleiche Verhältnis von abgestellten zu verwendeten Autos hervor?",
          "answer": "B"
        },
        {
          "n": 12,
          "prompt": "Wird die Stromgewinnung für den Antrieb von Elektroautos problematisiert?",
          "answer": "C",
          "resolved": true
        }
      ]
    }
  },
  {
    "id": "lv-teil2-02",
    "title": "Beifahrer (Dann geh doch zu Fuß, Schatz)",
    "titleRu": "Пассажиры",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Beifahrer können nervig sein. Aber sind sie auch gefährlich? Mal knallt ein mit einem Paar besetzter Mercedes gegen eine Garagenwand, mal stoppt die Polizei einen Raser, der als Grund für die Raserei einen heftigen Ehestreit im Auto angibt. Streit mit dem Beifahrer ist ein notorisches Motiv in den Berichten der Verkehrspolizei. Glücklicherweise kommt es nicht immer zu Unfällen. Der Zustand der Fußmatte des Beifahrers verrät manchmal etwas über das Ausmaß der Anspannung. In der Fußmatte finden sich faustgroße Löcher, exakt an der Stelle, wo der Beifahrer immer „mitbremst“. Die durchlöcherte Matte wäre ein geeignetes Logo für den Club der verängstigten Beifahrer, den es allerdings (noch) nicht gibt. Die Jahrestreffen wären erfüllt von Jammern und Wehklagen über rücksichtslose oder unbelehrbare Fahrer. Wird nicht jeder wohlgemeinte Hinweis auf ein Tempolimit vom Fahrer als Fundamentalkritik gewertet? Registriert er nicht jedes Zusammenzucken und antwortet mit Schimpftiraden? Angst um ihr Leben haben auch Leute, die es aushalten müssen, dass der Führerschein-Neuling zeigen will, was er draufhat.\n\nB) Doch wir Fahrer haben gute Gründe, manchen Beifahrer zum Teufel zu wünschen. Ich kenne das aus eigener Erfahrung. Muss meine liebe Gattin, die am Steuer selbst eine Schnarchtüte und Sonntagsfahrerin ist, ihr altes Autoritätsproblem ausgerechnet auf dem Beifahrersitz aufarbeiten? Und immer diese ätzenden Besserwisser-Sprüche, ausgerechnet von ihr: „Grüner wird's nicht, Schatz“ oder „Schönen Gruß vom Getriebe“. Es stimmt ja, dass man manchmal etwas sportlich unterwegs ist – aber wo bleibt das Vertrauen? Und dieses theatralische Verkrampfen, wenn man mal etwas zügig durch die Kurve fährt. Für die einen ist die gemeinsame Autofahrt pures Vergnügen, für den anderen purer Stress. Verstehen Sie mich nicht falsch: Meine Frau und ich sind seit 16 Jahren verheiratet und im normalen Leben ein eingespieltes Team. Aber im Auto wird unsere Ehe auf eine harte Probe gestellt.\n\nC) Die Beifahrerfrage ist bedauerlicherweise ein wenig beachtetes Thema der Verkehrssicherheit. Welche Folgen es für den Fahrer hat, wenn ein technisches Problem die Sicherheit beeinträchtigt, wird bis ins Kleinste untersucht. Doch was passiert, wenn der Nebenmann das Problem ist – hierbei handelt es sich weitgehend um Terra inkognita der Verkehrspsychologie. Untersuchungen zur Rolle des Beifahrers als Verkehrsteilnehmer sind rar und wenig aussagekräftig. Dabei werden in den Blechkisten Machtspiele vom Feinsten ausgetragen. Soziologen beschreiben das Auto als ein dynamisches soziales System auf Rädern, in dem die sozialen Beziehungen einen bedeutsamen Einfluss auf das Fahren haben können. Bernhard Schlag, Verkehrspsychologe an der TU Dresden, hat die psychologischen und soziologischen Aspekte des Zusammenspiels von Fahrer und Beifahrer untersucht.\n\nD) Beifahrer, so das Ergebnis, können zur Verkehrssicherheit beitragen oder aber diese bedrohen. Darüber sollten wir einmal nachdenken. Ist nicht das schönste Beispiel für die ambivalente Wirkung, die ein Beifahrer erzielen kann, der Beifahrerschlaf? Wenn ich als Fahrer das Vertrauen meines Mitreisenden spüre, bin ich glücklich. Gleichzeitig wirkt die Gleichmäßigkeit des Atmens auch beruhigend auf mich. Möglicherweise kann dieser Effekt so stark sein, dass ich von dem Schlafenden angesteckt werde und selber einnicke. Und der Sekundenschlaf ist zu Recht gefürchtet: Nach Schätzungen des Deutschen Verkehrssicherheitsrats werden sehr viele Unfälle auf Autobahnen durch Sekundenschlaf verursacht. Anderes Beispiel: der Griff ins Lenkrad. Schlimmer kann der Beifahrer den Fahrer nicht bevormunden als durch eine spontane Lenkhilfe; zum Beispiel, wenn der Abstand zu einem parkenden Auto zu gering scheint. Und doch war es just eine solche „Untat“, die vor zwei Jahren einen Kollegen meines Vaters, Jens Weinrich, zu meinem Helden machte. Weinrich war als Beifahrer mit meinem Vater unterwegs, als dieser plötzlich einen Schwächeanfall erlitt und das Bewusstsein verlor. Weinrich griff geistesgegenwärtig ins Lenkrad und steuerte mit mühevollen Verrenkungen das Auto sicher an den Straßenrand. Sein reaktionsschnelles Eingreifen verhinderte nicht nur ein Unglück, es zeigt auch, dass man tatsächlich nicht pauschal sagen kann, welches Beifahrerverhalten die Sicherheit fördert oder diese eher bedroht.\n\nE) Dass sich das Verhalten eines Beifahrers so schwer vorhersehbar auf den Fahrer, seine Fahrweise und die Verkehrssicherheit auswirkt, liegt in der Psyche der Beteiligten. Erfordert jedoch die Verkehrssituation die volle Konzentration des Fahrers, so kommt es oft zu Aufmerksamkeitskonflikten. Norbert Bremer, Sozialpsychologe an der Universität Siegen, sagt: „Fühlt der Fahrer sich durch das Verhalten des Beifahrers dann noch in seinem Stolz gekränkt, führt das schnell zu Fehlreaktionen.“ Am gefährlichsten erscheint die sogenannte Reaktanz als Antwort auf die unerwünschte Einflussnahme durch den Beifahrer: „Jetzt erst recht“ (rasen, schnelle Kurven fahren, überholen)! Es geht schließlich ums Äußerste: die Einengung der Freiheit. Dem bibbernden Beifahrer kann man da nur mit auf den Weg geben: Nicht die Kompetenz des Fahrers infrage stellen! Den Fahrstil nicht kritisieren! Weder Angst noch Unbehagen zeigen. Streit vermeiden, stattdessen loben. Und weiterhin Löcher in die Fußmatte bremsen! „Beifahrerangstseminare“, so stelle ich erstaunt fest, gibt es im Gegensatz zu Flugangstseminaren noch nicht.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Solidarisiert sich der Autor mit den Fahrern?",
          "answer": "B"
        },
        {
          "n": 8,
          "prompt": "Kritisiert der Autor die Forschungslage?",
          "answer": "C"
        },
        {
          "n": 9,
          "prompt": "Möchte der Autor auf einen Zwiespalt aufmerksam machen?",
          "answer": "D"
        },
        {
          "n": 10,
          "prompt": "Drückt der Autor Bewunderung aus?",
          "answer": "D"
        },
        {
          "n": 11,
          "prompt": "Spricht der Autor Empfehlungen aus?",
          "answer": "E"
        },
        {
          "n": 12,
          "prompt": "Wird der Autor persönlich?",
          "answer": "B"
        }
      ]
    }
  },
  {
    "id": "lv-teil2-03",
    "title": "Essstile (Sag mir, was du isst...)",
    "titleRu": "Стили питания",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) „Sag mir, was du isst, und ich sage dir, wer du bist.“ Dieser Satz des französischen Gastrosophen Jean Anthelme Brillat-Savarin aus dem Jahr 1826 hat heute mehr Gültigkeit denn je. Früher war das Essen vor allem dazu da, satt zu werden. In Zeiten des Überflusses ist es jedoch zu einem Statussymbol und einem Mittel der Identitätsstiftung geworden. Wir definieren uns darüber, was auf unseren Teller kommt – oder eben nicht. Ob Veganer, Flexitarier, Frutarier oder Freeganer: Die Wahl des Essstils ist ein Bekenntnis. Sie zeigt, zu welcher Gruppe man gehören möchte und von wem man sich abgrenzt. Essen ist nicht mehr nur Nahrungsaufnahme, es ist Religion, Politik und Weltanschauung zugleich. Wer heute Fleisch isst, muss sich fast schon rechtfertigen. Wer keines isst, wird in manchen Kreisen immer noch belächelt. Die Fronten sind verhärtet.\n\nB) Soziologen beobachten, dass Ernährung zunehmend die Funktion übernimmt, die früher Kleidung oder Musikgeschmack innehatten: Sie dient der Distinktion. In einer unübersichtlichen Welt bietet der eigene Speiseplan Halt und Orientierung. Man zeigt: Ich habe Prinzipien, ich lebe bewusst, ich übernehme Verantwortung. Dabei geht es oft weniger um den Geschmack als um die Moral. Der Verzicht wird zur Tugend stilisiert. Besonders in akademischen, urbanen Milieus ist eine kritische Auseinandersetzung mit Nahrungsmitteln fast schon Pflicht. Wer billiges Discounterfleisch kauft, gilt als unaufgeklärt oder ignorant. Der demonstrative Konsum von Bio-Produkten, Superfoods und fair gehandeltem Kaffee signalisiert hingegen kulturelles Kapital und moralische Überlegenheit.\n\nC) Doch die Vielfalt der Ernährungsweisen kann auch überfordern. Der moderne Esser steht täglich vor unzähligen Entscheidungen. Ist die Avocado ökologisch vertretbar, auch wenn sie aus Übersee kommt und viel Wasser verbraucht? Ist der Soja-Joghurt wirklich besser als der aus Kuhmilch, wenn für den Anbau Regenwald gerodet wurde? Die Zusammenhänge sind global und komplex, einfache Antworten gibt es kaum. Das führt bei vielen Menschen zu Verunsicherung. Die Sehnsucht nach einfachen Regeln und klaren Verboten ist daher groß. Ernährungsgurus und Diät-Ratgeber, die den einen wahren Weg versprechen, haben Hochkonjunktur. Sie liefern ein Korsett, das in der modernen Beliebigkeit Halt verspricht.\n\nD) Interessant ist dabei auch ein Blick auf die verschiedenen „Stämme“ der Ernährungswelt. Da sind zum Beispiel die Freeganer, die aus politischem Protest gegen die Wegwerfgesellschaft Lebensmittel aus Müllcontainern retten („Containern“). Für sie ist Konsumverzicht ein politischer Akt. Ganz anders die „Paleo“-Anhänger, die sich an der Steinzeit orientieren und nur das essen wollen, was es schon vor dem Ackerbau gab: Fleisch, Fisch, Nüsse, Beeren. Sie suchen das Ursprüngliche, Natürliche. Oder die „Clean Eater“, die industrielle Verarbeitung ablehnen und alles frisch kochen. Hinter jedem dieser Stile steht ein ganzes Wertesystem, eine Vorstellung davon, wie die Welt sein sollte.\n\nE) Ernährungswissenschaftler warnen jedoch davor, das Essen zu sehr zu ideologisieren. Essen sollte in erster Linie Genuss sein und den Körper mit Nährstoffen versorgen. Wenn die Beschäftigung mit dem Essen zwanghafte Züge annimmt, sprechen Experten von „Orthorexia nervosa“ – der krankhaften Fixierung auf gesundes Essen. Betroffene verbringen Stunden damit, ihre Mahlzeiten zu planen und Lebensmittel zu prüfen. Der soziale Aspekt des Essens – das gemeinsame Genießen, das Gesellige – bleibt dabei oft auf der Strecke. Ein entspannter Umgang mit dem Thema wäre wünschenswert. Denn am Ende ist der Mensch ein \"Allesfresser\", der biologisch gesehen sehr flexibel ist. Vielleicht ist gerade diese Flexibilität unser Erfolgsrezept – und nicht die strenge Einhaltung selbstauferlegter Regeln.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Beschreiben die Autoren eine historische Entwicklung von Ernährungsstilen?",
          "answer": "A",
          "resolved": true
        },
        {
          "n": 8,
          "prompt": "Betonen die Autoren die gesellschaftliche Relevanz der Ernährung?",
          "answer": "B"
        },
        {
          "n": 9,
          "prompt": "Erläutern die Autoren die ideologischen Hintergründe bestimmter Ernährungsgewohnheiten?",
          "answer": "D"
        },
        {
          "n": 10,
          "prompt": "Geben die Autoren Ratschläge für eine gesunde Ernährung?",
          "answer": "E",
          "resolved": true
        },
        {
          "n": 11,
          "prompt": "Heben die Autoren hervor, dass Ernährung zur sozialen Abgrenzung genutzt wird?",
          "answer": "B"
        },
        {
          "n": 12,
          "prompt": "Wird die Komplexität moderner Ernährungsentscheidungen thematisiert?",
          "answer": "C"
        }
      ]
    }
  },
  {
    "id": "lv-teil2-04",
    "title": "Ehrenamt (Tue Gutes und sprich darüber?)",
    "titleRu": "Волонтёрство",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Deutschland ist ein Land der Vereinsmeier, heißt es oft spöttisch. Doch hinter den Vereinen steckt eine gewaltige Kraft: das Ehrenamt. Millionen Bürger engagieren sich in ihrer Freizeit unentgeltlich für die Gesellschaft. Sei es bei der Freiwilligen Feuerwehr, im Sportverein, in der Flüchtlingshilfe oder im Besuchsdienst für Senioren. Ohne diesen Einsatz würde das öffentliche Leben in vielen Bereichen zusammenbrechen. Doch das klassische Bild vom selbstlosen Helfer, der im Stillen wirkt, wandelt sich. Das „neue Ehrenamt“ ist projektbezogener, zeitlich befristeter und ergebnisorientierter. Die Menschen wollen nicht mehr lebenslang Kassierer im Kaninchenzüchterverein sein, sondern konkret etwas bewegen – und dabei auch etwas für sich selbst mitnehmen, sei es Kompetenzerweiterung oder soziale Kontakte.\n\nB) Die Motive für ein Engagement sind vielfältig. Altruismus spielt natürlich eine Rolle, der Wunsch, etwas zurückzugeben oder Missstände zu lindern. Aber auch egoistische Motive sind legitim und weit verbreitet: Man möchte neue Leute kennenlernen, sich gebraucht fühlen, Fähigkeiten trainieren, die auch im Beruf nützlich sein können. Personalchefs sehen ehrenamtliches Engagement im Lebenslauf heute gerne, zeugt es doch von Sozialkompetenz und Leistungsbereitschaft. Für junge Leute ist das Freiwillige Soziale Jahr (FSJ) oft eine wichtige Orientierungsphase zwischen Schule und Beruf. Senioren wiederum finden im Ehrenamt eine sinnvolle Aufgabe nach dem Ausscheiden aus dem Erwerbsleben und bleiben so gesellschaftlich integriert.\n\nC) Kritiker warnen jedoch vor einer Instrumentalisierung des Ehrenamts. Dort, wo der Staat sich aus Kostengründen zurückzieht – etwa in der Pflege, in Bibliotheken oder Schwimmbädern –, sollen es die Freiwilligen richten. Das Ehrenamt darf aber kein Lückenbüßer für staatliches Versagen sein. Es kann professionelle Arbeit ergänzen, aber nicht ersetzen. Zudem besteht die Gefahr, dass reguläre Arbeitsplätze vernichtet oder gar nicht erst geschaffen werden, wenn Aufgaben dauerhaft von Unbezahlten erledigt werden. Diese Grenze ist oft fließend und sorgt immer wieder für politische Debatten.\n\nD) Ein weiterer Aspekt ist die „Monetarisierung“ des Ehrenamts. Zwar ist die Tätigkeit im Kern unentgeltlich, doch Aufwandsentschädigungen und Übungsleiterpauschalen spielen eine zunehmend wichtige Rolle. Für viele, gerade Geringverdiener oder Studierende, ist das „Taschengeld“ für die Trainerarbeit oder die Betreuung eine willkommene Einnahmequelle. Manche Vereine klagen bereits, dass sie ohne finanzielle Anreize kaum noch Helfer finden. Das rüttelt am Grundverständnis des Ehrenamts, zeigt aber auch die ökonomischen Realitäten. Engagement kostet Zeit und Kraft, und nicht jeder kann es sich leisten, dies völlig umsonst zu tun.\n\nE) Interessant sind auch die demografischen Unterschiede. Während Männer traditionell häufiger in Ämtern und Funktionen (Vorstand, Kassenwart) oder in technischen Bereichen wie der Feuerwehr zu finden sind, engagieren sich Frauen stärker im sozialen und kirchlichen Bereich sowie in der Schule und im Kindergarten. Doch diese Grenzen verschwimmen langsam. Sorgen bereitet vielen Organisationen der Nachwuchsmangel, besonders in ländlichen Regionen, die von Abwanderung betroffen sind. Wer soll in zehn Jahren den Dorfverein leiten oder den Brand löschen? Hier sind neue Konzepte und eine bessere Anerkennungskultur gefragt, um das Ehrenamt auch für kommende Generationen attraktiv zu halten.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Beschreiben die Autoren, wie sich das Verständnis von Ehrenamt gewandelt hat?",
          "answer": "A"
        },
        {
          "n": 8,
          "prompt": "Betonen die Autoren, dass Ehrenamtliche oft Lücken im staatlichen System füllen?",
          "answer": "C"
        },
        {
          "n": 9,
          "prompt": "Erläutern die Autoren die Motivationen für freiwilliges Engagement?",
          "answer": "B"
        },
        {
          "n": 10,
          "prompt": "Geben die Autoren Hinweise auf finanzielle Aspekte des Ehrenamts?",
          "answer": "D"
        },
        {
          "n": 11,
          "prompt": "Heben die Autoren Unterschiede im Engagement zwischen den Geschlechtern hervor?",
          "answer": "E"
        },
        {
          "n": 12,
          "prompt": "Wird die bürokratische Belastung für Ehrenamtliche kritisiert?",
          "answer": "C",
          "resolved": true
        }
      ]
    }
  },
  {
    "id": "lv-teil2-05",
    "title": "Helikopter-Eltern (Über den Dächern der Schule)",
    "titleRu": "Родители-вертолёты",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Sie kreisen ständig über ihren Kindern, bereit, bei jedem kleinsten Hindernis zur Landung anzusetzen und einzugreifen: Helikopter-Eltern. Der Begriff ist längst in den allgemeinen Sprachgebrauch eingegangen und meist negativ besetzt. Gemeint sind Mütter und Väter, die ihren Nachwuchs überbehüten, ihm alle Steine aus dem Weg räumen und ihn vor jeder Frustration bewahren wollen. Sie fahren die Kinder bis ins Klassenzimmer (Elterntaxi), mischen sich in die Pausenbrotgestaltung ein und diskutieren jede Note mit dem Lehrer. In ihrem Buch „Die Helikopter-Hysterie“ versuchen die Autoren Lena Greiner und Carsten Padtberg, das Phänomen genauer zu beleuchten und mit Mythen aufzuräumen.\n\nB) Lehrerverbände schlagen schon lange Alarm. Kinder, denen zu Hause alles abgenommen wird, entwickeln keine Selbstständigkeit. Sie lernen nicht, Konflikte zu lösen oder mit Misserfolgen umzugehen – eine wichtige Fähigkeit, die Psychologen Resilienz nennen. Wer nie hinfällt, lernt nicht, aufzustehen. In der Schule zeigt sich das oft durch Unselbstständigkeit: Schüler, die sich nicht trauen, allein den Schulweg zu meistern, oder die bei der kleinsten Schwierigkeit sofort Mama anrufen. Für die Lehrkräfte bedeutet das eine enorme Zusatzbelastung, da sie nicht nur die Schüler unterrichten, sondern auch deren Eltern „erziehen“ bzw. beruhigen müssen.\n\nC) Doch woher kommt dieser Drang zur totalen Kontrolle? Soziologen sehen die Ursache in der veränderten Familienstruktur und dem gesellschaftlichen Druck. In Zeiten von Einzelkindern und späten Geburten wird das Kind zum \"Projekt\", das perfekt gelingen muss. Scheitern ist keine Option. Hinzu kommt eine Welt, die als unsicher und leistungsorientiert wahrgenommen wird. Eltern wollen ihren Kindern den bestmöglichen Start verschaffen und haben Angst vor dem sozialen Abstieg. Das \"Optimierungskind\" wird zum Statussymbol der Eltern. Gute Noten und lückenlose Lebensläufe werden wichtiger als freies Spielen.\n\nD) Man darf es sich aber nicht zu einfach machen und nur auf die Eltern schimpfen. Simone Fleischmann, Präsidentin eines Lehrerverbands, äußert durchaus Verständnis. „Eltern wollen für ihr Kind das Beste, und das ist sehr legitim“, sagt sie. Das Schulsystem selbst fordere die Mitarbeit der Eltern geradezu ein. Wenn Hausaufgabenbetreuung und Nachhilfe zur Regel werden, fühlen sich viele Familien vom System allein gelassen. Der Druck, der auf den Schülern lastet, überträgt sich direkt auf die Eltern. Wer sich nicht kümmert, gilt schnell als Rabenmutter oder Rabenvater. Es ist ein schmaler Grat zwischen gesunder Fürsorge und erdrückender Überbehütung.\n\nE) Auch Padtberg und Greiner räumen in ihrem Schlusswort ein, dass die meisten Eltern ganz normal sind und nur das Beste wollen. Padtberg versucht selbst, cool zu bleiben, auch wenn es schwerfällt. „Vielleicht kann unser Buch dazu beitragen, dass man sich reflektiert“, hofft die Autorin. Letztlich ist das Phänomen auch medial aufgebauscht. „Helikopter, das sind immer die anderen“, scherzen die Autoren. Doch Hand aufs Herz: Wer hat sich nicht schon dabei ertappt, wie er es mit der Sorge übertrieb? Ein bisschen Gelassenheit täte allen gut – Eltern, Lehrern und vor allem den Kindern, die oft kompetenter sind, als ihre Eltern ihnen zutrauen.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Beschreiben die Autoren die Ursachen für überfürsorgliches Elternverhalten?",
          "answer": "C"
        },
        {
          "n": 8,
          "prompt": "Betonen die Autoren die negativen Folgen für die Entwicklung der Kinder?",
          "answer": "B"
        },
        {
          "n": 9,
          "prompt": "Erläutern die Autoren die Sichtweise der Schulen bzw. Lehrer?",
          "answer": "B",
          "resolved": true
        },
        {
          "n": 10,
          "prompt": "Geben die Autoren Verständnis für die Situation der Eltern zu erkennen?",
          "answer": "D"
        },
        {
          "n": 11,
          "prompt": "Heben die Autoren hervor, dass das Phänomen alle gesellschaftlichen Schichten betrifft?",
          "answer": "E",
          "resolved": true
        },
        {
          "n": 12,
          "prompt": "Wird eine Buchempfehlung oder eine literarische Auseinandersetzung thematisiert?",
          "answer": "A",
          "resolved": true
        }
      ]
    }
  },
  {
    "id": "lv-teil2-06",
    "title": "Nach Erdwärmebohrung (Eine Stadt zerreißt)",
    "titleRu": "Геотермальное бурение",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Staufen im Breisgau. Eine kleine beschauliche Stadt am Fuße des Schwarzwalds. 7800 Menschen leben hier, wo die Welt noch in Ordnung ist. Genauer gesagt: Wo die Welt noch in Ordnung war. Seit dem letzten Herbst jedoch steht Staufen nicht nur im Mittelpunkt des lokalen Medieninteresses, sondern auch der Wissenschaft. Was ist passiert? Ausgangspunkt war – wenn man so will – umweltfreundliches Denken. Man wollte das historische Rathaus klimafreundlich mit Erdwärme beheizen. Eine österreichische Firma wurde engagiert, sieben Sonden wurden in den Grund unter dem Rathaus getrieben, 140 Meter tief. Kurz danach zeigten sich erste Risse in dem historischen Gebäude. Noch war man nicht wirklich beunruhigt. Noch sprach Bürgermeister Michael Benitz von „kosmetischen Schäden“. „Am Anfang waren es noch Bewegungen im Millimeter-Bereich“, erzählt er. Doch dabei blieb es nicht. Aus Millimetern wurden Zentimeter und aus den kosmetischen Schäden eine Katastrophe. Dieses Wort jedenfalls benutzt Bürgermeister Benitz, wenn er über die unheimlichen Vorgänge in seiner Stadt spricht. Die Risse im Rathaus begannen zu wachsen, auf andere Häuser überzugreifen, immer länger und immer tiefer zu werden. Nach nur einem Jahr sind mehr als hundert Häuser von Rissen durchzogen. Und sie sind mitunter so tief, dass man schon hineingreifen kann. Unter Staufen brodelt etwas. Die gesamte Stadt hat sich angehoben. Und das in Dimensionen, die für geologische Verhältnisse enorm sind. Es geht um mehrere Zentimeter pro Monat.\n\nB) Was geht da vor sich? Geologen wurden zu Rate gezogen. Sie sollten klären, ob und wenn ja wie die rätselhaften Risse durch die Bohrungen verursacht wurden. Wissenschaftler von der TU Darmstadt haben eine Theorie. Ingo Sass, Ingenieurgeologe an der TU Darmstadt und Experte für Geothermie-Bohrungen, vermutet im Gespräch mit SPIEGEL ONLINE, dass folgendes passiert ist: „Man hat am Rathaus losgebohrt, durchstieß die Gips-Keuper-Schicht und stieß darunter auf den Grundwasserleiter, in dem Wasser unter hohem Druck steht.“ Keuper ist ein Anhydrit, ein Kalziumsulfat. Kommt es mit Wasser in Kontakt, entsteht Gips. Und der dehnt sich aus. Als die Grundwasserschicht unter dem Keuper angebohrt wurde, schoss das Wasser wie bei einem Geysir durch die Bohrung hoch und kam mit dem Anhydrit in Kontakt. Dadurch kam die chemische Reaktion in Gang. Bis zu 60 Prozent kann das Gestein im Untergrund bei diesem Prozess an Volumen zunehmen. Anwohner und Gastronomen sind verzweifelt. Letztere geben ihr Bestes, den unheimlichen Anblick vor den Touristen zu verbergen – was schwerfällt, denn vom Gastraum bis zur Toilette zieht sich die Zerstörung.\n\nC) Am schlimmsten steht es um das Rathaus. Statiker prüfen derzeit, wie sicher es überhaupt noch ist, das Gebäude zu betreten. Aus dem Naturspektakel ist ein Justizspektakel geworden. Was tun? Eine Sanierung zum jetzigen Zeitpunkt erscheint sinnlos, denn es heißt, dass die Anhebung noch weitergehen wird. Um bis zu zwei Meter, so erzählt eine Anwohnerin. Da erscheint die Option, das Haus abzureißen, abzuwarten und neu aufzubauen noch am sinnvollsten. Sass bestätigt: „Das kann noch Jahre so weitergehen, je nachdem wie schnell sich das Wasser in der Keuper-Schicht bewegt.“ Er befürchtet gar, dass das Schlimmste noch bevorsteht. Die Gipsschicht könnte sich im Wasser teilweise wieder auflösen, Hohlräume würden unter der Stadt entstehen. „Ich kann nicht ausschließen, dass Gefahr im Verzug ist.“ Denn dann könnte es mitten im Stadtgebiet zu unerwarteten Einstürzen kommen. „Es muss dringend etwas getan werden“, sagt Sass. Der Wasserzutritt in den Gips-Keuper muss unterbunden werden. Aber das wird kosten. Doch wer zahlt? Sind wirklich die Erdwärme-Bohrungen der Grund für die ganze Misere? Hat der Bauingenieur schlecht geplant, die Bohrfirma unsauber gearbeitet? Muss die Stadt – der Bauherr – für die Schäden haften? Mehrere Bewohner und Gewerbetreibende haben die Stadt verklagt.\n\nD) Doch in einem Schreiben hat Bürgermeister Benitz jegliche Haftung abgelehnt, wie Rechtsanwalt Mirko Benesch, der die Klage gegen die Stadt führt, bestätigt. Die Eigentümer seien für ihren Schaden selbst verantwortlich, schrieb Benitz. Solange die Schuldfrage nicht geklärt ist, zahlen die Versicherer nicht, gibt es keinen Schadensersatz. Ein Gutachten wurde bereits in Auftrag gegeben, um Klarheit zu bringen. Geotechniker der Stuttgarter Materialprüfungsanstalt maßen Temperaturprofile in den Bohrlöchern und ermittelten die Vertikalbewegungen an 30 Messpunkten in der Innenstadt. Am Ende gab es dennoch keine Klarheit: Die Bohrungen könnten schuld an allem sein. Oder auch nicht, denn auch natürliche Ursachen sind denkbar. „Staufen ist tektonisch aktives Gebiet“, sagt Sass. „Natürlich ist es möglich, dass Schollen sich tektonisch aneinander bewegen, wodurch sich die Wasserwege geändert haben könnten und so die Quellreaktion in Gang kam.“ Nur: Sehr wahrscheinlich ist das seiner Meinung nach nicht.\n\nE) Die zeitliche Übereinstimmung der Vorgänge mit den Bohrungen ist ein starkes Indiz, das gegen natürliche Ursachen spricht. Wieso ausgerechnet jetzt diese seltsame Anhebung, so kurz nach den Bohrungen? Viele Anwohner glauben nicht an theoretisch mögliche natürliche geologische Verschiebungen. Das Risiko war jedenfalls vor der Bohrung bekannt. Vor Bohrbeginn muss eine Einzelfallprüfung stattgefunden haben, denn für die Genehmigung einer Geothermie-Bohrung machen Behörden strenge Auflagen. Im „Leitfaden für die Nutzung von Erdwärme mit Erdwärmesonden“ des Landesamts für Geologie, Rohstoffe und Bergbau werden Gebiete nach Risikozonen klassifiziert. Dort heißt es auf Seite 15: Bei „Gebieten mit ungeklärten und räumlich eng wechselnden Untergrundverhältnissen – hierzu zählen die Randschollen zwischen Oberrheingraben und Schwarzwald mit unterschiedlichen Schichtenfolgen und Gesteinen im Untergrund“ seien Erdwärmesonden nur nach Einzelfallprüfung möglich. Zudem sei laut Sass anhand geologischer Karten vorher bekannt gewesen, dass eine Keuper-Schicht unter Staufen lag. Nicht die Erdwärme-Bohrung an sich sei das Problem, so Sass. Es sei einfach sehr riskant gewesen, hier zu bohren. So geht das Schauspiel in Staufen zunächst weiter. Die Schäden haben bereits jetzt schon einen zweistelligen Millionenbetrag verschlungen, die Gutachten immerhin einen fünfstelligen Betrag. Wer schuld an all dem hat, ist noch nicht klar. Klar aber ist: Den Grund unter Staufen wieder sicher zu bekommen, wird teuer. Sehr teuer.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Beschreiben die Autoren einen Vorschlag, wie mit dem Problem umzugehen ist?",
          "answer": "C"
        },
        {
          "n": 8,
          "prompt": "Diskutieren die Autoren, wie sicher es ist, dass Schäden tatsächlich von Bohrungen verursacht werden?",
          "answer": "D",
          "resolved": true
        },
        {
          "n": 9,
          "prompt": "Erfährt der Leser, dass das Ausmaß der Veränderung ungewöhnlich ist?",
          "answer": "A"
        },
        {
          "n": 10,
          "prompt": "Versuchen die Autoren wissenschaftlich zu erklären, wie die Schäden mit den Bohrungen zusammenhängen?",
          "answer": "B"
        },
        {
          "n": 11,
          "prompt": "Werden offizielle Vorgaben für die Durchführung der Bohrungen zitiert?",
          "answer": "E",
          "resolved": true
        },
        {
          "n": 12,
          "prompt": "Zitieren die Autoren die Meinung eines Experten über die zukünftige Entwicklung?",
          "answer": "C"
        }
      ]
    }
  },
  {
    "id": "lv-teil2-07",
    "title": "Fernstudenten (Einsam, aber virtuell verbunden)",
    "titleRu": "Дистанционное обучение",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Ein Fernstudium war noch nie eine besonders gesellige Angelegenheit: Schon in der Anfangszeit, kurz nach der Gründung der ersten Fernhochschulen in den siebziger Jahren, hockte man wie der typische einsame Gelehrte abends im Studienstübchen, hinter Papierstapeln, die nicht kleiner werden wollten, juristisches oder medizinisches Fachvokabular, Geschichtsdaten oder Formeln pauken, bis der Kopf rauchte. Und wenn alle paar Wochen der Briefträger mit einem großen, schweren, geheimnisvoll wirkenden Paket kam, fragten sich die Nachbarn vielleicht, welchem seltsamen Hobby man wohl nachgehe. Nun, das Paket enthielt weitere Papierberge, „Studienbriefe“ mit mehreren hundert Seiten Lernmaterialien, die die Fernhochschule verschickte. Fernstudium bedeutete damals vor allem: Warten auf den Briefträger. Statt gemeinsam mit Kommilitonen in mündlichen Prüfungen oder Klausuren ihr Wissen unter Beweis zu stellen, arbeiteten die Studenten zu Hause Einsendeaufgaben durch: Blätter mit Aufgaben, die sie mit der Post an ihren Professor schickten. Persönlich bekamen sie ihn in der Regel nicht zu Gesicht.\n\nB) Diese Zeiten sind zum Glück schon lange vorbei, doch damals wie heute ist der größte Vorteil des Fernstudiums, nämlich die räumliche Flexibilität, gleichzeitig sein größter Nachteil: Das einsame Lernen überfordert viele Fernstudenten. Martin Kern, Professor für Mediendidaktik, betont, wie wichtig die soziale Interaktion mit Lehrpersonal und mit Studierenden für den Lernerfolg sei. Dass die Abbruchquoten je nach Fernstudienanbieter bei 30 bis 70 Prozent liegen, führt er auch auf die soziale Isolation vieler Lernenden zurück. Zum Glück kann dem dank des technischen Fortschritts etwas entgegengewirkt werden. Kaum ein Fernstudienanbieter mehr, der keinen virtuellen Campus im Internet anbietet. Online-Lerngruppen, Web-Tutorien oder Internetforen, in denen es sich gemeinsam lernen lässt. Und kaum ein Anbieter, der sich nicht damit schmückt und in teuren Hochglanzbroschüren mit seinen innovativen Lernmedien wirbt. Doch ist auf dem digitalen Campus wirklich alles Gold, was glänzt?\n\nC) Einerseits sind die Bedingungen für ein Fernstudium heute natürlich weitaus besser als in den Anfangszeiten. Andererseits aber findet man, wie überall in der digitalen Welt, Zusammenhalt und Nähe nur in einer reduzierten, technisch unterkühlten Form. Vieles fehlt, was zumindest für mich immer den Reiz des Studentenlebens ausgemacht hat: Gern denke ich zurück an tiefgründige Gespräche in der Cafeteria und legendäre Studentenpartys, die heute noch Stoff für zahlreiche Erinnerungen bieten. Es war eine Bereicherung, mit Kommilitonen und Kommilitoninnen die Köpfe über schwierigen Aufgaben zusammenzustecken oder stundenlang zu diskutieren – in persona freilich, am besten bei einem Abendessen im Studentenwohnheim. Diese Zeit hat mich geprägt, in dieser Zeit habe ich Freunde fürs Leben gewonnen. Online-Kontakte können all dies niemals ersetzen, davon bin ich fest überzeugt.\n\nD) Anders sieht es freilich bei Berufstätigen aus, die schon immer den klassischen Kundenstamm der Studienanbieter bildeten. Die oben geäußerten Vorbehalte laufen hier natürlich ins Leere. Sie haben eben oft keine andere Möglichkeit zu studieren. Sie haben nicht die Wahl zwischen Präsenzstudium und Fernstudium. Und eines muss man zugeben: Wer neben dem Fernstudium beruflichen Verpflichtungen nachgeht, besitzt einen entschiedenen Wettbewerbsvorteil: Zeigt die Doppelbelastung doch wichtige Soft Skills wie Durchhaltevermögen, gutes Zeitmanagement und Motivation, welche von Personalentscheidern positiv bewertet werden.\n\nE) Auch die Berufstätigen bezahlen ihr Fernstudium und den Erfolg, den sie sich davon versprechen, mit Einsamkeit. Denn ohne den Rückzug in die Einsamkeit und Stille lässt sich ein solches Pensum kaum bewältigen, auch wenn man online mit vielen anderen verbunden sein kann. Soziale Freizeitaktivitäten stehen in dieser Zeit nicht an erster Stelle. Wegen der Doppelbelastung von Beruf und Studium besteht sogar die Gefahr, dass das Familienleben Schaden nehmen oder gar daran zerbrechen könnte. Wer ein Fernstudium beginnt – und dabei ist es doch egal, ob berufsbegleitendes oder hauptberufliches Fernstudium –, wer am Ende auf der heimischen Couch den Master machen will, braucht auch heute noch die Bereitschaft, sich zumindest ein wenig mit der Lebensweise eines einsamen Gelehrten anzufreunden.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Bezieht der Autor entschieden Position?",
          "answer": "D"
        },
        {
          "n": 8,
          "prompt": "Formuliert der Autor eine Warnung?",
          "answer": "E"
        },
        {
          "n": 9,
          "prompt": "Möchte der Autor die Leser unterhalten?",
          "answer": "A"
        },
        {
          "n": 10,
          "prompt": "Relativiert der Autor zuvor getroffene Aussagen?",
          "answer": "D",
          "resolved": true
        },
        {
          "n": 11,
          "prompt": "Stützt sich der Autor auf eine fremde Autorität?",
          "answer": "B"
        },
        {
          "n": 12,
          "prompt": "Wird der Autor sentimental?",
          "answer": "C"
        }
      ]
    }
  },
  {
    "id": "lv-teil2-08",
    "title": "Haustiere (Wie der Mensch auf den Hund kam)",
    "titleRu": "Домашние животные",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Seit ich acht Jahre alt war, wünschte ich mir einen Hund. Denn meine beste Freundin Eva hatte zum Geburtstag einen Welpen bekommen: Cindy, einen ziemlich langmütigen Yorkshire-Terrier, der von ihr als Kopfschmuck eine rosa Schleife aufgesetzt bekam und sich sogar im Puppenwagen herumfahren ließ – sofern er als Belohnung ein Leckerli zu erwarten hatte. „Sowas kommt mir nicht ins Haus“, beschied damals meine Mutter. Und schenkte mir zwei Meerschweinchen, weil ich lernen sollte, für Tiere Verantwortung zu übernehmen. Von da an hieß es täglich füttern, Käfig sauber machen und in der Wiese Löwenzahn pflücken. Doch ich liebte die beiden heiß und innig und tat das alles gerne. Obwohl: Das Käfigputzen übernahm dann doch bald meine Mutter. Später hatte ich keine Haustiere mehr, doch Eva ist heute noch immer eine passionierte Hundehalterin. Und sie ist damit keine Ausnahme: Viele Tierbesitzer haben innige Beziehungen zu ihrem Haustier, sehen in ihm einen teuren Freund, der ihnen Gesellschaft leistet, oder gar ein Familienmitglied.\n\nB) Wie beliebt Heimtiere in Deutschland sind, belegt eine Studie. So lebt in rund 43 Prozent der deutschen Haushalte mindestens ein Haustier. Unter den 30 Millionen Heimtieren belegen Katzen mit 13 Millionen den ersten Platz. Nach Katzen sind Hunde mit fast 9 Millionen die beliebtesten Haustiere, gefolgt von Kleintieren, also Tierarten wie Kaninchen, Meerschweinchen oder Hamster. Auf dem vierten Platz finden sich Vögel – rund 4,2 Millionen flattern in deutschen Wohnungen herum. Die Tierliebe der Deutschen belebt auch die Wirtschaft: Der deutsche Handel setzt mit Heimtierbedarf, vor allem mit Tiernahrung, rund 4,7 Milliarden Euro pro Jahr um. Nach Großbritannien ist Deutschland damit der zweitwichtigste Markt der Branche in Europa.\n\nC) Seit mehr als einem halben Jahrhundert versucht die psychologische Forschung herauszufinden, was Haustiere so reizvoll macht. Denn die enge Beziehung zwischen Mensch und Tier ist nicht bloß ein Phänomen unserer Gegenwart, sondern sie existiert schon erstaunlich lange. Wer hätte gedacht, dass schon unsere Urahnen in grauer Vorzeit im Hund einen treuen Begleiter hatten? Doch es ist nachgewiesen, dass der Wolf, von dem der Hund abstammt, schon vor mindestens 15.000 Jahren domestiziert wurde, noch bevor der Mensch sesshaft wurde und mit der Viehhaltung und Landwirtschaft begann. Zunächst entstand eine lockere Zweckgemeinschaft zwischen den als Jägern und Sammlern lebenden Menschen und dem Wolf: Für den Wolf fielen in der Nähe der Menschen Beutereste ab, und wenn sich ein gefährliches Raubtier näherte, alarmierte er diese durch seine Unruhe. Katzen schlossen sich dagegen den Menschen erst an, als diese in der beginnenden Jungsteinzeit sesshaft wurden. Zunächst lebten sie jedoch nur am Rande der Siedlungen und vertilgten dort die Abfälle, die für sie übrigblieben. Auf diese Weise kamen Hund und Katze zum Menschen.\n\nD) Das Zusammenleben von Mensch und Tier mag also zunächst zum beiderseitigen Vorteil geschehen sein, was jedoch nicht die Faszination erklärt, die unsere pelzigen Gefährten heute noch auf uns ausüben. Einige Psychologen gehen davon aus, dass unser Wunsch nach vierbeinigen Freunden genetisch festgelegt ist. Sie fanden heraus, dass sich Kleinkinder im Alter von ein bis drei Jahren lieber mit Tieren beschäftigen als mit Spielzeug. Wissenschaftler der Universität Bonn und des California Institute of Technology in Pasadena konnten sogar nachweisen, dass unsere Tierliebe neuronal verankert ist: Sie entdeckten in der Amygdala, einer für Empfindungen und die emotionale Bewertung von Situationen wichtigen Hirnregion, Nervenzellen, die vor allem auf Tierbilder ansprachen. Erklärt dies möglicherweise, warum Haustierhaltung in nahezu sämtlichen Kulturen verbreitet ist? Diese Annahme könnte durchaus zutreffen.\n\nE) Die meisten Menschen weltweit gehen jedenfalls davon aus, dass Heimtiere starke Gefühle wie Angst und Freude empfinden. Aber liegt da nicht die Gefahr nahe, dass wir Tiere zu sehr vermenschlichen, indem wir ihnen unsere eigenen Gefühle zuschreiben und sie als etwas betrachten, was sie nicht sind? Und könnte nicht gerade für Haustiere dadurch die Stressbelastung steigen – weil sie doch im Grunde einfach nur Tier sein wollen? Denn natürlich können Tiere nicht die Ansprüche erfüllen, die Menschen an einen Freund oder Partner richten. Ebenso haben sie ihre eigenen Bedürfnisse, die erfüllt werden müssen. Trotzdem sollte man aber nicht vergessen: Tierische Gefährten tun uns einfach gut. Wenn man heimkommt und von einem fröhlich wedelnden Hund begrüßt wird, fühlt man sich gleich wohler, und das Herumtollen mit ihm sorgt sogar für Glücksgefühle. So konnten Forscher nachweisen, dass der Mensch dabei das als Bindungshormon bekannte Oxytocin ausschüttet, das soziale Interaktionen und die Stressregulierung beeinflusst. Darüber hinaus haben Tiere, wie viele Studien beweisen, positive Auswirkungen auf die Gesundheit: Sie halten uns fit, helfen gegen Einsamkeit und heben die Stimmung. Aus all dem lässt sich also ableiten: Die enge Beziehung zwischen Mensch und Tier bringt uns viele Vorteile. Man sollte dabei aber vor allem darauf achten, dass das Tier artgerecht und zufrieden leben kann. Denn nur ein glückliches Tier kann auch dem Menschen Freude bereiten.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Drückt die Autorin Verwunderung aus?",
          "answer": "C"
        },
        {
          "n": 8,
          "prompt": "Gibt die Autorin einen Ratschlag?",
          "answer": "E"
        },
        {
          "n": 9,
          "prompt": "Möchte die Autorin mit reinen Fakten informieren?",
          "answer": "B",
          "resolved": true
        },
        {
          "n": 10,
          "prompt": "Möchte die Autorin unterhalten?",
          "answer": "A"
        },
        {
          "n": 11,
          "prompt": "Spricht die Autorin Warnungen aus?",
          "answer": "E",
          "resolved": true
        },
        {
          "n": 12,
          "prompt": "Stellt die Autorin eine Vermutung an?",
          "answer": "D",
          "resolved": true
        }
      ]
    }
  },
  {
    "id": "lv-teil2-09",
    "title": "Moderne Arbeitsnomaden (Immer auf dem Sprung)",
    "titleRu": "Цифровые кочевники",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Heute Hamburg, morgen München, nächste Woche Zell am See: Timo Antz ist ständig auf Achse. Ich treffe ihn in seiner Wohnung in Bonn, doch einen gemeinsamen Termin zu finden war nicht einfach. Sein Zeitplan ist dicht, und seit Jahren reist der selbständige IT-Berater von einem Ort zum nächsten, seine Einsätze in den Unternehmen seiner Kunden dauern mal ein paar Tage, mal ein paar Monate. Antz hat schon einige berufsbedingte Umzüge hinter sich, und oft steht seine Wohnung wochenlang leer. Dass er immer auf dem Sprung ist, es ihn jederzeit an einen anderen Ort verschlagen kann, spiegelt sich sogar in seiner Wohnungseinrichtung wider. Die Wände sind kahl, alles sieht ein wenig provisorisch aus und die Räume wirken fast, als wären sie unbewohnt. Die vielen Ortswechsel stören ihn nicht: Im Gegenteil. „So lerne ich wenigstens was von der Welt kennen.“ Ein solches Lebensmodell ist heute keine Ausnahme mehr. Denn Mobilität spielt im Arbeitsleben mittlerweile eine so große Rolle, dass sich ihr die noch recht junge Disziplin der Mobilitätsforschung widmet. Diese betrachtet die Entwicklung von Mobilität und Verkehr in Wechselwirkung mit vielfältigen gesellschaftlichen Veränderungsprozessen und untersucht auch deren Auswirkungen auf Gesellschaft und Individuum.\n\nB) Diese strahlen in viele Lebensbereiche hinein. Einerseits hat die oft als selbstverständlich betrachtete Flexibilität Vorteile, sowohl für den Einzelnen, der seinen Wunsch nach immer neuen Herausforderungen erfüllen kann, als auch für größere Unternehmen, die weltweit operieren und zahlreiche Niederlassungen haben. Für sie sind mobile, gut ausgebildete und möglichst ungebundene Arbeitnehmer Traumkandidaten. Andererseits ist deren Leben oft rastlos, hektisch und unbeständig. Vor allem für Paare und Familien sind ständig wechselnde Arbeitsorte belastend. Neue Freundschaften können dort nur schwer entstehen, und auch wenn man viele Kontakte gewinnt, bleiben die meisten oberflächlich. Eine der Kehrseiten der Mobilität ist es, dass es für den Einzelnen immer schwieriger wird, sich an einem Ort zu verwurzeln und dort wirklich eine „Heimat“ zu finden. Und dies ist mit einer Gefahr verbunden, die nicht zu unterschätzen ist: Wer immer wieder seine Zelte abbricht und überall von Neuem anfangen muss, riskiert Orientierungslosigkeit und Identitätsverlust.\n\nC) Dies bestätigt auch der Jenaer Soziologe Hartmut Rosa, der einem breiteren Publikum vor allem als Entschleunigungskritiker bekannt geworden ist. Seiner Auffassung nach führen zu große Unverbindlichkeit und der Verlust eines festen Bezugspunktes zu Überforderung. Schließlich seien es die Menschen gewohnt, sich an einem bestimmten Ort fest niederzulassen. Heimatlosigkeit führe dagegen zu Entfremdung: Orte, an denen man nur kurz bleibt, sind schließlich nur locker mit der eigenen Identität und Lebensgeschichte verknüpft. Mobilitätskritiker weisen außerdem darauf hin, dass die eigene Biographie durch zu häufige Ortswechsel fragmentiert erscheint. Denn wenn man immer wieder neu anfängt, kann man sich schwer persönlich weiterentwickeln. Und so bringt die Mobilität einen Effekt hervor, der zunächst paradox erscheint und Erstaunen hervorruft: Gerade Mobilität, Bewegung also, kann bei dem Einzelnen das Gefühl persönlichen Stillstands hervorrufen.\n\nD) Es ist anzunehmen, dass die Auswirkungen, die ständige Ortswechsel haben können, in Zukunft noch genauer untersucht werden. Denn die heute so oft geforderte Mobilität stellt ein relativ neues Lebenskonzept dar. In der Vergangenheit verließen Menschen ihren Lebensmittelpunkt meist nur, wenn sie dazu gezwungen waren. Ungebunden und nicht sesshaft zu sein, war früher negativ konnotiert. Noch in den siebziger Jahren galt es als prekär, als Zeichen für einen niedrigen sozialen Status gar, wenn man sich nirgends fest niederließ. Und Handlungsreisende, die in billigen Hotels nächtigen und Abend für Abend in der Gaststätte essen mussten, riefen eher Mitleid als Neid hervor. Mittlerweile hat sich diese Sichtweise in ihr Gegenteil verkehrt: Wer immer am selben Ort bleibt, nicht bereit ist, für den Job überallhin zu ziehen und auch nie im Ausland gelebt hat, gilt als weniger leistungsfähig, wer sich frei über den Globus bewegt, dagegen als flexibler und ehrgeiziger Jetsetter.\n\nE) Dabei stellt sich die Frage, ob wir uns damit von den Erfordernissen der Wirtschaft eine Lebensweise aufzwingen lassen, die uns auf die Dauer sogar unglücklich machen könnte. Immer mehr Firmen rüsten ihre Angestellten mit Notebooks aus und schicken sie mal in abgelegene Niederlassungen, mal in hektische Metropolen. Lemmingen ähnlich reihen diese sich in die Schar vielbeschäftigter Manager, Journalisten oder Berater ein, die von jeher ständig von einem Ort zum anderen hetzen, aus ihrem gehetzten Dasein ein Gefühl enormer Bedeutsamkeit beziehen und dabei viel Großspurigkeit zur Schau stellen. Und der rastlose Jobnomade lässt sich womöglich von seiner eigenen Großartigkeit so sehr blenden, dass er seinen größten Wunsch gar nicht auszusprechen wagt: ein ruhiger Job und ein Häuschen im Grünen. Denn auch wenn sie ständig ihren Wohnort wechseln, sehnen sich viele eigentlich nur nach einem richtigen Zuhause.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Bezieht der Autor entschieden Position?",
          "answer": "E"
        },
        {
          "n": 8,
          "prompt": "Formuliert der Autor eine Warnung?",
          "answer": "B"
        },
        {
          "n": 9,
          "prompt": "Möchte der Autor die Leser unterhalten?",
          "answer": "A"
        },
        {
          "n": 10,
          "prompt": "Relativiert der Autor zuvor getroffene Aussagen?",
          "answer": "E",
          "resolved": true
        },
        {
          "n": 11,
          "prompt": "Stützt sich der Autor auf eine fremde Autorität?",
          "answer": "C"
        },
        {
          "n": 12,
          "prompt": "Stellt der Autor eine Vermutung an?",
          "answer": "D",
          "resolved": true
        }
      ]
    }
  },
  {
    "id": "lv-teil2-10",
    "title": "Selbstverbesserung (Ich 2.0)",
    "titleRu": "Самосовершенствование",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Selbstoptimierung ist das erste Gebot der Zeit, der Wunsch nach ständiger Steigerung der Motor der Gegenwart. Von einer „Upgrade-Kultur“ spricht der Soziologe Dierk Spreen, einer Geistesverfassung also, in der es ständig darum geht, das nächste Level zu erreichen, die nächste Version seiner selbst: Erst Ich 2.0, dann Ich 3.0, irgendwann Ich 4.7, Ende offen. Es gilt, schöner zu werden. Fitter, Schlanker, Schlagfertiger, Konzentrierter, Achtsamer, Kreativer, Gelassener, Gesünder. Die Liste geht endlos weiter, es gibt keinen Bereich, in dem nicht mehr drin ist.\n\nB) Es ist paradox: Die meisten Menschen träumen davon, so geliebt zu werden, wie sie sind. Und Eltern schwören sich an der Wiege ihres neugeborenen Babys, ihm zu vermitteln, dass es richtig und wunderbar und vollkommen ist, genau so, wie es eben auf die Welt gekommen ist. Doch das ist die Theorie. In der Praxis ist da ständig dieses mulmige Gefühl, dass es nicht reicht, einfach nur zu sein, wie man ist. Dass da noch mehr sein könnte. Denn verändert sich die Welt nicht ständig und rasant, braucht es nicht immer neue Fähigkeiten, immer mehr Ressourcen, um klarzukommen, mithalten zu können im Rennen um die besten Positionen? Schönheitschirurgen bieten ihre Dienste an. Fitnessarmbänder, Schrittzähler und Schlaf-Tracker helfen, Körperfunktionen zu optimieren. Die Regale mit Ratgeberliteratur in den Buchhandlungen bersten fast, versprechen mehr Erfolg, ein tolleres Leben, wenn man nur die richtige – also die jeweils angepriesene – Technik anwendet. Die gegenwärtige Optimierungsgesellschaft ist der Realität gewordene amerikanische Traum: Die Möglichkeiten sind unbegrenzt, jeder kann alles erreichen und alles sein, wenn er sich nur genug anstrengt. Das jedenfalls ist die Botschaft, die sich tief ins kollektive Unterbewusstsein gebohrt hat. „Ich werde an mir arbeiten, ich werde versuchen, besser zu werden, ich weiß, ich kann es schaffen“, proklamieren Castingshow-Teilnehmer mantrahaft vor ihrem Publikum und hämmern auch dem Letzten ins Hirn: Es liegt allein an dir, was du aus dir machst, du hast es in der Hand.\n\nC) Das ist Versprechen und Fluch zugleich. Denn die Schinderei am eigenen Ich scheint oft zwar selbstgewählt zu sein, doch der Druck kommt auch von außen: In einer Umfrage der Bertelsmann-Stiftung 2015 beklagten sich 42 Prozent der Arbeitnehmer über permanent wachsende Anforderungen im Beruf – jeder Dritte weiß schon nicht mehr, wie er den Ansprüchen gerecht werden soll. Geht es nach den Forderungen, die von verschiedenen Seiten auf einen einströmen, dann soll man einen Super-Job machen, einen, in dem man sich total verwirklichen kann. Soll sich aber auch ständig fortbilden, nur nicht auf der Stelle treten. Gleichzeitig soll man liebevoller Vater oder Mutter sein, mit möglichst mehr als einem Kind (der Demografie wegen), soll für die Kids immer ansprechbar sein, immer geduldig, sie fördern, wo es nur geht. Mindestens dreimal pro Woche soll man eine Stunde Sport treiben. Acht Stunden schlafen. Gesund essen, Selbstgekochtes, natürlich. Gepflegt aussehen, möglichst alterslos, die Wohnung schick machen. Am besten noch täglich meditieren, sich ausreichend Zeit für sich selbst nehmen, Freunde nicht vernachlässigen und das Gehirn auch nicht. Und dann?\n\nD) Die große Frage bleibt offen: Lohnt sich all die Arbeit, all die Mühe überhaupt? Wer garantiert eigentlich, dass irgendetwas besser wird, wenn man in irgendetwas besser wird? Gerät man nicht in ein ewiges Hamsterrad der Selbststeigerung, in dem man sich am Ende selbst verliert? Und kann es wirklich der Sinn des Lebens sein, ständig irgendwelchen Ansprüchen – denen von anderen oder auch den eigenen – hinterherzurennen? „Ich wünschte, ich hätte den Mut gehabt, mein eigenes Leben zu leben“ – das ist ein Satz, den Palliativpfleger am Sterbebett alter Menschen häufig hören – kein schönes Fazit. Aber vielleicht ein nötiger Schubs für einen Aufstand, eine Verweigerung der Selbstoptimierung nach dem Motto: bleiben, wie man ist. Sich akzeptieren mit Schwächen und Macken, und sich dann um Wichtigeres kümmern als um die Pflege seines eigenen Ichs. Ums Leben nämlich.\n\nE) Natürlich ist die Sache mit der Selbstoptimierung nicht ganz neu. Sie hat sich nur verändert – und das nicht unbedingt zum Guten. Schon die alten Griechen glaubten, der Mensch könne nur werden, was zu werden er bestimmt ist, wenn er sich darum bemüht, also an sich selbst arbeitet. Das Ziel war das gute, das bewusste Leben, und dazu galt es, Vernunft walten zu lassen und Tugenden zu erwerben, statt sich den Tücken von Gefühlen und Launen hinzugeben. Mit dem mittelalterlichen Christentum veränderte sich die Perspektive: Nun galt der Mensch als prinzipiell sündig, nicht er selbst, sondern nur Gott konnte ihn erlösen. In Sachen Selbstverbesserung galt es also, ganz auf den Jenseitigen zu vertrauen, aber gleichzeitig möglichst gemäß der religiösen Regeln zu leben.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Beschreibt der Autor einen Wandel?",
          "answer": "E"
        },
        {
          "n": 8,
          "prompt": "Bietet der Autor eine Definition an?",
          "answer": "A"
        },
        {
          "n": 9,
          "prompt": "Fordert die Autorin ein Umdenken?",
          "answer": "D",
          "resolved": true
        },
        {
          "n": 10,
          "prompt": "Karikiert die Autorin ein Idealbild?",
          "answer": "C"
        },
        {
          "n": 11,
          "prompt": "Spricht der Autor einen argumentativen Widerspruch an?",
          "answer": "B"
        },
        {
          "n": 12,
          "prompt": "Warnt die Autorin vor negativen Konsequenzen?",
          "answer": "D"
        }
      ]
    }
  },
  {
    "id": "lv-teil2-11",
    "title": "Abschlussarbeiten (Sinn und Unsinn)",
    "titleRu": "Дипломные работы",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Zum Glück ist da das Bullauge. Ohne das kreisrunde Fenster wäre der Raum wirklich das sprichwörtliche „stille Kämmerlein“. Meine Arbeitskabine zum Beispiel ist etwa dreimal zwei Meter groß. Also eigentlich zu klein für mich, den Stuhl und den Schreibtisch. Ich stapele Magisterarbeiten, Master- und Bachelorarbeiten darauf. Eine Diplomarbeit mit dem Titel „Logik der Liebe“ rutscht von der Tischkante. Ich wische den Staub von der Liebe und trete an das Bullauge. Unter mir liegt der Lesesaal der Berliner Staatsbibliothek. Junge Menschen sitzen an nummerierten Arbeitstischen. Sie langweilen sich, sie blättern, notieren und tippen. Aber wozu? Welchen Sinn hat diese ganze Anstrengung?\n\nB) Ab gewissen Größenordnungen sind Sinnfragen angebracht. 2014 schlossen mehr als 300.000 Studenten ihr Studium mit einer Abschlussarbeit ab. Zum Vergleich: Auf dem deutschen Buchmarkt erschienen im selben Jahr nur knapp 80.000 Neuerscheinungen. Aber im Gegensatz zu Romanen werden Abschlussarbeiten nicht für ein Publikum geschrieben. Meist sind die Gutachter die einzigen Leser. Die Abschlussarbeit ist eine der am weitesten verbreiteten Textgattungen und zugleich die am meisten missachtete. Vor der Frage nach ihrem Sinn steht damit immer die Frage: Was steht denn überhaupt drin? Eine Abschlussarbeit ist in erster Linie die wichtigste Prüfung des Studiums. Die Absolventen sollen beweisen, dass sie Sachverhalte kritisch einordnen und schlüssig argumentieren können. Kern wissenschaftlicher Methodik ist die Abgrenzung einer Sache von einer anderen.\n\nC) Die Ergebnisse der Studien sind auf den ersten Blick dürftig. Ein Betriebswissenschaftler setzt sich das Ziel, mittels eines statistischen Verfahrens zu ermitteln, welcher Standort innerhalb Deutschlands mit dem Auto am besten zu erreichen wäre. Nach 70 Seiten Berechnungen empfiehlt er, sich lieber im Rhein/Main-Gebiet als auf Rügen zu treffen. Eine andere Arbeit analysiert die Telenovela „Sturm der Liebe“ und kommt zu dem Schluss, Liebe lasse sich als übergeordnetes Thema feststellen. Der Vorwurf liegt nahe, allgemein Bekanntes wurde hier mit ein paar Fußnoten in den Adelsstand akademischer Evidenz gehoben, aber das ist ein Missverständnis. Wichtiger als neue Erkenntnisse ist der Abschlussarbeit die Herausforderung an die Studenten, Gewissheiten aufzugeben und eine kritische Haltung zu entwickeln.\n\nD) Die Universitäten sind verpflichtet, Abschlussarbeiten einige Jahre aufzubewahren, danach werden sie geschreddert. Die Exemplare auf meinem Schreibtisch sind durch das Raster gefallen. Sie wurden auf Empfehlung eines wohlwollenden Professors veröffentlicht, oder man hat nicht nur die Arbeiten, sondern auch deren Schonfristen vergessen. Abschlussarbeiten sind das Abfallprodukt des akademischen Betriebs. Gerade das macht sie als Zeitdokumente wertvoll, auch Archäologen ziehen mehr Erkenntnisse aus den Müllhalden untergegangener Zivilisationen als aus deren Palästen. Für viele Menschen sind Abschlussarbeiten die längsten Texte, die sie in ihrem Leben schreiben, und oftmals liegt ihnen ein ganz privates Anliegen zu Grunde. Nur dadurch kann das Interesse an teils abwegigen Themen erklärt werden. Es gibt eine Abschlussarbeit über die Faszination hoher Männerstimmen, über Frauenvorstellungen männlicher Obdachloser und die mythologische Bedeutung einiger Nutzgehölze.\n\nE) Es ist Zeit, meine Forschungsfrage zu beantworten: Nein, Abschlussarbeiten ergeben keinerlei Sinn. Aber sie schaffen Sinn. Worüber auch immer die Absolventen schreiben, sie schenken ihrem Thema Aufmerksamkeit und verleihen ihm damit eine Bedeutung. Diese wiegt umso schwerer, je kleiner das allgemeine Interesse ist. Mit jedem Text wird einem neuen Phänomen, einer bislang belanglosen Sache auf dieser Welt ein Platz zugeordnet. Ist das nicht die Kernaufgabe der Wissenschaft? Die Ordnung der Welt. Etwas jedenfalls tröstet an dem Gedanken, dass es wenig gibt, worüber noch nicht nachgedacht wurde, und dass es nichts gibt, worüber es sich nicht nachzudenken lohnt. Es ist also kein Problem, dass Abschlussarbeiten nicht gelesen werden. Die Absolventen schreiben sie für sich selbst – vielleicht sogar für die Dinge, von denen sie handeln. Denn was auch immer das Thema ist, es wird erst Thema durch sie. Als ich die Bücher zur Rückgabe bringe, sitzen immer noch all diese jungen Menschen im Lesesaal. Sie langweilen sich, sie blättern, notieren und tippen. Sie legen sich ins Zeug. Hoffen wir, dass sie niemals ans Ziel kommen. Wo nichts mehr erforscht wird, liegt der traurigste Ort der Welt.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Stellt der Autor Vermutungen an?",
          "answer": "D"
        },
        {
          "n": 8,
          "prompt": "Spricht der Autor einen Rat aus?",
          "answer": "E",
          "resolved": true
        },
        {
          "n": 9,
          "prompt": "Gibt der Autor fremde Einschätzungen wieder?",
          "answer": "C"
        },
        {
          "n": 10,
          "prompt": "Amüsiert sich der Autor?",
          "answer": "C"
        },
        {
          "n": 11,
          "prompt": "Liefert der Autor reine Fakten?",
          "answer": "B"
        },
        {
          "n": 12,
          "prompt": "Äußert der Autor Bedenken?",
          "answer": "A",
          "resolved": true
        }
      ]
    }
  },
  {
    "id": "lv-teil2-12",
    "title": "Stress im Studium (Bewältigen)",
    "titleRu": "Стресс в учёбе",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Stress ist eine uralte Reaktion des Körpers auf Gefahrensituationen. Wenn wir eine Situation als bedrohlich empfinden, läuft im Körper eine chemische Reaktion ab und er wird in Alarm versetzt. Der sogenannte Sympathikus wird aktiv: Der Puls geht heftiger, die Atmung schneller, alle anderen Gefühle wie Hunger oder Müdigkeit gehen zurück. Der Körper ist eingestellt, will vor der Bedrohung weglaufen und kann es doch nicht. Techniken helfen dir, dich wieder in den Griff zu bekommen. Volle Stundenpläne, viele Prüfungen, dazu Nebenjobs und Praktika. So manchem Masterstudenten wächst der Uni-Alltag über den Kopf. In jedem Seminar Leistungen, außerdem die Anwesenheitspflicht. Zwischen Hörsaal, Bibliothek und Nebenjob kämpfen Masterstudenten heute gegen Stress und Überforderung. Dagegen hilft nur gutes Zeitmanagement. Früher waren die Semesterferien noch Ferien, heute ist auch diese Zeit vollgepackt für die Uni. Bachelor und Master haben das Studienkorsett starrer gemacht, das Studium durchstrukturiert. Man hat weniger Wahlmöglichkeiten, die Semester bauen auf einander auf, und nach sechs Semestern steht meist schon der erste Abschluss an.\n\nB) Doch wie lässt sich der Berg aus Stoff und Prüfungen am besten bewältigen? In jedem Fall nützlich ist eine strategische Studienplanung von Anfang an. Für jeden Studiengang gibt es Modulhandbücher und Musterpläne, sodass Studierende sich frühzeitig etwa bei der Studienberatung danach erkundigen und ihren eigenen Studienplan entsprechend ausrichten können. In diesem Zusammenhang sollte man auch klären, inwieweit Abhängigkeiten zwischen den einzelnen Modulen bestehen. Das ist vor allem dann wichtig, wenn man ein Auslandssemester einlegen will. Dieses sollte rechtzeitig geplant werden, denn nur so lässt es sich optimal in das Studium einbinden; anderenfalls verpasst man möglicherweise eine Prüfung, die man erst im nächsten oder gar übernächsten Semester wiederholen kann, und verliert so kostbare Zeit.\n\nC) Studierende machen gerade zu Beginn ihres Studiums oft den Fehler, ihren Studienplan viel zu voll zu packen. Viele haben den Eindruck, dass sie nur so die Anforderungen erfüllen und die erforderlichen Leistungsnachweise bzw. Punkte in der vorgegebenen Zeit sammeln können. Oftmals werden dann aber Seminare nicht beendet, weil die Studierenden nach einigen Wochen schlicht überfordert sind. Um den Überblick zu behalten, sollten Hochschüler sich zu Semesterbeginn einen Wochenplan mit allen Veranstaltungen erstellen. Darauf notieren sie am besten auch private Termine, um die Verpflichtungen zu visualisieren.\n\nD) Die neuen Studiengänge, Bachelor und Master, sind als Vollzeitstudium angelegt. Wer erst am Semesterende versucht, alles nachzuarbeiten, gerät unweigerlich in Zeitnot – und in extremen Stress. Man sollte pro Stunde Lehrveranstaltung eine Stunde für Nachbereitung einplanen. Noch sinnvoller ist es aber, sich gezielt auf den Stoff vorzubereiten, der in der nächsten Sitzung behandelt wird. Wenn man sich schon vorher die Stellen markiert, die man nicht versteht, konzentriert man sich in der Vorlesung genau auf diese Punkte, anstatt seine Aufmerksamkeit auf die gesamte Vorlesung richten zu müssen, was unweigerlich dazu führt, dass die Aufmerksamkeit schneller nachlässt und man die entscheidenden Stellen nicht mitbekommt. Wichtig: Man sollte sich auch Kommilitonen suchen, mit denen man Notizen austauschen kann, falls man mal ein Seminar gefehlt hat oder man etwas nicht versteht.\n\nE) Experten empfehlen außerdem, im Uni-Alltag klare Prioritäten zu setzen. Studenten sollten sich demzufolge jeden Tag überlegen: Was ist heute wirklich wichtig und dringend? Dabei sollten sie sich nicht scheuen, etwas weniger Wichtiges zu verschieben oder auch mal ganz wegzulassen. Vor allem darf man auch die Pausen nicht vergessen. Ruhephasen, etwa einen Spaziergang um den Block, sollte man bewusst im Tagespensum einplanen. Gerade vor Prüfungen kommen diese Dinge oft zu kurz, was auf Dauer aber nicht gesund ist und im Extremfall sogar zum Burnout führen kann. Wer sich mit der Organisation des Studienalltags und Stress allein überfordert fühlt, kann auf die Beratungsangebote an den Unis zurückgreifen. Viele bieten Zeitmanagement- oder Stressbewältigungskurse an.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Betonen die Autoren, wie wichtig die Vorbereitung auf eine Veranstaltung ist?",
          "answer": "D"
        },
        {
          "n": 8,
          "prompt": "Raten die Autoren den Studierenden, gut zu kommunizieren?",
          "answer": "D"
        },
        {
          "n": 9,
          "prompt": "Unterstreichen die Autoren, dass auch Erholung wichtig ist?",
          "answer": "E"
        },
        {
          "n": 10,
          "prompt": "Ermutigen die Autoren dazu, Aufgaben von geringer Relevanz liegen zu lassen?",
          "answer": "E",
          "resolved": true
        },
        {
          "n": 11,
          "prompt": "Beschreiben die Autoren, wie wichtig gründliche Planung für einen pünktlichen Abschluss ist?",
          "answer": "B"
        },
        {
          "n": 12,
          "prompt": "Halten die Autoren fest, dass sich gerade Studienanfänger oft zu viel zumuten?",
          "answer": "C"
        }
      ]
    }
  },
  {
    "id": "lv-teil2-13",
    "title": "Hirndoping (Die merkwürdige Debatte)",
    "titleRu": "Допинг для мозга",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Es ist eines der Themen, dem ich mich als Autor nur mit Vorsicht anzunähern wage: das (scheinbar) weitverbreitete Hirndoping bei Wissenschaftlern – offenbar quer durch alle Alters- und Geschlechtslagen und quer durch alle Fachdisziplinen. Wenn davon die Rede ist, verbindet sich oft ein Minimum an Wissen mit einem Maximum an Kulturkritik und Weltuntergangsstimmung. Ob man mit einem einzigen Zeitungsartikel Licht in dieses Dunkel bringen kann, ist fraglich. Bedenken sind also durchaus angebracht, auch wenn das Thema mittlerweile viel Medienecho erfährt.\n\nB) In den medialen Diskurs gebracht wurde es, nachdem die Zeitschrift „Nature“ die Ergebnisse einer informellen Befragung von Wissenschaftlern veröffentlicht hatte. Angestoßen wurde diese Befragung durch einen Artikel von zwei englischen Neurowissenschaftlern, in dem diese über den Drogenkonsum von Kollegen berichteten. Die Befragten, die bestimmte Drogen zu nicht-medizinischen Zwecken eingenommen hatten, wurden dabei zu den Beweggründen befragt. Den Online-Fragebogen hatten 1400 Personen aus 60 Ländern ausgefüllt. Einer von Fünfen gab an, mit Hilfe des Mittels die Fokussierung, die Konzentration oder das Gedächtnis stimulieren zu wollen. Einige gaben dabei als Grund einen Wunsch an, der einen überrascht und verwundert: Sie hätten den oben genannten Artikel der beiden Neurowissenschaftler gelesen und wollten nun seinen Wahrheitsgehalt überprüfen.\n\nC) Diese Botschaft, dass ein beachtlicher Teil der Wissenschaftler womöglich Hirndoping ausübt, löste weltweit eine Welle der Berichterstattung aus. Es ist jedoch dringend davon abzuraten, sich in diesem und ähnlich gelagerten Fällen von der hohen Zahl der Veröffentlichungen blenden zu lassen. Denn der Informationsgehalt bleibt letztlich spärlich. Ob alle Teilnehmenden Wissenschaftler waren, weiß niemand, auch nicht, wie sie mit Online-Fragebögen umgehen. Eingeordnet wurde das Ergebnis, ohne Prüfung und Gewichtung, schnell in Zeitdiagnosen... Nachdem die Studienergebnisse verbreitet worden waren, warnten einige allgemein vor den ethischen und gesundheitlichen Problemen, mit denen die Gesellschaft konfrontiert sein könnte, wenn psychoaktive Substanzen aller Art mit dem Ziel, die geistige Leistung zu steigern, eingenommen würden.\n\nD) Doch diesen medialen Kanonendonner sollte man nicht allzu ernst nehmen. Schließlich gibt es Wichtigeres zu tun, als sich allzu sehr mit jedem Skandal und Skandälchen zu beschäftigen, die tagtäglich durch das mediale Dorf getrieben werden. Durchaus ratsam ist es aber, die Themen, die gerade groß herausgebracht werden, aus kritischer Distanz zu betrachten. Denn so kann man sich interessante Erkenntnisse verschaffen... Nicht unterschätzt werden dürfen auch die Taktiken der Pharma-Konzerne... Die Meldungen, die vom Unheilspotential dieser Substanzen laut raunen, verleihen den Kursen Flügel. Das ist beinahe so ähnlich wie mit der Zauberei: die schwarze Magie war schon immer viel attraktiver als die weiße. Oder anders: lieber eine Pille zum Brain-Doping als fit im Gehirn durch natürlich gesundes Brain-Food.\n\nE) Letzten Endes muss man sich fragen, weshalb in der Debatte das Thema unter „Doping“ und nicht „Drogenkonsum“ abgehandelt wird. Soziologen könnten darauf hinweisen, dass der Mensch ein „Mängelwesen“ sei, das seine Mängel durch Kultur, wozu auch die Medizin zu zählen ist, ausgleiche. Demnach muss der Mensch von Natur aus seine Natur immer wieder überschreiten, will er überleben und sich den Gegebenheiten seiner Umwelt anpassen. So sagt die Debatte um das Gehirn-Doping vielleicht also doch noch etwas über unsere Gesellschaft aus, auch wenn man nicht weiß, wie viele es tun... Gewiss ist es wichtig, all das zu wissen – will man urteilen und bewerten. Dazu bedarf es seriöser Studien. Die stehen allerdings noch aus.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Zieht der Autor einen Vergleich?",
          "answer": "D"
        },
        {
          "n": 8,
          "prompt": "Zeigt sich der Autor erstaunt?",
          "answer": "B",
          "resolved": true
        },
        {
          "n": 9,
          "prompt": "Wirft der Autor eine weiterführende Frage auf?",
          "answer": "E",
          "resolved": true
        },
        {
          "n": 10,
          "prompt": "Spricht der Autor eine Warnung aus?",
          "answer": "C"
        },
        {
          "n": 11,
          "prompt": "Formuliert der Autor eine Empfehlung?",
          "answer": "D"
        },
        {
          "n": 12,
          "prompt": "Äußert der Autor Zweifel?",
          "answer": "A"
        }
      ]
    }
  },
  {
    "id": "lv-teil2-14",
    "title": "Träume (Botschaften aus dem Unterbewusstsein?)",
    "titleRu": "Сны",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Was für ein Schrecken! Gerade bekamen Sie die Nachricht, im Lotto gewonnen zu haben, und dann reißt Sie der Wecker grausam aus dem Schlaf und schlagartig verpuffen die größten Hoffnungen: Mit dem plötzlichen Geldsegen ist es vorbei... Wer will sich da nicht lieber noch mal eine Runde aufs Ohr hauen? Im Traum passieren oft skurrile Dinge. Logik und Naturgesetze sind außer Kraft gesetzt und wir können die verrücktesten Abenteuer erleben: Wir überwinden die Schwerkraft, erheben uns wie ein Vogel in die Lüfte, atmen unter Wasser oder unternehmen mir nichts, dir nichts eine Zeitreise. Oft durchleben wir noch einmal in verfremdeter Form die Widrigkeiten des Alltags. In Alpträumen suchen uns dagegen unsere größten Ängste heim. Manche dieser nächtlichen Schreckensszenarien sind weitverbreitet: Träume, in denen man verfolgt wird, ins Bodenlose stürzt oder sich hoffnungslos blamiert, sind über Kulturgrenzen hinweg bekannt.\n\nB) Doch welche Bedeutung haben Träume eigentlich? Oft haben wir das Gefühl, dass das im Schlaf Erlebte eine wichtige Botschaft enthält, und tatsächlich beschäftigt sich die Menschheit schon seit Jahrtausenden mit der Frage, was Träume uns eigentlich zu sagen haben. Auch die Wissenschaft bemüht sich, Träume zu durchleuchten, die Psychoanalyse ebenso wie die Neurophysiologie oder Psychologie. Für Götterbotschaften hielt man in der Antike das nächtliche Kopfkino, und seitdem wird immer wieder nach dem Wahrheitsgehalt von Träumen gesucht. Oft wurde ihnen eine prophetische Macht beigemessen – und das nicht nur in vergangenen Zeiten: Dass sich in ihnen die Zukunft offenbare oder verborgen Hinweise in ihnen steckten – daran möchten auch heute noch viele glauben. Wer nach einem Schlüssel für Traumsymbole sucht, wird unzählige passende Websites finden und fast jede Buchhandlung bietet Bücher über Traumdeutung an. In Träumen wird nach Sinn gesucht, so viel steht fest. Dabei stellt sich allerdings die Frage, ob die Ansicht, Träume enthielten eine Bedeutung, die sich durch intensive Beschäftigung mit ihnen entschlüsseln lässt, möglicherweise auf einem Missverständnis basiert. Sind die nächtlichen Bilder nicht vielmehr sinnlose Abfallprodukte des Gehirns? Sollte man sie nicht am besten einfach ignorieren?\n\nC) Tatsächlich ist der Wahrheitsgehalt von Träumen umstritten, und die Geschichte der Traumdeutung ist geprägt von einem jahrzehntelangen Konflikt zwischen Anhängern und Skeptikern. So kursieren verschiedene Theorien über den Gehalt von Träumen, die einander oft gänzlich ausschließen. Zu den Klassikern gehört Sigmund Freuds 1899 erschienenes Werk „Die Traumdeutung“: Für den Begründer der Psychoanalyse manifestierten sich in Traumsymbolen unterbewusste, verdrängte Wünsche, die in maskierter Form in unser Bewusstsein gelangen. Die spätere Forschung nahm von dieser Theorie jedoch wieder Abstand. Manche Wissenschaftler betrachten Träume gar nur als rein körperliche Reaktion. So nahm der amerikanische Psychiater Allan Hobson eine radikale Gegenposition zu Freud ein und erklärte Träume zum Resultat zufälliger Hirnaktivität, zu reinem Neuronengeflimmer ohne jeglichen Sinngehalt. Doch auch von dieser These rückt die Psychologie inzwischen wieder ab. Betrachtet man die heutige Traumforschung, lässt sich eigentlich nur Folgendes daraus ableiten: Zwar kreisen viele Theorien um die Frage, welche Funktion Träume haben, doch eine endgültige Antwort steht noch aus.\n\nD) Diese Schwierigkeit könnte auch darin begründet liegen, dass der Gegenstand der Untersuchung nur schwer zu fassen ist. Forscher können zwar die Gehirnaktivität während des Schlafs verfolgen, aber die Träume selbst spielen sich nur im Kopf ab. Doch was ist ein Traum eigentlich? Im Allgemeinen wird als Traum eine psychische Aktivität während des Schlafes bezeichnet. Daneben existieren nach wie vor wenige gesicherte Fakten. Widerlegt ist mittlerweile die früher weitverbreitete Annahme, dass wir nur in den sogenannten REM-Phasen – Schlafphasen, in denen schnelle Augenbewegungen zu beobachten sind – träumen. In ihnen haben wir zwar die intensivsten Träume, doch wir träumen die ganze Nacht. Die Frage nach dem „Wann“ scheint also mittlerweile geklärt zu sein. Da bleibt es nur zu hoffen, dass auch bald die interessante Frage geklärt wird, warum im Schlaf Bilder in unserem Kopf entstehen.\n\nE) Eine interessante Spur verfolgen dabei Neuroforscher, die bildgebende Verfahren nutzen, um das träumende Gehirn zu beobachten. Dabei kamen sie zu einem verblüffenden und überraschenden Ergebnis: Im Traumzustand ist der präfrontale Cortex gehemmt – jener Bereich im Gehirn, der für Logik, Sinn und Moral zuständig ist. So kann sich die Fantasie befreit von Zwängen und Verboten entfalten. Daher fallen einem im Traum auch manchmal unerwartete Lösungen ein und das Traumgeschehen vollzieht sich fernab jeglicher Logik. Ob darin nun tatsächlich verborgene Wahrheiten stecken, spielt vielleicht gar keine so große Rolle. Wenn wir uns mit unseren Träumen beschäftigen, sollten wir vor allem das rechte Maß einhalten: Wer in jedem Traum zwanghaft nach wichtigen Botschaften sucht, könnte leicht in eine Abhängigkeit geraten. Wenn die Beschäftigung mit Träumen jedoch zu besserer Selbsterkenntnis verhilft, kann das nur nützlich sein.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Äußert die Autorin Bedenken?",
          "answer": "B",
          "resolved": true
        },
        {
          "n": 8,
          "prompt": "Gibt die Autorin einen Rat?",
          "answer": "E"
        },
        {
          "n": 9,
          "prompt": "Liefert die Autorin Definitionen?",
          "answer": "D"
        },
        {
          "n": 10,
          "prompt": "Stellt die Autorin verschiedene Standpunkte einander gegenüber?",
          "answer": "C"
        },
        {
          "n": 11,
          "prompt": "Äußert der Autor einen Wunsch?",
          "answer": "D",
          "resolved": true
        },
        {
          "n": 12,
          "prompt": "Zieht die Autorin eine Schlussfolgerung?",
          "answer": "C"
        }
      ]
    }
  },
  {
    "id": "lv-teil2-15",
    "title": "Wissenschaftssprache (Wider die Kompliziertheit)",
    "titleRu": "Научный язык",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Man könnte so beginnen: Die folgende Untersuchung handelt von der interaktiven Desintegration von Rollenstrukturen und Handlungswissen in minimalen Organisationen. Nein, warten Sie! Wir fangen noch mal an: Die 20 Fußballer hatten keine Chance, ernsthaft zu trainieren. Die Verlockungen der örtlichen Kneipenszene waren zu groß. Das Feierabendbier schmeckte zu gut. Warum aber schafften es ausgerechnet zwei der Fußballer regelmäßig zum Training? Das war schon besser. So könnte doch ein Roman beginnen. Aber eigentlich ist das der Beginn eines soziologischen Aufsatzes, in dem es um den Zerfall von Organisationen geht. Dieser Aufsatz hat zwei Anfänge, den obigen im sperrigen Jargon des Faches, und den zweiten, der eher nach Hollywood klingt. Die Brillanz des Aufsatzes liegt darin, dass er die beiden Anfänge zu einem Ende zusammenführt, das man als Leser fast bedauert, weil es auch das Ende eines großen intellektuellen Vergnügens bedeutet.\n\nB) Veröffentlicht hat den Text der amerikanische Soziologe Karl E. Weick. Und er ist deshalb besonders erwähnenswert, weil es keinesfalls eine Selbstverständlichkeit ist, dass wissenschaftliche Aufsätze dem Leser Vergnügen bereiten. Ganz im Gegenteil: Dass die Sprache der Wissenschaft hässlich, umständlich oder aufgeblasen sei, ist beinahe schon ein Gemeinplatz. Für den Studenten eines Faches besteht häufig die ärgerlichste Hürde darin, dessen Ausdrucksweise zu erlernen; in der Abschlussarbeit wird dann geprüft, ob er Dinge, die er zuvor einfacher hätte sagen können, auch genauso abstrakt und verblasen formulieren kann, wie es Standard seines Faches ist. Handbücher der Betriebswirtschaft tragen oft in einem hochtrabenden Denglisch Banalitäten vor, über die der bloß angelernte Einzelhandelskaufmann nur den Kopf schütteln kann. Wissenschaftler bauen mit ihrer komplizierten Sprache Mauern um die eigenen Gedanken, Studenten ahmen ein solches Imponiergehabe gerne nach. Dabei besteht die Gefahr, dass sie sich den Stil verderben, und zwar selbst dann, wenn sie eigentlich ein Talent für das Schreiben haben. Die Vermutung liegt nahe, die Wissenschaftssprache sei nur ein albernes Gewand, das man statt der allgemein verständlichen Alltagssprache benutzt, um akademisch glaubwürdig auftreten zu können.\n\nC) Zwar gibt es Disziplinen, die besonders anfällig dafür sind, alltägliche Einsichten nur wissenschaftlich umzuformulieren. Manchmal geht es aber womöglich kaum einfacher. Die Gedanken, die in vielen wissenschaftlichen Texten stecken, sind so komplex und spezifisch, dass es nicht möglich ist, sie in einer simplen Sprache zu erklären. Gerade in den Geistes- und Sozialwissenschaften geht es oft um feinste Differenzierungen, die präzise ausgedrückt werden müssen. Andererseits ist auch das nur die halbe Wahrheit. In manchen Fällen verbirgt der Wissenschaftler hinter seiner nebulösen Sprache bloß Unsicherheit. „Mancher Forscher formuliert aus Angst undeutlich; sie bleiben unscharf, um nicht angreifbar zu sein“, sagt Ludwig Eichinger, Präsident des Instituts für Deutsche Sprache in Mannheim. Eine elegante Prosa gelte nichts. „Sie schreiben ja schön“: Für viele Wissenschaftler gäbe es kein schlimmeres Kompliment. „Leider herrscht immer noch das Vorurteil, dass die Komplexität eines Textes mit der Tiefe der Gedanken korrespondiert“, klagt Eichinger. Aus diesem Grund geraten gut geschriebene wissenschaftliche Texte gelegentlich in den Ruf, eigentlich eine Mogelpackung zu sein, keine pure Wissenschaft, sondern eher Prosa, die das Anliegen der Wissenschaft nur nebenbei mitbedient.\n\nD) Doch haben solche Kritiker überhaupt Recht? Gerade einer komplizierten, vom Nominalstil geprägten Sprache fehlt es doch oft nicht nur an Verständlichkeit, sondern auch an Genauigkeit. Die Inhalte solcher Texte bleiben oft schwammig, sind schwer greifbar und entziehen sich gerade dadurch der Auseinandersetzung. Außerdem gibt es genügend Beispiele für eine allgemeinverständliche Wissenschaftssprache. Obwohl die Theorien des Psychoanalytikers Sigmund Freud kompliziert sind, erreichte er mit seinen Werken schnell ein Massenpublikum. Seit 1964 wird deswegen ein nach Freud benannter Preis für wissenschaftliche Prosa verliehen. Freuds Geheimnis: Er kleidete seine Gedanken in plastische Bilder oder nutzte Analogien aus der griechischen Mythologie, um sie zu erklären. Der Ödipus-Komplex hat es so sogar bis in die Alltagssprache geschafft.\n\nE) Betrachtet man aber das Gesamtbild, lässt sich nur folgern: Wer etwa im Studium nur solche Perlen lesen möchte, wird es nicht bis zum Abschluss schaffen. Das Erlernen der Wissenschaftssprache kann man den Studenten nicht ersparen. Doch schön wäre es, wenn die Wissenschaftswelt irgendwann mehr Wert auf eleganten und verständlichen Stil legen würde. Denn wissenschaftliche Texte können nur Wirkung entfalten, wenn sie Beachtung finden – und Leser wollen schließlich umworben werden.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Spricht der Autor eine Warnung aus?",
          "answer": "B"
        },
        {
          "n": 8,
          "prompt": "Formuliert der Autor polemisch?",
          "answer": "B"
        },
        {
          "n": 9,
          "prompt": "Zieht der Autor einen Schluss?",
          "answer": "E",
          "resolved": true
        },
        {
          "n": 10,
          "prompt": "Gibt der Autor eine fremde Einschätzung wieder?",
          "answer": "C"
        },
        {
          "n": 11,
          "prompt": "Äußert der Autor einen Wunsch?",
          "answer": "E"
        },
        {
          "n": 12,
          "prompt": "Entkräftet der Autor einen Einwand?",
          "answer": "D",
          "resolved": true
        }
      ]
    }
  },
  {
    "id": "lv-teil2-16",
    "title": "Familie und Studium (Der Spagat)",
    "titleRu": "Семья и учёба",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Ich bin Studentin und habe eine kleine Tochter. Die ist zurzeit krank: Kitakeime. In zwei Tagen wird sie aber wieder ihren Raketenantrieb zünden. Nur ich bin völlig am Ende. Ein klitzekleiner Kinderkeim lässt mich eine Woche kaum aus dem Bett kommen. Ich weiß jetzt, was Kopf- und Gliederschmerzen sind: ein Haufen Unbekannter, die aus einer dunklen Limousine mit getönten Scheiben steigen, ihren Baseballschläger zücken und auf mich einprügeln. Das Perfide an diesen Kitakeimen ist, sie erwischen das Kind und einen der Erwachsenen. Der andere bleibt halbwegs auf den Beinen, damit er die Pflege der Familie in Angriff nehmen kann, und in diesem Fall ist das mein Freund. Ich liege derweil auf dem Sofa und wimmere nach einem raschen Ende.\n\nB) Mit einem halb geöffneten Auge verfolge ich dann, wie das Familienleben ohne mich so läuft. An sich ausgezeichnet. Mein Freund hat ein fiebriges Kind zu beruhigen, seine Seminararbeit zu schreiben, den Abwasch zu erledigen und den Einkauf. Zwischendurch macht er mir Tee, kocht Hühnersuppe oder singt unserer quengelnden Tochter Schlaflieder vor. Das alles schafft er scheinbar mit links. Erstaunlich! Klar, ich freue mich, dass mein Freund sich vor der Hausarbeit nicht drückt und sich so liebevoll um unsere Tochter kümmert. Andere Männer kommen abends nach Hause und wollen nur noch ihren Fuß hochlegen. Trotzdem ist es manchmal nicht einfach, zum Beispiel, wenn Ins-Bett-geh-Zeit ist und Mama dem Kind keine Gute-Nacht-Geschichte vorlesen darf, das muss Papa machen. Oder die Kleine fällt hin, weint, und nur Papa kann sie trösten. Das ist zugegebenermaßen schmerzhaft und manchmal beneide ich meinen Freund regelrecht um die Gunst unserer Tochter. Andererseits weiß ich natürlich, dass ich nicht immer die Hauptbezugsperson der Kleinen sein kann.\n\nC) Ich pendle zwischen der Stadt, in der wir leben, und der Stadt, in der ich studiere. In guten Wochen bin ich drei Tage nicht zu Hause und in schlechten Wochen fünf. Ich verpasse also ständig irgendetwas. Egal auf welcher Seite. Es fühlt sich an, als wäre man nie richtig da und immer schon fast wieder weg. Mittwoch ist Eltern-Café, aber da bin ich in der Studentenstadt. Dann kommen noch die Feste und Aktivitäten in der Kita, zu denen ich meistens zu spät komme und mir dann die Frage stelle: Bin ich überhaupt eine gute Mutter? Manchmal denke ich, dass ich das alles gut hinbekomme: Uni, Kind, Mann, Freunde, Sport, Haushalt, Zukunftspläne schmieden... Und manchmal, da fühle ich mich als kompletter Versager. Ich weiß, dass niemand perfekt ist, dass ich das nicht von mir erwarten kann. Leider. Leider heißt, dass ich es trotzdem will. Und scheitere. Daran, dass ich nicht die besten Noten habe. Dass nach dem Faschingsschminken mein Kind aussieht wie ein grotesker Frosch. Oder dass ich wieder nur eine Pizza in den Ofen schiebe, anstatt frisch zu kochen.\n\nD) Während ich hustend auf dem Sofa liege und über mein Leben nachdenke, habe ich diesen Werbespot im Kopf, der mir sagt, dass eine erkältete Mutter sich keine Auszeit nimmt, sondern ein Grippemittel, um sich dann glücklich lächelnd wieder ihren täglichen Aufgaben zu widmen. Um zu begreifen, wie unnötig das ist, muss ich nur meine Kleine anschauen. Die sitzt auf dem Teppich, liest ihr „Baggerbuch“ und zeigt mir sämtliche Straßenreinigungs- und Baufahrzeuge, von denen ich ohne dieses Buch niemals die korrekten Bezeichnungen wie „Wassertankwagen“ und „Abrollkipper“ gewusst hätte, und plötzlich wird mir klar, dass es sogar dumm wäre, perfekt zu sein, dann gäbe es doch nichts mehr zu lernen: über Fahrzeuge, darüber, dass meine Kleine auch als ziemlich grotesker Frosch Spaß an Fasching hat, und dass sie nicht weniger „Mama“ zu mir sagt, nur weil ich krank bin.\n\nE) All denjenigen unter euch, die in einer ähnlichen Situation sind und versuchen, den Spagat zwischen Uni und Familie hinzukriegen, kann ich sagen: Macht euch nicht so viele Gedanken und lasst euch auf gar keinen Fall ein schlechtes Gewissen einreden, vor allem nicht von den vielen Helikoptereltern, die an den Kitas herumschwirren. Das sind all die Übereifrigen, die als erste die Hand heben, wenn wieder mal ehrenamtliche Helfer gesucht werden. Kuchen backen für die Weihnachtsfeier, Kostüme nähen für Fasching, die Kinder bei einem Ausflug begleiten. Auf eigene Kosten, ist doch klar. Klingt erst mal gut, wird aber schnell richtig nervig. Diese Eltern betrachten ihr Kind offenbar als Projekt und würden es am liebsten luftdicht verpackt im Känguru-Beutel bis zum Abitur tragen. Mir wird schlecht, wenn ich daran denke, was das später mit den Kindern macht! Also, entspannt euch und versucht einfach, eine gute Mischung aus Liebe und Gelassenheit zu finden, dann macht ihr schon ganz viel richtig.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Äußert die Autorin Schuldgefühle?",
          "answer": "C",
          "resolved": true
        },
        {
          "n": 8,
          "prompt": "Gibt die Autorin ihre Eifersucht zu?",
          "answer": "B"
        },
        {
          "n": 9,
          "prompt": "Ist die Autorin nachsichtig mit sich selbst?",
          "answer": "D"
        },
        {
          "n": 10,
          "prompt": "Macht die Autorin anderen Mut?",
          "answer": "E"
        },
        {
          "n": 11,
          "prompt": "Drückt die Autorin Bewunderung aus?",
          "answer": "B"
        },
        {
          "n": 12,
          "prompt": "Ist die Autorin polemisch?",
          "answer": "E"
        }
      ]
    }
  },
  {
    "id": "lv-teil2-17",
    "title": "Junger Dozent (Wenn der Dozent 10 Jahre jünger ist)",
    "titleRu": "Молодой доцент",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) In der alten Bildungswelt sah Unterricht so aus: Vorn am Pult stand eine allwissende Respektsperson, die mindestens ein halbes Leben älter als man selbst war. Als Schüler hatte man dankbar und gehorsam zu lauschen. Das ist lange her. Aber noch heute finden sich Reste dieser strikten Bildungshierarchie in unseren Köpfen: hier der an Lebensjahren reiche Lehrer, dort der unerfahrene Schüler. In der Schule, später an der Universität, prägt sich ein, was trotz aller diskursiven Unterrichtsformen beharrlich ist: Frontalunterricht, Dozieren, Prüfungen. Selbst in modernen beruflichen Weiterbildungsseminaren sind die Rollenzuteilungen oft erstaunlich traditionell. Solange der Lehrende das klassische Bild des graumelierten Welterklärers erfüllt, akzeptieren wir das meist auch willig. Wehe aber, die Dozentin oder der Dozent ist wesentlich jünger als man selbst. Was soll einem ein solcher Grünschnabel denn erklären können? Fast schon komisch wirken die langen Gesichter, die so mancher Lernwillige zieht, wenn statt der altersweisen Koryphäe ein blutjunger Nachwuchsdozent an der Tafel steht. Wenn man darüber nachdenkt, fällt einem auf, wie anachronistisch so mancher Glaubenssatz über das Lernen, den man noch immer im Kopf hat, eigentlich ist.\n\nB) So ähnlich erging es mir in einem Seminar an der Hamburg Media School, an der ich ein berufsbegleitendes Master-Weiterbildungsstudium absolvierte. Ein Blick in die Vita meines Dozenten, des Digitalstrategen Kevin Weyer, zeigte: Er ist ganze zehn Jahre jünger als ich selbst. Eigentlich ist es verwunderlich, fast schon befremdlich, wie sehr mich diese Tatsache beschäftigte: Plötzlich fühlte ich mich alt, obwohl ich bislang keine Probleme damit hatte, die 40 überschritten zu haben. Diese merkwürdigen Selbstzweifel versuchte ich mit dem Gedanken zu bekämpfen, dass es so oder ähnlich doch allen geht, die die Parole des lebenslangen Lernens ernst nehmen. Irgendwann sind Kommilitonen oder Seminarkollegen zehn oder 15 Jahre jünger als man selbst, und zunehmend auch die Dozenten.\n\nC) Die Gründe dafür sind klar: Das Wissen ändert sich auf vielen Gebieten so schnell wie nie zuvor, es wird kleinteiliger und diverser – teilweise mit sehr kurzen Innovationszyklen. Die heute heiß gehandelte App kann morgen der neue App-Store-Hüter sein. Es ist eine Lebensaufgabe, dabei nicht den Anschluss zu verlieren. Während man früher oft davon ausging, nach der Ausbildung oder dem Studium genug Fertigkeiten für das ganze Berufsleben erworben zu haben, endet die Lernkurve mittlerweile erst mit dem Renteneintritt und so mancher alte Hase drückt wieder die Schulbank. Doch was kann man nun gegen dieses leichte Unbehagen tun, das man manchmal empfindet, wenn man von Jüngeren lernen soll? Muss man vielleicht einfach akzeptieren, dass die klassischen Rollenmuster des Lernens heute passé sind?\n\nD) Kevin Weyer jedenfalls hat das verinnerlicht. Der heute 31-jährige Journalist lehrt schon, seit er 25 war. Ein Jahr nach Abschluss des Studiums gab er sein erstes Seminar, heute bringt er auch 50- und 60-Jährigen bei, wie man eine App entwirft. Einerseits unterrichtet er Themen, bei denen man sich ältere Dozenten nur schwerlich vorstellen kann: Als er begann, waren digitaler Journalismus und Social Media noch Neuland, wie geschaffen für Digital Natives. Damit sind Personen gemeint, die in der digitalen Welt aufgewachsen sind und sich den Zugang dazu nahezu intuitiv erschließen. Andererseits darf man sich durchaus die Frage stellen, ob sich fehlende Lehr- und auch Lebenserfahrung so leicht ersetzen lässt. Denn um erfolgreich Wissen zu vermitteln, braucht man schließlich mehr als die gerade besonders gefragten Spezialkenntnisse, nämlich soziale Kompetenzen und möglichst auch eine gefestigte Persönlichkeit. Man sollte allerdings vorsichtig sein, wenn man solche Fähigkeiten nur Älteren zuschreibt: Allzu leicht neigt man zu Vorurteilen, auch wenn man sich dessen nicht immer bewusst ist. Denn wer sagt eigentlich, dass junge Dozenten nicht über all diese Kompetenzen verfügen können? Und dass Alter automatisch weise macht?\n\nE) Weyers Schüler scheinen jedenfalls keine Probleme damit zu haben, sich von einem Dozenten anleiten zu lassen, der teilweise nur halb so alt ist wie sie selbst. Monika Leerhammer ist mit 59 Jahren die Älteste in einem seiner Kurse. „Den Jüngeren fällt der Umgang mit technischen Dingen doch oft viel leichter als den Älteren. Von denen kann man sich einiges abschauen“, sagt die freiberufliche Journalistin. Weiterbildung sei ihr vor allem deshalb wichtig, damit sie nicht den Anschluss verliere. Solche Gedanken kennen heute allerdings schon 40-Jährige. In der heutigen Arbeitswelt ist der Druck groß: Lebenslanges Lernen kann auch Stress bedeuten, darauf weist auch der Bildungsforscher Andreas Dörpinghaus von der Universität Würzburg hin: „Die beständige Angst, abgehängt zu werden, zu veralten, nicht marktkonform zu sein, gehört zum lebenslangen Lernen schlichtweg dazu.“ Folgern kann man aus alldem also: Es mag noch immer eine ungewohnte Unterrichtssituation sein, wenn die Älteren von den Jüngeren lernen. Doch über besonders aktuelle Themen wissen oft diejenigen am besten Bescheid, die am Puls der Zeit sind: die Jüngeren also.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Liefert der Autor eine Definition?",
          "answer": "D"
        },
        {
          "n": 8,
          "prompt": "Schildert der Autor seine persönlichen Erfahrungen?",
          "answer": "B"
        },
        {
          "n": 9,
          "prompt": "Spricht der Autor eine Warnung aus?",
          "answer": "D"
        },
        {
          "n": 10,
          "prompt": "Stützt der Autor seine Argumentation durch Rückgriff auf eine Autorität?",
          "answer": "E"
        },
        {
          "n": 11,
          "prompt": "Zeigt sich der Autor erstaunt?",
          "answer": "B"
        },
        {
          "n": 12,
          "prompt": "Zieht der Autor einen Schluss?",
          "answer": "E"
        }
      ]
    }
  },
  {
    "id": "lv-teil2-18",
    "title": "Akademisches Viertel (Warum ist denn noch niemand da?)",
    "titleRu": "Академическая четверть",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Pünktlichkeit ist eine Tugend, der ein ähnliches Schicksal beschieden ist wie den Dinosauriern: Sie ist vom Aussterben bedroht. Vielen gilt Pünktlichkeit heute als Zeichen für Pedanterie und Verbohrtheit, als altmodisch, als unnötige Einschränkung der eigenen Freiheit. Aber ganz ehrlich, wie sieht es denn bei Ihnen aus? Warten Sie etwa gerne? Auch wer selbst ab und zu mal fünfe gerade sein lässt, wird doch nervös, wenn er wie bestellt und nicht abgeholt an irgendeiner Straßenecke herumlungert oder im Restaurant vom Kellner, der bereits den dritten Aperitif bringt, mitleidige Blicke erntet. Ich jedenfalls könnte in solchen Situationen platzen: zuerst vor Wut und dann, weil ich vor lauter Frust wieder zu viel Schokolade oder Kuchen in mich hineingestopft habe. Oder den Ärger mit zucker- und sehr kalorienhaltigen Getränken heruntergespült habe, um die Wartezeit zu überbrücken.\n\nB) Ich selbst gehöre ja zu den Überpünktlichen. Ich bin lieber fünf Minuten eher da, als gehetzt oder zu spät zu kommen. Ich schaue mir die Fahrpläne der öffentlichen Verkehrsmittel an oder die Wege im Navi, bevor ich Termine vereinbare. Durch jahrelange Erfahrung habe ich gelernt, wie viel Wartezeit ich bei den jeweiligen Freunden hinzuaddieren muss. Sicher, auf manche wirkt es gewiss schrullig oder gar kontrollsüchtig, dass ich alles so genau plane. Doch ich gestehe mir das zu, denn mir helfen meine empirischen Daten, mich auf das Warten einzustellen – niemand ist schließlich perfekt. Und gelassen sollte man unbedingt bleiben, wenn man warten muss: Sonst besteht die Gefahr, dass es einem die Laune verdirbt, man seinem Ärger allzu deutlich Luft macht und man als Griesgram in Verruf gerät.\n\nC) Eine bahnbrechende Lösung für das Problem der Unpünktlichkeit haben die Universitäten bereits vor mehr als 400 Jahren gefunden und das akademische Viertel eingeführt. Das bedeutet: Wenn hinter der Uhrzeit ein c.t. steht – für „cum tempore“, wörtlich übersetzt „mit Zeit“ –, dann beginnen die universitären Veranstaltungen üblicherweise 15 Minuten später. Stehen hinter der Uhrzeit die Buchstaben s.t. („sine tempore“, also „ohne Zeit“), beginnt die Sitzung wie angegeben. Dank des akademischen Viertels können sich die Studenten ihren persönlichen Pünktlichkeitsvorlieben entsprechend im Hörsaal einfinden. Bereits um Punkt 11 Uhr im Hörsaal sitzen vorzugsweise Seniorstudenten, Gasthörer, ausländische Studenten, die das akademische Viertel noch nicht kennen, und ich. Meine Freunde und der Großteil der anderen Teilnehmer trudeln kurz vor dem Ende der Viertelstunde gemächlich ein, nachdem sie noch genüsslich einen Kaffee getrunken haben.\n\nD) Früher diente die akademische Viertelstunde als Zeit für den Ortswechsel. Bis ins 18. Jahrhundert hinein fanden Lehrveranstaltungen in Räumen statt, die über die Universitätsstadt verteilt waren. Wenn die Kirchturmuhr schlug, hatten die Studenten noch eine Viertelstunde Zeit, ihr Ziel zu erreichen. Außerdem nutzte man das akademische Viertel, um den Stoff in den ersten 15 Minuten der Veranstaltung zu rekapitulieren. Heute wird es eher genutzt, um den optimalen Platz in der letzten Reihe zu suchen oder ein kurzes Nickerchen zu machen. Mir dagegen dient es dazu, vereinzelt Menschen wie mich zu entdecken. Studenten, die geduldig eine Viertelstunde lang Sitzplätze für ihre Kommilitonen freihalten, sie tapfer gegen Gasthörer verteidigen und trotzdem nicht unglücklich sind, weil sie wissen: Länger als eine Viertelstunde müssen sie nicht warten. Und damit lässt es sich gut leben, denkt man einmal an die vielen Stunden, in denen man auf rücksichtslose Mitmenschen warten muss, die sich selbst jede Nachlässigkeit nachsehen und dabei noch aufführen, als wären sie die Coolness in Person. Nicht umsonst befand schon der Philosoph und Schriftsteller Gotthold Ephraim Lessing: „Bester Beweis einer guten Erziehung ist die Pünktlichkeit.“\n\nE) Erstaunlich, dass eine so sinnvolle Einrichtung wie das akademische Viertel in angelsächsischen oder romanischen Ländern unbekannt ist. Kultiviert wurde es vor allem in den deutschsprachigen und skandinavischen Ländern, aber auch in der Schweiz oder Ungarn. Dass die Universitäten das akademische Viertel einführten, erweist sich heute jedenfalls noch aus einem anderen Grund als Segen. Und zwar wegen des morgendlichen Berufsverkehrs, des täglichen Verkehrschaos und der Unpünktlichkeit öffentlicher Verkehrsmittel. Das akademische Viertel wirkt da als geschickt einkalkulierter Puffer – auch wenn dessen Erfinder vor 400 Jahren das natürlich noch nicht vorhersehen konnten. Doch eines ist wohl gewiss: Seine Funktion lag darin, für Pünktlichkeit zu sorgen – und das ist mir ausgesprochen sympathisch.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Äußert sich die Autorin negativ über andere?",
          "answer": "D"
        },
        {
          "n": 8,
          "prompt": "Fordert die Autorin die Leser zur Selbstreflexion auf?",
          "answer": "A",
          "resolved": true
        },
        {
          "n": 9,
          "prompt": "Ist die Autorin nachsichtig mit sich selbst?",
          "answer": "B"
        },
        {
          "n": 10,
          "prompt": "Liefert die Autorin eine Definition?",
          "answer": "C",
          "resolved": true
        },
        {
          "n": 11,
          "prompt": "Spricht die Autorin eine Warnung aus?",
          "answer": "B",
          "resolved": true
        },
        {
          "n": 12,
          "prompt": "Zeigt sich die Autorin verwundert?",
          "answer": "E"
        }
      ]
    }
  },
  {
    "id": "lv-teil2-19",
    "title": "Iss dich glücklich (Nahrung und Psyche)",
    "titleRu": "Еда для счастья",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Ein kleines Stück Madeleine, eines französischen Sandkuchens also, genügte: Der Genuss dieses Gebäckstücks, in Lindenblütentee aufgeweicht, erweckte in dem Helden von Marcel Prousts berühmtem Romanzyklus „Auf der Suche nach der verlorenen Zeit“ ein wohliges Glücksgefühl wieder zum Leben, das er aus seiner Kindheit kannte. Diese berühmte Szene aus der Weltliteratur beschreibt eine Erfahrung, die den wenigsten fremd sein dürfte: Stellen Sie sich vor, Sie beißen in ein Stück Apfelkuchen, der genauso schmeckt wie der, den Ihre geliebte Großmutter in Ihrer Kindheit immer gebacken hat. Sicher fühlen Sie, wie der bekannte Geschmack Gefühle von Wärme und Geborgenheit in Ihnen aufsteigen lässt. Sie fühlen sich zurückversetzt in eine Situation, in der Sie rundum zufrieden waren – und zwar allein durch einen Biss in den Apfelkuchen. Die Wissenschaft geht schon länger der Vermutung nach, dass Nahrung unsere Stimmung beeinflusst.\n\nB) Und zwar schon seit Jahrtausenden: Hippokrates von Kos, der berühmteste Arzt der Antike, gab Schwermütigen eine Empfehlung, die heute sehr viel Heiterkeit hervorrufen dürfte. Eselsmilch sollten sie trinken, denn das vertreibe die Traurigkeit, Sport dagegen sei Gift für die ermüdete Seele. Auch wenn dieser wohlgemeinte Rat jeden Bewegungsmuffel freuen dürfte – endlich mal ein guter Grund für die Faulheit, und dann noch aus dem Mund einer unantastbaren Autorität! –, ist die Medizin von Eselsmilch mittlerweile wohl aus gutem Grund abgekommen. Ein Körnchen Wahrheit steckt dennoch in den Überlegungen, die der antike Gelehrte verfolgte. So wird nur selten angezweifelt, dass Schokolade Glücksgefühle erzeugt, Nudeln Frust vertreiben und Nüsse Nervennahrung sind. Dass Essen wohl tatsächlich weit mehr als die Zufuhr von Nährstoffen für den Körper ist und auch die Psyche beeinflusst, betrachtete die Schulmedizin lange Zeit kritisch, doch mittlerweile beginnt sie ihre Position zu revidieren. Immer mehr Wissenschaftler untersuchen, ob das richtige Essen gute Laune machen oder seelisches Leid mindern kann.\n\nC) Dabei sind die Zweifel, die dieser Theorie lange Zeit von zahlreichen Forschern entgegengebracht wurden, durchaus nachvollziehbar. Denn zunächst lässt es sich nur schwer ermitteln, ob die Nahrung selbst unsere Stimmung beeinflusst oder die Assoziationen, die sie bei uns weckt. Noch bevor wir nur einen Bissen gegessen haben, entfaltet sie schon ihre Wirkung: Ihre Form und Farbe, die Aromen, die von ihr aufsteigen, erinnern uns an frühere Erfahrungen. Daraus lässt sich zweifellos ableiten, dass unsere Erinnerungen und unsere Sinneswahrnehmung beeinflussen, wie Nahrung auf unsere Stimmung wirkt. Daneben konnten Wissenschaftler aber mittlerweile in zahlreichen Studien belegen, dass Nahrung auf komplexe Weise auf unser psychisches Befinden einwirkt. Dabei haben sie vier besonders bedeutsame Aspekte offenlegen können... Auch wenn diese Wirkmechanismen hochkomplex und noch nicht bis ins letzte Detail ausgeleuchtet sind, lässt sich resümieren, dass jede Mahlzeit unser Befinden beeinflusst und unsere Essgewohnheiten darauf abfärben, wie wir uns fühlen, mit Problemen umgehen und wie gelassen wir die Welt sehen können.\n\nD) Dass Nahrung eine so starke Wirkung auf die Psyche entfaltet, ist allerdings nicht nur vom medizinischen Standpunkt aus bedenkenswert, sondern wirft auch zahlreiche philosophische Probleme auf, die durchaus den Kern des Individuums berühren: Sind wir wirklich nur, was wir essen? Hängt unsere Weltsicht davon ab, welche Nahrungsmittel wir zu uns nehmen? Wie ist unsere Autonomie, die Freiheit unseres Denkens und unserer Entscheidungen, vor diesem Hintergrund zu betrachten? Und nicht zuletzt: Entstehen dadurch nicht auch Manipulationsmöglichkeiten, die durchaus nicht wünschenswert sind? So ist auf alle Fälle die Ansicht zu bejahen, dass mit solchen wissenschaftlichen Erkenntnissen auf vorsichtige und bedächtige Weise umzugehen ist. Denn es erweckt durchaus ein ungutes Gefühl, dass sich die eigene Stimmungslage möglicherweise gezielt durch ein paar Bissen Nahrung beeinflussen lässt.\n\nE) Tatsächlich gehen manche Wissenschaftler heutzutage davon aus, dass man durch eine gezielte Umstellung der Nahrungsgewohnheiten ein neues Lebensgefühl erzeugen könnte. Dies wird gewiss schon bald Begehrlichkeiten bei der Industrie, vor allem bei den Lebensmittelherstellern, wecken. Denn hinter diesen neuen Erkenntnissen könnte sich ein riesiger, noch unerschlossener Markt verbergen, und an den Ergebnissen neuer Studien ist die Industrie selbstverständlich sehr interessiert. So dürften in Zukunft gewiss Lebensmittel produziert werden, mit denen sich Emotionen gezielt beeinflussen lassen. Zwar sind bis dahin noch einige Schritte zu unternehmen. Denn wie Nahrung tatsächlich auf die Psyche wirkt, ist schwer zu entschlüsseln, und viele weitere Untersuchungen müssen die vorhandenen Befunde noch erhärten.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Amüsiert sich die Autorin?",
          "answer": "B"
        },
        {
          "n": 8,
          "prompt": "Appelliert die Autorin an die Gefühle der Leser?",
          "answer": "A",
          "resolved": true
        },
        {
          "n": 9,
          "prompt": "Möchte die Autorin warnen?",
          "answer": "D"
        },
        {
          "n": 10,
          "prompt": "Regt die Autorin dazu an, über weitere Fragen nachzudenken?",
          "answer": "D"
        },
        {
          "n": 11,
          "prompt": "Wagt die Autorin eine Prognose?",
          "answer": "E"
        },
        {
          "n": 12,
          "prompt": "Zieht die Autorin eine Schlussfolgerung?",
          "answer": "C",
          "resolved": true
        }
      ]
    }
  },
  {
    "id": "lv-teil2-20",
    "title": "Mond (Machtvoller Schein)",
    "titleRu": "Луна",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Der Mond hat magische Kräfte: Er steuert das Wachstum von Pflanzen und den Zeitpunkt von Geburten. So steht es in Mondkalendern und Mondratgebern. Vom richtigen Zeitpunkt schwärmen naive Mondjünger, die den Stand des Mondes beobachten und ihren „Mondkalender“ befragen, wann denn die günstigste Zeit zum Haareschneiden, zum Abnehmen, für die geplante Operation oder für schlichte Gartenarbeit sei. Offenbar gibt es vielfältige Einflüsse des Erdtrabanten auf Tier- und Pflanzenwelt zu beobachten. Wirkt der Mond aber auch auf uns Menschen, kann er unser Handeln und Verhalten bestimmen?\n\nB) Dass der Mond auf die Erde einwirkt, ist unbestritten: Mond und Erde ziehen einander an und dieser Schwerkrafteffekt führt zu Ebbe und Flut – ein deutlicher Effekt des fernen Mondes. Wenn die Gravitationskraft das Wasser bewegen kann, dann müsste sie doch auch auf unseren bis zu 75 Prozent aus Wasser bestehenden Körper Einfluss haben? „Jede Straßenbahn, die nah vorbeifährt, hat mehr gravitativen Einfluss auf uns als der Mond“, sagt Thomas Posch, Astrophysiker an der Universitätssternwarte Wien. Gemeinsam mit der Sonne bewegt der Mond zweifellos Ozeane. Doch schon in Seen ist dieser Effekt nicht mehr erkennbar. Die Masse eines nahen Berges etwa übt auf Mensch und Natur tausendfach stärkere Kräfte aus als der Erdtrabant. Die Gravitation – und damit das Gewicht des Menschen – ändert sich zwischen Voll- und Neumond nämlich gerade mal um 0,000035 Prozent. Das ist so gut wie nicht messbar. Wissenschaftliche Studien, die sich mit diversen Mondeinflüssen beschäftigen, konnten bislang keinen direkten Zusammenhang feststellen. Mit einer Ausnahme: dem sogenannten Mondholz. Der Verkaufsschlager soll weniger schwinden, nicht brennen, kaum faulen. Tatsächlich zeigt sich bei einer Studie des Schweizer Holzwissenschaftlers Ernst Zürcher, dass Fichtenholz, das bei abnehmendem Mond gefällt wurde, später dichter war und weniger Wasser aufsaugte. Die Aussagekraft dieser Untersuchung ist jedoch einzuschränken: Sie wurde nur an 30 Bäumen durchgeführt. Und Zürcher selbst räumte ein, dass Standort und Waldbewirtschaftung einen weit größeren Unterschied ausmachten als die Mondphasen.\n\nC) Und dennoch: Unerschütterlich hält sich der Glaube an die Kraft des Mondes. Warum aber schauen wir so gebannt auf den Erdmond, den einzigen natürlichen Satelliten der Erde, den hellsten Himmelskörper am Nachthimmel, rund 380.000 Kilometer von uns entfernt, der die Erde seit 4,5 Milliarden Jahren begleitet? Mondforscher Bernd Brunner gibt eine Erklärung: „Es hilft vielleicht, sich vorzustellen, wie früher der Himmel aussah, bevor es elektrisches Licht gab. Die Sterne leuchteten viel intensiver. Der Mond war der hellste Punkt und nach der Sonne der zweithellste Himmelskörper überhaupt. Der Mond und sein Licht spielten für die Menschen bis vor etwa 200 Jahren auf jeden Fall eine viel größere Rolle. Als er die Nacht noch erleuchtete, war er der Herrscher.“ Doch auch heute noch hält sich der Mythos Mond hartnäckig: Millionen Deutsche kaufen fleißig Mondkalender und Mondratgeber mit Titeln wie „Fragen an den Mond“ oder „Mit dem Mond durchs Gartenjahr“. Brunner interpretiert dies dahingehend, dass die Menschen versuchen, dem Unplanbaren und Schicksalhaften einen Sinn zu verleihen. Dem Leben soll ein Teil seiner Unberechenbarkeit genommen werden.\n\nD) Mondwissen sei uraltes Wissen unserer Ahnen, argumentieren hingegen jene, die vom Einfluss des Mondes auf unser Dasein überzeugt sind. Und was die Ahnen über den Rhythmus der Natur zu wissen glaubten, wird von vielen nicht in Frage gestellt. Diese schwören auf Mondkalender. Das sind Kalender, in denen die Mondphasen eines Jahres genau aufgelistet sind. In ihnen stecke schließlich das gesammelte Wissen von Generationen von Bauern, die den Wachstumszyklus auf den Feldern beobachteten. Diesem Argument kann auch der Autor dieser Zeilen etwas abgewinnen. Der Volkskundler Helmut Groschwitz ist anderer Meinung. Er fand im Mondglauben wenig Altüberliefertes. Auf die ersten Spuren von Mondkalendern ist er in spätmittelalterlichen Schriften gestoßen. Sie stammen aber nicht von Bauern, sondern von Ärzten. Diese gaben Ratschläge zum geeigneten Zeitpunkt, Blut abzuzapfen und andere medizinische Untersuchungen durchzuführen. Weitverbreitet waren diese Schriften aber nicht. Erst in der Romantik tauchen Mondregeln erneut auf und verbreiten sich Anfang des 20. Jahrhunderts wieder stärker.\n\nE) So skeptisch Wissenschaftler das Phänomen der Mondglaubigkeit auch sehen mögen – das Interesse an dem Himmelskörper ist nach wie vor sehr groß. Es gibt noch zahlreiche offene Fragen, die man weiterverfolgen sollte: Was wäre, wenn es den Mond nicht gäbe? Wie groß war wohl der Einfluss des Mondes auf die Entstehung des Lebens auf der Erde? Wäre ohne die Gezeiten, die vom Mond bestimmt werden, das Leben aus dem Wasser aufs Land gekommen? Würde die Erde sich schneller drehen, wenn der Mond sie nicht bremsen würde? Wären bei stärkerer Umdrehung die Pflanzen, die Menschen kleiner? Und schließlich: Gäbe es uns überhaupt ohne den Mond?",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Gibt der Autor einen Deutungsversuch wieder?",
          "answer": "C"
        },
        {
          "n": 8,
          "prompt": "Möchte der Autor durch Fakten objektiv informieren?",
          "answer": "B"
        },
        {
          "n": 9,
          "prompt": "Möchte der Autor zum Nachdenken anregen?",
          "answer": "E",
          "resolved": true
        },
        {
          "n": 10,
          "prompt": "Relativiert der Autor ein Forschungsergebnis?",
          "answer": "B"
        },
        {
          "n": 11,
          "prompt": "Signalisiert der Autor Zustimmung?",
          "answer": "D"
        },
        {
          "n": 12,
          "prompt": "Liefert der Autor eine Definition?",
          "answer": "D"
        }
      ]
    }
  },
  {
    "id": "lv-teil2-21",
    "title": "Selbermachen (Trend)",
    "titleRu": "Сделай сам (DIY)",
    "instructions": "Lesen Sie den Text (Abschnitte A–E) und die Fragen 7–12. Ordnen Sie jeder Frage den Abschnitt zu, der sie beantwortet. Ein Abschnitt kann auf mehrere Fragen passen.",
    "passage": "A) Mach es selbst! Die bekannte Parole „do it yourself“ hat heute Hochkonjunktur. Vom Eierwärmer bis zur Stoffserviette muss alles individuell gestaltet sein. Mousepads, Türvorleger, Fahrradsitzbezüge werden bepinselt, geklöppelt und genäht – das oft fragwürdige Ergebnis ist dabei zweitrangig. Sogar Laternenstangen wird heutzutage Individualität mit einem Strickkleid verpasst. Selbermachen schone den Planeten und dämme den Massenkonsum ein, jubeln Aktivisten aus Stricknadelkreisen. Und wer sich auf der Höhe der Zeit bewegt, produziert sein Sauerkraut selbst. Das sei überhaupt nicht schwer, mache jede Menge Spaß und schmecke einfach viel besser, versprechen etliche Kochblogs. Ein bisschen Geld müsse man dafür natürlich aufwenden, die passenden Einmachgläser solle man kaufen, ein Gemüsehobel könne nicht schaden, auch Kurse und entsprechende Literatur würden sich lohnen... Es scheint jedenfalls, als müsste man dafür viel Zeit einplanen. Würden Sie, liebe Leser, sich der Meinung anschließen, dass in diesem Fall die Begeisterung doch ein wenig übertrieben ist? Schon seit Jahren liegt Selbermachen im Trend, und ebenso lange muss man sich fragen, warum Leute freiwillig, dilettantisch und unter hohem Aufwand Dinge herstellen, die sie perfekt und gebrauchsfertig kaufen könnten. Wie etwa Sauerkraut aus der Dose – das findet man schließlich in jedem Lebensmittelgeschäft.\n\nB) Ja, ich gebe zu: Ich bin leicht zufriedenzustellen. Mir schmecken Produkte aus dem Supermarkt, und wenn ich meine Wohnung neu dekorieren möchte, fange ich nicht an zu basteln, sondern schaue mich bei einem bekannten schwedischen Möbelhändler um. Dennoch habe ich gar nichts dagegen einzuwenden, wenn andere Freude am Selbermachen haben, ich kann diesem Trend durchaus positive Seiten abgewinnen. Mit den eigenen Händen etwas herzustellen kann schließlich dazu beitragen, dass man sich entspannt und nach einem anstrengenden Arbeitstag den Kopf freibekommt. Und wer sich damit beschäftigt, selbst etwas herzustellen, vergeudet wenigstens nicht seine Zeit mit ziellosem Herumsurfen im Internet. Andererseits stört es mich aber gewaltig, wie sehr das Selbermachen heutzutage überhöht, ja quasi als Rettung der Welt verkauft wird.\n\nC) Das Heimwerken solle das Glücksempfinden erhöhen, die Entfremdung zwischen Mensch und Arbeit überwinden, dem Klima guttun und den Konsum eindämmen: Solche Behauptungen hört man immer wieder. Denjenigen, die so hohe Erwartungen haben, möchte man entgegenrufen: Schaltet mal einen Gang herunter! Man sollte dieses Thema wirklich etwas nüchterner betrachten. Ein Beispiel: Dass Selbermachen den Konsum reduziert, ist durchaus fraglich. Allein schon die Umsatzzahlen der entsprechenden Geschäfte belegen, dass Heimwerken und Kaufen zusammengehören wie Hammer und Nagel. Schließlich wird Geld ausgegeben für Dinge, die man braucht, um andere Dinge selbst zu produzieren. Dies reduziert weder Verbrauch noch Kosten. Und die Industrie hat den Trend natürlich schon lange erkannt und bietet zahlreiche Produkte in halbfertigem Zustand an. Man könnte also durchaus behaupten, dass der Konsum durch die Liebe zum Heimwerken nicht reduziert, sondern sogar angekurbelt wird.\n\nD) Doch warum ist das Heimwerken eigentlich zum Trend geworden, nachdem es lange Zeit gar nicht mehr gefragt war? Sicher ist: Wer im Beruf tagein, tagaus am Computer sitzt und sich oft in den virtuellen Welten des Internets und der sozialen Medien bewegt, sehnt sich irgendwann nach einem Ausgleich. Nach einer Gegenwelt, in der man mit den eigenen Händen etwas erschafft und sein Talent beweist. Farbe riechen, Holz spüren, Dinge sinnlich erfahren. Und am Ende des Tages hält man etwas in der Hand, was man anderen zeigen kann. Im Beruf, so eine These des Neurobiologen Gerald Hüther, spüren viele längst nicht mehr die Wichtigkeit ihres Tuns. Sie können dort kaum Einfluss nehmen. Zuhause aber haben sie das Sagen.\n\nE) Nicht immer reicht aber die eigene Fantasie aus, manchmal braucht man eben doch Vorbilder. Und diese finden sich ausgerechnet in den sozialen Netzwerken. Das mag zunächst wie ein Widerspruch klingen, denn gerade von diesen virtuellen Welten wünschen sich doch viele eine Auszeit. Dennoch: Ob sie etwas nähen oder ein neues Bett bauen wollen – online finden Bastler zu jedem Thema eine passende Anleitung, und man kann leicht den Erfahrungsschatz vieler Leute anzapfen. Durch den Austausch entstehen außerdem Communitys, Gemeinschaften. Man könnte also durchaus annehmen, dass die Menschen sich auf diese Weise näherkommen und ihr Bedürfnis nach Gemeinsamkeit ausleben können – auch dazu dienen schließlich Hobbys. Wenn man stolz Fotos von selbstgestrickten Pullis präsentiert und die selbstgebauten Regale von Freunden bewundert, ist dies vielleicht nur eine von vielen Möglichkeiten, anderen zu begegnen. Letztlich kommt es womöglich gar nicht darauf an, dass selbstgemachtes Sauerkraut besser schmeckt. Sondern darauf, dass man mit anderen darüber reden kann.",
    "exercise": {
      "kind": "zuordnung",
      "letters": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "questions": [
        {
          "n": 7,
          "prompt": "Arbeitet die Autorin mit einem Vergleich?",
          "answer": "C"
        },
        {
          "n": 8,
          "prompt": "Argumentiert die Autorin mithilfe einer fremden Autorität?",
          "answer": "D"
        },
        {
          "n": 9,
          "prompt": "Formuliert die Autorin einen Appell?",
          "answer": "C"
        },
        {
          "n": 10,
          "prompt": "Legt die Autorin ihre persönliche Haltung dar?",
          "answer": "B"
        },
        {
          "n": 11,
          "prompt": "Spricht die Autorin eine Vermutung aus?",
          "answer": "E"
        },
        {
          "n": 12,
          "prompt": "Sucht die Autorin nach Zustimmung?",
          "answer": "A",
          "resolved": true
        }
      ]
    }
  }
]
