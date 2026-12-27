window.CTS = {
 version:"2.3.3",goatCode:"ctshq",brand:"Creative Technology Studio",short:"CTS",author:"Agent K",logo:"",
 github:"https://github.com/ctshq",email:"",
 // Studio copy, images, world and film timings. Polish first, English second.
 studio:{
  role:['Założyciel i dyrektor kreatywny','Founder & creative director'],
  bio:['Piszę historie, projektuję gry i buduję światy, do których chcę wracać.','I write stories, design games and build worlds I want to return to.'],
  ai:['Wspierają mnie Astra i Neon, moi asystenci AI.','I work with two AI assistants, Astra and Neon.'],
  desktop:'apartment.webp?v=233',mobile:'apartment-m.webp?v=233',finale:'horizon.webp'
 },
 tour:{first:23000,step:16660},
 about:["Tworzę gry i aplikacje w jednoosobowym studiu. Sam piszę historie i wyznaczam kierunek artystyczny. AI pomaga mi programować, projektować obrazy i pracować nad dźwiękiem.\n\nChcę budować światy, do których warto wracać, i opowiadać historie, które zostają z tobą po wyłączeniu ekranu.","I run a one-person studio making games and apps. I write the stories and set the creative direction. I use AI to help me code, design visuals and shape the sound.\n\nI want to build worlds worth revisiting and tell stories that stay with you long after the screen goes dark."],
 motto:["Ludzka wyobraźnia. Inteligencja maszyn.","Human imagination. Machine intelligence."],
 intro:true,daylight:true,quality:"auto",intensity:70,speed:100,theme:"eclipse",font:"Inter",art:"",
 // Order controls display. progress = studio estimate in percent, null = milestones.
 // stage = index of current roadmap item, starting at 0 (-1 = waiting).
 // phase = waiting | concept | production | released (Studio Pulse).
 projects:[
 {id:"rainpunk",banner:"rain.webp",name:"Rainpunk 2091",status:["Premiera 2027","Coming 2027"],description:["W Warszawie znikają kobiety. Ich konta w Pulse wciąż są aktywne. Ktoś odpowiada na wiadomości, umawia spotkania i wysyła nagrania ich głosem.\n\nJako Nera próbujesz ustalić, kto jest po drugiej stronie. Między pracą, nocami w Azylu i spotkaniami z przyjaciółmi decydujesz, komu zaufać i jak daleko zajdziesz w poszukiwaniu prawdy.","Women are disappearing in Warsaw. Their Pulse accounts are still active. Someone is replying to messages, arranging meetings and sending recordings in their voices.\n\nAs Nera, you try to find out who is on the other end. Between work, nights at the Haven and meeting friends, you decide who to trust and how far to go in search of the truth."],image:"nera.webp",visible:true,
  phase:"production",progress:null,stage:2,
  features:[["Rozmowy z Jagodą offline","Offline conversations with Jagoda"],["Mapa pięciu dzielnic","Five-district map"],["Apartament 42","Apartment 42"]],
  roadmap:[["Koncepcja","Concept"],["Prototyp","Prototype"],["Produkcja","Production"],["Testy","Testing"],["Premiera","Release"]]},
 {id:"joi",name:"JOY",status:["Wstępna koncepcja","Early concept"],description:["Co sprawia, że rozmowa brzmi naturalnie? W JOY testuję pomysł polskojęzycznej asystentki, która pamięta wątki rozmowy i potrafi zrobić miejsce na ciszę. Pierwszy cel to minuta swobodnej rozmowy bez połączenia z siecią.","What makes a conversation feel natural? JOY explores the idea of a Polish-speaking assistant that can follow a thread and leave room for silence. The first goal is a minute of fluid conversation without an internet connection."],image:"cover0.webp",visible:true,
  phase:"concept",progress:1,stage:0,
  genre:["Cyfrowa obecność","Digital Presence"],hook:["A gdyby technologia potrafiła za tobą tęsknić?","What if technology could miss you?"],
  roadmap:[["Koncepcja","Concept"],["Osobowość","Personality"],["Prototyp NEXUS","NEXUS prototype"],["Synteza głosu","Speech synthesis"],["Interaktywny awatar","Interactive avatar"],["Alfa","Alpha"],["Beta","Beta"],["Premiera","Release"]]},
 {id:"afterlife",name:"AFTERLIFE",status:["Rozwój koncepcji","Concept design"],description:["Po drugiej stronie drzwi czeka ktoś, kogo pamiętasz doskonale. Tylko że ta osoba ma zupełnie inne wspomnienia o tobie.\n\nOpowieść science fiction o pamięci i drugim życiu naszych cyfrowych śladów.","Behind the door is someone you remember perfectly. Their memories of you are entirely different.\n\nA science fiction story about memory and the second life of our digital traces."],image:"cover3.webp",visible:true,
  phase:"concept",progress:2,stage:0,
  genre:["Opowieść science fiction","Narrative science fiction"],hook:["Co, jeśli śmierć jest tylko utratą połączenia?","What if death is just a lost connection?"],
  roadmap:[["Koncepcja","Concept"],["Scenariusz","Script"],["Prototyp pierwszej sceny","Opening scene prototype"],["Produkcja","Production"],["Testy","Testing"],["Premiera","Release"]]},
 {id:"nexus",name:"NEXUS",status:["Plan architektury","Architecture plan"],description:["Czy asystent może zmienić model językowy i zachować pamięć? NEXUS to projekt laboratorium, w którym głos, osobowość i wspomnienia można rozwijać niezależnie. Pierwszym sprawdzianem będzie JOY.","Can an assistant change language models and still remember you? NEXUS is a proposed lab for developing voice, personality and memory independently. JOY will be its first test."],image:"cover1.webp",visible:true,
  phase:"concept",progress:1,stage:0,
  genre:["Badania nad AI","AI research"],hook:["Gdzie maszyna trzyma wspomnienia?","Where does a machine keep its memories?"],
  roadmap:[["Plan architektury","Architecture design"],["Prototyp na PC","Desktop prototype"],["Wymienne modele","Model switching"],["Pamięć rozmów","Conversation memory"],["Testy z JOY","Testing with JOY"]]},
 {id:"offline",name:"OFFLINE",status:["Nierozpoczęty","Not started"],description:["W górach milknie ostatni nadajnik. W twojej skrzynce pojawia się wiadomość od kogoś, kto stoi tuż obok.\n\nPomysł na kameralny thriller o tym, ile wystarczy, żeby przestać ufać najbliższym.","The last radio tower in the mountains goes silent. A message arrives from someone standing right next to you.\n\nAn intimate thriller concept about how little it takes to stop trusting the people closest to you."],image:"cover2.webp",visible:true,
  phase:"waiting",progress:0,stage:-1,
  genre:["Thriller psychologiczny","Psychological thriller"],hook:["Ostatnia wiadomość przyszła po zniknięciu nadawcy.","The last message came after the sender vanished."],
  roadmap:[["Koncepcja","Concept"],["Scenariusz","Script"],["Pierwszy odcinek","First episode"],["Produkcja","Production"],["Testy","Testing"],["Premiera","Release"]]}
 ],
 extra:{
 "Hasło gry":["Warszawa pamięta każdą twoją decyzję.","Warsaw remembers every choice you make."],
 "Śródmieście":["Przy Monopolu 91 ruch nie ustaje nawet o świcie. W tłumie łatwo kogoś zgubić. Jeszcze łatwiej zniknąć.","The crowds at Monopol 91 barely thin out at dawn. It’s easy to lose someone here. Even easier to disappear."],
 "Powiśle":["Zejdź nad Wisłę. Pod mostem widać to, czego z ulicy nie dostrzegają kamery.","Walk down to the Vistula. Beneath the bridge you can see what the street cameras miss."],
 "Żelazna":["W oficynie pod osiemnastką działa punkt ksero. Papier nie znika po wylogowaniu.","There’s a copy shop in the courtyard at number 18. Paper doesn’t disappear when you sign out."],
 "Praga-Północ":["Za Wisłą światła gasną wcześniej. Na Stalowej słychać jeszcze niski pomruk chłodni.","Across the river the lights go out early. On Stalowa Street you can still hear the low hum of the cold store."],
 "Nowa Praga":["Za ogrodzeniem ciągną się tory. Wśród hal i magazynów szukaj rampy numer sześć.","Rails stretch beyond the fence. Look for loading bay six among the warehouses."],
 "Nera":["Weronika Krawczyk. Dla bliskich Wera, w sieci Nera. W dzień pracuje nad tekstami i grafiką. Nocą wraca do Azylu na 42. piętrze.","Weronika Krawczyk. Wera to her friends, Nera online. By day she edits copy and designs graphics. At night she returns to the Haven on the 42nd floor."],
 "Jagoda":["Cyfrowa asystentka Azylu. Zna twój plan dnia i stan konta. Ma też własną teorię na temat tego, kiedy lepiej nie otwierać poczty.","The Haven’s digital assistant. She knows your schedule and your bank balance. She also has a theory about when to leave your inbox alone."],
 "Iga":["Graficzka z Powiśla. Patrzy uważnie, a jej aparat potrafi wychwycić jeden szczegół, który zmienia sens całej historii.","A graphic designer from Powiśle. She watches closely. Her camera can catch the one detail that changes the whole story."],
 "Dziennik":["W wersji 2.2 wracamy do Azylu. Jagoda potrafi rozmawiać bez połączenia z siecią, a mapa Warszawy prowadzi przez pięć dzielnic. W galerii zobaczysz, jak wygląda obecna wersja gry.","Version 2.2 takes us back to the Haven. Jagoda can chat offline, and the Warsaw map connects five districts. The gallery shows the game in development."]
 }
};

