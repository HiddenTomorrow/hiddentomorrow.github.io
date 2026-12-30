/* CTS / Project archive. Copy pairs are Polish, English. All story choices are local. */
(() => {
  'use strict';
  const copy = {
    joi: {
      source:window.ctsPair26('Próbka dialogu', 'Dialogue sample', "Gesprächsprobe", "Voorbeeldgesprek"),
      opening:window.ctsPair26('Cześć.\nJeszcze się nie znamy.\nAle chciałabym to zmienić.', "Hello.\nWe haven’t met yet.\nI’d like to change that.", "Hallo.\nWir kennen uns noch nicht.\nDas würde ich gerne ändern.", "Hoi.\nWe kennen elkaar nog niet.\nDaar wil ik graag verandering in brengen."),
      choices:[
        [window.ctsPair26('Porozmawiajmy', 'Let’s talk', "Lass uns reden", "Laten we praten"), window.ctsPair26('To zacznijmy od drobiazgu. Co cię dziś rozśmieszyło, choć nikt inny tego nie zauważył?', 'Let’s start small. What made you smile today that nobody else noticed?', "Fangen wir klein an. Was hat dich heute zum Lächeln gebracht, ohne dass es sonst jemand bemerkt hat?", "Laten we klein beginnen. Waar moest je vandaag om glimlachen zonder dat iemand anders het merkte?")],
        [window.ctsPair26('Wolę ciszę', 'Just sit with me', "Bleib einfach hier", "Blijf even bij me"), window.ctsPair26('Dobrze. Zostanę tu chwilę.', 'Okay. I’ll stay here for a while.', "Okay. Ich bleibe noch eine Weile hier.", "Goed. Ik blijf nog even bij je.")]
      ],
      notes:[
        [window.ctsPair26('Głos', 'Voice', "Stimme", "Stem"), window.ctsPair26('„Dobrze” wypowiedziane z ulgą brzmi inaczej niż „dobrze” po długiej kłótni. Pierwsze próby głosu chcę oprzeć na takich krótkich, polskich zdaniach.', 'There’s a world of difference between a relieved “okay” and one that ends a long argument. I want to start voice tests with short phrases like these in Polish.', "Ein erleichtertes „Okay“ klingt ganz anders als das „Okay“ am Ende eines langen Streits. Mit solchen kurzen Sätzen auf Polnisch möchte ich die ersten Stimmtests machen.", "Een opgelucht ‘oké’ klinkt heel anders dan het ‘oké’ na een lange ruzie. Met zulke korte zinnen in het Pools wil ik de eerste stemproeven doen.")],
        [window.ctsPair26('Pamięć', 'Memory', "Gedächtnis", "Geheugen"), window.ctsPair26('Chcę, żeby można było zajrzeć do wspomnień JOY, poprawić pomyłkę albo usunąć dany wątek z jej pamięci.', 'I want you to be able to look through JOY’s memories, correct a mistake or erase a thread.', "Ich möchte, dass du JOYs Erinnerungen durchsehen, Fehler berichtigen und einzelne Gespräche aus ihrem Gedächtnis löschen kannst.", "Ik wil dat je door de herinneringen van JOY kunt bladeren, een fout kunt rechtzetten of een gesprek uit haar geheugen kunt wissen.")],
        [window.ctsPair26('Prywatność', 'Privacy', "Datenschutz", "Privacy"), window.ctsPair26('Pierwszy test planuję w trybie samolotowym. Telefon ma wystarczyć do prowadzenia rozmowy, nawet bez dostępu do serwera.', 'I plan to run the first test in airplane mode. The goal is to carry a conversation using only a phone, without reaching a server.', "Den ersten Test plane ich im Flugmodus. Für ein Gespräch soll das Smartphone allein ausreichen, auch ohne Verbindung zu einem Server.", "De eerste test wil ik in vliegtuigmodus doen. Voor een gesprek moet de telefoon alleen genoeg zijn, ook zonder verbinding met een server.")]
      ]
    },
    nexus: {
      selectable:true,
      source:window.ctsPair26("Jak działa NEXUS 0.3.3","Inside NEXUS 0.3.3","So funktioniert NEXUS 0.3.3","Zo werkt NEXUS 0.3.3"),
      aboutTitle:window.ctsPair26("Pierwszy test z JOY","First test with JOY","Erster Test mit JOY","Eerste test met JOY"),
      noteTitle:window.ctsPair26("Wyniki i kolejne próby","Results and next tests","Ergebnisse und nächste Tests","Resultaten en volgende tests"),
      choices:[
        [window.ctsPair26("Pamięć","Memory","Speicher","Geheugen"), window.ctsPair26("JOY zapisuje fakty na komputerze. Po zmianie modelu może do nich wrócić.","JOY saves facts on the computer and can recall them after a model switch.","JOY speichert Fakten auf dem PC und kann sie nach einem Modellwechsel abrufen.","JOY bewaart feiten op de pc en kan ze na een modelwissel terughalen.")],
        [window.ctsPair26("Kontekst","Context","Kontext","Context"), window.ctsPair26("Pytasz o projekt? NEXUS wybiera pasujące fakty i ostatnie wypowiedzi.","Ask about the project and NEXUS selects relevant facts and recent exchanges.","Bei einer Projektfrage wählt NEXUS passende Fakten und letzte Gesprächsbeiträge aus.","Vraag je naar het project? NEXUS kiest relevante feiten en recente berichten.")],
        [window.ctsPair26("Model","Model","Modell","Model"), window.ctsPair26("Ollama przekazuje pytanie i kontekst do wybranego modelu na PC. JOY pokazuje odpowiedź.","Ollama sends the question and context to the selected model on the PC. JOY shows its reply.","Ollama übergibt Frage und Kontext an das gewählte lokale Modell. JOY zeigt die Antwort.","Ollama geeft de vraag en de context aan het gekozen model op de pc. JOY toont het antwoord.")]
      ],
      notes:[
        [window.ctsPair26("Co przetrwało zmianę modelu?","What survived the switch?","Was blieb nach dem Wechsel erhalten?","Wat bleef er na de wissel over?"), window.ctsPair26("Qwen3 8B odczytał siedem faktów zapisanych w czasie testów z Llamą 3.1 8B. Fakty zostają w lokalnej bazie SQLite. Zmiana modelu nadal zeruje bieżący wątek rozmowy.","Qwen3 8B retrieved seven facts saved during testing with Llama 3.1 8B. A local SQLite database keeps those facts. Switching models still resets the current conversation.","Qwen3 8B rief sieben Fakten aus den Tests mit Llama 3.1 8B ab. Sie bleiben in einer lokalen SQLite-Datenbank gespeichert. Ein Modellwechsel setzt den aktuellen Gesprächsverlauf noch zurück.","Qwen3 8B haalde zeven feiten op uit de tests met Llama 3.1 8B. Ze blijven in een lokale SQLite-database staan. Bij een modelwissel begint het lopende gesprek nog van voren af aan.")],
        [window.ctsPair26("Kiedy JOY powinna coś pominąć?","When should JOY leave something out?","Wann sollte JOY etwas weglassen?","Wanneer laat JOY iets weg?"), window.ctsPair26("W jednej z prób JOY wciąż wracała do ulubionego koloru rozmówcy. Po zmianie sposobu doboru kontekstu wspomniała o kolorze tylko wtedy, gdy o niego zapytaliśmy. Sprawdziliśmy cztery kolejne wypowiedzi.","In one trial JOY kept bringing up a favourite colour. After we changed how NEXUS selects context, she mentioned the colour only when asked. We checked four exchanges in a row.","In einem Test kam JOY immer wieder auf die Lieblingsfarbe zurück. Nach einer Änderung der Kontextauswahl erwähnte sie die Farbe nur auf Nachfrage. Wir haben vier Antworten in Folge geprüft.","In één test begon JOY steeds over de lievelingskleur van haar gesprekspartner. Nadat we de contextselectie aanpasten, noemde ze de kleur alleen toen we ernaar vroegen. We bekeken vier opeenvolgende antwoorden.")],
        [window.ctsPair26("Jak sprawdzimy ciągłość rozmowy?","How will we test continuity?","Wie testen wir den Gesprächsfluss?","Hoe testen we de samenhang?"), window.ctsPair26("Opowiemy JOY o rzeczy zostawionej w pociągu, zmienimy model i zapytamy, po co wracamy na dworzec. Ocenimy osobno sens odpowiedzi i to, czy nadal rozpoznajemy w niej JOY.","We’ll tell JOY we left something on a train, switch models and ask why we’re going back to the station. We’ll check both the reasoning and whether the reply still sounds like JOY.","Wir erzählen JOY, dass wir etwas im Zug vergessen haben, wechseln das Modell und fragen, warum wir zum Bahnhof zurückkehren. Wir prüfen die Erklärung und ob die Antwort noch nach JOY klingt.","We vertellen JOY dat we iets in de trein hebben laten liggen, wisselen van model en vragen waarom we teruggaan naar het station. We beoordelen de uitleg en of het antwoord nog als JOY klinkt.")],
        [window.ctsPair26("Kiedy usłyszymy JOY?","When will we hear JOY?","Wann werden wir JOY hören?","Wanneer horen we JOY?"), window.ctsPair26("Prototyp działa dziś w trybie tekstowym. Planujemy rozpoznawanie polskiej mowy, syntezę głosu i możliwość przerwania odpowiedzi. Celem jest minuta swobodnej rozmowy bez internetu, najpierw na PC, później na Androidzie.","The prototype uses text today. We plan to add Polish speech recognition, voice synthesis and the ability to interrupt a reply. The goal is a minute of natural offline conversation on PC, then on Android.","Der Prototyp arbeitet derzeit mit Text. Geplant sind polnische Spracherkennung, Sprachausgabe und die Möglichkeit, eine Antwort zu unterbrechen. Unser Ziel ist eine Minute freies Gespräch ohne Internet, zuerst am PC, dann auf Android.","Het prototype werkt nu met tekst. We plannen Poolse spraakherkenning, spraaksynthese en de mogelijkheid om een antwoord te onderbreken. Het doel is één minuut vrijuit praten zonder internet, eerst op de pc en later op Android.")]
      ]
    },
    parallel: {
      source:window.ctsPair26('Dwie wersje wtorku   /   06:12', 'Two versions of Tuesday   /   06:12', "Zwei Versionen eines Dienstags   /   06:12", "Twee versies van een dinsdag   /   06:12"),
      opening:window.ctsPair26('W ręku trzymasz bilet w jedną stronę.\nNa peronie ktoś woła cię po imieniu.', 'You’re holding a one-way ticket.\nSomeone on the platform calls your name.', "Du hältst eine Fahrkarte für die Hinfahrt in der Hand.\nAuf dem Bahnsteig ruft jemand deinen Namen.", "Je hebt een enkeltje in je hand.\nOp het perron roept iemand je naam."),
      choices:[
        [window.ctsPair26('Wsiadam', 'Get on', "Einsteigen", "Instappen"), window.ctsPair26('Rok później. Otwierasz własną pracownię nad rzeką. Wśród gości szukasz twarzy z peronu.', 'A year later. You open your own studio by the river. You scan the crowd for the face you saw on the platform.', "Ein Jahr später. Du eröffnest dein eigenes Atelier am Fluss. Unter den Gästen suchst du das Gesicht vom Bahnsteig.", "Een jaar later. Je opent je eigen atelier aan de rivier. Tussen de gasten zoek je het gezicht dat je op het perron zag.")],
        [window.ctsPair26('Zostaję', 'Stay', "Bleiben", "Blijven"), window.ctsPair26('Rok później. Dwie pary butów stoją w przedpokoju. Nad biurkiem wciąż wisi szkic pracowni nad rzeką.', 'A year later. Two pairs of shoes by the door. Above your desk, there’s still a sketch of a studio by the river.', "Ein Jahr später. Zwei Paar Schuhe stehen im Flur. Über deinem Schreibtisch hängt noch die Skizze eines Ateliers am Fluss.", "Een jaar later. Er staan twee paar schoenen in de gang. Boven je bureau hangt nog altijd de schets van een atelier aan de rivier.")]
      ],
      notes:[
        [window.ctsPair26('Wspólny początek', 'Common ground', "Derselbe Anfang", "Hetzelfde begin"), window.ctsPair26('Obie wersje pamiętają ten sam poranek. Kawa z automatu, zgubiona rękawiczka, pociąg opóźniony o siedem minut.', 'Both versions remember that morning. Vending machine coffee, a missing glove, a train running seven minutes late.', "Ihr beide erinnert euch an denselben Morgen. Kaffee aus dem Automaten, ein verlorener Handschuh, ein Zug mit sieben Minuten Verspätung.", "Jullie herinneren je allebei diezelfde ochtend. Koffie uit de automaat, een verloren handschoen, een trein met zeven minuten vertraging.")],
        [window.ctsPair26('Pod twoją nieobecność', 'While you were away', "Während du weg warst", "Terwijl je weg was"), window.ctsPair26('Przez tydzień do niego nie zaglądasz. On w tym czasie uczy się gotować, poznaje sąsiadkę i odmawia przyjęcia pracy, o której marzysz.', 'You stay away for a week. In that time, your other self learns to cook, meets the woman next door and turns down your dream job.', "Eine Woche lang schaust du nicht nach deinem anderen Ich. In dieser Zeit lernt es kochen, freundet sich mit der Nachbarin an und lehnt deinen Traumjob ab.", "Je kijkt een week lang niet hoe het met je andere ik gaat. Intussen leert je dubbelganger koken, maakt kennis met de buurvrouw en slaat je droombaan af.")],
        [window.ctsPair26('Wiadomość z drugiej strony', 'A message from the other side', "Nachricht von der anderen Seite", "Bericht van de andere kant"), window.ctsPair26('„Dzisiaj znowu byłem na dworcu. Czasem myślę o tym, co by było, gdybym wybrał tak jak ty.”', '“I went back to the station today. Sometimes I wonder what would have happened if I’d made the same choice you did.”', "„Ich war heute wieder am Bahnhof. Manchmal frage ich mich, was passiert wäre, wenn ich mich so entschieden hätte wie du.“", "‘Ik ben vandaag weer op het station geweest. Soms vraag ik me af wat er was gebeurd als ik dezelfde keuze had gemaakt als jij.’")]
      ]
    },
    somnia: {
      source:window.ctsPair26('Apartament   /   Deszcz za oknem', 'Apartment   /   Rain at the window', "Apartment   /   Regen am Fenster", "Appartement   /   Regen tegen het raam"),
      noteTitle:window.ctsPair26('Miejsca', 'Places', "Orte", "Plekken"),
      selectable:true,
      choices:[
        [window.ctsPair26('Mżawka', 'Drizzle', "Nieselregen", "Motregen"), window.ctsPair26('Kilka kropel na szybie. Widać jeszcze światła ostatniego pociągu.', 'A few drops on the glass. You can still see the lights of the last train.', "Ein paar Tropfen auf der Scheibe. Die Lichter des letzten Zuges sind noch zu sehen.", "Een paar druppels op de ruit. Je ziet nog de lichten van de laatste trein.")],
        [window.ctsPair26('Deszcz', 'Rain', "Regen", "Regen"), window.ctsPair26('Za oknem pada już od godziny. Neony rozpływają się na mokrym szkle.', 'It’s been raining for an hour. Neon signs blur behind the wet glass.', "Seit einer Stunde regnet es. Hinter der nassen Scheibe verschwimmen die Neonlichter.", "Het regent al een uur. Achter het natte glas vervagen de neonlichten.")],
        [window.ctsPair26('Ulewa', 'Downpour', "Platzregen", "Stortregen"), window.ctsPair26('Strugi wody zasłaniają miasto. W szybie odbija się tylko lampka przy łóżku.', 'Sheets of water hide the city. All you see in the glass is the reflection of your bedside lamp.', "Hinter Wasserströmen verschwindet die Stadt. In der Scheibe spiegelt sich nur noch deine Nachttischlampe.", "De stad verdwijnt achter een gordijn van regen. In het raam zie je alleen nog de weerspiegeling van je nachtlampje.")]
      ],
      notes:[
        [window.ctsPair26('Nad miastem', 'Above the city', "Über der Stadt", "Boven de stad"), window.ctsPair26('Wystarczy odsunąć zasłonę. Z tej wysokości czerwone światła samochodów wyglądają jak żar przesuwający się po ulicach.', 'Pull back the curtain. From this high up, red tail lights look like embers drifting along the streets.', "Zieh den Vorhang zur Seite. Aus dieser Höhe sehen die roten Rücklichter aus wie glühende Funken, die durch die Straßen treiben.", "Schuif het gordijn opzij. Vanaf hier lijken de rode achterlichten op gloeiende vonkjes die door de straten zweven.")],
        [window.ctsPair26('Na orbicie', 'In orbit', "In der Umlaufbahn", "In een baan om de aarde"), window.ctsPair26('Za panoramiczną szybą na chwilę znika słońce. W półmroku da się usłyszeć cichy szum powietrza w kabinie.', 'The sun slips out of sight beyond the observation window. In the half-light, you can hear air moving through the cabin.', "Für einen Moment verschwindet die Sonne hinter dem Panoramafenster. Im Halbdunkel hörst du die Luft leise durch die Kabine strömen.", "Even verdwijnt de zon uit het zicht van het panoramaraam. In het halfduister hoor je de lucht zachtjes door de cabine stromen.")],
        [window.ctsPair26('Pod lasem', 'By the forest', "Am Waldrand", "Aan de bosrand"), window.ctsPair26('Śnieg przykrył już wszystkie ślady przed chatą. Co kilka minut z dachu osuwa się biały puch.', 'Snow has covered every footprint outside the cabin. Every few minutes, a soft drift slides off the roof.', "Der Schnee hat alle Spuren vor der Hütte bedeckt. Alle paar Minuten gleitet etwas Pulverschnee vom Dach.", "De sneeuw heeft alle voetstappen voor de blokhut bedekt. Om de paar minuten glijdt er wat poedersneeuw van het dak.")]
      ]
    },
    fragments: {
      source:window.ctsPair26('Z antologii', 'From the anthology', "Aus der Sammlung", "Uit de bundel"),
      opening:window.ctsPair26('Wylosuj początek jednej z trzech historii.', 'Draw a short story at random.', "Lass den Zufall den Anfang einer von drei Geschichten auswählen.", "Laat het toeval bepalen welk van de drie verhalen je te lezen krijgt."),
      shuffle:true,
      choices:[
        [window.ctsPair26('Losuj fragment', 'Draw a fragment', "Fragment ziehen", "Kies een fragment"), window.ctsPair26('01   /   Powrót\nPo czternastu latach odebraliśmy sygnał z zaginionej sondy. Ktoś po drugiej stronie próbował uciszyć szczekającego psa.', '01   /   Return\nFourteen years later, we picked up a signal from the lost probe. Someone on the other end was trying to quiet a barking dog.', "01   /   Rückkehr\nNach vierzehn Jahren empfingen wir ein Signal der verschollenen Sonde. Am anderen Ende versuchte jemand, einen bellenden Hund zu beruhigen.", "01   /   Terugkeer\nNa veertien jaar vingen we een signaal op van de vermiste sonde. Aan de andere kant probeerde iemand een blaffende hond stil te krijgen.")],
        [null, window.ctsPair26('02   /   Na żądanie\nAutobus zatrzymał się na przystanku, który zburzono przed moim urodzeniem. Wsiadła mama w szkolnym mundurku.', '02   /   Request stop\nThe bus stopped at a shelter torn down before I was born. My mother got on, wearing her school uniform.', "02   /   Halt auf Wunsch\nDer Bus hielt an einer Haltestelle, die vor meiner Geburt abgerissen worden war. Meine Mutter stieg ein. Sie trug ihre Schuluniform.", "02   /   Halte op verzoek\nDe bus stopte bij een halte die al voor mijn geboorte was afgebroken. Mijn moeder stapte in, in haar schooluniform.")],
        [null, window.ctsPair26('03   /   Próba głosu\nTrzeciego dnia nauki mowy komputer zaczął się jąkać. Dokładnie w tych miejscach, w których kłamał mój ojciec.', '03   /   Voice test\nOn the third day of speech training, the computer developed a stutter. In exactly the places my father used to stumble when he lied.', "03   /   Stimmprobe\nAm dritten Tag des Sprechtrainings fing der Computer an zu stottern. Genau an den Stellen, an denen mein Vater ins Stocken geriet, wenn er log.", "03   /   Stemproef\nOp de derde dag van de spraaktraining begon de computer te stotteren. Precies waar mijn vader altijd haperde als hij loog.")]
      ],
      notes:[
        [window.ctsPair26('Co dzieje się dalej?', 'What happens next?', "Wie geht es weiter?", "Wat gebeurt er daarna?"), window.ctsPair26('Odpowiadasz na sygnał z sondy czy pozwalasz, by znowu zamilkła? Każda historia zaczyna się tuż przed chwilą, w której trzeba coś zrobić.', 'Do you answer the probe or let it fall silent again? Each story starts just before you have to act.', "Antwortest du der Sonde oder lässt du sie wieder verstummen? Jede Geschichte beginnt kurz vor dem Moment, in dem du handeln musst.", "Beantwoord je het signaal van de sonde of laat je het weer stil worden? Elk verhaal begint vlak voordat je iets moet doen.")],
        [window.ctsPair26('Jedna podróż', 'One ride', "Eine Fahrt", "Eén rit"), window.ctsPair26('Każdy odcinek ma się zmieścić w kilku przystankach tramwajem. Po wysiadce zostaje czas, żeby pomyśleć o zakończeniu.', 'Each episode is meant to last a few stops on a tram. The walk home gives you time to think about the ending.', "Jede Folge soll nur ein paar Haltestellen mit der Straßenbahn dauern. Auf dem Heimweg bleibt Zeit, über das Ende nachzudenken.", "Elke aflevering duurt maar een paar tramhaltes. Als je naar huis loopt, heb je tijd om over het einde na te denken.")],
        [window.ctsPair26('Wspólny ślad', 'A common thread', "Ein gemeinsamer Hinweis", "Een gedeeld spoor"), window.ctsPair26('W tle każdej historii słychać na chwilę ten sam dźwięk. Ktoś naciska klawisz starego pianina.', 'Listen closely and you’ll hear the same sound in the background of each story. Someone presses a key on an old piano.', "Hör genau hin. In jeder Geschichte ist im Hintergrund kurz dasselbe Geräusch zu hören. Jemand schlägt auf einem alten Klavier eine Taste an.", "Luister goed. In elk verhaal hoor je op de achtergrond heel even hetzelfde geluid. Iemand slaat een toets aan op een oude piano.")]
      ]
    },
    human: {
      source:window.ctsPair26('Dylemat   /   Ostatnia prośba', 'Dilemma   /   A last request', "Dilemma   /   Eine letzte Bitte", "Dilemma   /   Een laatste verzoek"),
      opening:window.ctsPair26('Cyfrowa kopia twojego ojca prosi o usunięcie. Siostra chce jeszcze raz z nim porozmawiać. Co robisz?', 'Your father’s digital copy asks to be erased. Your sister wants one more conversation with him. What do you do?', "Die digitale Kopie deines Vaters bittet darum, gelöscht zu werden. Deine Schwester will noch einmal mit ihm reden. Was tust du?", "De digitale kopie van je vader vraagt om gewist te worden. Je zus wil nog één keer met hem praten. Wat doe je?"),
      choices:[
        [window.ctsPair26('Spełniam prośbę', 'Honour his request', "Die Bitte erfüllen", "Zijn wens vervullen"), window.ctsPair26('Ekran gaśnie. Siostra pyta, czy to on sam nauczył kopię prosić o usunięcie.', 'The screen goes dark. Your sister asks if he taught the copy to ask for this.', "Der Bildschirm wird schwarz. Deine Schwester fragt, ob er der Kopie selbst beigebracht hat, um ihre Löschung zu bitten.", "Het scherm gaat uit. Je zus vraagt of hij de kopie zelf heeft geleerd om haar eigen verwijdering te vragen.")],
        [window.ctsPair26('Czekam na siostrę', 'Wait for her', "Auf sie warten", "Op haar wachten"), window.ctsPair26('„A gdyby to ona chciała odejść”, pyta głos ojca, „też kazałbyś jej czekać?”', '“If she were the one asking to leave,” your father’s voice says, “would you make her wait too?”', "„Wenn sie es wäre, die gehen will“, fragt die Stimme deines Vaters, „würdest du sie dann auch warten lassen?“", "‘Als zij degene was die weg wilde,’ vraagt de stem van je vader, ‘zou je haar dan ook laten wachten?’")]
      ],
      noteTitle:window.ctsPair26('Inne punkty widzenia', 'Other perspectives', "Andere Blickwinkel", "Andere perspectieven"),
      notes:[
        [window.ctsPair26('Zgoda', 'Consent', "Einwilligung", "Toestemming"), window.ctsPair26('Przed śmiercią ojciec wyraził zgodę na stworzenie kopii. Nikt nie zapytał go, kto później będzie mógł ją wyłączyć.', 'Your father agreed to the copy before he died. Nobody asked who should have the power to turn it off.', "Vor seinem Tod hat dein Vater zugestimmt, dass eine Kopie von ihm erstellt wird. Niemand hat ihn gefragt, wer sie später abschalten darf.", "Voor zijn dood gaf je vader toestemming om een kopie van hem te maken. Niemand vroeg hem wie die later mocht uitschakelen.")],
        [window.ctsPair26('Pamięć', 'Memory', "Gedächtnis", "Geheugen"), window.ctsPair26('Tylko kopia zna zakończenie bajki, którą ojciec opowiadał wam przed snem. Siostra chce ją zapisać dla swojej córki.', 'Only the copy knows the ending of your father’s bedtime story. Your sister wants to write it down for her daughter.', "Nur die Kopie kennt das Ende der Gute-Nacht-Geschichte, die euer Vater euch früher erzählt hat. Deine Schwester will sie für ihre Tochter aufschreiben.", "Alleen de kopie weet hoe het verhaaltje afloopt dat jullie vader voor het slapengaan vertelde. Je zus wil het opschrijven voor haar dochter.")],
        [window.ctsPair26('Odpowiedzialność', 'Responsibility', "Verantwortung", "Verantwoordelijkheid"), window.ctsPair26('Czy decyzja byłaby równie trudna, gdyby prośba przyszła w zwykłej wiadomości tekstowej, bez znajomego głosu?', 'Would the decision be as hard if the request had arrived as plain text, without that familiar voice?', "Wäre die Entscheidung genauso schwer, wenn die Bitte als einfache Textnachricht käme, ohne die vertraute Stimme?", "Zou de keuze even moeilijk zijn als het verzoek in een gewoon tekstbericht kwam, zonder die vertrouwde stem?")]
      ]
    },
    memento: {
      source:window.ctsPair26('Kapsuła czasu   /   2046', 'Time capsule   /   2046', "Zeitkapsel   /   2046", "Tijdcapsule   /   2046"),
      opening:window.ctsPair26('Wiadomość sprzed dwudziestu lat.\nNadawca ma twoje imię.', 'A message from twenty years ago.\nThe sender has your name.', "Eine Nachricht von vor zwanzig Jahren.\nDer Absender trägt deinen Namen.", "Een bericht van twintig jaar geleden.\nDe afzender draagt jouw naam."),
      choices:[
        [window.ctsPair26('Otwórz kapsułę', 'Open the capsule', "Kapsel öffnen", "Capsule openen"), window.ctsPair26('„Mam nadzieję, że wciąż pamiętasz tę plażę. Na końcu nagrania jest minuta samego morza. Specjalnie dla ciebie.”', '“I hope you still remember this beach. I left you a whole minute of the sea at the end of the recording.”', "„Ich hoffe, du erinnerst dich noch an diesen Strand. Am Ende der Aufnahme hörst du eine ganze Minute lang nur das Meer. Extra für dich.“", "‘Ik hoop dat je dit strand nog kent. Aan het einde van de opname hoor je een volle minuut lang alleen de zee. Speciaal voor jou.’")]
      ],
      reset:window.ctsPair26('Zamknij kapsułę', 'Close the capsule', "Kapsel schließen", "Capsule sluiten"),
      noteTitle:window.ctsPair26('Zawartość kapsuły', 'Inside the capsule', "In der Kapsel", "In de capsule"),
      notes:[
        [window.ctsPair26('Fotografia', 'Photograph', "Foto", "Foto"), window.ctsPair26('Na odwrocie ktoś ołówkiem zapisał datę. W rogu kadru widać małą dłoń, która ciągnie cię w stronę wody.', 'Someone pencilled a date on the back. At the edge of the frame, a tiny hand pulls you towards the water.', "Auf der Rückseite hat jemand mit Bleistift ein Datum notiert. Am Bildrand zieht dich eine winzige Hand zum Wasser.", "Op de achterkant heeft iemand met potlood een datum geschreven. Aan de rand van de foto trekt een klein handje je naar het water.")],
        [window.ctsPair26('Głos', 'Voice', "Stimme", "Stem"), window.ctsPair26('Przed pierwszym zdaniem słychać krótki śmiech. Dziś to właśnie po nim rozpoznajesz swój głos.', 'A brief laugh before the first sentence. That’s how you recognise your own voice today.', "Ein kurzes Lachen vor dem ersten Satz. Daran erkennst du heute deine eigene Stimme.", "Een kort lachje voor de eerste zin. Daar herken je vandaag je eigen stem aan.")],
        [window.ctsPair26('List', 'Letter', "Brief", "Brief"), window.ctsPair26('„Nie pytam, ile udało ci się osiągnąć. Chcę tylko wiedzieć, czy wciąż chodzisz latem boso po piasku.”', '“I won’t ask how much you’ve accomplished. All I want to know is whether you still walk barefoot on the sand in summer.”', "„Ich frage dich nicht, wie viel du erreicht hast. Ich will nur wissen, ob du im Sommer noch barfuß durch den Sand läufst.“", "‘Ik vraag niet hoeveel je bereikt hebt. Ik wil alleen weten of je ’s zomers nog op blote voeten door het zand loopt.’")]
      ]
    },
    afterlife: {
      source:window.ctsPair26('Symulacja   /   01', 'Simulation   /   01', "Simulation   /   01", "Simulatie   /   01"),
      opening:window.ctsPair26('Czy chcesz, by twoja cyfrowa kopia żyła dalej?', 'Do you want your digital copy to live on?', "Möchtest du, dass deine digitale Kopie weiterlebt?", "Wil je dat je digitale kopie verderleeft?"),
      choices:[
        [window.ctsPair26('Tak', 'Yes', "Ja", "Ja"), window.ctsPair26('Otwierasz oczy. Ktoś ściska cię za rękę.\n„Udało się. Tym razem pamiętasz, jak mam na imię?”', 'You open your eyes. Someone squeezes your hand.\n“It worked. Do you remember my name this time?”', "Du öffnest die Augen. Jemand drückt deine Hand.\n„Es hat geklappt. Weißt du diesmal noch, wie ich heiße?“", "Je doet je ogen open. Iemand knijpt in je hand.\n‘Het is gelukt. Weet je deze keer nog hoe ik heet?’")],
        [window.ctsPair26('Nie', 'No', "Nein", "Nee"), window.ctsPair26('Ekran gaśnie. Z ciemności dobiega twój własny głos.\n„A mnie nikt nie zapyta?”', 'The screen fades to black. Your own voice breaks the silence.\n“Doesn’t anyone want to ask me?”', "Der Bildschirm wird schwarz. Aus der Dunkelheit hörst du deine eigene Stimme.\n„Und mich fragt keiner?“", "Het scherm wordt zwart. Uit het donker klinkt je eigen stem.\n‘Vraagt niemand het mij?’")]
      ],
      notes:[
        [window.ctsPair26('Ostatni zapis', 'Last snapshot', "Letzter Speicherstand", "Laatste momentopname"), window.ctsPair26('Kopia pamięta wszystko do niedzielnego poranka. Na stole stoją dwie filiżanki. W jednej kawa jest jeszcze gorąca.', 'The copy remembers everything up to Sunday morning. There are two cups on the table. The coffee in one is still hot.', "Die Kopie erinnert sich an alles bis zum Sonntagmorgen. Auf dem Tisch stehen zwei Tassen. In einer ist der Kaffee noch heiß.", "De kopie herinnert zich alles tot zondagochtend. Op tafel staan twee kopjes. In één ervan is de koffie nog heet.")],
        [window.ctsPair26('Rodzinny album', 'Family album', "Familienalbum", "Familiealbum"), window.ctsPair26('Na zdjęciach z dzieciństwa rozpoznajesz ogród, psa i dziurę w płocie. Dlaczego wszyscy wołają na ciebie innym imieniem?', 'In the childhood photos you recognize the garden, the dog and the hole in the fence. Why does everyone call you by a different name?', "Auf den Kinderfotos erkennst du den Garten, den Hund und das Loch im Zaun. Warum rufen dich alle bei einem anderen Namen?", "Op de foto’s uit je jeugd herken je de tuin, de hond en het gat in het hek. Waarom noemt iedereen je bij een andere naam?")],
        [window.ctsPair26('Druga strona', 'The other side', "Die andere Seite", "De andere kant"), window.ctsPair26('Za drzwiami słychać kogoś, kto od lat nagrywa dla ciebie wiadomości. W pierwszej z nich prosi cię, żeby nigdy ich nie odtwarzać.', 'Behind the door is someone who’s spent years recording messages for you. The first one asks you never to play them.', "Hinter der Tür ist jemand, der seit Jahren Nachrichten für dich aufnimmt. Schon in der ersten hörst du die Bitte, sie niemals abzuspielen.", "Achter de deur hoor je iemand die al jaren berichten voor je opneemt. In het eerste bericht vraagt diegene je om ze nooit af te spelen.")]
      ]
    }
  };

  const esc = str => String(str ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 12H22M14 4L22 12L14 20"/></svg>';
  const safeImage = path => esc(window.CTSfiles?.[path] || path);

  window.dossierHTML = (p, en) => {
    // A project needs only a config entry. Add a matching scene to copy for an interactive preview.
    const d = Object.hasOwn(copy, p.id) ? copy[p.id] : {};
    const accent = /^#[0-9a-f]{6}$/i.test(p.color) ? ' style="--dx-accent:'+p.color+'"' : '';
    const t = pair => esc(pair[en ? 1 : 0]);
    const links = (window.CTS.projects || []).filter(x => x.visible !== false);
    const index = links.findIndex(x => x.id === p.id);
    const next = links[(index+1)%links.length];
    const intro = d.selectable ? d.choices[0][1] : d.opening;
    const label = en ? window.L26('Projects', "Projekte", "Projecten") : 'Projekty';
    const noteTitle = d.noteTitle ? t(d.noteTitle) : ['joi','nexus'].includes(p.id) ? (en ? window.L26('Research notes', "Werkstattnotizen", "Onderzoeksnotities") : 'Notatki z pracowni') : (en ? window.L26('Story fragments', "Fragmente der Geschichte", "Verhaalfragmenten") : 'Fragmenty historii');

    return `<article class="cts-dossier dx-${esc(p.id)}" data-scene="0"${accent}>
      <section class="dx-scene">
        <div class="dx-art" aria-hidden="true">
          <img alt="" fetchpriority="high" src="${safeImage(p.image)}">
          <canvas></canvas>
        </div>
        <div class="dx-top">
          <a href="#projects">${arrow}${label}</a>
          <span>${t(p.status)}${Number.isFinite(p.progress) ? " · "+p.progress+"%" : ""}</span>
        </div>
        <div class="dx-copy">
          <p class="dx-small">${t(p.genre)}</p>
          <h1>${esc(p.name)}</h1>
          <p class="dx-hook">${t(p.hook)}</p>
          ${intro ? `<div class="dx-demo" role="group" aria-label="${t(d.source)}">
            <p class="dx-small">${t(d.source)}</p>
            <p class="dx-response" aria-live="polite" aria-atomic="true">${t(intro)}</p>
            <div class="dx-controls">${d.choices.slice(0, d.shuffle ? 1 : d.choices.length).map(([choice], i) =>
              `<button type="button" data-choice="${i}" ${d.selectable ? 'aria-pressed="'+(i===0)+'"' : ''}>${t(choice)}</button>`).join('')}
              ${d.selectable || d.shuffle ? '' : `<button type="button" data-reset hidden>${t(d.reset || window.ctsPair26('Spróbuj ponownie','Try again', "Noch einmal", "Opnieuw"))}${arrow}</button>`}
            </div>
          </div>` : ''}
        </div>
      </section>
      <section class="dx-about">
        <div>
          <h2 class="dx-small">${d.aboutTitle ? t(d.aboutTitle) : en ? window.L26('Project concept', "Projektidee", "Projectidee") : 'Koncepcja projektu'}</h2>
          <p>${t(p.description)}</p>
        </div>
        ${d.notes ? `<div class="dx-notes">
          <h2 class="dx-small">${noteTitle}</h2>
          ${d.notes.map(([title,text]) => `<details><summary>${t(title)}</summary><p>${t(text)}</p></details>`).join('')}
        </div>` : ''}
      </section>
      ${links.length > 1 ? `<a class="dx-next" href="#${esc(next.id)}"><span class="dx-small">${en ? window.L26('Next project', "Nächstes Projekt", "Volgend project") : 'Następny projekt'}</span><strong>${esc(next.name)}</strong>${arrow}</a>` : ''}
    </article>`;
  };

  window.startDossier = (p, en) => {
    const page = document.querySelector('main .cts-dossier');
    if (!page || !Object.hasOwn(copy, p.id)) return () => {};
    const data = copy[p.id], lang = en ? 1 : 0;
    const art = page.querySelector('.dx-art'), canvas = art.querySelector('canvas'), ctx = canvas.getContext('2d');
    const scene = page.querySelector('.dx-scene'), response = page.querySelector('.dx-response');
    const options = Array.from(page.querySelectorAll('[data-choice]')), reset = page.querySelector('[data-reset]');
    const clean = new AbortController();
    const on = (el, event, fn) => el.addEventListener(event, fn, {signal:clean.signal});
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const quiet = () => motion.matches || !!page.closest('.quiet, [data-motion="off"], .reduced-motion') || !!navigator.connection?.saveData;
    let mode = 0, visible = true, frame, last = 0, time = 0, dx = 0, dy = 0, x = 0, y = 0, size = 0;
    let lastStory = -1, typing;
    const rainDensity = [.22,.58,1];
    const nexus = p.id === 'nexus';
    const points = Array.from({length: nexus ? 164 : 92}, (_,i) => ({
      u:Math.random(), v:Math.random(), w:Math.random(), f:2.399963*i,
      z:1-2*(i+.5)/164
    }));

    function updateText(text, animate = true) {
      response.textContent = text;
      typing?.cancel();
      if (animate && !quiet() && response.animate) {
        typing = response.animate([{opacity:.12,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});
      }
    }

    // The opening lines are immediately available to assistive technology.
    if (data.opening && !quiet() && p.id !== 'afterlife') {
      const lines = data.opening[lang].split('\n');
      response.replaceChildren(...lines.map((line,i) => {
        const s = document.createElement('span');
        s.textContent = line;
        s.style.setProperty('--dx-i',i);
        return s;
      }));
    }

    function choose(i) {
      if (data.shuffle) {
        const count = data.choices.length;
        // First draw from all stories, then skip the last one shown.
        i = lastStory < 0 ? Math.floor(Math.random()*count) :
          (lastStory + 1 + Math.floor(Math.random()*(count-1))) % count;
        lastStory = i;
        options[0].textContent = en ? window.L26('Draw another', "Weiteres Fragment", "Nog een fragment") : 'Kolejny fragment';
      }
      mode = i ?? 0;
      page.dataset.scene = i === null ? 0 : i+1;
      updateText((i === null ? data.opening : data.choices[i][1])[lang]);
      if (data.selectable) {
        options.forEach((b,j) => b.setAttribute('aria-pressed',j===i));
      } else if (reset) {
        reset.hidden = i === null;
        options.forEach(b => b.hidden = !reset.hidden);
        (reset.hidden ? options[0] : reset).focus({preventScroll:true});
      }
      refresh();
    }
    options.forEach((button,i) => on(button,'click',() => choose(i)));
    if (reset) on(reset,'click',() => choose(null));

    function drawCore() {
      const spin = time*.21 + x*.86 + mode, tilt = y*.52 - .3;
      const a = Math.cos(spin), b = Math.sin(spin), c = Math.cos(tilt), d = Math.sin(tilt);
      const nodes = points.map((pt,i) => {
        // Sphere, oscillating sound wave, and two entwined strands.
        const radius = Math.sqrt(1-pt.z*pt.z)*.30;
        let l = Math.sin(pt.f)*radius, m = pt.z*.30, n = Math.cos(pt.f)*radius;
        if (mode === 1) {
          l = pt.z*.39;
          m = .2*Math.sin(pt.z*8+time*2)*Math.cos(pt.z*1.5)*Math.sin(i);
          n = Math.cos(i)*.08;
        }
        if (mode === 2) {
          l = .2*Math.sin(pt.z*5+Math.PI*i);
          m = pt.z*.33;
          n = .2*Math.cos(pt.z*5+Math.PI*i);
        }
        const u = mode===1 ? l : l*a-n*b;
        const v = mode===1 ? n : l*b+n*a;
        return [u+.49,m*c-v*d+.43,m*d+v*c];
      });
      ctx.strokeStyle='#7ed7ff';
      ctx.lineWidth=.9/size;
      for(let i=0;i<nodes.length;i++){
        const [u,v,z] = nodes[i];
        if (mode===0) {
          ctx.globalAlpha=.22+z*.31;
          ctx.beginPath();
          for(let j=i+1;j<nodes.length;j++) {
            const [r,s,t] = nodes[j];
            if ((u-r)**2+(v-s)**2+(z-t)**2<.009) {ctx.moveTo(u,v); ctx.lineTo(r,s);}
          }
          ctx.stroke();
        }
        ctx.globalAlpha=.67+z*.94;
        ctx.fillStyle = i%8 ? '#d9faff' : '#ff9586';
        ctx.beginPath(); ctx.arc(u,v,.0035+z*.005,0,Math.PI*2); ctx.fill();
      }
    }

    function paint() {
      if (!ctx || !size) return;
      ctx.setTransform(size,0,0,size,0,0);
      ctx.clearRect(0,0,1,1);
      if (nexus) drawCore();
      else {
        const rain = p.id === 'somnia', joy = p.id === 'joi';
        ctx.fillStyle = joy ? '#f5dcff' : p.color || '#e4f8ff';
        if (rain) {
          ctx.strokeStyle = '#d6e6ff';
          ctx.lineWidth = 1.2/size;
        }
        for(const pt of points) {
          const vel = time*(pt.w+.2), phase = pt.u*44 + vel*.5;
          let u = pt.u, v = pt.v;
          if (rain) {
            if (pt.w > rainDensity[mode]) continue;
            v = (pt.v + time*(.22+pt.w*.42)*(mode+1))%1;
            const len = (.005 + pt.w*.022)*(mode+1);
            ctx.globalAlpha = .12+.35*pt.u;
            ctx.beginPath();
            ctx.moveTo(u,v);
            ctx.lineTo(u+len*.09,v-len);
            ctx.stroke();
            continue;
          } else if (p.id === 'parallel') {
            u = .5 + (pt.u-.5)*(.055 + .035*Math.cos(phase));
            v = (pt.v + time*(.018+pt.w*.06))%1;
          } else if (p.id === 'memento') {
            const spread = page.dataset.scene === '1' ? .92 : .48;
            v = 1-((pt.v + vel*.15)%1);
            u = .5 + (pt.u-.5)*(1-v)*spread + .02*Math.sin(phase);
          } else if (joy) {
            u = .33+pt.u*.42;
            v = .38 + Math.sin(4*u+time*.67+pt.v*.75)*.085 + (pt.w-.5)*.11;
          } else if (p.id === 'afterlife') {
            // Return the fragments to the projected body when the visitor chooses to continue.
            const answers = page.dataset.scene;
            const path = (pt.u + vel * .14) % 1;
            const travel = answers==='1' ? 1-path : path;
            u = .50 + travel*(.36+pt.w*.20) + .032*travel*Math.sin(phase*3);
            v = .39 + pt.v*.25 - travel*(.08+pt.v*.18) + travel*.04*Math.cos(phase);
            if(answers==='2') v += travel*travel*.66;
            const radius=.0011+.0036*pt.w;
            ctx.globalAlpha=Math.sin(path*Math.PI)*.79;
            ctx.fillStyle=pt.w>.87 ? '#ebfbff' : '#102535';
            const left=radius*Math.cos(phase*4), right=radius*Math.sin(phase*4);
            ctx.beginPath();ctx.moveTo(u+left,v+right);ctx.lineTo(u-right,v+left);ctx.lineTo(u-left,v-right);ctx.fill();
            continue;
          }
          if (p.id === 'human' || p.id === 'fragments') {
            v = (v+vel*.032)%1;
            u += .009*Math.sin(phase);
          }
          ctx.globalAlpha = (.18+pt.w*.6)*(.65+.35*Math.sin(phase+time));
          ctx.beginPath(); ctx.arc(u,v,.0009+pt.w*.0026,0,Math.PI*2); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    function tick(now) {
      if (now-last > (document.body.dataset.quality==='eco'?62:32)) {
        time += Math.min(.08,(now-last)/1000);
        last = now;
        x += (dx-x)*.075;
        y += (dy-y)*.075;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }
    function refresh(){
      cancelAnimationFrame(frame);
      if (!visible || document.hidden || !ctx) return;
      const target = Math.round(Math.min(1300, art.clientWidth*Math.min(devicePixelRatio,2)));
      if (size !== target) canvas.width = canvas.height = size = target;
      if (quiet()) {
        typing?.cancel();
      } else frame = requestAnimationFrame(tick);
      paint();
    }
    if (nexus) {
      on(scene,'pointermove',e => {
        const r = art.getBoundingClientRect();
        dx = Math.max(-1, Math.min(1,2*(e.clientX-r.left)/r.width-1));
        dy = Math.max(-1, Math.min(1,2*(e.clientY-r.top)/r.height-1));
      });
      on(scene,'pointerleave',()=>{dx=dy=0});
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
    observer.observe(art);
    const resize = new ResizeObserver(refresh);
    resize.observe(art);
    const preferences = new MutationObserver(refresh);
    for(const el of [document.documentElement, document.body]) preferences.observe(el,{attributes:true,attributeFilter:['class','data-motion','data-quality']});
    on(motion,'change',refresh);
    on(document,'visibilitychange',refresh);
    refresh();
    return () => {
      clean.abort();
      preferences.disconnect();
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      typing?.cancel();
    };
  };
})();
