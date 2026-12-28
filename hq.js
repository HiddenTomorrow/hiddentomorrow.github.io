/* CTS UI locales 2.6 */
/* Hidden Tomorrow Studio · Timeline and Media · PL / EN */
(() => {
  'use strict';
  const i18n=en=>(pl,eng)=>en?eng:pl;
  const n=i=>String(i+1).padStart(2,'0');
  const contact='ctshq.studio@gmail.com';
  const trailer='https://youtu.be/8iDCMB5Kpt8';
  const clip='https://youtube.com/shorts/tEzD2vf4Icg';
  const out=(url,label)=>`<a href="${url}" rel="noopener noreferrer" target="_blank">${label} <span aria-hidden="true">↗</span></a>`;
  const title=(route,en)=>route==='media'?i18n(en)('Centrum mediów',window.L26("Media center","Medienzentrum","Mediacentrum")):i18n(en)('Historia studia',window.L26("Studio timeline","Studiogeschichte","Studiogeschiedenis"));
  function footer(en) {
    const t=i18n(en);
    return `<nav class="hq-foot" aria-label="${t('Więcej o studiu',window.L26("More about the studio","Mehr über das Studio","Meer over de studio"))}">
      <a href="#timeline">${t('Historia studia',window.L26("Studio timeline","Studiogeschichte","Studiogeschiedenis"))}</a><a href="#media">${title('media',en)}</a>
      <a href="CTS-Press-Kit.zip" download>${t('Press kit · archiwum',window.L26("Press kit · archive","Pressemappe · Archiv","Persmap · archief"))} ↓</a>${out('https://hiddentomorrow.itch.io/','itch.io')}
      ${out('https://www.youtube.com/@HiddenTomorrowStudio','YouTube')}${out('https://www.instagram.com/hiddentomorrowstudio/','Instagram')}${out('https://www.facebook.com/hiddentomorrowstudio/','Facebook')}
      <a href="mailto:${contact}">${T26('Napisz do studia','Email the studio','Studio kontaktieren','Mail de studio')}</a></nav>`;
  }
  function chapters(en) {
    const t=i18n(en);
    return [
      [t('Grudzień 2026',window.L26("December 2026","Dezember 2026","December 2026")),'ht-room.webp',t('Biurko Agenta K',window.L26("Agent K’s desk","Der Schreibtisch von Agent K","Het bureau van Agent K")),
       t('Jeden plik HTML.',window.L26("One HTML file.","Eine HTML-Datei.","Eén HTML-bestand.")),
       t('Najpierw zrobiłem komiks z pomocą AI. Potem pomyślałem, że spróbuję zamienić go w aplikację. Pierwsza wersja mieściła się w jednym pliku HTML.',window.L26("I made a comic with AI, then decided to see if I could turn it into an app. The first version fit into a single HTML file.","Zuerst habe ich mit KI einen Comic gestaltet. Dann wollte ich sehen, ob ich daraus eine App machen könnte. Die erste Version passte in eine einzige HTML-Datei.","Ik maakte een strip met AI en wilde daarna kijken of ik er een app van kon maken. De eerste versie paste in één HTML-bestand.")),
       '#studio',t('Zajrzyj do pracowni',window.L26("Visit the studio","Ins Studio","Bezoek de studio"))],
      ['25.12.2026','city.webp',t('Warszawa nocą',window.L26("Warsaw at night","Warschau bei Nacht","Warschau bij nacht")),
       t('Widok z Apartamentu 42.',window.L26("The view from Apartment 42.","Die Aussicht aus Apartment 42.","Het uitzicht vanuit Appartement 42.")),
       t('W Rainpunku 2091 miałem już pięć dzielnic Warszawy. A sam najchętniej wracałem na balkon Nery. Wystarczyło na chwilę odłożyć telefon i posłuchać miasta.',window.L26("Rainpunk 2091 already had five Warsaw districts. I kept coming back to Nera’s balcony. I could put the phone down for a while and listen to the city.","Rainpunk 2091 hatte schon fünf Warschauer Stadtteile. Trotzdem zog es mich immer wieder auf Neras Balkon. Dort konnte ich das Telefon kurz weglegen und der Stadt zuhören.","Rainpunk 2091 telde al vijf wijken van Warschau. Toch kwam ik steeds terug op het balkon van Nera. Daar kon ik de telefoon even wegleggen en naar de stad luisteren.")),
       '#rainpunk',t('Wejdź do Warszawy',window.L26("Step into Warsaw","Nach Warschau","Ga naar Warschau"))],
      ['26.12.2026','genesis.webp','Genesis',
       t('Studio z własnym adresem.',window.L26("A home for the studio.","Ein Zuhause für das Studio.","Een thuis voor de studio.")),
       t('Kod trafił na GitHuba, a studio dostało własną stronę. Na pierwszym planie był biały most. Długo zastanawiałem się, co słychać na drugim końcu.',window.L26("The code went up on GitHub and the studio got its own website. A white bridge filled the screen. I kept wondering what it sounded like on the other side.","Der Code kam auf GitHub und das Studio bekam eine eigene Website. Auf dem Bildschirm war eine weiße Brücke zu sehen. Ich fragte mich immer wieder, wie es wohl am anderen Ende klingt.","De code kwam op GitHub en de studio kreeg een eigen website. Een witte brug vulde het scherm. Ik bleef me afvragen hoe het aan de overkant zou klinken.")),
       '#journal',t('Otwórz dziennik',window.L26("Read the journal","Tagebuch lesen","Lees het dagboek"))],
      ['26.12.2026','ocean.webp','Deep Ocean',
       t('Cztery światy. Cztery utwory.',window.L26("Four worlds. Four scores.","Vier Welten. Vier Kompositionen.","Vier werelden. Vier composities.")),
       t('Genesis, Singularity, Deep Ocean i Eclipse mają własną muzykę. Spróbuj przełączyć świat i zamknąć oczy. Po czym poznasz, gdzie jesteś?',window.L26("Genesis, Singularity, Deep Ocean and Eclipse each have their own music. Switch worlds and close your eyes. What tells you where you are?","Genesis, Singularity, Deep Ocean und Eclipse haben jeweils ihre eigene Musik. Wechsle die Welt und schließ die Augen. Woran erkennst du, wo du bist?","Genesis, Singularity, Deep Ocean en Eclipse hebben elk hun eigen muziek. Wissel van wereld en sluit je ogen. Waaraan hoor je waar je bent?")),
       'listen',t('Posłuchaj',window.L26("Listen","Anhören","Luister"))],
      ['27.12.2026','rain.webp','Rainpunk 2091',
       t('Warszawa, 02:17.',window.L26("Warsaw, 02:17.","Warschau, 02:17 Uhr.","Warschau, 02.17 uur.")),
       t('Po drugiej stronie Wisły gasną światła. Zaginiona kobieta odzywa się przez telefon. Trzydzieści sekund, żeby pokazać noc, od której zaczyna się historia Nery.',window.L26("The lights go out across the Vistula. A missing woman calls. Thirty seconds to show you the night Nera’s story begins.","Am anderen Weichselufer gehen die Lichter aus. Eine vermisste Frau ruft an. Dreißig Sekunden für die Nacht, in der Neras Geschichte beginnt.","Aan de overkant van de Wisła gaan de lichten uit. Een vermiste vrouw belt. Dertig seconden om je de nacht te laten zien waarin Nera’s verhaal begint.")),
       '#media',t('Zobacz zwiastun',window.L26("Watch the trailer","Trailer ansehen","Bekijk de trailer"))],
      ['27.12.2026','parallel.webp','Parallel',
       t('Dziewięć projektów.',window.L26("Nine projects.","Neun Projekte.","Negen projecten.")),
       t('Obok Rainpunka zapisałem osiem pomysłów. Każdy zaczyna się od pytania. W Parallel chodzi o życie, które mogło potoczyć się inaczej. A gdybym wtedy zamknął ten pierwszy plik i już do niego nie wrócił?',window.L26("I put eight ideas alongside Rainpunk. Each begins with a question. Parallel is about the life you might have led. What if I’d closed that first file and never gone back to it?","Neben Rainpunk habe ich acht Ideen festgehalten. Jede beginnt mit einer Frage. In Parallel geht es darum, wie das Leben auch hätte verlaufen können. Was wäre, wenn ich die erste Datei geschlossen und nie wieder geöffnet hätte?","Naast Rainpunk heb ik acht ideeën opgeschreven. Elk begint met een vraag. Parallel gaat over het leven dat je had kunnen leiden. Wat als ik dat eerste bestand had gesloten en nooit meer had geopend?")),
       '#projects',t('Przejrzyj projekty',window.L26("Browse the projects","Projekte ansehen","Bekijk de projecten"))],
      [t('2027 · plan',window.L26("2027 · planned","2027 · geplant","2027 · gepland")),'eclipse.webp','Eclipse',
       t('Pierwsza gra w Google Play.',window.L26("A first game on Google Play.","Das erste Spiel bei Google Play.","Mijn eerste game op Google Play.")),
       t('Chcę zobaczyć Rainpunk 2091 w sklepie. Pod tytułem gry, tam, gdzie zwykle czytam nazwy innych twórców, będzie widniało Hidden Tomorrow Studio.',window.L26("I want to see Rainpunk 2091 in the store. Below the title, where I usually see other developers’ names, I’ll see Hidden Tomorrow Studio.","Ich möchte Rainpunk 2091 im Store sehen. Unter dem Titel, wo ich sonst die Namen anderer Entwickler lese, wird Hidden Tomorrow Studio stehen.","Ik wil Rainpunk 2091 in de Play Store zien. Onder de titel, waar ik meestal de namen van andere ontwikkelaars lees, zal Hidden Tomorrow Studio staan.")),
       '#rainpunk',t('Zobacz, co już powstało',window.L26("See the game so far","Zum aktuellen Stand","Bekijk de game tot nu toe"))]
    ];
  }
  const listen=label=>`<button type="button" data-hq-listen aria-haspopup="dialog">${label} <span aria-hidden="true">↗</span></button>`;
  function timeline(en) {
    const t=i18n(en),rows=chapters(en);
    return `<div class="hq-story">
      <figure class="hq-window" aria-hidden="true">${rows.map((r,i)=>`<img alt="" class="${i===0?'on':''}" src="${r[1]}" decoding="async" style="object-position:${[50,50,67,70,50,50,70][i]}% 50%">`).join('')}
        <figcaption><span>HT &nbsp; / &nbsp; <b>01</b> — ${n(rows.length-1)}</span><span>${rows[0][2]}</span></figcaption>
      </figure>
      <div class="hq-spine">${rows.map(([date,pic,alt,h,copy,to,link],i)=>`<article class="hq-chapter${i===0?' on':''}"><div>
        <p class="kicker">${date}</p><h2>${h}</h2><p class="hq-copy">${copy}</p>
        <div class="hq-links">${to==='listen'?listen(link):`<a href="${to}">${link} <span aria-hidden="true">→</span></a>`}</div>
        </div></article>`).join('')}</div>
    </div><div class="hq-end"><span>Agent K &nbsp; / &nbsp; Hidden Tomorrow Studio</span><a href="#media">${title('media',en)} →</a></div>`;
  }
  function art(en) {
    const t=i18n(en);
    return [
      ...[t('Menu główne',window.L26("Main menu","Hauptmenü","Hoofdmenu")),t('Salon Nery',window.L26("Nera’s lounge","Neras Wohnzimmer","Nera’s woonkamer")),t('Rozmowa z Jagodą',window.L26("Talking to Jagoda","Gespräch mit Jagoda","Gesprek met Jagoda")),t('Pierwszy pogłos',window.L26("First Echo","Erstes Echo","Eerste echo")),t('Prawy brzeg Wisły',window.L26("East bank of the Vistula","Östliches Weichselufer","Oostoever van de Wisła")),t('Stolik numer siedem',window.L26("Table seven","Tisch sieben","Tafel zeven"))].map((s,i)=>['shot'+(i+1)+'.webp',s]),
      ...Object.values(CTS.worlds).map(w=>[w.image,w.name])
    ];
  }
  function media(en) {
    const t=i18n(en),all=art(en);
    const gallery=(a,b)=>all.slice(a,b).map(([src,name],i)=>`<button type="button" data-pic="${i+a}" aria-haspopup="dialog">
      <img alt="" loading="lazy" src="${src}"><span>${name} <i aria-hidden="true">＋</i></span></button>`).join('');
    return `<div class="hq-feature">
      <a class="hq-film" href="${trailer}" target="_blank" rel="noopener noreferrer" aria-label="${t('Zobacz zwiastun w serwisie YouTube',window.L26("Watch on YouTube","Auf YouTube ansehen","Bekijk op YouTube"))}"><img src="ht-rainpunk.jpg" alt="Rainpunk 2091"><span aria-hidden="true">▶</span></a>
      <div><p class="kicker">Rainpunk 2091 &nbsp; / &nbsp; 00:30</p><h2>${t('Nie odwracaj się.',window.L26("Don’t turn around.","Dreh dich nicht um.","Draai je niet om."))}</h2>
      <p class="hq-copy">${t('Warszawa, 02:17. Ktoś odpowiada na wiadomości z kont zaginionych kobiet. Głos jednej z nich znasz aż za dobrze.',window.L26("Warsaw, 02:17. Someone is replying to messages from the accounts of missing women. You know one of those voices all too well.","Warschau, 02:17 Uhr. Jemand antwortet über die Konten vermisster Frauen auf Nachrichten. Eine ihrer Stimmen kennst du nur zu gut.","Warschau, 02.17 uur. Iemand beantwoordt berichten via de accounts van vermiste vrouwen. Een van hun stemmen ken je maar al te goed."))}</p>
      <div class="hq-links">${out(trailer,t('Zwiastun',window.L26("Trailer","Trailer","Trailer"))+' · 16:9')}${out(clip,'Shorts · 9:16')}</div>
      <div class="hq-links">${out('https://www.instagram.com/reel/Dhb5iZ1MWX5/','Instagram')}${out('https://facebook.com/reel/1676633540005625/','Facebook')}</div></div>
    </div>
    <div class="hq-block"><div class="hq-row"><h2>${t('Kadry z gry',window.L26("Game screenshots","Bilder aus dem Spiel","Beelden uit de game"))}</h2><a href="#rainpunk">Rainpunk 2091 →</a></div>
      <div class="hq-pics">${gallery(0,6)}</div></div>
    <div class="hq-block"><div class="hq-row"><h2>${t('Światy studia',window.L26("Studio worlds","Studiowelten","Studiowerelden"))}</h2>${listen(t('Odsłuch',window.L26("Listening room","Hörraum","Luisterruimte")))}</div>
      <div class="hq-pics hq-worlds">${gallery(6,10)}</div></div>
    <div class="hq-block hq-press"><div><p class="kicker">Hidden Tomorrow Studio &nbsp; / &nbsp; PL + EN</p><h2>${t('Dla mediów',window.L26("For the press","Für die Presse","Voor de pers"))}</h2>
      <p class="hq-copy">${t('Archiwalne logo studia, dwie grafiki oraz informacje o studiu i grze Rainpunk 2091 po polsku i angielsku.',window.L26("The original studio logo, two images, and notes on the studio and Rainpunk 2091 in Polish and English.","Das ursprüngliche Studiologo, zwei Bilder und Informationen zum Studio und zu Rainpunk 2091 auf Polnisch und Englisch.","Het oorspronkelijke studiologo, twee beelden en informatie over de studio en Rainpunk 2091 in het Pools en Engels."))}</p>
      <div class="hq-links"><a href="CTS-Press-Kit.zip" download>${t('Press kit · archiwum',window.L26("Press kit · archive","Pressemappe · Archiv","Persmap · archief"))} · ZIP ↓</a><a href="mailto:${contact}">${T26('Napisz do studia','Email the studio','Studio kontaktieren','Mail de studio')}</a></div></div>
      <img src="ht-share.jpg" loading="lazy" alt="Hidden Tomorrow Studio"></div>
    <div class="hq-end"><a href="#projects">${t('Wszystkie projekty',window.L26("All projects","Alle Projekte","Alle projecten"))} →</a><a href="#timeline">${title('timeline',en)} →</a></div>
    <dialog class="hq-view" aria-labelledby="hq-caption">
      <div><span id="hq-caption" aria-live="polite"></span><button type="button" data-close autofocus aria-label="${t('Zamknij',window.L26("Close","Schließen","Sluiten"))}">×</button></div>
      <img alt=""><div><button type="button" data-move="-1" aria-label="${t('Poprzedni kadr',window.L26("Previous image","Vorheriges Bild","Vorige afbeelding"))}">←</button><a download>${t('Pobierz oryginał',window.L26("Download original","Original herunterladen","Origineel downloaden"))} ↓</a><button type="button" data-move="1" aria-label="${t('Następny kadr',window.L26("Next image","Nächstes Bild","Volgende afbeelding"))}">→</button></div>
    </dialog>`;
  }
  function html(route,en) {
    const t=i18n(en),story=route==='timeline',other=story?'media':'timeline';
    return `<section class="hq" id="${route}"><div class="hq-title"><div><p class="kicker"><a href="#home">HT</a> &nbsp; / &nbsp; ${story?window.L26("Timeline","Zeitleiste","Tijdlijn"):t('Archiwum',window.L26("Archive","Archiv","Archief"))}</p>
      <h1>${title(route,en)}<span>.</span></h1></div><a href="#${other}">${title(other,en)} →</a></div>
      ${story?timeline(en):media(en)}</section>`;
  }
  function start(route,en) {
    const root=document.getElementById(route);
    root.querySelectorAll('[data-hq-listen]').forEach(b=>b.onclick=()=>window.CTSSound?.open());
    if(route==='timeline'){
      const chaptersEls=[...root.querySelectorAll('.hq-chapter')],pics=root.querySelectorAll('figure img'),rows=chapters(en);
      let index=0,frame=0;
      const draw=()=>{
        frame=0;
        const line=root.querySelector('.hq-window').getBoundingClientRect();
        const pos=innerWidth<=720&&innerHeight>=500?Math.max(innerHeight*.58,line.bottom+innerHeight*.19):innerHeight*.52;
        const next=chaptersEls.reduce((v,c,i)=>c.getBoundingClientRect().top<=pos?i:v,0);
        if(next===index)return;
        [pics[index],chaptersEls[index]].forEach(e=>e.classList.remove('on'));
        index=next;C26.chapter(index);
        [pics[index],chaptersEls[index]].forEach(e=>e.classList.add('on'));
        root.querySelector('figcaption b').textContent=n(index);
        root.querySelector('figcaption span:last-child').textContent=rows[index][2];
      };
      const tick=()=>{if(!frame)frame=requestAnimationFrame(draw)};
      addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick();
      return ()=>{removeEventListener('scroll',tick);removeEventListener('resize',tick);cancelAnimationFrame(frame)};
    }
    const dialog=root.querySelector('.hq-view'),pics=art(en);
    let at=0;
    const show=i=>{
      at=(i+pics.length)%pics.length;
      const [src,label]=pics[at];
      dialog.querySelector('img').src=dialog.querySelector('a').href=src;
      dialog.querySelector('img').alt=label;
      dialog.querySelector('#hq-caption').textContent=n(at)+' / '+pics.length+'   ·   '+label;
    };
    root.querySelectorAll('[data-pic]').forEach(b=>b.onclick=()=>{show(+b.dataset.pic);dialog.showModal()});
    dialog.querySelector('[data-close]').onclick=()=>dialog.close();
    dialog.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>show(at+Number(b.dataset.move)));
    dialog.onkeydown=e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();show(at+(e.key==='ArrowRight'?1:-1))}};
    let touch;
    dialog.ontouchstart=e=>{touch=e.touches.length===1?e.touches[0]:null};
    dialog.ontouchend=e=>{if(!touch)return;const x=touch.clientX-e.changedTouches[0].clientX;if(Math.abs(x)>55&&Math.abs(x)>Math.abs(touch.clientY-e.changedTouches[0].clientY)*1.5)show(at+Math.sign(x));touch=null};
    dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
    return ()=>{if(dialog.open)dialog.close()};
  }
  window.CTSHub={title,html,start,footer};
})();
