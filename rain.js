/* CTS UI locales 2.6 */
/* Rainpunk 2091 project page. All copy shared with the home page lives in config.js. */
(() => {
  'use strict';
  const districts = ['Śródmieście','Powiśle','Żelazna','Praga-Północ','Nowa Praga'];
  const faces = ['Nera','Jagoda','Iga'];
  const points = [[32,68],[52,43],[15,26],[80,40],[66,10]];
  const e = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const list = en => a => e(a?.[en?1:0]);
  const tr = en => (pl,eng) => en ? eng : pl;
  const src = file => e(window.CTSfiles?.[file] || file);
  const image = (path,alt='',eager=false) => `<img src="${src(path)}" alt="${e(alt)}" ${eager?'':'loading="lazy"'} draggable="false">`;
  const num = n=>String(n+1).padStart(2,'0');
  const svg = (path, cls='')=>`<svg class="${cls}" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${path}"/></svg>`;
  const arrow = (angle=0)=>svg('M3 12h17M13 5l7 7-7 7','rp-a'+angle);
  const icon = svg('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z');
  const info=(key,en)=>list(en)(window.CTS.extra[key]);
  function media(en) {
    const t=tr(en);
    const screens=['After Dark · '+t('Menu główne',window.L26("Main menu","Hauptmenü","Hoofdmenu")),t('Azyl · Salon na 42. piętrze',window.L26("Haven · 42nd-floor lounge","Zuflucht · Wohnzimmer im 42. Stock","Toevlucht · Woonkamer op de 42e verdieping")),t('Jagoda · Rozmowa offline',window.L26("Jagoda · Offline conversation","Jagoda · Offline-Gespräch","Jagoda · Offlinegesprek")),t('Sezon 1 · Pierwszy pogłos',window.L26("Season 1 · First Echo","Staffel 1 · Erstes Echo","Seizoen 1 · Eerste echo")),t('Mapa · Prawy brzeg Wisły',window.L26("Map · East bank of the Vistula","Karte · Östliches Weichselufer","Kaart · Oostoever van de Wisła")),t('Pulse · Stolik numer siedem',window.L26("Pulse · Table seven","Pulse · Tisch sieben","Pulse · Tafel zeven"))];
    return [screens.map((s,i)=>['shot'+(i+1)+'.webp',s]),[['city.webp',t('Warszawa nocą',window.L26("Warsaw at night","Warschau bei Nacht","Warschau bij nacht"))],['nera.webp','Nera'],['d4.webp','Praga-Północ']]];
  }
  function district(i,en){
    return `<div class="rp-landscape">${image('d'+(i+1)+'.webp',districts[i])}</div>
            <div class="rp-place"><span class="rp-kicker">${num(i)} / 05</span>
            <h3>${districts[i]}</h3><p>${info(districts[i],en)}</p></div>`;
  }
  function map(en){
    const t=tr(en);
    return `<div class="rp-map" role="group" aria-label="${t('Wybierz dzielnicę',window.L26("Choose a district","Stadtteil wählen","Kies een wijk"))}">
      <svg viewBox="0 0 600 456" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <pattern id="rp-grid" width="70" height="60" patternTransform="rotate(-16)" patternUnits="userSpaceOnUse">
            <path stroke="#33444b" fill="none" stroke-width="1.3" d="M0 0H70V60H0Z M0 30H70M24 0V30M46 30V60"/>
            <path stroke="#212d35" fill="none" stroke-width="3" d="M5 6H18V24H6V14M31 19V6H63V24H39M4 36H24V54H4ZM30 38H40V48H31M52 37H64V54H52Z"/>
          </pattern>
          <clipPath id="rp-east"><path d="M242 0C297 110 359 107 392 212S394 354 493 456H600V0Z"/></clipPath>
        </defs>
        <rect width="100%" height="100%" fill="url(#rp-grid)"/>
        <g clip-path="url(#rp-east)"><rect width="100%" height="100%" fill="#111a24"/>
          <rect x="200" y="-200" width="600" height="900" transform="rotate(51 400 180)" fill="url(#rp-grid)"/></g>
        <g stroke="#101822" fill="none">
          <path id="rp-streets" stroke-width="9" d="M-10 50L120 31L225 310L490 536M-10 255L191 203L277 164L336 119L430 46L470 -5 M-12 380L196 314L381 260L524 201L620 108 M42 467L90 299L153 218L226 -20M310 460L228 94L201 -20 M541 -12L502 108L424 205L494 315L610 350M230 460L77 74L49 -13M600 41L390 199L-13 342"/>
          <use href="#rp-streets" stroke="#516069" stroke-width="1.7"/>
          <path id="rp-river" stroke="#307484" stroke-width="32" d="M235 -20C290 110 359 107 392 212S394 354 509 472"/>
          <use href="#rp-river" stroke="#113f4c" stroke-width="28"/>
          <use href="#rp-river" stroke="#4aa9b3" stroke-width="1" stroke-dasharray="2 7"/>
          <path id="rp-bridges" stroke-width="9" d="M296 150L370 93M350 226L428 191M371 263L441 235M392 330L468 314"/>
          <use href="#rp-bridges" stroke="#8898a0" stroke-width="3"/>
        </g>
        <text transform="translate(459 409) rotate(60)" text-anchor="middle" fill="#b9fdff" letter-spacing="3" font-size="12">${t('WISŁA',window.L26("VISTULA","WEICHSEL","WISŁA"))}</text>
      </svg>
      ${points.map(([x,y],i)=>`<button type="button" data-rp-district="${i}" style="left:${x}%;top:${y}%" aria-pressed="${i===0}" aria-controls="rp-district"><b>${num(i)}</b><span>${districts[i]}</span></button>`).join('')}
    </div>`;
  }
  window.rainHTML = (p,en) => {
    const t=tr(en), text=list(en);
    const headings = [[t('O grze',window.L26("Story","Handlung","Verhaal")),'story'],[t('Mapa',window.L26("Map","Karte","Kaart")),'world'],[t('Postacie',window.L26("Cast","Figuren","Personages")),'cast'],[t('Galeria',window.L26("Gallery","Galerie","Galerij")),'shots'],[t('Dziennik',window.L26("Devlog","Entwicklertagebuch","Ontwikkeldagboek")),'rp-log']];
    const steps = [
      [t('Życie na 42. piętrze',window.L26("Life on the 42nd floor","Leben im 42. Stock","Leven op de 42e verdieping")),t('Urządź Azyl, zaplanuj pracę i wydatki. Kiedy zabraknie ci pomysłu na wieczór, porozmawiaj z Jagodą.',window.L26("Make the Haven your own. Plan your work and spending, or ask Jagoda how to spend a free evening.","Richte die Zuflucht ein und plane deine Arbeit und deine Ausgaben. Wenn du einen Abend frei hast, frag Jagoda nach Ideen.","Richt de Toevlucht in en plan je werk en uitgaven. Vraag Jagoda om ideeën voor een vrije avond."))],
      [t('Miasto po zmroku',window.L26("After dark","Nach Einbruch der Dunkelheit","Na zonsondergang")),t('Przemierzaj pięć dzielnic. W każdej czekają inne miejsca, znajomi i tropy.',window.L26("Move between five districts, each with its own meeting spots, contacts and leads.","Erkunde fünf Stadtteile mit eigenen Treffpunkten, Kontakten und Spuren.","Verken vijf wijken met elk hun eigen ontmoetingsplekken, contacten en aanwijzingen."))],
      [t('Ślady w Pulse',window.L26("Traces on Pulse","Spuren auf Pulse","Sporen op Pulse")),t('Czytaj rozmowy, wracaj do wiadomości i szukaj powiązań w szesnastu odcinkach pierwszego sezonu.',window.L26("Trace connections in old messages and new conversations across the first season’s sixteen episodes.","Lies alte Nachrichten und neue Gespräche. Welche Zusammenhänge entdeckst du in den sechzehn Folgen der ersten Staffel?","Lees oude berichten en nieuwe gesprekken. Welke verbanden ontdek je in de zestien afleveringen van het eerste seizoen?"))]
    ];
    const controls = which => `<div class="rp-controls">${[-1,1].map(n=>`<button type="button" data-rp-${which}="${n}" aria-label="${n===-1?t('Wstecz',window.L26("Previous","Zurück","Vorige")):t('Dalej',window.L26("Next","Weiter","Volgende"))}">${arrow(n===-1?180:0)}</button>`).join('')}</div>`;
    return `<div class="rp">
      <section class="rp-hero">
        ${image(p.image||'nera.webp','',true)}
        <canvas aria-hidden="true"></canvas>
        <div class="rp-copy">
          <p class="rp-kicker"><i></i>${text(p.status)} <span>18+</span></p>
          <h1>${p.name==='Rainpunk 2091'?image('rainpunk.svg',p.name,true):e(p.name)}</h1>
          <p class="rp-lead">${info('Hasło gry',en)}</p>
          <div class="rp-actions">
            <button type="button" data-rp-jump="story">${t('Poznaj grę',window.L26("Explore the game","Spiel entdecken","Ontdek de game"))}${arrow(90)}</button>
            <button type="button" data-rp-jump="shots">${icon}${t('Galeria',window.L26("Gallery","Galerie","Galerij"))}</button>
          </div>
        </div>
      </section>
      <nav class="rp-index" aria-label="${e(p.name)}">
        ${headings.map(([label,id])=>`<button type="button" data-rp-jump="${id}">${label}</button>`).join('')}
      </nav>
      <section id="story" class="rp-wrap" tabindex="-1">
        <div class="rp-story">
          <div><p class="rp-kicker">${t('Sezon 01',window.L26("Season 01","Staffel 01","Seizoen 01"))} / RPG</p><h2>${t('Pierwszy pogłos',window.L26("First Echo","Erstes Echo","Eerste echo"))}</h2></div>
          <p>${text(p.description)}</p>
        </div>
        <div class="rp-steps">${steps.map(([head,copy],i)=>`<div><span class="rp-kicker">${num(i)}</span><h3>${head}</h3><p>${copy}</p></div>`).join('')}</div>
      </section>
      <section id="world" class="rp-wrap" tabindex="-1">
        <div class="rp-row"><div><p class="rp-kicker">${t('Wybierz dzielnicę',window.L26("Choose a district","Stadtteil wählen","Kies een wijk"))}</p><h2>${t('Warszawa',window.L26("Warsaw","Warschau","Warschau"))} 2091</h2></div>${controls('next')}</div>
        <div class="rp-world">${map(en)}<div id="rp-district" aria-live="polite" aria-atomic="true">${district(0,en)}</div></div>
      </section>
      <section id="cast" tabindex="-1" aria-label="${t('Postacie',window.L26("Cast","Figuren","Personages"))}">
        <div class="rp-face" aria-hidden="true">${faces.map((s,i)=>`<img src="${src(''+s.toLowerCase()+'.webp')}" alt="" loading="lazy" class="rp-face${i} ${i===0?'rp-selected':''}">`).join('')}</div>
        <div class="rp-profile"><p class="rp-kicker">${t('Postacie',window.L26("Cast","Figuren","Personages"))} / Dossier</p>
          <div id="rp-bio" aria-live="polite" aria-atomic="true"><h2>Nera</h2><p>${info('Nera',en)}</p></div>
          <div class="rp-people" role="group" aria-label="${t('Wybierz postać',window.L26("Choose a character","Figur wählen","Kies een personage"))}">${faces.map((s,i)=>`<button type="button" aria-controls="rp-bio" data-rp-person="${i}" aria-pressed="${i===0}">${image(''+s.toLowerCase()+'.webp')}<span>${s}</span></button>`).join('')}</div>
        </div>
      </section>
      <section id="shots" class="rp-wrap" tabindex="-1">
        <div class="rp-row"><h2>${t('Galeria',window.L26("Gallery","Galerie","Galerij"))}</h2>
          <div class="rp-filter" role="group" aria-label="${t('Rodzaj grafik',window.L26("Image type","Bildtyp","Soort afbeelding"))}">${[t('Rozgrywka',window.L26("Gameplay","Spielablauf","Gameplay")),t('Grafiki koncepcyjne',window.L26("Concept art","Konzeptbilder","Conceptbeelden"))].map((s,i)=>`<button type="button" data-rp-filter="${i}" aria-pressed="${i===0}">${s}</button>`).join('')}</div>
        </div>
        ${media(en).map((slides,k)=>`<div class="rp-album" ${k?'hidden':''}><p>${[t('Zrzuty z wersji rozwojowej',window.L26("Development screenshots","Bilder aus der Entwicklungsversion","Schermafbeeldingen van de ontwikkelversie")),t('Postacie i miejsca',window.L26("Characters and locations","Figuren und Orte","Personages en locaties"))][k]}</p>
          <div class="rp-grid">${slides.map(([path,label],i)=>`<button type="button" data-rp-pic="${i}" aria-haspopup="dialog">${image(path)}<span>${e(label)}${arrow(-45)}</span></button>`).join('')}</div></div>`).join('')}
        <dialog class="rp-viewer" aria-label="${t('Galeria',window.L26("Gallery","Galerie","Galerij"))}">
          <button type="button" data-rp-close aria-label="${t('Zamknij',window.L26("Close","Schließen","Sluiten"))}" autofocus>${svg('M5 5l14 14M19 5L5 19')}</button>
          <div class="rp-stage"><img alt=""></div>
          <div class="rp-caption"><span aria-live="polite"></span>${controls('step')}</div>
        </dialog>
      </section>
      <section id="rp-log" class="rp-wrap" tabindex="-1">
        <div class="rp-story">
          <div><p class="rp-kicker">${t('Wersja 2.2',window.L26("Build 2.2","Version 2.2","Versie 2.2"))}</p><h2>${t('Dziennik produkcji',window.L26("Devlog","Entwicklertagebuch","Ontwikkeldagboek"))}</h2></div>
          <p>${info('Dziennik',en)}</p>
        </div>
        <details><summary>${t('Materiały do pobrania',window.L26("Media downloads","Material herunterladen","Media downloaden"))}</summary>
          <div>${[['rainpunk.svg','Logo · SVG'],['city.webp',t('Panorama',window.L26("Skyline","Panorama","Panorama"))+' · WebP'],['nera.webp','Nera · WebP']].map(([file,label])=>`<a download="${file.split('/').pop()}" href="${src(file)}">${label}${arrow(90)}</a>`).join('')}</div>
        </details>
        <a href="#projects">${arrow(180)} ${t('Wszystkie projekty',window.L26("All projects","Alle Projekte","Alle projecten"))}</a>
      </section>
    </div>`;
  };

  function swipe(el,cb,signal){
    let start;
    el.addEventListener('touchstart',ev=>{ start=ev.touches.length===1 ? ev.touches[0] : null },{passive:true,signal});
    el.addEventListener('touchend',ev=>{
      if(!start) return;
      const dx=start.clientX-ev.changedTouches[0].clientX;
      if(Math.abs(dx)>55 && Math.abs(dx)>1.8*Math.abs(start.clientY-ev.changedTouches[0].clientY)) cb(dx>0?1:-1);
      start=null;
    },{passive:true,signal});
  }

  window.startRain=(p,en)=>{
    const root=document.querySelector('main .rp');
    const $=s=>root.querySelector(s), all=s=>Array.from(root.querySelectorAll(s));
    const abort=new AbortController(), {signal}=abort;
    const quiet=()=>document.body.dataset.motion==='off'||matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bar=$('.rp-index'), jumps=all('.rp-index button');
    const viewer=$('.rp-viewer'), albums=media(en);
    let place=0, person=0, group=0, pic=0, active=null;
    function select(key,i){ all('[data-rp-'+key+']').forEach((el,k)=>el.setAttribute('aria-pressed',String(i===k))) }
    function goPlace(i){
      place=(i+districts.length)%districts.length;
      $('#rp-district').innerHTML=district(place,en);
      select('district',place);
    }
    function goCast(i){
      person=(i+faces.length)%faces.length;
      select('person',person);
      all('.rp-face img').forEach((el,k)=>el.classList.toggle('rp-selected',k===person));
      $('#rp-bio').innerHTML=`<h2>${faces[person]}</h2><p>${info(faces[person],en)}</p>`;
    }
    function show(i){
      const album=albums[group];
      pic=(i+album.length)%album.length;
      const [path,title]=album[pic];
      const shot=$('.rp-stage img');
      shot.src=window.CTSfiles?.[path]||path;
      shot.alt=title;
      $('.rp-caption span').textContent=num(pic)+' / '+num(album.length-1)+'  ·  '+title;
      if(!viewer.open) viewer.showModal();
    }
    function syncBar(){
      const y=bar.getBoundingClientRect().bottom+Math.min(innerHeight*.3,210);
      let current=null;
      for(const b of jumps){
        const rect=$('#'+b.dataset.rpJump).getBoundingClientRect();
        if(rect.top<y) current=b;
      }
      if(current===active) return;
      active?.removeAttribute('aria-current');
      current?.setAttribute('aria-current','location');
      active=current;
    }
    window.addEventListener('scroll',syncBar,{passive:true,signal});
    window.addEventListener('resize',syncBar,{passive:true,signal});
    syncBar();
    root.addEventListener('click',ev=>{
      const b=ev.target.closest('button');
      if(!b) return;
      const d=b.dataset;
      if(d.rpJump){
        const el=$('#'+d.rpJump);
        el.focus({preventScroll:true});
        el.scrollIntoView({behavior:quiet()?'instant':'smooth',block:'start'});
      }
      if(d.rpDistrict!==undefined) goPlace(+d.rpDistrict);
      if(d.rpNext) goPlace(place+(+d.rpNext));
      if(d.rpPerson!==undefined) goCast(+d.rpPerson);
      if(d.rpFilter!==undefined){
        group=+d.rpFilter;
        select('filter',group);
        all('.rp-album').forEach((el,i)=>el.hidden=i!==group);
      }
      if(d.rpPic!==undefined) show(+d.rpPic);
      if(d.rpStep) show(pic+(+d.rpStep));
      if(d.rpClose!==undefined) viewer.close();
    },{signal});
    viewer.addEventListener('keydown',ev=>{
      if(['ArrowRight','ArrowLeft'].includes(ev.key)){ev.preventDefault(); show(pic+(ev.key==='ArrowRight'?1:-1))}
    },{signal});
    viewer.addEventListener('click',ev=>{ if(ev.target===viewer||ev.target===$('.rp-stage')) viewer.close() },{signal});
    swipe(viewer,n=>show(pic+n),signal);
    swipe($('.rp-world'),n=>goPlace(place+n),signal);
    swipe($('#cast'),n=>goCast(person+n),signal);

    // Independent streaks with depth-dependent speed. Stop rendering off screen.
    const hero=$('.rp-hero'), canvas=$('.rp-hero canvas'), ctx=canvas.getContext('2d');
    let raf=0, visible=false, last=0;
    const drops=Array.from({length:156},()=>[Math.random(),Math.random(),Math.random()]);
    function draw(ms){
      raf=requestAnimationFrame(draw);
      if(ms-last<32)return;
      last=ms;
      const {width:w,height:h}=canvas;
      ctx.clearRect(0,0,w,h);
      for(const [x,y,z] of drops){
        const dy=h*((y+ms*(.00036+.00063*z))%1);
        const dx=(x*w+.08*(h-dy))%w;
        const length=6+z*z*24;
        ctx.strokeStyle='rgba(180,226,250,'+(.065+.13*z)+')';
        ctx.beginPath();
        ctx.moveTo(dx,dy);
        ctx.lineTo(dx-.08*length,dy+length);
        ctx.stroke();
      }
    }
    function update(){
      cancelAnimationFrame(raf);
      const run=ctx&&visible&&!document.hidden&&!quiet()&&!navigator.connection?.saveData;
      canvas.hidden=!run;
      if(run){
        canvas.width=Math.min(1800,hero.clientWidth);
        canvas.height=hero.clientHeight;
        raf=requestAnimationFrame(draw);
      }
    }
    const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;update()});
    observer.observe(hero);
    const prefs=new MutationObserver(update);
    prefs.observe(document.body,{attributes:true,attributeFilter:['data-motion']});
    document.addEventListener('visibilitychange',update,{signal});
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',update,{signal});
    window.addEventListener('resize',update,{passive:true,signal});
    return ()=>{abort.abort(); observer.disconnect(); prefs.disconnect(); cancelAnimationFrame(raf); if(viewer.open)viewer.close()};
  };
})();
