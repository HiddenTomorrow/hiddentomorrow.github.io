/* CTS UI locales 2.6 */
/* Apartment K. The terminal is a local, fixed set of interactive stories. */
(() => {
  'use strict';
  const translate = en => (pl,eng) => en ? eng : pl;
  const html = value => String(value ?? '').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
  const icon = path => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  const ne = icon('M5 19 19 5M6 5h13v13');
  const down = icon('M12 2v19m-7-7 7 7 7-7');
  const close = icon('M5 5l14 14m0-14L5 19');
  const enter = icon('M20 5v10H4m5 5-5-5 5-5');
  const author = () => html(window.CTS.author || 'Agent K');
  const panes = (t) => ({
    archive:t('Archiwum wspomnień',window.L26("Memory archive","Erinnerungsarchiv","Herinneringenarchief")),
    projects:t('Projekty studia',window.L26("Studio projects","Studioprojekte","Studioprojecten")),
    hello:T26('Połączenie nawiązane','Connection established','Verbindung hergestellt','Verbinding gemaakt'),
    whoami:T26('Twój profil','Your profile','Dein Profil','Je profiel'),
    signal:T26('Źródło sygnału','Signal source','Signalquelle','Signaalbron'),
    '0217':'Rainpunk 2091',
    'agent k':T26('Tożsamość twórcy','Founder identity','Identität des Gründers','Identiteit van de oprichter'),
    process:t('Proces twórczy',window.L26("Creative process","Kreativprozess","Creatief proces")),
    future:t('Sygnał z przyszłości',window.L26("Signal from the future","Signal aus der Zukunft","Signaal uit de toekomst")),
    help:t('Wpisz polecenie lub wybierz je z listy.',window.L26("Type a command or choose one from the list.","Gib einen Befehl ein oder wähle einen aus der Liste.","Typ een opdracht of kies er een uit de lijst.")),
    warsaw:t('Pierwsza Warszawa',window.L26("The first Warsaw","Warschau im ersten Entwurf","De eerste versie van Warschau")),
    origins:t('Narodziny HT',window.L26("The birth of HT","Die Anfänge von HT","Het ontstaan van HT")),
    echo:t('Drugi brzeg',window.L26("The far shore","Das andere Ufer","De overkant")),
    scene:t('Próba sceny',window.L26("Scene study","Szenenstudie","Scènestudie")),
    eclipse:'Eclipse'
  });
  const commands = ['hello','whoami','archive','projects','process','scene','rainpunk','city','future','agent k','exit'];
  const commandButton = (id,label=id) => `<button type="button" data-apt-cmd="${html(id)}">${label}</button>`;
  window.apartmentHTML = function apartmentHTML(en){
    const t = translate(en), process = panes(t).process, studio=window.CTS.studio;
    const terminal = t('Otwórz terminal',window.L26("Open terminal","Terminal öffnen","Terminal openen"));
    const city = t('Zobacz panoramę Warszawy',window.L26("View the Warsaw skyline","Blick auf die Skyline von Warschau","Bekijk de skyline van Warschau"));
    const dismiss = t('Zamknij',window.L26("Close","Schließen","Sluiten"));
    return `<section class="apt" id="studio" aria-labelledby="apt-title">
      <div class="apt-wall">
        <picture><source media="(max-width:760px)" srcset="${html(studio.mobile)}">
        <img loading="lazy" decoding="async" draggable="false" alt="${t('Agent K przy biurku z widokiem na nocną Warszawę',window.L26("Agent K at his desk overlooking Warsaw at night","Agent K am Schreibtisch mit Blick auf das nächtliche Warschau","Agent K aan zijn bureau met uitzicht op Warschau bij nacht"))}" src="${html(studio.desktop)}"></picture>
        <canvas aria-hidden="true"></canvas>
        <button type="button" class="apt-window" data-apt-cmd="city" aria-label="${city}" aria-haspopup="dialog" title="${city}"></button>
        <button type="button" class="apt-dot apt-monitor" data-apt-cmd="archive" aria-label="Monitor · ${terminal}" aria-haspopup="dialog" title="${terminal}"></button>
        <button type="button" class="apt-dot apt-holo" data-apt-cmd="process" aria-label="${window.L26("Hologram","Hologramm","Hologram")} · ${process}" aria-haspopup="dialog" title="${process}"></button>
        <button type="button" class="portal" data-action="portal" aria-label="${t('Znak HT',window.L26("HT emblem","HT-Emblem","HT-embleem"))}"></button>
      </div>
      <p class="apt-clock">${t('Czas lokalny',window.L26("Local time","Ortszeit","Lokale tijd"))} <time></time></p>
      <div class="apt-copy">
        <p class="apt-over">02 &nbsp; / &nbsp; ${t('Za kulisami HT',window.L26("Inside HT","Hinter den Kulissen von HT","Achter de schermen bij HT"))}
          <svg viewBox="0 0 124 48" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path pathLength="1" d="M4 35Q33 18 42 5C35 14 29 30 29 40M9 29Q27 22 48 22C29 20 48 43 53 24Q49 29 48 27Q45 23 50 22Q54 22 46 37C44 42 35 46 37 40C42 34 57 29 59 22C47 27 57 32 64 22L60 28C70 16 62 38 79 11L69 31Q68 35 84 21M54 19L88 14M93 8Q79 28 76 41M112 6Q104 10 84 22C95 24 92 43 120 31"/>
            <path pathLength="1" d="M21 45Q39 34 108 29Q62 34 41 41" stroke-width="1.1"/>
          </svg>
        </p>
        <h2 id="apt-title">${author()}<span>.</span></h2>
        <p class="apt-role">${html(studio.role[+en])}</p>
        <p class="apt-intro">${html(studio.bio[+en])} <span>${html(studio.ai[+en])}</span></p>
        <div class="apt-actions">
          <button type="button" data-apt-cmd="archive" aria-haspopup="dialog">${terminal} ${ne}</button>
          <button type="button" data-apt-cmd="process" aria-haspopup="dialog">${process} ${down}</button>
        </div>
      </div>
      <button type="button" class="apt-sound tool" data-action="sound" aria-label="${t('Muzyka',window.L26("Music","Musik","Muziek"))}"></button>
      <dialog id="apt-terminal" aria-labelledby="apt-name">
        <div class="apt-screen">
          <header><span id="apt-name" lang="en">HT Terminal</span><button type="button" class="apt-my31" data-apt-cmd="myht">My HT ↗</button><button type="button" aria-label="${dismiss}" data-apt-cmd="exit" autofocus>${close}</button></header>
          <div class="apt-desktop">
            <div class="apt-cli">
              <p class="apt-greeting31"></p>
              <div role="status" aria-atomic="true"></div>
              <form autocomplete="off">
                <input aria-label="${t('Polecenie terminala',window.L26("Terminal command","Terminalbefehl","Terminalopdracht"))}" placeholder="HELP" autocomplete="off" spellcheck="false" maxlength="40" autocapitalize="characters" enterkeyhint="go">
                <button type="submit" aria-label="${t('Wykonaj polecenie',window.L26("Run command","Befehl ausführen","Opdracht uitvoeren"))}">${enter}</button>
              </form>
              <aside class="apt-trail31"></aside>
            </div>
            <div class="apt-panel" role="region" aria-label="${t('Zawartość terminala',window.L26("Terminal results","Terminalausgabe","Terminaluitvoer"))}"></div>
          </div>
          <footer>${['help','archive','projects','whoami','exit'].map(k=>commandButton(k)).join('')}</footer>
        </div>
      </dialog>
      <dialog id="apt-city" aria-label="${city}"><div>
        <img alt="${t('Nocne światła nad Warszawą',window.L26("Night lights over Warsaw","Lichter über Warschau bei Nacht","Lichtjes boven Warschau bij nacht"))}" loading="lazy" src="city.webp">
        <canvas aria-hidden="true"></canvas>
        <div class="apt-city-label">${t('Warszawa',window.L26("Warsaw","Warschau","Warschau"))} <strong>2091</strong></div>
        <button type="button" class="tool" aria-label="${dismiss}" data-apt-cmd="exit" autofocus>${close}</button>
      </div></dialog>
    </section>`;
  };

  function terminalContent(command,t,titles,en) {
    const back = commandButton('archive',t('← Archiwum',window.L26("← Archive","← Archiv","← Archief")));
    const photo = (image,alt='') => `<img src="${image}.webp" alt="${alt}">`;
    const tile = (k,i,file) => commandButton(k,`${photo(file)}<span>0${i+1}</span> ${titles[k]}`);
    const story = (image,body,more='') => `<article class="apt-story">${photo(image)}<p>${body}</p><div>${back} ${more}</div></article>`;
    const links = (id,label) => `<a href="#${id}">${label} ${ne}</a>`;
    const credit = (name,body) => `<div class="apt-credit"><strong>${name}</strong><p>${body}</p></div>`;
    switch(command) {
      case 'hello':
        return story('ht-guest',T26(
          'Ktoś stoi nad jeziorem. Podnosisz rękę. Postać po drugiej stronie odpowiada, zanim zdążysz pomachać. Sprawdź, co wróci, gdy wyślesz ECHO.',
          'Someone stands by the lake. You raise a hand. The figure on the far shore waves first. Send an ECHO and see what comes back.',
          'Jemand steht am See. Du hebst die Hand. Die Gestalt am anderen Ufer winkt zuerst. Sende ein ECHO und warte auf die Antwort.',
          'Er staat iemand aan het meer. Je steekt je hand op. De figuur aan de overkant zwaait als eerste. Stuur een ECHO en luister naar het antwoord.'
        ));
      case 'whoami':
        return `<article class="apt-story">${photo('ht-guest')}
          <div class="apt-credit"><strong class="apt-nick31"></strong><span>◉ ${html(window.CTS.worlds[document.body.dataset.theme]?.name)}</span></div>
          <p>${T26('To imię zna tylko ta przeglądarka. W My HT czekają Twoja kolekcja i historia odkryć.','Only this browser knows your name. Find your collection and discoveries in My HT.','Nur dieser Browser kennt deinen Namen. In My HT findest du deine Sammlung und deine Entdeckungen.','Alleen deze browser kent je naam. In My HT vind je je verzameling en ontdekkingen.')}</p>
          <div>${commandButton('process',titles.process)}${commandButton('myht','My HT ↗')}</div></article>`;
      case 'signal':
        return `<article class="apt-story"><div class="apt-sonar31">${photo('ocean')}<span>DEEP OCEAN</span></div>
          <p>${document.body.dataset.theme==='ocean' ? T26(
            'Pod wodą dzwoni telefon. Wyświetlacz pokazuje 02:17. Wpisz cztery cyfry bez dwukropka.',
            'A phone rings underwater. The display reads 02:17. Enter four digits without the colon.',
            'Unter Wasser klingelt ein Telefon. Auf dem Display steht 02:17. Gib die vier Ziffern ohne Doppelpunkt ein.',
            'Onder water gaat een telefoon. Het scherm toont 02:17. Voer de vier cijfers zonder dubbele punt in.'
          ):T26('Sygnał dochodzi spod powierzchni. Przejdź do Deep Ocean i odczytaj godzinę.','The signal comes from below the surface. Switch to Deep Ocean to read the time.','Das Signal kommt von unterhalb der Oberfläche. Wechsle zu Deep Ocean und lies die Uhrzeit ab.','Het signaal komt van onder het oppervlak. Ga naar Deep Ocean en lees de tijd af.')}</p>
          <div>${back}</div></article>`;
      case '0217':
        return story('city',T26(
          'Warszawa, 02:17. Odbierasz. „Nie odkładaj słuchawki. Za chwilę zrobię zdjęcie”. Telefon błyska. Na ekranie widzisz swój pokój. Jutro. Sprawdź FUTURE.',
          'Warsaw, 02:17. You answer. “Stay on the line. I’m taking a picture.” A flash. Your room fills the screen. Tomorrow. Check FUTURE.',
          'Warschau, 02:17. Du nimmst ab. „Bleib dran. Ich mache ein Foto.“ Ein Blitz. Dein Zimmer erscheint auf dem Display. Morgen. Prüfe FUTURE.',
          'Warschau, 02:17. Je neemt op. ‘Blijf aan de lijn. Ik maak een foto.’ Een flits. Je kamer verschijnt op het scherm. Morgen. Bekijk FUTURE.'
        ),links('rainpunk','Rainpunk 2091'));
      case 'echo':
        return story('horizon',t('Zdejmij czerwoną kurtkę. Powieś ją na krześle. Widzisz teraz jezioro za oknem? Dobrze. To znaczy, że już jesteś w domu. Tylko proszę, nie gaś lampy. Ktoś po drugiej stronie wciąż szuka drogi.',window.L26("Take off the red jacket. Hang it on the chair. Can you see the lake through the window now? Good. That means you’re home. Please leave the lamp on. Someone across the water is still looking for a way back.","Zieh die rote Jacke aus. Häng sie über den Stuhl. Siehst du jetzt den See vor dem Fenster? Gut. Dann bist du zu Hause. Lass bitte die Lampe an. Am anderen Ufer sucht noch jemand den Weg zurück.","Trek je rode jas uit. Hang hem over de stoel. Zie je nu het meer als je uit het raam kijkt? Mooi. Dan ben je thuis. Laat alsjeblieft de lamp aan. Aan de overkant zoekt iemand nog de weg terug.")),links('contact',t('Wróć nad jezioro',window.L26("Return to the lake","Zurück zum See","Terug naar het meer"))));
      case 'scene':
        return `<article class="apt-story">${photo('city')}
          ${credit(t('Szkic sceny',window.L26("Scene sketch","Szenenskizze","Schets van een scène")),t('Telefon dzwoni o 2.17. Nera rozpoznaje numer. Jak mogłaby wyglądać ta noc? Z Neonem mogę rozważyć dwie wersje.',window.L26("The phone rings at 2:17 am. Nera recognises the number. How might the night unfold? I can explore two versions with Neon.","Um 02:17 Uhr klingelt das Telefon. Nera kennt die Nummer. Wie könnte diese Nacht verlaufen? Mit Neon spiele ich zwei Varianten durch.","Om 02.17 uur gaat de telefoon. Nera herkent het nummer. Hoe zou deze nacht kunnen verlopen? Met Neon verken ik twee versies.")))}
          ${credit(t('A · Odbiera',window.L26("A · Pick up","A · Sie nimmt ab","A · Ze neemt op")),t('„Podejdź do okna”. W budynku naprzeciwko gasną wszystkie światła naraz.',window.L26("“Go to the window.” Every light in the building across the street goes out at once.","„Geh zum Fenster.“ Im Haus gegenüber gehen alle Lichter gleichzeitig aus.","‘Loop naar het raam.’ In het gebouw aan de overkant gaan alle lichten tegelijk uit.")))}
          ${credit(t('B · Czeka',window.L26("B · Wait","B · Sie wartet","B · Ze wacht")),t('Dzwonek milknie. Teraz słychać go w szufladzie.',window.L26("The phone goes quiet. Now the ringing is coming from the drawer.","Das Telefon verstummt. Jetzt kommt das Klingeln aus der Schublade.","De telefoon valt stil. Nu komt het gerinkel uit de la.")))}
          <p>${t('Gdybym wybrał drugi wariant, z Astrą sprawdziłbym w prototypie, jak długo powinna trwać cisza między dzwonkami.',window.L26("If I picked the second version, I’d work with Astra on a prototype to test how long the silence between rings should last.","Würde ich die zweite Variante wählen, würde ich mit Astra in einem Prototyp testen, wie lange die Stille zwischen den Klingeltönen dauern sollte.","Als ik de tweede versie koos, zou ik met Astra in een prototype testen hoelang het stil moet blijven voordat de telefoon weer overgaat."))}</p>
          <div>${commandButton('process',titles.process)}${links('rainpunk','Rainpunk 2091')}</div></article>`;
      case 'archive':
        return `<div class="apt-memories">${tile('warsaw',0,'city')}${tile('origins',1,'horizon')}${tile('eclipse',2,'eclipse')}</div>`;
      case 'warsaw':
        return story('shot1',t('Warszawa, rok 2091. Z balkonu na 42. piętrze widać miasto, w którym zaginione kobiety wciąż odpisują na wiadomości. W Rainpunku to ty decydujesz, czy Nera wyjdzie tej nocy z domu.',window.L26("Warsaw, 2091. From the 42nd-floor balcony, you look out on a city where missing women still reply to messages. In Rainpunk, you decide if Nera leaves home tonight.","Warschau, 2091. Vom Balkon im 42. Stock blickst du auf eine Stadt, in der vermisste Frauen noch immer auf Nachrichten antworten. In Rainpunk entscheidest du, ob Nera heute Nacht die Wohnung verlässt.","Warschau, 2091. Vanaf het balkon op de 42e verdieping kijk je uit over een stad waar vermiste vrouwen nog steeds op berichten reageren. In Rainpunk bepaal jij of Nera vannacht de deur uitgaat.")),links('rainpunk','Rainpunk 2091'));
      case 'origins': {
        const events=[
          ['2026',t('Pierwsze eksperymenty z AI',window.L26("First experiments with AI","Erste Experimente mit KI","Eerste experimenten met AI"))],
          ['2026',t('Początek prac nad Rainpunk 2091',window.L26("Work begins on Rainpunk 2091","Die Arbeit an Rainpunk 2091 beginnt","De ontwikkeling van Rainpunk 2091 begint"))],
          ['2026',t('Powstaje Hidden Tomorrow Studio',window.L26("Hidden Tomorrow Studio is born","Hidden Tomorrow Studio entsteht","Hidden Tomorrow Studio ontstaat"))],
          ['2026',t('Pierwsze koncepcje JOY i NEXUS',window.L26("Early concepts for JOY and NEXUS","Erste Ideen für JOY und NEXUS","Eerste ideeën voor JOY en NEXUS"))],
          ['2027',t('Planowana premiera Rainpunk 2091',window.L26("Rainpunk 2091 planned release","Geplante Veröffentlichung von Rainpunk 2091","Geplande release van Rainpunk 2091"))],
          ['∞',t('Dalsza historia właśnie się pisze.',window.L26("The future is being written.","Die Geschichte geht weiter.","Het verhaal gaat verder."))]
        ];
        return `<article class="apt-story"><figure class="apt-emblem">${photo('ring','HT')}<canvas aria-hidden="true"></canvas></figure>
        <p>${t('Na pierwszej stronie studia stał samotny wędrowiec przed ogromnym pierścieniem. Kiedy zmieniłem krajobraz, ten znak został ze mną.',window.L26("On the first homepage, a solitary traveller stood before an enormous ring. When I changed the landscape, that symbol stayed with me.","Auf der ersten Startseite stand ein einsamer Wanderer vor einem gewaltigen Ring. Als ich die Landschaft änderte, blieb mir dieses Zeichen erhalten.","Op de eerste startpagina stond een eenzame wandelaar voor een enorme ring. Toen ik het landschap veranderde, behield ik dat symbool."))}</p>
        <ol class="apt-timeline">${events.map(([stamp,body])=>`<li><span>${stamp}</span>${body}</li>`).join('')}</ol>
        <div>${back}${links('home',t('Zobacz światy',window.L26("Explore worlds","Welten entdecken","Verken de werelden")))}</div></article>`;
      }
      case 'eclipse':
        return story('eclipse',t('W czwartym świecie HT pierścień można znaleźć na niebie. Przez krótką chwilę zza tarczy przebija się światło. Dopiero wtedy widać, dokąd prowadzi droga przez góry.',window.L26("In the fourth world of HT, look to the sky for the ring. For a moment, light escapes around the rim of the eclipse and reveals the path through the mountains.","In der vierten Welt von HT findest du den Ring am Himmel. Für einen Augenblick bricht Licht am Rand der dunklen Scheibe hervor. Erst dann siehst du den Weg durch die Berge.","In de vierde wereld van HT vind je de ring aan de hemel. Heel even breekt het licht langs de rand van de donkere schijf. Pas dan zie je de weg door de bergen.")),links('home',t('Wybierz świat',window.L26("Choose a world","Welt wählen","Kies een wereld"))));
      case 'process':
        return `<div>${credit(author(),t('Prowadzę jednoosobowe studio. Piszę scenariusze, układam zasady gry i wybieram kadry. Sam decyduję, co trafi do graczy.',window.L26("I run a one-person studio. I write the scripts, design the rules and choose the shots. I decide what reaches the players.","Ich leite das Studio allein. Ich schreibe die Geschichten, entwerfe die Spielregeln und wähle die Bilder aus. Ich entscheide, was die Spieler zu sehen bekommen.","Ik run de studio in mijn eentje. Ik schrijf de scenario’s, bedenk de spelregels en kies de beelden. Ik beslis wat de spelers te zien krijgen.")))}
        ${credit(window.L26("Astra · AI","Astra · KI","Astra · AI"),t('Z Astrą przekładam pomysły na kod, projektuję obrazy i pracuję nad brzmieniem każdego świata.',window.L26("With Astra I turn ideas into code, design visuals and shape the sound of each world.","Mit Astra setze ich Ideen in Code um, gestalte Bilder und entwickle den Klang jeder Welt.","Met Astra zet ik ideeën om in code, ontwerp ik beelden en geef ik elke wereld een eigen geluid.")))}
        ${credit(window.L26("Neon · AI","Neon · KI","Neon · AI"),t('Z Neonem sprawdzam inne wersje scen. Co zmieni się w historii, jeśli bohaterka nie odbierze telefonu?',window.L26("I work with Neon to explore other versions of a scene. How does the story change if the protagonist never picks up the phone?","Mit Neon probiere ich andere Fassungen einer Szene aus. Was ändert sich an der Geschichte, wenn die Hauptfigur nicht ans Telefon geht?","Met Neon verken ik andere versies van een scène. Wat verandert er aan het verhaal als de hoofdpersoon de telefoon niet opneemt?")))}<div class="apt-story">${commandButton('scene',t('Sprawdź oba warianty →',window.L26("Explore both versions →","Beide Varianten entdecken →","Ontdek beide versies →")))}</div></div>`;
      case 'future':
        return story('cover3',t('2091. W skrzynce czeka nagranie z jutrzejszą datą. Rozpoznajesz swój głos. „Jeśli ktoś po drugiej stronie pamięta ten dzień inaczej, poproś o drugie zdjęcie”.',window.L26("2091. There’s a recording in your inbox dated tomorrow. You recognise your voice. “If someone on the other side remembers this day differently, ask for the second photograph.”","2091. In deinem Posteingang wartet eine Aufnahme mit dem Datum von morgen. Du erkennst deine Stimme. „Wenn sich jemand auf der anderen Seite anders an diesen Tag erinnert, frag nach dem zweiten Foto.“","2091. In je inbox staat een opname met de datum van morgen. Je herkent je eigen stem. ‘Als iemand aan de andere kant zich deze dag anders herinnert, vraag dan om de tweede foto.’")),links('afterlife','AFTERLIFE'));
      case 'projects':
        return `<div class="apt-files">${window.CTS.projects.filter(p=>p.visible&&/^[a-z0-9-]+$/.test(p.id)).map(p=>commandButton(p.id==='joi'?'joy':p.id,html(p.name)+' '+ne)).join('')}</div>`;
      case 'help': {
        const labels = {...titles,rainpunk:'Rainpunk 2091',city:t('Widok z okna',window.L26("Window view","Blick aus dem Fenster","Uitzicht uit het raam")),exit:t('Zamknij',window.L26("Close","Schließen","Sluiten"))};
        return `<div class="apt-help">${commands.map(k=>commandButton(k,`<b>${k}</b> ${labels[k]}`)).join('')}${C26.help()}</div>`;
      }
    }
  }

  window.startApartment = function startApartment(en) {
    const t = translate(en), titles = panes(t);
    const root = document.querySelector('#studio.apt');
    const terminal = root.querySelector('#apt-terminal');
    const city = root.querySelector('#apt-city');
    const form = terminal.querySelector('form');
    const input = form.querySelector('input');
    const status = terminal.querySelector('[role=status]');
    const panel = terminal.querySelector('.apt-panel');
    const stopEffects = effects(root);
    const clock = root.querySelector('.apt-clock time');
    const format = new Intl.DateTimeFormat(en ? window.L26('en-GB','de-DE','nl-NL') : 'pl-PL',{hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
    let clockTask;
    function tick(){
      clearTimeout(clockTask);
      if (document.hidden) return;
      clock.dateTime=clock.textContent=format.format(new Date());
      clockTask=setTimeout(tick,60000-Date.now()%60000+50);
    }
    tick();
    document.addEventListener('visibilitychange',tick);
    let history=[], pos=0, ring, endCity;
    function dismissRing(){ring?.destroy();ring=null}
    terminal.addEventListener('close',dismissRing);
    function dismissCity(){endCity?.();endCity=null}
    city.addEventListener('close',dismissCity);
    const trail=terminal.querySelector('.apt-trail31');
    function updateIdentity(command) {
      const identity=window.Identity31;
      const name=identity?.nick()||T26('gościu','guest','Gast','gast');
      terminal.querySelector('.apt-greeting31').textContent=T26('Witaj, ','Welcome, ','Willkommen, ','Welkom, ')+name+'.';
      const profile=panel.querySelector('.apt-nick31');
      if(profile)profile.textContent=name;
      if(!identity)return;
      const next=identity.next();
      const direct={hello:'echo',echo:'message',signal:document.body.dataset.theme==='ocean'?'0217':'ocean', '0217':'future', future:'agent k'};
      const key=next==='finale'?next:(Object.hasOwn(direct,command)?direct[command]:next);
      const label=key==='ocean'?'Deep Ocean':key==='finale'?T26('Finał','Finale','Finale','Finale'):key.toUpperCase();
      trail.innerHTML=`<span>${T26('Sekrety','Secrets','Geheimnisse','Geheimen')} · ${identity.count()}/7</span>${commandButton(key,html(label)+' →')}`;
    }
    function run(command='archive') {
      const identity=window.Identity31;
      if(identity) {
        const transitions={'agent k':'agent',myht:'open',ocean:'ocean',finale:'finale'};
        if(Object.hasOwn(transitions,command)){
          if(command==='finale'&&identity.count()<7)command='help';
          else{terminal.close();identity[transitions[command]]();return}
        }
        const secret={hello:1,echo:2,message:3,signal:4,'0217':5,future:6};
        if(Object.hasOwn(secret,command))identity.award(secret[command]);
      }
      if(C26.command(command,terminal))return;
      if(command==='ai')command='process';
      if(command==='status')command='projects';
      if(command==='exit') {if(city.open)city.close();else terminal.close();return}
      if(command==='city'){
        city.showModal();
        endCity=window.atmosphere?.(city.querySelector('canvas'),'rain');
        return;
      }
      const project=window.CTS.projects.find(p=>p.visible&&p.id===(command==='joy'?'joi':command));
      if(project){
        if(!terminal.open)terminal.showModal();
        dismissRing();
        updateIdentity(command);
        const title=html(project.name), href=html(project.id);
        const progress=Number.isFinite(project.progress)?' · '+project.progress+'%':'';
        const label=html(project.status[+en])+progress;
        status.innerHTML=`<p>${title}</p><span>${label}</span>`;
        panel.innerHTML=`<article class="apt-story"><img src="${html(project.image||project.banner)}" alt="">
          <p>${html((project.hook||project.description)[+en])}</p>
          <div>${commandButton('projects',titles.projects)}
          <a href="#${href}">${t('Zobacz projekt',window.L26("Explore project","Zum Projekt","Bekijk het project"))} ${ne}</a></div></article>`;
        panel.scrollTop=terminal.scrollTop=0;
        if(document.activeElement===document.body)terminal.querySelector('[autofocus]').focus({preventScroll:true});
        terminal.querySelectorAll('footer button').forEach(b=>b.setAttribute('aria-pressed','false'));
        return;
      }
      if(!terminal.open)terminal.showModal();
      const known=Object.hasOwn(titles,command);
      const label=known?titles[command]:t('Nieznane polecenie. Wybierz z listy.',window.L26("Unknown command. Choose one from the list.","Unbekannter Befehl. Wähle einen aus der Liste.","Onbekende opdracht. Kies er een uit de lijst."));
      const key=known?command:'help';
      dismissRing();
      status.innerHTML=`<p>${key.toUpperCase()}</p><span>${label}</span>`;
      panel.innerHTML=terminalContent(key,t,titles,en);
      updateIdentity(key);
      if(key==='origins'&&document.body.dataset.motion!=='off'&&document.body.dataset.quality!=='eco'){
        try{ring=window.createRing?.(panel.querySelector('canvas'),{
          color:[1,.025,.05],motion:.8,scale:1.55,speed:1,detail:false,fps:24
        })}catch{ /* The static ring remains visible. */ }
      }
      panel.scrollTop=terminal.scrollTop=0;
      terminal.querySelectorAll('footer button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.aptCmd===key)));
      if(document.activeElement===document.body)terminal.querySelector('[autofocus]').focus({preventScroll:true});
    }
    function click(event) {
      if(event.target===terminal||event.target===city){event.target.close();return}
      const link=event.target.closest('a');
      if(link&&terminal.open&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey)terminal.close();
      const button=event.target.closest('[data-apt-cmd]');
      if(button) {
        if(!terminal.open)terminal.classList.toggle('apt-orb31',button.classList.contains('apt-holo'));
        run(button.dataset.aptCmd);
      }
    }
    function enterCommand(event) {
      event.preventDefault();
      const command=input.value.trim().toLowerCase().replace(/^>\s*/,'')||'help';
      input.value='';
      if(history.at(-1)!==command)history=[...history.slice(-15),command];
      pos=history.length;
      run(command);
    }
    function recall(event) {
      if(!['ArrowUp','ArrowDown'].includes(event.key))return;
      event.preventDefault();
      pos=Math.min(history.length,Math.max(pos+(event.key==='ArrowUp'?-1:1),0));
      input.value=history[pos]||'';
    }
    const open=command=>{terminal.classList.remove('apt-orb31');run(command)};
    window.openTerminal31=open;
    root.addEventListener('click',click);
    form.addEventListener('submit',enterCommand);
    input.addEventListener('keydown',recall);
    function closeAll(){city.close();terminal.close()}
    window.addEventListener('hashchange',closeAll);
    return ()=>{
      if(window.openTerminal31===open)delete window.openTerminal31;
      closeAll();
      dismissRing();
      dismissCity();
      city.removeEventListener('close',dismissCity);
      terminal.removeEventListener('close',dismissRing);
      clearTimeout(clockTask);
      document.removeEventListener('visibilitychange',tick);
      stopEffects();
      window.removeEventListener('hashchange',closeAll);
      root.removeEventListener('click',click);
      form.removeEventListener('submit',enterCommand);
      input.removeEventListener('keydown',recall);
    };
  };

  // The wide and square plates have different masks for the glass, desk and screen.
  function effects(root) {
    const wall = root.querySelector('.apt-wall');
    const canvas=wall.querySelector('canvas'), ctx=canvas.getContext('2d');
    if(!ctx)return ()=>{};
    const mobile=matchMedia('(max-width:760px)');
    const {sin,cos,min,max,PI}=Math, tau=2*PI;
    let seed=2091;
    const random=()=>((seed=seed*16807%2147483647)/2147483647);
    const drops=Array.from({length:190},()=>[random(),random(),random(),random()]);
    const pulse=(time,start,end)=>time<start||time>end?0:sin(PI*(time-start)/(end-start))**2;
    const sprite=document.createElement('canvas');
    sprite.width=sprite.height=64;
    const g=sprite.getContext('2d'), glow=g.createRadialGradient(32,32,0,32,32,32);
    glow.addColorStop(0,'#fff');glow.addColorStop(.10,'#b8ffffcb');glow.addColorStop(.3,'#25eaff55');glow.addColorStop(1,'#16dfff00');
    g.fillStyle=glow;g.fillRect(0,0,64,64);
    function flare(x,y,r,a) {
      ctx.globalAlpha=a;ctx.drawImage(sprite,x-r,y-r,r*2,r*2);
    }
    function disk(x,y,r) {
      ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fill();
    }
    function traffic(x,y,dir,depth) {
      ctx.save();ctx.translate(x,y);ctx.scale(depth*dir,depth);
      ctx.globalAlpha=.88;ctx.fillStyle='#061521';
      ctx.beginPath();ctx.moveTo(-15,0);ctx.lineTo(-8,-2.8);ctx.lineTo(6,-2.1);
      ctx.lineTo(12,1);ctx.lineTo(-8,2.7);ctx.fill();
      ctx.fillStyle='#ff6969';disk(-12,.25,1.3);
      ctx.strokeStyle='#ff3333aa';ctx.beginPath();ctx.moveTo(-12,.25);ctx.lineTo(-23,.25);ctx.stroke();
      flare(9,.3,11,.94);
      ctx.restore();
    }
    function glass(m,t,eco) {
      ctx.save();ctx.beginPath();
      const bounds=m?
        [[65,0],[500,0],[500,230],[362,230],[356,181],[189,190],[178,155],[144,153],[124,192],[112,192],[112,227],[65,239]]:
        [[422,0],[1000,0],[1000,320],[845,320],[840,222],[642,228],[619,182],[580,168],[536,191],[531,233],[521,233],[521,267],[467,292],[422,292]];
      for(const [x,y] of bounds)ctx.lineTo(x,y);
      ctx.closePath();ctx.clip();
      const transit=(t%27)/27;
      if(transit<.68)traffic((m?40:410)+(m?490:625)*transit/.68,70+31*transit,.95,.56);
      if(!eco)traffic((m?530:1030)-(m?520:630)*(t%41)/41,m?133:155+20*sin(.065*t),-1,.38);
      ctx.globalCompositeOperation='screen';
      // Moisture gathers, holds briefly and then accelerates down a pane.
      ctx.strokeStyle='#b9e8ff';ctx.fillStyle='#d2ffff';
      for(let i=0;i<(eco?70:drops.length);i++){
        const [u,v,s,l]=drops[i], phase=(v+t*(.035+s*.064))%1;
        const x=(m?64:420)+u*(m?430:580)+sin(phase*26+s)*.48;
        const y=-20+350*(phase*.6+phase*phase*.4)+4*sin(phase*31+l);
        const intensity=.08+s*.37;
        ctx.globalAlpha=intensity;ctx.lineWidth=.32+.42*s;
        ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+.26,y-l*10-phase*16);ctx.stroke();
        disk(x,y,.42+s*.94);
      }
      if(!eco) {
        const anomaly=pulse(t%81,43,50);
        if(anomaly){
          const x=m?149:486, y=m?120:119;
          flare(x,y,59,.36*anomaly);
          for(let k=0;k<8;k++) {
            ctx.globalAlpha=anomaly*(.12+k*.032);
            ctx.strokeStyle='#87fff4';
            ctx.beginPath();ctx.ellipse(x,y,15+2*k,26,.1*k+t,.01,tau);ctx.stroke();
          }
        }
      }
      ctx.restore();
    }
    function desk(m,t,eco){
      ctx.globalCompositeOperation='screen';
      const [x,y]=m?[428,208]:[909,294], r=m?34:49;
      flare(x,y,r*1.52,.23+.08*sin(t*1.8));
      for(let i=0;i<(eco?6:15);i++){
        const a=t*(.35+i*.019)+i*1.49,b=t*.23+i*.885;
        const k=r*(.93+.055*cos(i+2*t));
        flare(x+k*cos(a)*sin(b),y+k*sin(a)*.95,5+(i%4),.62+.26*cos(a));
      }
      const [cx,cy]=m?[318,279]:[441,330];
      ctx.strokeStyle='#ffdbab';
      for(let j=0;j<7;j++){
        ctx.beginPath();
        for(let i=0;i<42;i++){
          const u=i/42;
          const wave=(1+u*5)*sin(i*.216+j*.19-t*1.8)+u*5*cos(t-j*.31-i*.15);
          ctx.lineTo(cx+wave+j-3,cy-i*(1.16+.2*cos(t+j*.45)));
        }
        ctx.lineWidth=.84+j*.34;ctx.globalAlpha=.043+.014*sin(t*2+j*.25);ctx.stroke();
      }
      const [mx,my,mw,mh]=m?[233,197,40,52]:[670,246,64,44];
      ctx.fillStyle='#6bffca';
      for(let i=0;i<14;i++){
        const y0=my+mh*((i/14+1-(t*.047)%1)%1);
        ctx.globalAlpha=.075+.24*Math.max(0,cos(i*13+t));
        ctx.fillRect(mx+(i%4),y0,mw*(.18+.54*drops[i][3]),.98);
      }
      // A rare interruption on the physical monitor, never on the page text.
      const flash=pulse(t%64,18,24);
      if(flash) {
        const bx=m?279:750, by=m?203:259;
        ctx.globalCompositeOperation='source-over';ctx.fillStyle='#021617';ctx.globalAlpha=flash*.96;
        ctx.fillRect(bx,by,66,30);ctx.font='bold 17px monospace';ctx.fillStyle='#9fffe7';
        ctx.fillText('2091',bx+12,by+21);
      }
      ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    }
    let frame=0,previous=0,time=0,inside=false;
    function draw(now){
      frame=requestAnimationFrame(draw);
      const q=document.body.dataset.quality,eco=q==='eco';
      if(previous&&now-previous<(eco?80:q==='cinematic'?32:48))return;
      if(previous)time+=min(.14,(now-previous)/1000);
      previous=now;
      const m=mobile.matches;
      const w=m?500:1000, h=500;
      ctx.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
      ctx.clearRect(0,0,w,h);glass(m,time,eco);desk(m,time,eco);
    }
    function sync(){
      cancelAnimationFrame(frame);frame=0;previous=0;
      const data=document.body.dataset;
      if(!inside||document.hidden||data.motion==='off'||document.body.classList.contains('cinema')){
        if(canvas.width!==1)canvas.width=canvas.height=1;
        return;
      }
      if(root.querySelector('dialog[open]'))return;
      const w=wall.clientWidth,h=wall.clientHeight;
      if(!w||!h)return;
      const ratio=min(devicePixelRatio||1,data.quality==='eco'?1:1.75,Math.sqrt(1760000/(w*h)));
      canvas.width=Math.ceil(w*ratio);canvas.height=Math.ceil(h*ratio);
      frame=requestAnimationFrame(draw);
    }
    const size=new ResizeObserver(sync);
    const discover=new IntersectionObserver(([entry])=>{inside=entry.isIntersecting;sync()});
    const options=new MutationObserver(sync);
    size.observe(wall);discover.observe(wall);
    options.observe(document.body,{attributes:true,attributeFilter:['class','data-motion','data-quality']});
    root.querySelectorAll('dialog').forEach(el=>options.observe(el,{attributes:true,attributeFilter:['open']}));
    document.addEventListener('visibilitychange',sync);
    return ()=>{
      cancelAnimationFrame(frame);size.disconnect();discover.disconnect();options.disconnect();
      document.removeEventListener('visibilitychange',sync);
    };
  }
})();
