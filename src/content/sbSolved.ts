import type { SbTask } from '../types'

// Sprachbausteine — 5 real telc C1 gap-texts from SB. The source has NO answer key,
// so every answer was solved by two independent C1 examiners and splits settled by a
// third vote. (Text 'Sprache' was dropped: its option numbering was corrupted.)

export const sbSolvedTasks: SbTask[] = [
  {
    "id": "sb-bio",
    "title": "Bio – „giftiger\" als „Chemie\"?",
    "instructions": "Lesen Sie den Text. Welche Lösung (a, b, c oder d) passt in jede Lücke? Klicken Sie auf eine Lücke, wählen Sie eine Lösung und drücken Sie „Prüfen\". Lücke (0) ist ein Beispiel.",
    "text": "Bio – \"giftiger\" als \"Chemie\"? Wenn heutzutage von gefährlichen {{0}} die Rede ist, geht es {{25}} um Chemieunglücke oder Pestizidskandale. Im Gegenzug gilt das, was die Natur {{26}} , als gesund. Natürlich soll hier nicht die Wirkung von Pestiziden verharmlost werden. Denn Sie sind zweifelsfrei hochtoxische {{27}} und sie stellen für den Verbraucher eigentlich kein Risiko {{29}}. Doch innerhalb der Europäischen Union sind die Richtlinie und Grenzwerte für sie sehr {{28}}. Einer Studie {{30}} sind in Gewicht gemessen nur 0,01 Prozent aller {{31}} Stoffe chemischen Ursprungs, also durch Menschenhand gemacht. Unglaublich 99,99 Prozent aller Giftstoffe {{32}} Pflanzen ganz von selbst! Aber welches Interesse hat zum Beispiel eine Kartoffel, uns das Leben mit giftigen Zusatzstoffen schwer zu {{33}}? Nun, auch eine Kartoffel will stressfrei leben und ihre Gene {{34}}. Das kann sie aber nur, wenn sie nicht gefressen wird. Um sich vor Feinden zu schützen, hat die Natur eine Vielzahl von {{35}} entwickelt. Bei Pflanzen sind die Verteidigungsmöglichkeiten eingeschränkt als bei Tieren. Von einem Kohlkopf, der sich tot stellt, {{36}} ein hungriges Kaninchen nicht groß beeindrucken. Was {{37}} tun Pflanzen, um zu überleben? Entweder sie tarnen sich wie die lebenden Steine, schmecken scharf wie Chili oder sind einfach – giftig! So was spricht sich nämlich bei Käfern, Maden und Pilzen ganz schnell {{38}}. Das wissen auch wir Menschen. Dennoch verzehren wir – gesundheitlich vollkommen {{39}} – 60 Kilogramm Kartoffeln im Jahr. Denn wir wissen ganz genau, wo die Kartoffel ihr Gift {{40}}. Dort, wo es ihr wichtig ist: an den Fortpflanzungsorganen. Die Blüten und Beeren einer Kartoffel {{41}} diverse Glykoalkaloide in hohen {{42}}. Darunter das giftige Solanin. Die Knolle, in der die Stärke und die anderen leckeren Nährstoffe lagern, ist im Gegensatz {{43}} ungiftig. In ihr wird erst dann Gift gebildet, wenn sie beschädigt oder gestresst wird. Bei zu viel UV-Licht beispielsweise {{44}} die Kartoffelzelle Alarm und verstärkt die Produktion von Solanin, erkennbar an den grünen Augen. Dort bildet die Knolle nämlich nicht nur ihr Gift, sondern parallel dazu auch Chlorophyll. Für uns Menschen ist das {{45}} praktisch. Wir schneiden einfach die grünen Augen raus und essen die Knolle ohne Gefahr. Dumm gelaufen für die Kartoffel. Man {{46}} die Intelligenz seiner Fressfeinde eben nie unterschätzen.",
    "example": {
      "n": 0,
      "text": "Stoffen"
    },
    "gaps": [
      {
        "n": 25,
        "options": [
          {
            "id": "a",
            "text": "aufgrund der Regel"
          },
          {
            "id": "b",
            "text": "entgegen der Regel"
          },
          {
            "id": "c",
            "text": "in der Regel"
          },
          {
            "id": "d",
            "text": "nach der Regel"
          }
        ],
        "answer": "c",
        "rule": "„in der Regel\" = meistens; idiomatische Wendung."
      },
      {
        "n": 26,
        "options": [
          {
            "id": "a",
            "text": "anbringt"
          },
          {
            "id": "b",
            "text": "einbringt"
          },
          {
            "id": "c",
            "text": "hervorbringt"
          },
          {
            "id": "d",
            "text": "weiterbringt"
          }
        ],
        "answer": "c",
        "rule": "„hervorbringen\" = erzeugen; die Natur bringt Produkte hervor."
      },
      {
        "n": 27,
        "options": [
          {
            "id": "a",
            "text": "Substansen"
          },
          {
            "id": "b",
            "text": "Substantzen"
          },
          {
            "id": "c",
            "text": "Substanzen"
          },
          {
            "id": "d",
            "text": "Supstanzen"
          }
        ],
        "answer": "c",
        "rule": "„Substanzen\" ist die einzig korrekte Rechtschreibung."
      },
      {
        "n": 28,
        "options": [
          {
            "id": "a",
            "text": "bitter"
          },
          {
            "id": "b",
            "text": "herb"
          },
          {
            "id": "c",
            "text": "rau"
          },
          {
            "id": "d",
            "text": "streng"
          }
        ],
        "answer": "d",
        "rule": "„streng\" kollokiert mit Grenzwerten/Vorschriften."
      },
      {
        "n": 29,
        "options": [
          {
            "id": "a",
            "text": "auf"
          },
          {
            "id": "b",
            "text": "dar"
          },
          {
            "id": "c",
            "text": "fest"
          },
          {
            "id": "d",
            "text": "zu"
          }
        ],
        "answer": "b",
        "rule": "Funktionsverbgefüge „ein Risiko darstellen\" (Verbzusatz dar)."
      },
      {
        "n": 30,
        "options": [
          {
            "id": "a",
            "text": "bezüglich"
          },
          {
            "id": "b",
            "text": "hinsichtlich"
          },
          {
            "id": "c",
            "text": "laut"
          },
          {
            "id": "d",
            "text": "zufolge"
          }
        ],
        "answer": "d",
        "rule": "„zufolge\" steht nachgestellt mit Dativ: einer Studie zufolge."
      },
      {
        "n": 31,
        "options": [
          {
            "id": "a",
            "text": "gesundheitsgefärdenden"
          },
          {
            "id": "b",
            "text": "gesundheitsgefährdenden"
          },
          {
            "id": "c",
            "text": "Gesundheits gefährdenden"
          },
          {
            "id": "d",
            "text": "gesundheitsgeferdenden"
          }
        ],
        "answer": "b",
        "rule": "„gesundheitsgefährdenden\" – korrekte Schreibung, klein als Adjektiv."
      },
      {
        "n": 32,
        "options": [
          {
            "id": "a",
            "text": "formieren"
          },
          {
            "id": "b",
            "text": "konstruieren"
          },
          {
            "id": "c",
            "text": "modellieren"
          },
          {
            "id": "d",
            "text": "produzieren"
          }
        ],
        "answer": "d",
        "rule": "„produzieren\": Pflanzen produzieren Giftstoffe selbst."
      },
      {
        "n": 33,
        "options": [
          {
            "id": "a",
            "text": "bereiten"
          },
          {
            "id": "b",
            "text": "machen"
          },
          {
            "id": "c",
            "text": "tun"
          },
          {
            "id": "d",
            "text": "verursachen"
          }
        ],
        "answer": "b",
        "rule": "Feste Wendung „jdm das Leben schwer machen\"."
      },
      {
        "n": 34,
        "options": [
          {
            "id": "a",
            "text": "abgeben"
          },
          {
            "id": "b",
            "text": "hingeben"
          },
          {
            "id": "c",
            "text": "weitergeben"
          },
          {
            "id": "d",
            "text": "wiedergeben"
          }
        ],
        "answer": "c",
        "rule": "„Gene weitergeben\" = an Nachkommen vererben."
      },
      {
        "n": 35,
        "options": [
          {
            "id": "a",
            "text": "Berechnungen"
          },
          {
            "id": "b",
            "text": "Planen"
          },
          {
            "id": "c",
            "text": "Strategien"
          },
          {
            "id": "d",
            "text": "Überlegungen"
          }
        ],
        "answer": "c",
        "rule": "„Strategien entwickeln\" zur Verteidigung – passende Kollokation."
      },
      {
        "n": 36,
        "options": [
          {
            "id": "a",
            "text": "lässt er"
          },
          {
            "id": "b",
            "text": "lässt es"
          },
          {
            "id": "c",
            "text": "lässt ihn"
          },
          {
            "id": "d",
            "text": "lässt sich"
          }
        ],
        "answer": "d",
        "rule": "Reflexiv „sich (nicht) beeindrucken lassen\"."
      },
      {
        "n": 37,
        "options": [
          {
            "id": "a",
            "text": "also"
          },
          {
            "id": "b",
            "text": "demnach"
          },
          {
            "id": "c",
            "text": "insofern"
          },
          {
            "id": "d",
            "text": "somit"
          }
        ],
        "answer": "a",
        "rule": "„also\" leitet die folgernde Frage ein."
      },
      {
        "n": 38,
        "options": [
          {
            "id": "a",
            "text": "ab"
          },
          {
            "id": "b",
            "text": "aus"
          },
          {
            "id": "c",
            "text": "herum"
          },
          {
            "id": "d",
            "text": "zu"
          }
        ],
        "answer": "c",
        "rule": "„sich herumsprechen\" = bekannt werden."
      },
      {
        "n": 39,
        "options": [
          {
            "id": "a",
            "text": "unangenehm"
          },
          {
            "id": "b",
            "text": "unbedenklich"
          },
          {
            "id": "c",
            "text": "unbesorgt"
          },
          {
            "id": "d",
            "text": "unruhig"
          }
        ],
        "answer": "b",
        "rule": "„unbedenklich\" = ohne gesundheitliches Risiko."
      },
      {
        "n": 40,
        "options": [
          {
            "id": "a",
            "text": "speichert"
          },
          {
            "id": "b",
            "text": "spritzt"
          },
          {
            "id": "c",
            "text": "sprüht"
          },
          {
            "id": "d",
            "text": "spuckt"
          }
        ],
        "answer": "a",
        "rule": "„speichern\" = das Gift an bestimmten Stellen einlagern."
      },
      {
        "n": 41,
        "options": [
          {
            "id": "a",
            "text": "behalten"
          },
          {
            "id": "b",
            "text": "enthalten"
          },
          {
            "id": "c",
            "text": "erhalten"
          },
          {
            "id": "d",
            "text": "verhalten"
          }
        ],
        "answer": "b",
        "rule": "„enthalten\": Blüten und Beeren enthalten Glykoalkaloide."
      },
      {
        "n": 42,
        "options": [
          {
            "id": "a",
            "text": "Behältern"
          },
          {
            "id": "b",
            "text": "Dosen"
          },
          {
            "id": "c",
            "text": "Konserven"
          },
          {
            "id": "d",
            "text": "Trägern"
          }
        ],
        "answer": "b",
        "rule": "Kollokation „in hohen Dosen\" (Dosierung), nicht Behältern."
      },
      {
        "n": 43,
        "options": [
          {
            "id": "a",
            "text": "dabei"
          },
          {
            "id": "b",
            "text": "dafür"
          },
          {
            "id": "c",
            "text": "damit"
          },
          {
            "id": "d",
            "text": "dazu"
          }
        ],
        "answer": "d",
        "rule": "Feste Wendung „im Gegensatz dazu\"."
      },
      {
        "n": 44,
        "options": [
          {
            "id": "a",
            "text": "ertönt"
          },
          {
            "id": "b",
            "text": "löst"
          },
          {
            "id": "c",
            "text": "schlägt"
          },
          {
            "id": "d",
            "text": "schrillt"
          }
        ],
        "answer": "c",
        "rule": "Idiom „Alarm schlagen\" = warnen."
      },
      {
        "n": 45,
        "options": [
          {
            "id": "a",
            "text": "annähernd"
          },
          {
            "id": "b",
            "text": "fast"
          },
          {
            "id": "c",
            "text": "ungefähr"
          },
          {
            "id": "d",
            "text": "ziemlich"
          }
        ],
        "answer": "d",
        "rule": "„ziemlich\" als gradabstufende Verstärkung."
      },
      {
        "n": 46,
        "options": [
          {
            "id": "a",
            "text": "durfte"
          },
          {
            "id": "b",
            "text": "konnte"
          },
          {
            "id": "c",
            "text": "musste"
          },
          {
            "id": "d",
            "text": "sollte"
          }
        ],
        "answer": "d",
        "rule": "„sollte nie unterschätzen\" – normative Schlussmoral."
      }
    ]
  },
  {
    "id": "sb-werbung",
    "title": "Eine kurze Geschichte der Werbung",
    "instructions": "Lesen Sie den Text. Welche Lösung (a, b, c oder d) passt in jede Lücke? Klicken Sie auf eine Lücke, wählen Sie eine Lösung und drücken Sie „Prüfen\". Lücke (0) ist ein Beispiel.",
    "text": "Eine kurze Geschichte der Werbung [Handschriftliche Notiz oben rechts: \"نسخة طبق الأصل\" (Getreue Kopie)] [Handschriftliche Notiz: \"Hoch\", \"Werbung\"] [Stempel/Notiz: \"SAMEER\"] Die historischen Wurzeln der kommerziellen Werbung reichen weiter zurück, als es die meisten wohl vermuten würden: Schon im alten Ägypten {{25}} Marktschreier lautstark ihre Waren an und das Werbeplakat findet einen frühen {{26}} in den steinernen Tafeln, auf die Händler ihr Warenangebot meißelten. Im großen Stil {{27}} konnten die Verkäufer ihre Werbung damals jedoch noch nicht. Erst mit der Erfindung des Buchdrucks Mitte des 15. Jahrhunderts begann die Werbung endgültig ihren Siegeszug. Mit Gutenbergs beweglichen Lettern eröffneten sich ganz neue Möglichkeiten: Erste Handzettel wurden auf dem Marktplatz {{28}} und informierten über die Waren, die die Händler {{29}}. Die Geschichte der Werbung ist also insofern auch eine Geschichte der Kommunikationsmedien, {{30}} diese zwingend notwendig für deren {{31}} waren. Als 1650 in Leipzig die erste Tageszeitung der Welt herauskam, schien das passende Medium gefunden. Bald schon etablierten sich auch spezielle Werbezeitungen, in die Händler {{32}} Bezahlung ihre Waren eintragen lassen konnten. Eine weitere Erfindung {{33}} der Werbebranche im 19. Jahrhundert einen gewaltigen Schub: Die {{34}} dem Berliner Drucker Ernst Litfaß benannte Litfaßsäule {{35}} von 1855 an nahezu die ganze Welt. {{36}} gewann Werbung zu dieser Zeit immer mehr an Bedeutung. In einigen Großstädten bestanden die Tageszeitungen sogar bis {{37}} 80 Prozent aus Werbung. Nie zuvor hatte man so viele Kunden erreichen können. Gleichzeitig wurden neue Werbestrategien {{38}} und gezielt bestimmte soziale Schichten angesprochen – heute spricht man von Zielgruppenwerbung. Nachdem Produkte früher nur in {{39}} Bildern dargestellt worden waren, versuchten die Firmen nun, den Konsumenten {{40}} , dass ihr Angebot für ihn unverzichtbar sei. Nachdem Werbefilme anfangs nur im Kino gezeigt worden waren, flimmerte 1941 in den USA {{41}} Werbespot über den heimischen Bildschirm – eine Uhrenwerbung. Während des Wirtschaftswunders hielt Werbung dank des neuen Mediums auch {{42}} in die Deutschen Wohnzimmer. Am 3. November 1956 lief der erste Werbespot im Deutschen Fernsehen. Zuvor hatte es jedoch starken {{43}} gegeben. Kritiker hatten die Befürchtung geäußert, durch Werbung {{44}} das Niveau der Programme absinken. Heute begegnet man Werbung {{45}}. Seit 1994 das erste Werbebanner im Internet aufpoppte, dringt sie auch in {{46}} Die Online-Welt vor. Doch ist ihre Geschichte sicher noch nicht beendet...",
    "example": {
      "n": 0,
      "text": "der"
    },
    "gaps": [
      {
        "n": 25,
        "options": [
          {
            "id": "a",
            "text": "priesen"
          },
          {
            "id": "b",
            "text": "reifen"
          },
          {
            "id": "c",
            "text": "rieten"
          },
          {
            "id": "d",
            "text": "schlugen"
          }
        ],
        "answer": "a",
        "rule": "„Waren anpreisen\"; Präteritum von preisen ist priesen."
      },
      {
        "n": 26,
        "options": [
          {
            "id": "a",
            "text": "Vorarbeiter"
          },
          {
            "id": "b",
            "text": "Vordenker"
          },
          {
            "id": "c",
            "text": "Vorkämpfer"
          },
          {
            "id": "d",
            "text": "Vorläufer"
          }
        ],
        "answer": "d",
        "rule": "„Vorläufer\" = früher Vorgänger des Werbeplakats."
      },
      {
        "n": 27,
        "options": [
          {
            "id": "a",
            "text": "unter die Augen kommen"
          },
          {
            "id": "b",
            "text": "unter die Leute bringen"
          },
          {
            "id": "c",
            "text": "unter die Lupe nehmen"
          },
          {
            "id": "d",
            "text": "unters Volk mischen"
          }
        ],
        "answer": "b",
        "rule": "„unter die Leute bringen\" = verbreiten."
      },
      {
        "n": 28,
        "options": [
          {
            "id": "a",
            "text": "abgehängt"
          },
          {
            "id": "b",
            "text": "ausgehängt"
          },
          {
            "id": "c",
            "text": "verhängt"
          },
          {
            "id": "d",
            "text": "zugehängt"
          }
        ],
        "answer": "b",
        "rule": "Handzettel werden „ausgehängt\" (öffentlich angeschlagen)."
      },
      {
        "n": 29,
        "options": [
          {
            "id": "a",
            "text": "anboten"
          },
          {
            "id": "b",
            "text": "ausbooten"
          },
          {
            "id": "c",
            "text": "geboten"
          },
          {
            "id": "d",
            "text": "verboten"
          }
        ],
        "answer": "a",
        "rule": "„Waren anbieten\"; Präteritum „boten … an\"."
      },
      {
        "n": 30,
        "options": [
          {
            "id": "a",
            "text": "als"
          },
          {
            "id": "b",
            "text": "als dass"
          },
          {
            "id": "c",
            "text": "dass"
          },
          {
            "id": "d",
            "text": "wie"
          }
        ],
        "answer": "a",
        "rule": "Korrelat „insofern … als\" leitet den begründenden Nebensatz ein."
      },
      {
        "n": 31,
        "options": [
          {
            "id": "a",
            "text": "Erhöhung"
          },
          {
            "id": "b",
            "text": "Erweiterung"
          },
          {
            "id": "c",
            "text": "Verbreitung"
          },
          {
            "id": "d",
            "text": "Vergrößerung"
          }
        ],
        "answer": "c",
        "rule": "„Verbreitung\" der Werbung – Kollokation mit Medien."
      },
      {
        "n": 32,
        "options": [
          {
            "id": "a",
            "text": "durch"
          },
          {
            "id": "b",
            "text": "gegen"
          },
          {
            "id": "c",
            "text": "mit"
          },
          {
            "id": "d",
            "text": "wegen"
          }
        ],
        "answer": "b",
        "rule": "„gegen Bezahlung\" – feste Wendung für Gegenleistung."
      },
      {
        "n": 33,
        "options": [
          {
            "id": "a",
            "text": "erschuf"
          },
          {
            "id": "b",
            "text": "schaffte"
          },
          {
            "id": "c",
            "text": "schuf"
          },
          {
            "id": "d",
            "text": "verschaffte"
          }
        ],
        "answer": "d",
        "rule": "„jemandem etwas verschaffen\" (Dativ): gab der Branche Schub."
      },
      {
        "n": 34,
        "options": [
          {
            "id": "a",
            "text": "dank"
          },
          {
            "id": "b",
            "text": "laut"
          },
          {
            "id": "c",
            "text": "nach"
          },
          {
            "id": "d",
            "text": "zu"
          }
        ],
        "answer": "c",
        "rule": "„nach jemandem benannt\" – feste Kollokation."
      },
      {
        "n": 35,
        "options": [
          {
            "id": "a",
            "text": "bewältigte"
          },
          {
            "id": "b",
            "text": "eroberte"
          },
          {
            "id": "c",
            "text": "erwarb"
          },
          {
            "id": "d",
            "text": "gewann"
          }
        ],
        "answer": "b",
        "rule": "„die Welt erobern\" – idiomatische Kollokation."
      },
      {
        "n": 36,
        "options": [
          {
            "id": "a",
            "text": "Nämlich"
          },
          {
            "id": "b",
            "text": "Ohnehin"
          },
          {
            "id": "c",
            "text": "Trotzdem"
          },
          {
            "id": "d",
            "text": "Wenigstens"
          }
        ],
        "answer": "b",
        "rule": "„ohnehin\" verstärkt die ohnedies wachsende Bedeutung."
      },
      {
        "n": 37,
        "options": [
          {
            "id": "a",
            "text": "gegen"
          },
          {
            "id": "b",
            "text": "nach"
          },
          {
            "id": "c",
            "text": "vor"
          },
          {
            "id": "d",
            "text": "zu"
          }
        ],
        "answer": "d",
        "rule": "„bis zu 80 Prozent\" – feste Wendung für Höchstangabe."
      },
      {
        "n": 38,
        "options": [
          {
            "id": "a",
            "text": "aus dem Leben gegriffen"
          },
          {
            "id": "b",
            "text": "ins Leben gerufen"
          },
          {
            "id": "c",
            "text": "ins Leben zurückgerufen"
          },
          {
            "id": "d",
            "text": "wiederbelebt"
          }
        ],
        "answer": "b",
        "rule": "„etwas ins Leben rufen\" = neu schaffen."
      },
      {
        "n": 39,
        "options": [
          {
            "id": "a",
            "text": "geschöhnten"
          },
          {
            "id": "b",
            "text": "gechöndten"
          },
          {
            "id": "c",
            "text": "geschönten"
          },
          {
            "id": "d",
            "text": "geschönnten"
          }
        ],
        "answer": "c",
        "rule": "„geschönten\" – korrektes Partizip von schönen."
      },
      {
        "n": 40,
        "options": [
          {
            "id": "a",
            "text": "davon überzeugen"
          },
          {
            "id": "b",
            "text": "davon zu überzeugen"
          },
          {
            "id": "c",
            "text": "überzeugen"
          },
          {
            "id": "d",
            "text": "überzeugten"
          }
        ],
        "answer": "b",
        "rule": "„versuchen\" + zu-Infinitiv: davon zu überzeugen."
      },
      {
        "n": 41,
        "options": [
          {
            "id": "a",
            "text": "den ersten"
          },
          {
            "id": "b",
            "text": "der erste"
          },
          {
            "id": "c",
            "text": "erste"
          },
          {
            "id": "d",
            "text": "erster"
          }
        ],
        "answer": "b",
        "rule": "„flimmerte\" braucht Nominativ-Subjekt: der erste Werbespot."
      },
      {
        "n": 42,
        "options": [
          {
            "id": "a",
            "text": "Abzug"
          },
          {
            "id": "b",
            "text": "Anzug"
          },
          {
            "id": "c",
            "text": "Einzug"
          },
          {
            "id": "d",
            "text": "Entzug"
          }
        ],
        "answer": "c",
        "rule": "„Einzug halten\" – feste Wendung für Ankunft/Verbreitung."
      },
      {
        "n": 43,
        "options": [
          {
            "id": "a",
            "text": "Gegenpol"
          },
          {
            "id": "b",
            "text": "Gegensatz"
          },
          {
            "id": "c",
            "text": "Gegenschlag"
          },
          {
            "id": "d",
            "text": "Gegenwind"
          }
        ],
        "answer": "d",
        "rule": "„Gegenwind\" = Widerstand (starker Gegenwind)."
      },
      {
        "n": 44,
        "options": [
          {
            "id": "a",
            "text": "dürfe"
          },
          {
            "id": "b",
            "text": "könne"
          },
          {
            "id": "c",
            "text": "möchte"
          },
          {
            "id": "d",
            "text": "solle"
          }
        ],
        "answer": "b",
        "rule": "Indirekte Rede einer Befürchtung: Konjunktiv I „könne … absinken\"."
      },
      {
        "n": 45,
        "options": [
          {
            "id": "a",
            "text": "an Ort und Stelle"
          },
          {
            "id": "b",
            "text": "auf der Stelle"
          },
          {
            "id": "c",
            "text": "auf Schritt und Tritt"
          },
          {
            "id": "d",
            "text": "Schritt für Schritt"
          }
        ],
        "answer": "c",
        "rule": "„auf Schritt und Tritt\" = überall/ständig."
      },
      {
        "n": 46,
        "options": [
          {
            "id": "a",
            "text": "damit"
          },
          {
            "id": "b",
            "text": "darum"
          },
          {
            "id": "c",
            "text": "davon"
          },
          {
            "id": "d",
            "text": "dazu [Stempel/Notiz: \"SAMEER\", \"نسخة طبق الأصل\"]"
          }
        ],
        "answer": "a",
        "rule": "„in etwas vordringen\" – Akkusativ, in die Online-Welt."
      }
    ]
  },
  {
    "id": "sb-geld",
    "title": "Wie das Geld in die Welt kam",
    "instructions": "Lesen Sie den Text. Welche Lösung (a, b, c oder d) passt in jede Lücke? Klicken Sie auf eine Lücke, wählen Sie eine Lösung und drücken Sie „Prüfen\". Lücke (0) ist ein Beispiel.",
    "text": "Wie das Geld in die Welt [kam] Wer etwas kaufen will, braucht Geld und bekommt dafür Waren oder Dienstleistungen {{0}}. Die Sache hatte allerdings einen {{29}}: Brauchte etwa der Bauer ein Fell vom Jäger, dieser aber gerade kein Getreide, geriet das System aus dem {{30}}. Um dieses umständliche Vorgehen zu {{31}} , wurde ein Tauschmittel erfunden, das alle Käufer und Verkäufer {{32}}. Dabei benutzte man im Laufe der Zeit Natural- oder Warengeld, also nützliche und wertvolle Güter, die als allgemeines Zahlungsmittel {{33}} , die unterschiedlichsten Dinge – etwa Muscheln, Steinscheiben, Salz, Felle, Edelsteine oder auch {{34}}. Es wird vermutet, dass diese Geldvorläufer schon {{35}} 6.000 Jahren eingesetzt wurden. Die ersten Münzen wurden im 7. Jahrhundert v. Chr. in dem antiken Königreich Lydien geprägt. Diese erleichterten den Handel {{36}}. Im Lauf der Jahrhunderte verbreitete sich das Münzgeld im antiken Mittelmeerraum und gelangte schließlich ins restliche Europa. Das nächste Kapitel in der Geschichte des Geldes wurde im 11. Jahrhundert in China {{37}}. Als {{38}} für Münzgeld entstand Papiergeld. In Europa wurde es jedoch viel später {{39}}: Es kam erst im 15. Jahrhundert in Spanien auf. Dass es sich {{40}} als Alternative zum Münzgeld durchsetzte, ist wohl seinen deutlich {{41}} Vorteilen geschuldet: Es wog wenig und war einfach herzustellen. Doch {{42}} war die Geschichte des Geldes nicht zu Ende: Eine weitere {{43}} war das ab dem 14. Jahrhundert aufkommende immaterielle Geld, das sogenannte Giralgeld. Im Laufe des 20. Jahrhunderts entwickelte sich der bargeldlose Zahlungsverkehr zu einem Standard. In Zeiten des Internets kamen {{44}} Online-Zahlungssysteme und das Online-Banking auf. Auch wenn heute noch fast jeder ein paar Geldscheine im Portemonnaie hat, ist oft davon {{45}} , dass die Tage des Bargelds gezahlt {{46}}. Möglicherweise ist sein Ende also absehbar.",
    "example": {
      "n": 0,
      "text": "kam"
    },
    "gaps": [
      {
        "n": 29,
        "options": [
          {
            "id": "a",
            "text": "Haken"
          },
          {
            "id": "b",
            "text": "Knopf"
          },
          {
            "id": "c",
            "text": "Nagel"
          },
          {
            "id": "d",
            "text": "Ring"
          }
        ],
        "answer": "a",
        "rule": "Idiom „einen Haken haben\" = ein Problem."
      },
      {
        "n": 30,
        "options": [
          {
            "id": "a",
            "text": "Akzent"
          },
          {
            "id": "b",
            "text": "Rhythmus"
          },
          {
            "id": "c",
            "text": "Schritt"
          },
          {
            "id": "d",
            "text": "Takt"
          }
        ],
        "answer": "d",
        "rule": "Wendung „aus dem Takt geraten\"."
      },
      {
        "n": 31,
        "options": [
          {
            "id": "a",
            "text": "befreien"
          },
          {
            "id": "b",
            "text": "entledigen"
          },
          {
            "id": "c",
            "text": "vereinfachen"
          },
          {
            "id": "d",
            "text": "verharmlosen"
          }
        ],
        "answer": "c",
        "rule": "„das umständliche Vorgehen vereinfachen\"."
      },
      {
        "n": 32,
        "options": [
          {
            "id": "a",
            "text": "ackzeptierten"
          },
          {
            "id": "b",
            "text": "akzepptierten"
          },
          {
            "id": "c",
            "text": "akzeptierten"
          },
          {
            "id": "d",
            "text": "akzeptirten"
          }
        ],
        "answer": "c",
        "rule": "Korrekte Schreibung „akzeptierten\"."
      },
      {
        "n": 33,
        "options": [
          {
            "id": "a",
            "text": "außer Gebrauch kamen"
          },
          {
            "id": "b",
            "text": "Dienst hatten"
          },
          {
            "id": "c",
            "text": "Gewinn brachten"
          },
          {
            "id": "d",
            "text": "Verwendung fanden"
          }
        ],
        "answer": "d",
        "rule": "Funktionsverbgefüge „Verwendung finden\"."
      },
      {
        "n": 34,
        "options": [
          {
            "id": "a",
            "text": "Schnäckengehäuse"
          },
          {
            "id": "b",
            "text": "Schnäckengeheuse"
          },
          {
            "id": "c",
            "text": "Schneckengehäuse"
          },
          {
            "id": "d",
            "text": "Schneckengeheuse"
          }
        ],
        "answer": "c",
        "rule": "Korrekte Schreibung „Schneckengehäuse\"."
      },
      {
        "n": 35,
        "options": [
          {
            "id": "a",
            "text": "mehr als vor"
          },
          {
            "id": "b",
            "text": "mehr vor"
          },
          {
            "id": "c",
            "text": "vor mehr als"
          },
          {
            "id": "d",
            "text": "vor als mehr [Option d auf Originalseite nicht vollständig lesbar, rekonstruiert]"
          }
        ],
        "answer": "c",
        "rule": "„vor mehr als 6.000 Jahren\" – korrekte Wortstellung."
      },
      {
        "n": 36,
        "options": [
          {
            "id": "a",
            "text": "schwerlich"
          },
          {
            "id": "b",
            "text": "unerlässlich"
          },
          {
            "id": "c",
            "text": "wesentlich"
          },
          {
            "id": "d",
            "text": "willentlich"
          }
        ],
        "answer": "c",
        "rule": "Adverb „wesentlich\" verstärkt erleichtern."
      },
      {
        "n": 37,
        "options": [
          {
            "id": "a",
            "text": "abgeschlagen"
          },
          {
            "id": "b",
            "text": "aufgeschlagen"
          },
          {
            "id": "c",
            "text": "beschlagen"
          },
          {
            "id": "d",
            "text": "erschlagen"
          }
        ],
        "answer": "b",
        "rule": "„ein Kapitel aufschlagen\" – feste Wendung."
      },
      {
        "n": 38,
        "options": [
          {
            "id": "a",
            "text": "Absatz"
          },
          {
            "id": "b",
            "text": "Einsatz"
          },
          {
            "id": "c",
            "text": "Ersatz"
          },
          {
            "id": "d",
            "text": "Vorsatz"
          }
        ],
        "answer": "c",
        "rule": "„als Ersatz für Münzgeld\"."
      },
      {
        "n": 39,
        "options": [
          {
            "id": "a",
            "text": "aufgeführt"
          },
          {
            "id": "b",
            "text": "ausgeführt"
          },
          {
            "id": "c",
            "text": "eingeführt"
          },
          {
            "id": "d",
            "text": "zugeführt"
          }
        ],
        "answer": "c",
        "rule": "„eingeführt werden\" – Einführung des Papiergeldes."
      },
      {
        "n": 40,
        "options": [
          {
            "id": "a",
            "text": "auf Zeit"
          },
          {
            "id": "b",
            "text": "die meiste Zeit"
          },
          {
            "id": "c",
            "text": "mit der Zeit"
          },
          {
            "id": "d",
            "text": "vor der Zeit"
          }
        ],
        "answer": "c",
        "rule": "„mit der Zeit\" = allmählich."
      },
      {
        "n": 41,
        "options": [
          {
            "id": "a",
            "text": "auf der Hand liegenden"
          },
          {
            "id": "b",
            "text": "ins Auge gehenden"
          },
          {
            "id": "c",
            "text": "ins Gesicht geschriebenen"
          },
          {
            "id": "d",
            "text": "vor den Kopf stoßenden"
          }
        ],
        "answer": "a",
        "rule": "„auf der Hand liegende Vorteile\" = offensichtlich (Dativ Plural)."
      },
      {
        "n": 42,
        "options": [
          {
            "id": "a",
            "text": "dafür"
          },
          {
            "id": "b",
            "text": "damit"
          },
          {
            "id": "c",
            "text": "davon"
          },
          {
            "id": "d",
            "text": "dazu"
          }
        ],
        "answer": "b",
        "rule": "„damit\" verweist resümierend auf Vorheriges."
      },
      {
        "n": 43,
        "options": [
          {
            "id": "a",
            "text": "Ausbesserung"
          },
          {
            "id": "b",
            "text": "Neuerung"
          },
          {
            "id": "c",
            "text": "Reparatur"
          },
          {
            "id": "d",
            "text": "Überholung"
          }
        ],
        "answer": "b",
        "rule": "„eine weitere Neuerung\" = Innovation (Giralgeld)."
      },
      {
        "n": 44,
        "options": [
          {
            "id": "a",
            "text": "auf und ab"
          },
          {
            "id": "b",
            "text": "drunter und drüber"
          },
          {
            "id": "c",
            "text": "hin und her"
          },
          {
            "id": "d",
            "text": "mehr und mehr"
          }
        ],
        "answer": "d",
        "rule": "„mehr und mehr\" steigert das Aufkommen."
      },
      {
        "n": 45,
        "options": [
          {
            "id": "a",
            "text": "das Gespräch"
          },
          {
            "id": "b",
            "text": "das Wort"
          },
          {
            "id": "c",
            "text": "die Aussage"
          },
          {
            "id": "d",
            "text": "die Rede"
          }
        ],
        "answer": "d",
        "rule": "Wendung „davon die Rede sein\"."
      },
      {
        "n": 46,
        "options": [
          {
            "id": "a",
            "text": "sei"
          },
          {
            "id": "b",
            "text": "seien"
          },
          {
            "id": "c",
            "text": "sein"
          },
          {
            "id": "d",
            "text": "wäre"
          }
        ],
        "answer": "b",
        "rule": "Konjunktiv I Plural „seien\" für die Tage."
      }
    ]
  },
  {
    "id": "sb-gehirn",
    "title": "Erkenntnisse über das Gehirn eines Rauchers",
    "instructions": "Lesen Sie den Text. Welche Lösung (a, b, c oder d) passt in jede Lücke? Klicken Sie auf eine Lücke, wählen Sie eine Lösung und drücken Sie „Prüfen\". Lücke (0) ist ein Beispiel.",
    "text": "Erkenntnisse über das Gehirn [eines Rauchers] Raucher denken weniger flexibel, sie reagieren weniger stark auf alternative Handlungsszenarien. Genau diese Erkenntnis erklärt auch, warum es Rauchern oftmals so schwerfällt, von ihrer Sucht {{25}}. Dies sind die {{26}} einer neuen Studie dreier amerikanischer Hirnforscher. Die Ergebnisse dieser Studie wurden nun auch im Fachmagazin \"Nature Neuroscience\" {{27}}. Wir wollen hier das Wichtigste {{28}}. Süchtige sehen die Welt anders – das ist {{29}} nur eine subjektive Behauptung, sondern nun auch wissenschaftlich belegt. Dabei beeinflusst die Sucht das Verhalten der Betroffenen {{30}} vielfältige Weise. Süchtige lassen sich zum Beispiel schwerer sättigen, sie machen auch dann exzessiv mit einem Verhalten weiter, wenn andere längst {{31}}. Ziel der Forscher war es, die Sucht der Raucher {{32}}. Rauchen verändert die Wahrnehmung – das war bekannt. Beim Rauchen werden Belohnungszentren im Gehirn aktiviert, beim Nichtrauchen fehlt ihm dieser Reiz, was {{33}} zu Schmerzen führen kann. Die Forscher {{36}} Raucher und Nichtraucher an einem Börsenspiel teilnehmen. Die Spieler erhielten jeweils 100 Dollar, die sie investieren konnten. Nach jedem Spielzug {{37}} sie, wie sie mehr Geld hätten gewinnen können. Am Ende {{38}} Raucher und Nichtraucher zwar gleich gut ab, doch sie {{39}} unterschiedliche Spielstrategien. Nichtraucher änderten oft ihre Spielweise, sobald sie erfuhren, dass sie in der Vergangenheit mit einer {{40}} Strategie mehr Geld gewonnen hätten. Raucher dagegen {{41}} dem keine Beachtung und spielten weiter, als ob sie diese Information nicht hätten. Die Forscher führen dies auf eine Unfähigkeit der Raucher {{42}} , auf alternative Szenarien zu reagieren. Um den Unterschied zu erklären, wurde während des Versuchs auch {{43}} die Gehirnaktivität der Probanden aufgezeichnet und anschließend untersucht. Die Forscher stellten keine Unterschiede zwischen Rauchern und Nichtrauchern fest und leiteten {{44}} ab, dass Raucher mit denselben Informationen anders umgehen als Nichtraucher: Raucher {{45}} sie einfach. Dies kann auch das Aufhören selbst {{46}}: Denn Raucher können die Vorteile des Nichtrauchens weniger deutlich erkennen. Jetzt entdeckten die Hirnforscher: Raucher lassen sich nicht davon {{34}} , was hätte sein können, wenn sie zum Beispiel die letzte Zigarette nicht {{35}}. [Hinweis: Die Textpassagen für Lücke 34 und 35 sind im Layout verschoben und stehen rechts vom Haupttextblock]",
    "example": {
      "n": 0,
      "text": "eines"
    },
    "gaps": [
      {
        "n": 25,
        "options": [
          {
            "id": "a",
            "text": "zu beenden"
          },
          {
            "id": "b",
            "text": "wegzulassen"
          },
          {
            "id": "c",
            "text": "aufzuhören"
          },
          {
            "id": "d",
            "text": "abzulassen"
          }
        ],
        "answer": "c",
        "rule": "Wendung „mit etwas aufhören\" (von der Sucht loskommen)."
      },
      {
        "n": 26,
        "options": [
          {
            "id": "a",
            "text": "Resultate"
          },
          {
            "id": "b",
            "text": "Resultahte"
          },
          {
            "id": "c",
            "text": "Resulltate"
          },
          {
            "id": "d",
            "text": "Ressultate"
          }
        ],
        "answer": "a",
        "rule": "„Resultate\" – einzig korrekte Schreibung."
      },
      {
        "n": 27,
        "options": [
          {
            "id": "a",
            "text": "veröffentlicht"
          },
          {
            "id": "b",
            "text": "geschrieben"
          },
          {
            "id": "c",
            "text": "erschienen"
          },
          {
            "id": "d",
            "text": "bekannt"
          }
        ],
        "answer": "a",
        "rule": "Ergebnisse werden „veröffentlicht\" (Fachmagazin)."
      },
      {
        "n": 28,
        "options": [
          {
            "id": "a",
            "text": "zusammenschließen"
          },
          {
            "id": "b",
            "text": "zusammennehmen"
          },
          {
            "id": "c",
            "text": "zusammenhalten"
          },
          {
            "id": "d",
            "text": "zusammenfassen"
          }
        ],
        "answer": "d",
        "rule": "Feste Wendung „das Wichtigste zusammenfassen\"."
      },
      {
        "n": 29,
        "options": [
          {
            "id": "a",
            "text": "unterwegs"
          },
          {
            "id": "b",
            "text": "keineswegs"
          },
          {
            "id": "c",
            "text": "geradewegs"
          },
          {
            "id": "d",
            "text": "durchwegs"
          }
        ],
        "answer": "b",
        "rule": "„keineswegs nur … sondern auch\" – Verneinung des Korrelats."
      },
      {
        "n": 30,
        "options": [
          {
            "id": "a",
            "text": "über"
          },
          {
            "id": "b",
            "text": "in"
          },
          {
            "id": "c",
            "text": "auf"
          },
          {
            "id": "d",
            "text": "an"
          }
        ],
        "answer": "c",
        "rule": "Feste Wendung „auf vielfältige Weise\"."
      },
      {
        "n": 31,
        "options": [
          {
            "id": "a",
            "text": "aufzuhören haben"
          },
          {
            "id": "b",
            "text": "aufgehört hätten"
          },
          {
            "id": "c",
            "text": "aufhören sollten"
          },
          {
            "id": "d",
            "text": "aufhören müssten"
          }
        ],
        "answer": "b",
        "rule": "Irrealer Vergleich, Konjunktiv II (aufgehört hätten)."
      },
      {
        "n": 32,
        "options": [
          {
            "id": "a",
            "text": "zu verstehen"
          },
          {
            "id": "b",
            "text": "einzusehen"
          },
          {
            "id": "c",
            "text": "abzuwägen"
          },
          {
            "id": "d",
            "text": "abzuschaffen"
          }
        ],
        "answer": "a",
        "rule": "Forschungsziel: die Sucht „zu verstehen\"."
      },
      {
        "n": 33,
        "options": [
          {
            "id": "a",
            "text": "hindurch"
          },
          {
            "id": "b",
            "text": "durchaus"
          },
          {
            "id": "c",
            "text": "darüber"
          },
          {
            "id": "d",
            "text": "daraus"
          }
        ],
        "answer": "b",
        "rule": "Verstärkungspartikel „durchaus zu Schmerzen führen kann\"."
      },
      {
        "n": 34,
        "options": [
          {
            "id": "a",
            "text": "zeigen"
          },
          {
            "id": "b",
            "text": "leiten"
          },
          {
            "id": "c",
            "text": "folgen"
          },
          {
            "id": "d",
            "text": "begleiten"
          }
        ],
        "answer": "b",
        "rule": "Feste Wendung „sich von etwas leiten lassen\"."
      },
      {
        "n": 35,
        "options": [
          {
            "id": "a",
            "text": "rauchen"
          },
          {
            "id": "b",
            "text": "brauche"
          },
          {
            "id": "c",
            "text": "geraucht hätten"
          },
          {
            "id": "d",
            "text": "geraucht haben"
          }
        ],
        "answer": "c",
        "rule": "Irrealis Vergangenheit: nicht geraucht hätten."
      },
      {
        "n": 36,
        "options": [
          {
            "id": "a",
            "text": "veranlassten"
          },
          {
            "id": "b",
            "text": "ließen"
          },
          {
            "id": "c",
            "text": "hatten"
          },
          {
            "id": "d",
            "text": "brauchten"
          }
        ],
        "answer": "b",
        "rule": "Kausativ „jemanden teilnehmen lassen\" (Infinitiv ohne zu)."
      },
      {
        "n": 37,
        "options": [
          {
            "id": "a",
            "text": "verrieten"
          },
          {
            "id": "b",
            "text": "nannten"
          },
          {
            "id": "c",
            "text": "erhielten"
          },
          {
            "id": "d",
            "text": "erfuhren"
          }
        ],
        "answer": "d",
        "rule": "„sie erfuhren, wie …\" – indirekter Fragesatz."
      },
      {
        "n": 38,
        "options": [
          {
            "id": "a",
            "text": "trennten"
          },
          {
            "id": "b",
            "text": "schnitten"
          },
          {
            "id": "c",
            "text": "machten"
          },
          {
            "id": "d",
            "text": "liefen"
          }
        ],
        "answer": "b",
        "rule": "Feste Kollokation „gleich gut abschneiden\"."
      },
      {
        "n": 39,
        "options": [
          {
            "id": "a",
            "text": "verfolgten"
          },
          {
            "id": "b",
            "text": "verbrauchten"
          },
          {
            "id": "c",
            "text": "untersuchten"
          },
          {
            "id": "d",
            "text": "nahmen"
          }
        ],
        "answer": "a",
        "rule": "„Strategien verfolgen\" – Verb-Nomen-Kollokation."
      },
      {
        "n": 40,
        "options": [
          {
            "id": "a",
            "text": "gewählten anderen"
          },
          {
            "id": "b",
            "text": "gewählten als der anderen"
          },
          {
            "id": "c",
            "text": "anderen als der gewählten"
          },
          {
            "id": "d",
            "text": "anderen als die gewählte"
          }
        ],
        "answer": "c",
        "rule": "„mit einer anderen als der gewählten Strategie\" – Vergleichsform."
      },
      {
        "n": 41,
        "options": [
          {
            "id": "a",
            "text": "zahlten"
          },
          {
            "id": "b",
            "text": "würdigten"
          },
          {
            "id": "c",
            "text": "schenkten"
          },
          {
            "id": "d",
            "text": "entrichteten"
          }
        ],
        "answer": "c",
        "rule": "Funktionsverbgefüge „keine Beachtung schenken\"."
      },
      {
        "n": 42,
        "options": [
          {
            "id": "a",
            "text": "zurück"
          },
          {
            "id": "b",
            "text": "nach"
          },
          {
            "id": "c",
            "text": "hinzu"
          },
          {
            "id": "d",
            "text": "heraus"
          }
        ],
        "answer": "a",
        "rule": "„zurückführen auf\" – Funktionsverb mit Partikel zurück."
      },
      {
        "n": 43,
        "options": [
          {
            "id": "a",
            "text": "fortlaufend"
          },
          {
            "id": "b",
            "text": "fortgelaufen"
          },
          {
            "id": "c",
            "text": "fortgehend"
          },
          {
            "id": "d",
            "text": "fortgegangen"
          }
        ],
        "answer": "a",
        "rule": "„fortlaufend\" (kontinuierlich) – Adverb."
      },
      {
        "n": 44,
        "options": [
          {
            "id": "a",
            "text": "dazu"
          },
          {
            "id": "b",
            "text": "daraus"
          },
          {
            "id": "c",
            "text": "danach"
          },
          {
            "id": "d",
            "text": "dadurch"
          }
        ],
        "answer": "b",
        "rule": "Feste Kollokation „daraus ableiten, dass\"."
      },
      {
        "n": 45,
        "options": [
          {
            "id": "a",
            "text": "stagnieren"
          },
          {
            "id": "b",
            "text": "leugnen"
          },
          {
            "id": "c",
            "text": "ignorieren"
          },
          {
            "id": "d",
            "text": "begnügen"
          }
        ],
        "answer": "c",
        "rule": "„sie ignorieren sie\" – passt zur Nichtbeachtung."
      },
      {
        "n": 46,
        "options": [
          {
            "id": "a",
            "text": "vermeiden"
          },
          {
            "id": "b",
            "text": "erschweren"
          },
          {
            "id": "c",
            "text": "beschweren"
          },
          {
            "id": "d",
            "text": "bekämpfen"
          }
        ],
        "answer": "b",
        "rule": "„das Aufhören erschweren\" – Entwöhnungsschwierigkeit."
      }
    ]
  },
  {
    "id": "sb-diktate",
    "title": "Sind Diktate in der Schule noch zeitgemäß?",
    "instructions": "Lesen Sie den Text. Welche Lösung (a, b, c oder d) passt in jede Lücke? Klicken Sie auf eine Lücke, wählen Sie eine Lösung und drücken Sie „Prüfen\". Lücke (0) ist ein Beispiel.",
    "text": "Sind Diktate in der Schule noch zeitgemäß? Diktate sind auch heute noch Bestandteil des Sprachunterrichts an Schulen. Forscher fanden jetzt aber {{0}} , dass sie weder objektiv benotet werden noch Kindern beim Schreibenlernen helfen. In den neuen Bildungsplänen für die Grundschule wurden bereits erste Konsequenzen {{25}}. Benotete Diktate sind nicht mehr {{26}}. In einer Studie haben mehrere hundert Lehrer das gleiche Diktat bewertet und in demselben Text zwischen zwei und elf Fehler gefunden. Auch die Note {{27}} , und zwar zwischen 2 und 5. Klassendiktate sind lernpsychologisch ungünstig, weil sich immer dasselbe wiederholt. Kinder, die stressempfindlich sind, die keine Unterstützung von zu Hause {{28}} , sind die Verlierer. Sie kommen mit dem Zeitdruck nicht {{29}}. Insofern sind Diktate sehr belastend für immer dieselben Kinder und bestätigen den Lehrer nur, was er schon weiß. Hinzu kommt: Bei der Bewertung zählen Lehrer alle falschen Wörter und nicht nur {{30}} Rechtschreibthema. Dennoch gibt es sinnvolle Alternativen {{31}} klassischen Diktat. Wenn Lehrer sie nutzen, {{32}} analysieren, wo die Kinder Schwierigkeiten haben, oder wenn Kinder in Partnerdiktaten bestimmte Wörter üben, ist dies {{33}} sinnvoll. Befürworter von Diktaten {{34}} , die Kinder könnten während eines Diktats durch das Zuhören lernen. Aber man muss konstatieren, dass sie Rechtschreibung {{35}} durch Zuhören lernen. Es gibt Lehrer, die den diktierten Text ganz deutlich artikulieren {{36}} der Annahme, dass die Kinder die Wörter dann richtig schreiben würden. Aber unsere Schrift ist kein {{37}} der Artikulation: Den Unterschied zwischen „Rad“ und „Rat“ kann man nicht hören. Um {{38}} , ob Kinder richtig schreiben, gibt es Rechtschreib-Tests, bei denen die Kinder nur ein paar Sätze schreiben und Wörter {{39}} – ohne Zeitdruck. Das {{40}} ein wenig der Art, wie Texte in der Erwachsenenwelt entstehen: Manuskripte für Bücher {{41}} in einem gesonderten Schritt Korrektur gelesen. {{42}} darf man nicht außer Acht lassen, dass es auch in der Pädagogik Moden gibt. Vor {{43}} wurde Rechtschreibung in der Schule immens wichtig genommen, {{44}} in den 80er Jahren das Textschreiben wichtiger war. Erst vor etwa 20 Jahren erkannten Forscher, {{45}} Kinder die Rechtschreibung lernen und dass wir diese Erkenntnisse von Anfang an {{46}} müssen.",
    "example": {
      "n": 0,
      "text": "heraus"
    },
    "gaps": [
      {
        "n": 25,
        "options": [
          {
            "id": "a",
            "text": "genommen"
          },
          {
            "id": "b",
            "text": "getan"
          },
          {
            "id": "c",
            "text": "gezogen"
          },
          {
            "id": "d",
            "text": "verhängt"
          }
        ],
        "answer": "c",
        "rule": "Feste Wendung „Konsequenzen ziehen\"."
      },
      {
        "n": 26,
        "options": [
          {
            "id": "a",
            "text": "vorgemacht"
          },
          {
            "id": "b",
            "text": "vorgeschlagen"
          },
          {
            "id": "c",
            "text": "vorgesehen"
          },
          {
            "id": "d",
            "text": "vorgetragen"
          }
        ],
        "answer": "c",
        "rule": "„vorgesehen sein\" = geplant/zulässig."
      },
      {
        "n": 27,
        "options": [
          {
            "id": "a",
            "text": "schwanckte"
          },
          {
            "id": "b",
            "text": "schwangte"
          },
          {
            "id": "c",
            "text": "schwankte"
          },
          {
            "id": "d",
            "text": "schwannkte"
          }
        ],
        "answer": "c",
        "rule": "„schwankte\" – korrektes Präteritum von schwanken."
      },
      {
        "n": 28,
        "options": [
          {
            "id": "a",
            "text": "ergeben"
          },
          {
            "id": "b",
            "text": "ergreifen"
          },
          {
            "id": "c",
            "text": "erhalten"
          },
          {
            "id": "d",
            "text": "erholen"
          }
        ],
        "answer": "c",
        "rule": "Kollokation „Unterstützung erhalten\"."
      },
      {
        "n": 29,
        "options": [
          {
            "id": "a",
            "text": "aus"
          },
          {
            "id": "b",
            "text": "recht"
          },
          {
            "id": "c",
            "text": "zu"
          },
          {
            "id": "d",
            "text": "zurecht"
          }
        ],
        "answer": "d",
        "rule": "Feste Wendung „mit etwas zurechtkommen\"."
      },
      {
        "n": 30,
        "options": [
          {
            "id": "a",
            "text": "das vornherein geübte"
          },
          {
            "id": "b",
            "text": "das zuvor geübte"
          },
          {
            "id": "c",
            "text": "vornherein das geübte"
          },
          {
            "id": "d",
            "text": "zuvor das geübte"
          }
        ],
        "answer": "b",
        "rule": "„das zuvor geübte Rechtschreibthema\" – korrekte Wortstellung."
      },
      {
        "n": 31,
        "options": [
          {
            "id": "a",
            "text": "vom"
          },
          {
            "id": "b",
            "text": "von"
          },
          {
            "id": "c",
            "text": "zu"
          },
          {
            "id": "d",
            "text": "zum"
          }
        ],
        "answer": "c",
        "rule": "„Alternative zu\" verlangt Dativ (zum klassischen Diktat)."
      },
      {
        "n": 32,
        "options": [
          {
            "id": "a",
            "text": "damit"
          },
          {
            "id": "b",
            "text": "um zu"
          },
          {
            "id": "c",
            "text": "um"
          },
          {
            "id": "d",
            "text": "zu"
          }
        ],
        "answer": "c",
        "rule": "„um … zu analysieren\" – Finalsatz."
      },
      {
        "n": 33,
        "options": [
          {
            "id": "a",
            "text": "angedacht"
          },
          {
            "id": "b",
            "text": "daraus"
          },
          {
            "id": "c",
            "text": "durchaus"
          },
          {
            "id": "d",
            "text": "zumal"
          }
        ],
        "answer": "c",
        "rule": "„durchaus sinnvoll\" – bejahende Verstärkung."
      },
      {
        "n": 34,
        "options": [
          {
            "id": "a",
            "text": "argumentieren"
          },
          {
            "id": "b",
            "text": "begründen"
          },
          {
            "id": "c",
            "text": "bestreiten"
          },
          {
            "id": "d",
            "text": "rechtfertigen"
          }
        ],
        "answer": "a",
        "rule": "„argumentieren, dass\" – Behauptung der Befürworter."
      },
      {
        "n": 35,
        "options": [
          {
            "id": "a",
            "text": "absolut"
          },
          {
            "id": "b",
            "text": "eben nicht"
          },
          {
            "id": "c",
            "text": "genau"
          },
          {
            "id": "d",
            "text": "gleichmäßig nicht"
          }
        ],
        "answer": "b",
        "rule": "„eben nicht\" – Kontrast zur Annahme."
      },
      {
        "n": 36,
        "options": [
          {
            "id": "a",
            "text": "aus"
          },
          {
            "id": "b",
            "text": "bei"
          },
          {
            "id": "c",
            "text": "in"
          },
          {
            "id": "d",
            "text": "zu"
          }
        ],
        "answer": "c",
        "rule": "Feste Wendung „in der Annahme\"."
      },
      {
        "n": 37,
        "options": [
          {
            "id": "a",
            "text": "Abbild"
          },
          {
            "id": "b",
            "text": "Bildnis"
          },
          {
            "id": "c",
            "text": "Sinnbild"
          },
          {
            "id": "d",
            "text": "Trugbild"
          }
        ],
        "answer": "a",
        "rule": "„Abbild\" der Artikulation (Rad/Rat nicht hörbar)."
      },
      {
        "n": 38,
        "options": [
          {
            "id": "a",
            "text": "aufzufinden"
          },
          {
            "id": "b",
            "text": "herauszufinden"
          },
          {
            "id": "c",
            "text": "vorzufinden"
          },
          {
            "id": "d",
            "text": "zurechtzufinden"
          }
        ],
        "answer": "b",
        "rule": "„herausfinden, ob\" – ermitteln (indirekte Frage)."
      },
      {
        "n": 39,
        "options": [
          {
            "id": "a",
            "text": "richtig einfinden müssen"
          },
          {
            "id": "b",
            "text": "richtig einschreiben müssen"
          },
          {
            "id": "c",
            "text": "richtig einsetzen müssen"
          },
          {
            "id": "d",
            "text": "richtig müssen einsetzen"
          }
        ],
        "answer": "c",
        "rule": "„Wörter richtig einsetzen müssen\" – Verbendstellung."
      },
      {
        "n": 40,
        "options": [
          {
            "id": "a",
            "text": "beschreibt"
          },
          {
            "id": "b",
            "text": "betrifft"
          },
          {
            "id": "c",
            "text": "entkommt"
          },
          {
            "id": "d",
            "text": "entspricht"
          }
        ],
        "answer": "d",
        "rule": "„entsprechen\" + Dativ (der Art) = ähneln."
      },
      {
        "n": 41,
        "options": [
          {
            "id": "a",
            "text": "werden"
          },
          {
            "id": "b",
            "text": "worden"
          },
          {
            "id": "c",
            "text": "würden"
          },
          {
            "id": "d",
            "text": "wurden"
          }
        ],
        "answer": "a",
        "rule": "Vorgangspassiv Präsens: werden Korrektur gelesen."
      },
      {
        "n": 42,
        "options": [
          {
            "id": "a",
            "text": "Endlich"
          },
          {
            "id": "b",
            "text": "Letztens"
          },
          {
            "id": "c",
            "text": "Schließlich"
          },
          {
            "id": "d",
            "text": "Spätestens"
          }
        ],
        "answer": "c",
        "rule": "„Schließlich\" leitet den abschließenden Gedanken ein."
      },
      {
        "n": 43,
        "options": [
          {
            "id": "a",
            "text": "wenige Jahrzehnte"
          },
          {
            "id": "b",
            "text": "wenigen Jahrzehnte"
          },
          {
            "id": "c",
            "text": "wenigen Jahrzehnten"
          },
          {
            "id": "d",
            "text": "weniger Jahrzehnten"
          }
        ],
        "answer": "c",
        "rule": "„vor wenigen Jahrzehnten\" – Dativ Plural mit -n."
      },
      {
        "n": 44,
        "options": [
          {
            "id": "a",
            "text": "entgegen"
          },
          {
            "id": "b",
            "text": "wofür"
          },
          {
            "id": "c",
            "text": "wohingegen"
          },
          {
            "id": "d",
            "text": "wovon"
          }
        ],
        "answer": "c",
        "rule": "„wohingegen\" – adversativer Konnektor."
      },
      {
        "n": 45,
        "options": [
          {
            "id": "a",
            "text": "als"
          },
          {
            "id": "b",
            "text": "dass"
          },
          {
            "id": "c",
            "text": "ob"
          },
          {
            "id": "d",
            "text": "wie"
          }
        ],
        "answer": "d",
        "rule": "„wie Kinder … lernen\" – indirekte Frage nach der Art."
      },
      {
        "n": 46,
        "options": [
          {
            "id": "a",
            "text": "einnehmen"
          },
          {
            "id": "b",
            "text": "ernst nehmen"
          },
          {
            "id": "c",
            "text": "mitnehmen"
          },
          {
            "id": "d",
            "text": "vornehmen"
          }
        ],
        "answer": "b",
        "rule": "„ernst nehmen\" – Erkenntnisse berücksichtigen."
      }
    ]
  }
]
