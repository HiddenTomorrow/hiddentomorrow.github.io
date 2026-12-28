/* CTS · Agent K Transmissions. Message IDs are stable across languages. */
(() => {
  'use strict';
  const t = window.T26, c = window.C26;
  const projects = new Map(CTS.projects.map(p => [p.id,p]));
  const stories = [];
  function add(topic, rows) {
    for(const row of rows.trim().split('\n')) {
      const fields=row.trim().split('|');
      stories.push({id:stories.length+1,topic,fields});
    }
  }
  add('joi',`
Gdyby JOY pamiętała każdą waszą rozmowę, co i tak chcesz opowiedzieć jej jeszcze raz?|If JOY remembered every conversation, what would you still want to tell her again?|Wenn JOY sich an jedes Gespräch erinnern könnte, was würdest du ihr trotzdem noch einmal erzählen?|Als JOY elk gesprek onthield, wat zou je haar dan toch nog eens willen vertellen?
Mówisz „nic mi nie jest”. Wolisz, żeby JOY uwierzyła, czy żeby została jeszcze chwilę?|You say you’re fine. Would you rather JOY believed you or stayed a little longer?|Du sagst, es geht dir gut. Soll JOY dir glauben oder noch ein bisschen bleiben?|Je zegt dat het goed gaat. Wil je dat JOY je gelooft of nog even blijft?
Co sprawia, że czyjąś obecność czujesz nawet w ciszy?|What makes you feel someone’s presence even in silence?|Woran spürst du die Nähe eines Menschen, auch wenn ihr schweigt?|Waardoor voel je dat iemand er voor je is, ook in stilte?
Czy zaufasz JOY bardziej, jeśli potrafi powiedzieć „nie wiem”?|Would you trust JOY more if she could say “I don’t know”?|Würdest du JOY mehr vertrauen, wenn sie „Ich weiß es nicht“ sagen könnte?|Zou je JOY meer vertrouwen als ze kon zeggen ‘Ik weet het niet’?
Gdzie kończy się dobrze napisana odpowiedź, a zaczyna bliskość?|Where does a well-written reply end and closeness begin?|Wo hört eine gut formulierte Antwort auf und wo beginnt Nähe?|Waar houdt een goed geschreven antwoord op en begint verbondenheid?
`);
  add('afterlife',`
Po drugiej stronie budzi się ktoś z twoimi wspomnieniami. Czy to nadal ty?|Someone wakes up on the other side with your memories. Is it still you?|Auf der anderen Seite wacht jemand mit deinen Erinnerungen auf. Bist das noch du?|Aan de andere kant wordt iemand wakker met jouw herinneringen. Ben jij dat nog?
Twoja cyfrowa kopia prosi o własne imię. Jak ją nazwiesz?|Your digital copy asks for a name of its own. What will you call it?|Dein digitales Abbild bittet um einen eigenen Namen. Wie wirst du es nennen?|Je digitale kopie wil een eigen naam. Hoe ga je die noemen?
Transfer się udał. Otwierasz oczy w tym samym pokoju. Kto właśnie przeszedł na drugą stronę?|The transfer worked. You open your eyes in the same room. Who just crossed over?|Der Transfer ist gelungen. Du öffnest die Augen im selben Zimmer. Wer ist gerade auf der anderen Seite angekommen?|De overdracht is gelukt. Je opent je ogen in dezelfde kamer. Wie is er dan zojuist overgestoken?
Możesz żyć dalej na serwerze. Czy chcesz też zachować prawo do ostatniego dnia?|You can live on inside a server. Would you want the right to choose a last day, too?|Du kannst auf einem Server weiterleben. Möchtest du auch das Recht haben, deinen letzten Tag selbst zu bestimmen?|Je kunt verder leven op een server. Wil je ook het recht om je laatste dag zelf te kiezen?
Gdyby po transferze dało się zabrać tylko jedno wspomnienie, które ocaliłoby ciebie?|If you could carry just one memory through the transfer, which one would keep you whole?|Du darfst nur eine Erinnerung mitnehmen. Welche bewahrt beim Transfer das, was dich ausmacht?|Je mag maar één herinnering meenemen. Welke maakt dat je na de overdracht nog jezelf bent?
`);
  add('nexus',`
Wymieniamy model AI, ale zostają wszystkie wspomnienia. Kto teraz odpowiada?|We swap the AI model but keep every memory. Who’s answering now?|Wir tauschen das KI-Modell aus. Alle Erinnerungen bleiben. Wer antwortet jetzt?|We vervangen het AI-model. Alle herinneringen blijven. Wie geeft nu antwoord?
Jeśli dwa umysły mają wspólną pamięć, czy mogą za sobą tęsknić?|Can two minds that share a memory miss each other?|Können zwei Wesen mit einem gemeinsamen Gedächtnis einander vermissen?|Kunnen twee wezens met een gedeeld geheugen elkaar missen?
Co powinna zapomnieć maszyna, która może zapamiętać wszystko?|What should a machine forget if it can remember everything?|Was sollte eine Maschine vergessen, die sich alles merken kann?|Wat zou een machine moeten vergeten als ze alles kan onthouden?
NEXUS pamięta naszą rozmowę inaczej niż ty. Czyją wersję zapiszesz?|NEXUS remembers our conversation differently. Whose version will you keep?|NEXUS erinnert sich anders an unser Gespräch als du. Welche Fassung hebst du auf?|NEXUS herinnert zich ons gesprek anders dan jij. Welke versie bewaar je?
Po aktualizacji głos się zmienił, ale żart rozpoznajesz od razu. Po czym poznajesz osobowość?|The voice changed in the update. You still recognise the joke. What gives a personality away?|Seit dem Update klingt die Stimme anders. Den Witz erkennst du sofort. Woran erkennst du eine Persönlichkeit?|Na de update klinkt de stem anders. De grap herken je meteen. Waaraan herken je een persoonlijkheid?
`);
  add('parallel',`
Gdzie będziesz dziś wieczorem w świecie, w którym dziesięć lat temu zapadła inna decyzja?|Where would you spend tonight if one choice ten years ago had gone the other way?|Wo wärst du heute Abend, wenn du dich vor zehn Jahren anders entschieden hättest?|Waar zou je vanavond zijn als je tien jaar geleden een andere keuze had gemaakt?
Twoje drugie ja stoi po drugiej stronie szyby. Kto pierwszy podniesie rękę?|Another you stands behind the glass. Who will wave first?|Dein anderes Ich steht hinter der Scheibe. Wer winkt zuerst?|Je andere ik staat achter het glas. Wie zwaait er als eerste?
Możesz spędzić godzinę w swoim drugim życiu. Komu złożysz wizytę?|You have one hour in your other life. Who will you visit?|Du hast eine Stunde in deinem anderen Leben. Wen besuchst du?|Je hebt één uur in je andere leven. Bij wie ga je langs?
Inna wersja ciebie zazdrości ci jednej rzeczy. Jak myślisz, czego?|Another version of you envies one thing about your life. What do you think it is?|Dein anderes Ich beneidet dich um eine Sache. Was könnte das sein?|Je andere ik is jaloers op één ding in je leven. Wat zou dat zijn?
Dwie drogi znów się spotykają. Czy teraz łatwiej wybrać?|Two paths meet again. Is it any easier to choose this time?|Zwei Wege treffen wieder aufeinander. Fällt dir die Wahl diesmal leichter?|Twee wegen komen weer samen. Is het nu makkelijker om te kiezen?
`);
  add('somnia',`
Wyobraź sobie miejsce, w którym nic nie musisz. Co słyszysz w oddali?|Imagine a place where nothing is expected of you. What do you hear in the distance?|Stell dir einen Ort vor, an dem du nichts musst. Was hörst du in der Ferne?|Stel je een plek voor waar niets hoeft. Wat hoor je in de verte?
Do którego snu chcesz wrócić choćby na minutę?|Which dream would you return to, even for a minute?|In welchen Traum würdest du gerne zurückkehren, wenn auch nur für eine Minute?|Naar welke droom zou je terug willen, al was het maar voor een minuut?
Za oknem pada deszcz, ale tu jest ciepło. Kogo zaprosisz do środka?|Rain taps the window. It’s warm in here. Who would you invite in?|Regen klopft ans Fenster. Hier drinnen ist es warm. Wen lädst du ein?|De regen tikt tegen het raam. Hierbinnen is het warm. Wie nodig je uit?
Jaki kolor ma ostatnia chwila przed zaśnięciem?|What colour is the last moment before sleep?|Welche Farbe hat der letzte Augenblick vor dem Einschlafen?|Welke kleur heeft het laatste moment voor je in slaap valt?
W tym śnie czas płynie tak wolno, jak chcesz. Przy czym się zatrzymasz?|In this dream, time moves as slowly as you wish. What would you linger over?|In diesem Traum vergeht die Zeit so langsam, wie du willst. Wobei würdest du verweilen?|In deze droom gaat de tijd zo langzaam als je wilt. Waar zou je bij stilstaan?
`);
  add('fragments',`
Czasem jedno zdanie zostaje z nami na całe życie. Które pamiętasz do dziś?|A single sentence can stay with us for life. Which one do you remember?|Ein einziger Satz kann uns ein Leben lang begleiten. Welcher ist dir geblieben?|Eén zin kan je een leven lang bijblijven. Welke herinner jij je nog?
Z opowieści ocalała tylko ostatnia strona. Od czego ją zaczniesz?|Only the last page survived. How would you begin the story?|Nur die letzte Seite ist erhalten. Wie würdest du die Geschichte beginnen?|Alleen de laatste bladzijde is bewaard gebleven. Hoe zou jij het verhaal beginnen?
Na znalezionym zdjęciu brakuje jednej twarzy. Co zdradza jej odbicie w oknie?|One face is missing from a photograph you found. What does its reflection in the window reveal?|Auf einem gefundenen Foto fehlt ein Gesicht. Was verrät sein Spiegelbild im Fenster?|Op een gevonden foto ontbreekt één gezicht. Wat verraadt de weerspiegeling ervan in het raam?
Dwie osoby opowiadają o tej samej nocy. Dlaczego tylko jedna pamięta śnieg?|Two people describe the same night. Why does only one remember snow?|Zwei Menschen erzählen von derselben Nacht. Warum erinnert sich nur einer an Schnee?|Twee mensen vertellen over dezelfde nacht. Waarom herinnert maar één van hen zich de sneeuw?
W którym miejscu kończysz cudzą historię i zaczynasz dopisywać własną?|Where do you leave someone else’s story and start writing your own?|Wann lässt du die Geschichte eines anderen hinter dir und beginnst, deine eigene zu schreiben?|Waar laat je het verhaal van een ander los en begin je aan je eigen verhaal?
`);
  add('human',`
Decyzja już zapadła. Teraz poznajesz osobę, której dotyczy. Czy wybierzesz tak samo?|You’ve made your choice. Now you meet the person it affects. Would you choose the same way?|Du hast dich entschieden. Jetzt lernst du die betroffene Person kennen. Würdest du wieder so entscheiden?|Je keuze staat vast. Nu ontmoet je de persoon die de gevolgen draagt. Kies je opnieuw hetzelfde?
Co zrobisz inaczej, jeśli nikt nigdy się o tym nie dowie?|What would you do differently if no one ever found out?|Was würdest du anders machen, wenn niemand je davon erführe?|Wat zou je anders doen als niemand er ooit achter kwam?
Czy łatwiej wybaczyć pomyłkę człowiekowi, czy maszynie?|Whose mistake is easier to forgive, a person’s or a machine’s?|Wem verzeihst du einen Fehler leichter, einem Menschen oder einer Maschine?|Wie vergeef je een fout makkelijker, een mens of een machine?
Wszyscy w pokoju milczą. Co musi się stać, żeby przerwać ciszę?|The whole room falls silent. What would it take to break the silence?|Alle im Raum schweigen. Was müsste passieren, damit jemand das Schweigen bricht?|Iedereen in de kamer zwijgt. Wat is er nodig om de stilte te doorbreken?
Możesz usłyszeć obie strony sporu, ale tylko jednej zadać pytanie. Którą wybierzesz?|You can hear both sides but ask only one a question. Who do you choose?|Du kannst beide Seiten hören, aber nur einer eine Frage stellen. Welche wählst du?|Je mag beide kanten horen, maar slechts één kant een vraag stellen. Welke kies je?
`);
  add('memento',`
Jaką wiadomość chcesz dziś wysłać do siebie za dwadzieścia lat?|What message would you send to yourself twenty years from now?|Welche Nachricht würdest du deinem Ich in zwanzig Jahren schicken?|Welk bericht zou je sturen naar jezelf over twintig jaar?
Jeden zwyczajny dźwięk z domu rodzinnego. Co warto zachować?|One ordinary sound from your childhood home. Which would you save?|Ein vertrautes Geräusch aus deinem Elternhaus. Welches würdest du bewahren?|Eén alledaags geluid uit het huis waar je opgroeide. Welk zou je bewaren?
Który drobiazg z dzisiejszego dnia chcesz pamiętać za rok?|What small detail from today do you want to remember a year from now?|An welche Kleinigkeit von heute möchtest du dich in einem Jahr erinnern?|Welk klein detail van vandaag wil je over een jaar nog weten?
Na starym nagraniu słyszysz śmiech. Twój czy kogoś, kogo dawno nie było w domu?|You hear laughter on an old recording. Yours, or someone’s who hasn’t been home in years?|Auf einer alten Aufnahme hörst du ein Lachen. Deins oder das von jemandem, der seit Jahren nicht zu Hause war?|Je hoort gelach op een oude opname. Van jou of van iemand die al jaren niet thuis is geweest?
Które wspomnienie najlepiej oddałoby to, kim jesteś, bez jednego słowa?|Which memory would tell someone who you are without a single word?|Welche Erinnerung würde ohne ein einziges Wort zeigen, wer du bist?|Welke herinnering laat zonder woorden zien wie je bent?
`);
  add('rainpunk',`
Warszawa, 02:17. Za Wisłą gasną światła. Na telefonie widzisz wiadomość od zaginionej kobiety. Odpowiesz?|Warsaw, 02:17. The lights go out across the Vistula. A missing woman texts you. Do you reply?|Warschau, 02:17 Uhr. Am anderen Weichselufer gehen die Lichter aus. Eine vermisste Frau schreibt dir. Antwortest du?|Warschau, 02:17. Aan de overkant van de Wisła gaan de lichten uit. Een vermiste vrouw stuurt je een bericht. Antwoord je?
Wera dla bliskich, Nera w sieci. Jak zwróci się do niej głos w telefonie?|Wera to friends, Nera online. Which name will the voice on the phone use?|Für Freunde Wera, im Netz Nera. Wie wird die Stimme am Telefon sie nennen?|Wera voor vrienden, Nera online. Welke naam gebruikt de stem aan de telefoon?
Jagoda radzi ci dziś nie zaglądać do skrzynki. Od kiedy mieszkanie ma przed tobą tajemnice?|Jagoda tells you to leave your inbox alone tonight. Since when does your apartment keep secrets?|Jagoda rät dir, heute nicht ins Postfach zu schauen. Seit wann hat deine Wohnung Geheimnisse vor dir?|Jagoda raadt je aan vanavond niet in je inbox te kijken. Sinds wanneer heeft je appartement geheimen voor je?
Na zdjęciu Igi widać jedno oświetlone okno. Dlaczego w Wiśle odbijają się dwa?|One window is lit in Iga’s photo. Why does the Vistula reflect two?|Auf Igas Foto ist ein Fenster beleuchtet. Warum spiegeln sich in der Weichsel zwei?|Op Iga’s foto brandt achter één raam licht. Waarom zie je er twee in de Wisła?
Na balkonie wciąż słychać deszcz. Telefon znów wibruje. Zostajesz w Apartamencie 42 czy ruszasz na Pragę?|Rain drums on the balcony. Your phone buzzes again. Stay in Apartment 42 or cross over to Praga?|Regen prasselt auf den Balkon. Dein Handy vibriert wieder. Bleibst du in Apartment 42 oder fährst du nach Praga?|De regen tikt op het balkon. Je telefoon trilt weer. Blijf je in appartement 42 of ga je naar Praga?
`);
  add('studio',`
Witaj w moim świecie. Wszystko, co tu widzisz, zaczęło się od ciekawości i jednego pytania. Co by było, gdyby…?|Welcome to my world. Everything you see here began with curiosity and one question. What if…?|Willkommen in meiner Welt. Alles hier begann mit Neugier und einer Frage. Was wäre, wenn …?|Welkom in mijn wereld. Alles wat je hier ziet, begon met nieuwsgierigheid en één vraag. Wat als…?
Zacząłem od komiksu i jednego pliku HTML. Od czego zaczniesz swoją historię?|I started with a comic and a single HTML file. Where would your story begin?|Bei mir fing es mit einem Comic und einer einzigen HTML-Datei an. Wie beginnt deine Geschichte?|Ik begon met een strip en één HTML-bestand. Waar begint jouw verhaal?
Wizytę w studiu lubię zaczynać od muzyki. Jak brzmi dzisiaj twój świat?|I like to start a visit to the studio with music. What does your world sound like today?|Ich beginne meinen Besuch im Studio gern mit Musik. Wie klingt deine Welt heute?|Ik begin een bezoek aan de studio graag met muziek. Hoe klinkt jouw wereld vandaag?
Osiem pomysłów i jedna gra. Który z tych światów chcesz zabrać ze sobą?|Eight ideas and one game. Which of these worlds would you take with you?|Acht Ideen und ein Spiel. Welche dieser Welten würdest du mitnehmen?|Acht ideeën en één game. Welke wereld neem jij met je mee?
Czasami zaglądam do studia tylko po to, żeby popatrzeć na Warszawę. Ty też możesz tu chwilę zostać.|Sometimes I come here just to look out over Warsaw. You’re welcome to stay awhile.|Manchmal komme ich nur hierher, um auf Warschau zu schauen. Bleib doch noch ein bisschen.|Soms kom ik hier alleen om over Warschau uit te kijken. Blijf gerust nog even.
`);
  add('return',`
Miło cię znów widzieć po dłuższej przerwie. Który świat pamiętasz najlepiej?|Good to see you again after a while. Which world do you remember best?|Schön, dich nach längerer Zeit wiederzusehen. An welche Welt erinnerst du dich am besten?|Fijn je na een tijdje weer te zien. Welke wereld is je het meest bijgebleven?
Trochę czasu minęło. Wrócimy do Warszawy czy zaczniemy od pierwszego światła Genesis?|It’s been a while. Back to Warsaw or on to the first light of Genesis?|Es ist eine Weile her. Zurück nach Warschau oder zum ersten Licht von Genesis?|Het is even geleden. Terug naar Warschau of naar het eerste licht van Genesis?
Deszcz nad Wisłą wciąż pada. Ciekaw jestem, co zmieniło się po twojej stronie ekranu.|It’s still raining over the Vistula. I wonder what’s changed on your side of the screen.|Über der Weichsel regnet es immer noch. Was hat sich auf deiner Seite des Bildschirms verändert?|Boven de Wisła regent het nog steeds. Ik ben benieuwd wat er aan jouw kant van het scherm is veranderd.
Dobrze czasem odejść od pomysłu na dłużej. Który z nich widzisz teraz inaczej?|Sometimes an idea needs time away. Which one looks different to you now?|Manchmal braucht man Abstand von einer Idee. Welche siehst du heute mit anderen Augen?|Soms helpt het om een idee even te laten rusten. Naar welk idee kijk je nu anders?
Po przerwie zawsze zaglądam do dziennika. Od którego wpisu zaczniemy tym razem?|After time away, I always look through the journal. Which entry shall we start with this time?|Nach einer Pause blättere ich immer im Tagebuch. Mit welchem Eintrag fangen wir diesmal an?|Na een pauze blader ik altijd door het dagboek. Met welk stukje beginnen we deze keer?
`);
  add('creator',`
Kiedy tworzyłem to miejsce, nie wiedziałem, czy ktokolwiek zechce je odwiedzić. A ty jesteś już na końcu. Czasu nie da się odzyskać. Dziękuję za każdą chwilę, którą tu spędzasz.|When I made this place, I didn’t know if anyone would come. You made it all the way to the end. Time is one thing we can’t get back. Thank you for spending some of yours here.|Als ich diesen Ort schuf, wusste ich nicht, ob je jemand vorbeikommen würde. Du bist bis zum Ende geblieben. Zeit bekommen wir nicht zurück. Danke, dass du mir etwas von deiner Zeit geschenkt hast.|Toen ik deze plek maakte, wist ik niet of er ooit iemand zou komen. Jij bent helemaal tot het einde gebleven. Tijd krijgen we nooit terug. Bedankt dat je hier een deel van jouw tijd hebt doorgebracht.
`);

  const DAY=86400000, store='cts:26:transmissions', modes=['visit','6h','day','week','manual','off'];
  const defaults={frequency:'6h',back:true,questions:true,special:true,seconds:'auto',seen:[],round:[],last:0,visit:0,pending:false,bonus:false};
  const clean=arr=>Array.isArray(arr)?Array.from(new Set(arr.filter(n=>Number.isInteger(n)&&n>=1&&n<=56))):[];
  let persistent=true;
  function read(){
    let saved={};
    try{saved=JSON.parse(localStorage.getItem(store)||'{}')||{}}catch{persistent=false}
    const data={...defaults,...saved,seen:clean(saved.seen),round:clean(saved.round)};
    if(!modes.includes(data.frequency))data.frequency='6h';
    if(!['auto','12','16','30','hold'].includes(data.seconds))data.seconds='auto';
    return data;
  }
  let state=read(),current,ticker,arrival,started=false;
  const save=()=>{try{localStorage.setItem(store,JSON.stringify(state))}catch{persistent=false}};
  addEventListener('storage',e=>{if(e.key===store){state=read();if(state.frequency==='off')hide()}});
  const project=r=>projects.get(r.topic);
  // The introduction opens the collection, followed by project stories.
  const num=id=>String(id===46?1:id<46?id+1:id).padStart(3,'0');
  const archiveLabel=()=>t('Archiwum wiadomości','Message archive','Nachrichtenarchiv','Berichtenarchief');
  const prefsLabel=()=>t('Ustawienia wiadomości','Message settings','Nachrichteneinstellungen','Berichtinstellingen');
  const reward=()=>{if(!state.bonus){state.pending=true;save()}};
  const greeting=()=>{
    const hour=new Date().getHours();
    if(hour<5||hour>=23)return t('Jeszcze nie śpisz? Warszawa też nie.','Still awake? So is Warsaw.','Noch wach? Warschau auch.','Nog wakker? Warschau ook.');
    if(hour<12)return t('Dzień dobry. Od czego dziś zaczniemy?','Good morning. Where shall we begin?','Guten Morgen. Womit fangen wir heute an?','Goedemorgen. Waar beginnen we vandaag?');
    if(hour<18)return t('Witaj ponownie. Masz chwilę?','Welcome back. Got a moment?','Willkommen zurück. Hast du einen Moment?','Welkom terug. Heb je even?');
    return t('Dobry wieczór. Miło cię widzieć.','Good evening. Glad you’re here.','Guten Abend. Schön, dass du da bist.','Goedenavond. Fijn dat je er bent.');
  };
  const eligible=(r,manual)=>r.id<56&&(manual||(!project(r)||state.questions));
  function pick(manual,away) {
    if(state.seen.length===55&&!state.seen.includes(56)&&(manual||state.special))return stories[55];
    if(!manual&&!state.last&&!state.seen.includes(46))return stories[45];
    const now=new Date();
    if(state.questions&&now.getHours()===2&&now.getMinutes()===17&&!state.seen.includes(41))return stories[40];
    let pool=stories.filter(r=>eligible(r,manual));
    if(!manual){
      if(away){
        const back=pool.filter(r=>r.topic==='return'&&!state.round.includes(r.id));
        if(back.length)pool=back;
      }else pool=pool.filter(r=>r.topic!=='return');
    }
    const unseen=pool.filter(r=>!state.seen.includes(r.id));
    if(unseen.length)pool=unseen;
    else {
      const fresh=pool.filter(r=>!state.round.includes(r.id));
      if(fresh.length)pool=fresh;
      else {
        const last=state.round.at(-1);
        state.round=state.round.filter(id=>!pool.some(r=>r.id===id));
        if(pool.length>1)pool=pool.filter(r=>r.id!==last);
      }
    }
    const lastTopic=stories[state.round.at(-1)-1]?.topic;
    const vary=pool.filter(r=>r.topic!==lastTopic);
    if(vary.length)pool=vary;
    if(!manual&&state.questions&&Math.random()<.77){
      const visited=new Set(c.visited());
      const preferred=pool.filter(r=>project(r)&&!visited.has(r.topic));
      if(preferred.length)pool=preferred;
    }
    return pool[Math.floor(Math.random()*pool.length)];
  }
  const muted=()=>document.hidden||c.quiet()||!!document.querySelector('dialog[open],#lang26-menu:not([hidden]),#mast.expanded,#aud-panel:not([hidden]),.aud-hint:not([hidden])');
  function hide(){
    clearTimeout(ticker);
    if(!current)return;
    const el=current.el;
    current=null;
    el.setAttribute('inert','');
    el.setAttribute('aria-hidden','true');
    el.classList.add('tx-away');
    setTimeout(()=>el.remove(),250);
  }
  function show(manual=false,away=false,refreshRow=null){
    if(state.frequency==='off'||muted())return;
    if(current)current.el.remove();
    clearTimeout(ticker);
    const bonus=refreshRow?.bonus??(!manual&&state.pending&&state.special);
    const r=refreshRow?.row||pick(manual,away);
    if(!r)return;
    const el=document.createElement('aside');
    el.className='tx-note';el.setAttribute('aria-label','Agent K');el.setAttribute('aria-live','polite');
    el.style.setProperty('--tx-glow',project(r)?.color||(r.topic==='rainpunk'?'#ff648f':'var(--accent)'));
    let lead=(r.id===56?t('Twórca','The creator','Der Schöpfer','De maker'):r.id===46||r.topic==='return'?'':greeting());
    if(bonus)lead=t('Znasz już wszystkie moje światy. Dziękuję za tę wspólną podróż.','You’ve explored all my worlds. Thanks for being part of this journey.','Du kennst jetzt alle meine Welten. Danke für diese gemeinsame Reise.','Je kent nu al mijn werelden. Bedankt dat je deze reis met me hebt gemaakt.');
    const text=t(...r.fields);
    const ms=(state.seconds==='auto'?Math.max(12000,Math.min(16000,(lead.length+text.length)*95)):state.seconds==='hold'?0:Number(state.seconds)*1000);
    const settingsLabel=prefsLabel(),close=t('Zamknij','Close','Schließen','Sluiten');
    const target=project(r)||projects.get(c.lastProject);
    const action=project(r)?t('Odkryj','Explore','Entdecke','Ontdek'):t('Wróć do','Return to','Zurück zu','Terug naar');
    const link=r.id===56?'#timeline':target?'#'+target.id:'#projects';
    const name=r.id===56?t('Historia studia','Studio timeline','Studiogeschichte','Studiogeschiedenis'):target?action+' '+target.name:t('Odkryj projekty','Explore projects','Projekte entdecken','Ontdek de projecten');
    el.innerHTML=`<div class="tx-top"><img alt="" src="ht-mark.svg"><span>Agent K <b> / ${num(r.id)}</b></span>
       <button type="button" class="tx-prefs" aria-label="${settingsLabel}" title="${settingsLabel}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 7h3m6 0h9M3 17h9m6 0h3"/><circle cx="9" cy="7" r="3"/><circle cx="15" cy="17" r="3"/></svg></button>
       <button type="button" class="tx-close" aria-label="${close}" title="${close}">×</button></div>
       ${lead?'<strong>'+lead+'</strong>':''}<p>${text}</p>
       <a href="${link}">${name} <span aria-hidden="true">→</span></a>
       ${ms?'<div class="tx-rule" style="--tx-time:'+ms+'ms"></div>':''}`;
    el.querySelector('.tx-close').onclick=hide;
    el.querySelector('.tx-prefs').onclick=()=>{hide();c.open('transmissions')};
    el.querySelector('a').onclick=hide;
    let last=performance.now(),left=ms;
    const tick=()=>{
      if(muted()){hide();return}
      if(!ms)return;
      const now=performance.now();
      if(!el.matches(':focus-within')&&!(matchMedia('(hover:hover)').matches&&el.matches(':hover')))left-=now-last;
      last=now;
      if(left<=0)hide();else ticker=setTimeout(tick,180);
    };
    // Keep the world selector and film controls reachable on narrow displays.
    if(innerWidth<=1100&&scrollY<36){
      const tools=document.querySelector('#home .sceneTools')?.getBoundingClientRect();
      if(tools?.height){
        const room=tools.top-(document.querySelector('#mast')?.offsetHeight||60)-20;
        if(room>134&&tools.top<innerHeight){
          el.style.bottom=Math.ceil(innerHeight-tools.top+12)+'px';
          el.style.maxHeight=Math.floor(room)+'px';
        }
      }
    }
    document.body.append(el);
    current={el,row:r,bonus,manual:refreshRow?.manual??manual};
    if(!refreshRow){
      if(!state.seen.includes(r.id))state.seen.push(r.id);
      if(!state.round.includes(r.id))state.round.push(r.id);
      if(bonus){state.bonus=true;state.pending=false}
      state.last=Date.now();
      save();
    }
    tick();
  }
  function message(trail=false){
    clearTimeout(arrival);
    if(state.frequency==='off'){c.open('transmissions',trail);return}
    const start=Date.now();
    const tryShow=()=>{
      if(!muted()){show(true);if(trail && current)window.Identity31?.signalLink(current.el);return}
      if(Date.now()-start<5500)arrival=setTimeout(tryShow,180)
    };
    tryShow();
  }
  function boot(){
    if(started)return;
    started=true;
    const now=Date.now(),away=state.visit>0&&now-state.visit>7*DAY;
    if(state.frequency!=='off'){state.visit=now;save()}
    if(location.hash&&location.hash!=='#home')return;
    const home=()=>!location.hash||location.hash==='#home';
    const due=()=>{
      const limit={visit:0,'6h':DAY/4,day:DAY,week:7*DAY}[state.frequency];
      return limit!==undefined&&(!state.last||state.back&&Date.now()-state.last>=limit);
    };
    if(!due())return;
    let readySince;
    const poll=()=>{
      if(!home()||scrollY>35||!due())return;
      if(muted())readySince=0;
      else if(!readySince)readySince=Date.now();
      else if(Date.now()-readySince>820){show(false,away);return}
      if(Date.now()-now<60000)arrival=setTimeout(poll,260);
    };
    poll();
  }
  addEventListener('keydown',e=>{if(current&&e.key==='Escape')hide()});
  addEventListener('scroll',()=>{
    if(current&&!current.manual&&scrollY>70&&state.seconds!=='hold'&&!current.el.matches(':focus-within'))hide();
  },{passive:true});
  addEventListener('hashchange',hide);
  addEventListener('pagehide',hide);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)hide()});
  document.addEventListener('click',e=>{if(current&&!current.el.contains(e.target))hide()},true);

  const choices=(key,values)=>values.map(([value,name])=>`<option value="${value}" ${state[key]===value?'selected':''}>${name}</option>`).join('');
  const toggle=(key,name)=>`<label class="tx-choice"><span>${name}</span><input type="checkbox" data-tx="${key}" ${state[key]?'checked':''}></label>`;
  const offlineNote=()=>persistent?
    t('Wiadomości i ustawienia zostają w tej przeglądarce.','Messages and settings stay in this browser.','Nachrichten und Einstellungen bleiben in diesem Browser.','Berichten en instellingen blijven in deze browser.'):
    t('Pamięć lokalna jest niedostępna. Ustawienia działają tylko do zamknięcia strony.','Storage is unavailable. Changes last only while this page is open.','Speichern ist nicht möglich. Die Einstellungen gelten nur, solange diese Seite geöffnet ist.','Opslag is niet beschikbaar. Instellingen gelden alleen zolang deze pagina open is.');
  function settings(box){
    const inboxButton=box.parentElement?.querySelector('[data-go26="inbox"] small');
    const messageButton=box.parentElement?.querySelector('[data-go26="message"]');
    const count=state.seen.length+' / 56';
    if(inboxButton)inboxButton.textContent=count;
    const freq=[
      ['visit',t('Przy każdej wizycie','Every visit','Bei jedem Besuch','Bij elk bezoek')],
      ['6h',t('Co 6 godzin','Every 6 hours','Alle 6 Stunden','Elke 6 uur')],
      ['day',t('Raz dziennie','Once a day','Einmal täglich','Eén keer per dag')],
      ['week',t('Raz w tygodniu','Once a week','Einmal pro Woche','Eén keer per week')],
      ['manual',t('Tylko na żądanie','On demand only','Nur auf Abruf','Alleen op aanvraag')],
      ['off',t('Wyłączone','Off','Aus','Uit')]];
    const delay=[['auto','Auto · 12–16 s'],['12','12 s'],['16','16 s'],['30','30 s'],['hold',t('Do zamknięcia','Until dismissed','Bis zum Schließen','Tot ik het sluit')]];
    box.innerHTML=`<div class="tx-form">
      <label class="tx-choice"><span>${t('Wiadomości od Agenta K','Messages from Agent K','Nachrichten von Agent K','Berichten van Agent K')}</span><select data-tx="frequency">${choices('frequency',freq)}</select></label>
      <p class="tx-meta">${t('Na stronie głównej przy kolejnej wizycie. W terminalu wpisz MESSAGE, aby wyświetlić wiadomość na żądanie.','On your next visit to the homepage. Type MESSAGE in the terminal for a message on demand.','Beim nächsten Besuch der Startseite. Mit MESSAGE im Terminal rufst du eine Nachricht ab.','Bij je volgende bezoek aan de startpagina. Typ MESSAGE in de terminal voor een bericht op aanvraag.')}</p>
      ${toggle('back',t('Powitania przy powrocie','Welcome back messages','Begrüßung bei der Rückkehr','Welkom bij terugkomst'))}
      ${toggle('questions',t('Pytania o projekty','Project questions','Fragen zu Projekten','Vragen over projecten'))}
      ${toggle('special',t('Wiadomości za odkrycia','Discovery rewards','Nachrichten für Entdeckungen','Berichten bij ontdekkingen'))}
      <label class="tx-choice"><span>${t('Czas wyświetlania','Display time','Anzeigedauer','Weergaveduur')}</span><select data-tx="seconds">${choices('seconds',delay)}</select></label>
      ${inboxButton?'':'<button type="button" class="tx-open">'+archiveLabel()+' · '+count+' →</button>'}
      <p class="tx-meta">${offlineNote()}</p>
      </div>`;
    const sync=()=>{
      if(messageButton)messageButton.disabled=state.frequency==='off';
      box.querySelectorAll('[data-tx]').forEach(node=>{
        const key=node.dataset.tx;
        node.disabled=key!=='frequency'&&(state.frequency==='off'||(key==='back'&&state.frequency==='manual'));
      });
    };
    sync();
    box.querySelectorAll('[data-tx]').forEach(node=>node.onchange=()=>{
      state[node.dataset.tx]=node.type==='checkbox'?node.checked:node.value;
      save();sync();
      if(state.frequency==='off')hide();
    });
    box.querySelector('.tx-open')?.addEventListener('click',()=>c.open('inbox'));
  }
  function inbox(box){
    const discovered=t('Odkryte','Discovered','Entdeckt','Ontdekt');
    const groups=['studio',...new Set(stories.slice(0,45).map(r=>r.topic)),'creator'];
    const copy=group=>stories.filter(r=>r.topic===group||(group==='studio'&&r.topic==='return'));
    box.innerHTML=`<div class="tx-archive"><p class="tx-index">${discovered} &nbsp; ${state.seen.length} / 56</p>
      ${groups.map(group=>{
        const rows=copy(group),p=projects.get(group);
        const open=rows.filter(r=>state.seen.includes(r.id));
        const label=group==='creator'?t('Finał','Finale','Finale','Slotbericht'):p?.name||'Agent K';
        const stats=`<span>${label}</span><b>${open.length} / ${rows.length}</b>`;
        if(!open.length)return '<p class="tx-locked">'+stats+'</p>';
        return `<details style="--tx-ink:${p?.color||'var(--accent)'}"><summary>${stats}</summary>${open.map(row=>`<div class="tx-item"><small>AGENT K &nbsp; / &nbsp; ${num(row.id)}</small><p>${t(...row.fields)}</p></div>`).join('')}</details>`;
      }).join('')}
      <button class="tx-open" type="button">${prefsLabel()} →</button>
      <p class="tx-meta">${offlineNote()}</p></div>`;
    box.querySelector('.tx-open').onclick=()=>c.open('transmissions');
  }
  function refresh(){
    if(current)show(false,false,current);
    const form=document.querySelector('dialog[open] .tx-form');
    if(form)settings(form.parentElement);
    const list=document.querySelector('dialog[open] .tx-archive');
    if(list)inbox(list.parentElement);
  }
  window.Transmissions={settings,inbox,message,boot,hide,reward,refresh};
})();