// PL first, EN second. Image center x/y and radius relative to the rendered height.
// hours = local 24-hour intervals, end exclusive. Keep ids stable for saved choices.
// Add a matching <id>.mp3, thumbnail and panorama to introduce another world.
window.CTS.worlds = {
  genesis: {hours:[[6,16]],image:'genesis.webp',thumb:'thumb-genesis.webp',track:'The First Light',lights:{night:'night.webp',dusk:'dusk.webp'},name:'Genesis', center:[.71,.48,.40], color:'#b77b22', sky:'#f7eee2'},
  singularity: {hours:[[0,6],[22,24]],image:'singularity.webp',thumb:'thumb-singularity.webp',track:'Beyond the Event Horizon',name:'Singularity', center:[.773,.477,.295], color:'#ff8743', sky:'#060505'},
  ocean: {hours:[[16,19]],image:'ocean.webp',thumb:'thumb-ocean.webp',track:'Echoes Below',name:'Deep Ocean', center:[.763,.556,.30], color:'#50e5f7', sky:'#02141f'},
  eclipse: {hours:[[19,22]],image:'eclipse.webp',thumb:'thumb-eclipse.webp',track:'The Last Sun',mobile:'eclipse-m.webp',name:'Eclipse', center:[.7225,.44,.368], portrait:[.498,.37,.158], color:'#ccbaff', sky:'#06080e'}
};
// Most recent first. Pulse and the Rainpunk update date follow this list.
window.CTS.notes = [
  {date:'2026-12-26',title:['Jak brzmi światło?','What does light sound like?'],category:'CTS 2.3 · Cinematic Experience',link:'home',
   body:['Najpierw był biały most w Genesis. Potem zacząłem się zastanawiać, co słychać na jego drugim końcu. Dziś każdy z czterech światów ma własną muzykę. Włącz dźwięk, uruchom pokaz i spróbuj zamknąć oczy na czas jednego przejścia. Po czym poznasz, gdzie jesteś?','It started with a white bridge in Genesis. Then I began to wonder what I might hear at the other end. Each of the four worlds now has its own score. Turn on the sound, start the tour and close your eyes through one transition. What tells you where you are?']},
  {date:'2026-12-26',title:['Biurko z widokiem na Warszawę','A desk overlooking Warsaw'],category:'CTS 2.2 · Living Universe',link:'studio',
   body:['W Rainpunku można wyjść na balkon i spojrzeć na miasto oczami Nery. Tym razem usiadłem po drugiej stronie ulicy. Na moim biurku stoi znak CTS, a w terminalu schowałem kilka wspomnień z pracy nad studiem. Spróbuj wpisać ARCHIVE.','In Rainpunk you can step out onto the balcony and see the city through Nera’s eyes. This time I took a seat across the street. The CTS emblem sits on my desk, and I tucked a few memories of building the studio inside the terminal. Try typing ARCHIVE.']},
  {date:'2026-12-26', title:['Genesis po zmroku','Genesis after dark'],category:'CTS 2.1 · Living Cinema',link:'home',
  body:['Kiedy słońce znika pod chmurami, w oknach po drugiej stronie mostu zapalają się światła. W menu Genesis wybierz „Noc” i dotknij ikony pełnego ekranu. W CTS Observatory możesz zostać tu na dłużej albo co kilka minut przenosić się do innego świata. Każdy ma swoją muzykę.','When the sun dips below the clouds, windows light up across the bridge. Choose Night in the Genesis menu and tap the fullscreen icon. In CTS Observatory you can stay here as long as you like or travel to another world every few minutes. Each has its own soundtrack.']},
  {date:'2026-12-26', title:['Jeden pierścień, trzy światy','One ring, three worlds'],category:'CTS',link:'home',
  body:['W Genesis można przejść po moście przez złoty łuk. W Singularity ten sam kształt wyznacza granicę czarnej dziury. W Deep Ocean stoi na dnie oceanu. Chciałem sprawdzić, czy jeden kształt wystarczy, żeby połączyć tak odległe miejsca. Wybierz motyw w menu i zobacz, gdzie trafisz.','In Genesis, a bridge takes you through a golden arch. In Singularity, the same shape marks the edge of a black hole. In Deep Ocean, it rests on the seabed. I wanted to see if one shape could connect three places so far apart. Pick a theme in the menu to take the trip.']},
  {date:'2026-12-25', title:['Widok z 42. piętra','The view from floor 42'],category:'RAINPUNK 2091',link:'rainpunk',
  body:['Warszawę w wersji 2.1.1 najlepiej ogląda mi się z balkonu. Przez chwilę można zostawić telefon w spokoju i posłuchać ulicy. Pięć dzielnic na mapie to pięć miejsc, w których Nera może spędzić tę noc. Lubię, kiedy równie dobrym wyborem jest zostanie w domu.','My favourite view of Warsaw in 2.1.1 is from the balcony. For a moment you can leave your phone alone and listen to the street below. Five districts give Nera five places to spend tonight. I like it when staying home is just as good a choice.']}
];
