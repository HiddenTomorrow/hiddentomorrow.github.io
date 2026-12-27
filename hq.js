/* Creative Technology Studio · Timeline and Media · PL / EN */
(() => {
  'use strict';
  const i18n=en=>(pl,eng)=>en?eng:pl;
  const n=i=>String(i+1).padStart(2,'0');
  const contact='ctshq.studio@gmail.com';
  const trailer='https://youtu.be/8iDCMB5Kpt8';
  const clip='https://youtube.com/shorts/tEzD2vf4Icg';
  const out=(url,label)=>`<a href="${url}" rel="noopener noreferrer" target="_blank">${label} <span aria-hidden="true">↗</span></a>`;
  const title=(route,en)=>route==='media'?i18n(en)('Centrum mediów','Media center'):i18n(en)('Historia studia','Studio timeline');
  function footer(en) {
    const t=i18n(en);
    return `<nav class="hq-foot" aria-label="${t('Więcej o studiu','More about the studio')}">
      <a href="#timeline">${t('Historia studia','Studio timeline')}</a><a href="#media">${title('media',en)}</a>
      <a href="CTS-Press-Kit.zip" download>Press kit ↓</a>${out('https://ctshq.itch.io/','itch.io')}
      ${out('https://www.youtube.com/@ctshq.studio','YouTube')}${out('https://www.instagram.com/ctshq.studio/','Instagram')}${out('https://www.facebook.com/ctshq.studio/','Facebook')}
      <a href="mailto:${contact}">${contact}</a></nav>`;
  }
  function chapters(en) {
    const t=i18n(en);
    return [
      [t('Grudzień 2026','December 2026'),'apartment.webp',t('Biurko Agenta K','Agent K’s desk'),
       t('Jeden plik HTML.','One HTML file.'),
       t('Najpierw zrobiłem komiks z pomocą AI. Potem pomyślałem, że spróbuję zamienić go w aplikację. Pierwsza wersja mieściła się w jednym pliku HTML.','I made a comic with AI, then decided to see if I could turn it into an app. The first version fit into a single HTML file.'),
       '#studio',t('Zajrzyj do pracowni','Visit the studio')],
      ['25.12.2026','city.webp',t('Warszawa nocą','Warsaw at night'),
       t('Widok z Apartamentu 42.','The view from Apartment 42.'),
       t('W Rainpunku 2091 miałem już pięć dzielnic Warszawy. A sam najchętniej wracałem na balkon Nery. Wystarczyło na chwilę odłożyć telefon i posłuchać miasta.','Rainpunk 2091 already had five Warsaw districts. I kept coming back to Nera’s balcony. I could put the phone down for a while and listen to the city.'),
       '#rainpunk',t('Wejdź do Warszawy','Step into Warsaw')],
      ['26.12.2026','genesis.webp','Genesis',
       t('Studio z własnym adresem.','A home for the studio.'),
       t('Kod trafił na GitHuba, a Creative Technology Studio dostało własną stronę. Na pierwszym planie był biały most. Długo zastanawiałem się, co słychać na drugim końcu.','The code went up on GitHub and Creative Technology Studio got its own website. A white bridge filled the screen. I kept wondering what it sounded like on the other side.'),
       '#journal',t('Otwórz dziennik','Read the journal')],
      ['26.12.2026','ocean.webp','Deep Ocean',
       t('Cztery światy. Cztery utwory.','Four worlds. Four scores.'),
       t('Genesis, Singularity, Deep Ocean i Eclipse mają własną muzykę. Spróbuj przełączyć świat i zamknąć oczy. Po czym poznasz, gdzie jesteś?','Genesis, Singularity, Deep Ocean and Eclipse each have their own music. Switch worlds and close your eyes. What tells you where you are?'),
       'listen',t('Posłuchaj','Listen')],
      ['27.12.2026','rain.webp','Rainpunk 2091',
       t('Warszawa, 02:17.','Warsaw, 02:17.'),
       t('Po drugiej stronie Wisły gasną światła. Zaginiona kobieta odzywa się przez telefon. Trzydzieści sekund, żeby pokazać noc, od której zaczyna się historia Nery.','The lights go out across the Vistula. A missing woman calls. Thirty seconds to show you the night Nera’s story begins.'),
       '#media',t('Zobacz zwiastun','Watch the trailer')],
      ['27.12.2026','parallel.webp','Parallel',
       t('Dziewięć projektów.','Nine projects.'),
       t('Obok Rainpunka zapisałem osiem pomysłów. Każdy zaczyna się od pytania. W Parallel chodzi o życie, które mogło potoczyć się inaczej. A gdybym wtedy zamknął ten pierwszy plik i już do niego nie wrócił?','I put eight ideas alongside Rainpunk. Each begins with a question. Parallel is about the life you might have led. What if I’d closed that first file and never gone back to it?'),
       '#projects',t('Przejrzyj projekty','Browse the projects')],
      [t('2027 · plan','2027 · planned'),'eclipse.webp','Eclipse',
       t('Pierwsza gra w Google Play.','A first game on Google Play.'),
       t('Chcę zobaczyć Rainpunk 2091 w sklepie. Pod tytułem gry, tam, gdzie zwykle czytam nazwy innych twórców, będzie widniało Creative Technology Studio.','I want to see Rainpunk 2091 in the store. Below the title, where I usually see other developers’ names, I’ll see Creative Technology Studio.'),
       '#rainpunk',t('Zobacz, co już powstało','See the game so far')]
    ];
  }
  const listen=label=>`<button type="button" data-hq-listen aria-haspopup="dialog">${label} <span aria-hidden="true">↗</span></button>`;
  function timeline(en) {
    const t=i18n(en),rows=chapters(en);
    return `<div class="hq-story">
      <figure class="hq-window" aria-hidden="true">${rows.map((r,i)=>`<img alt="" class="${i===0?'on':''}" src="${r[1]}" decoding="async" style="object-position:${[50,50,67,70,50,50,70][i]}% 50%">`).join('')}
        <figcaption><span>CTS &nbsp; / &nbsp; <b>01</b> — ${n(rows.length-1)}</span><span>${rows[0][2]}</span></figcaption>
      </figure>
      <div class="hq-spine">${rows.map(([date,pic,alt,h,copy,to,link],i)=>`<article class="hq-chapter${i===0?' on':''}"><div>
        <p class="kicker">${date}</p><h2>${h}</h2><p class="hq-copy">${copy}</p>
        <div class="hq-links">${to==='listen'?listen(link):`<a href="${to}">${link} <span aria-hidden="true">→</span></a>`}</div>
        </div></article>`).join('')}</div>
    </div><div class="hq-end"><span>Agent K &nbsp; / &nbsp; Creative Technology Studio</span><a href="#media">${title('media',en)} →</a></div>`;
  }
  function art(en) {
    const t=i18n(en);
    return [
      ...[t('Menu główne','Main menu'),t('Salon Nery','Nera’s lounge'),t('Rozmowa z Jagodą','Talking to Jagoda'),t('Pierwszy pogłos','First Echo'),t('Prawy brzeg Wisły','East bank of the Vistula'),t('Stolik numer siedem','Table seven')].map((s,i)=>['shot'+(i+1)+'.webp',s]),
      ...Object.values(CTS.worlds).map(w=>[w.image,w.name])
    ];
  }
  function media(en) {
    const t=i18n(en),all=art(en);
    const gallery=(a,b)=>all.slice(a,b).map(([src,name],i)=>`<button type="button" data-pic="${i+a}" aria-haspopup="dialog">
      <img alt="" loading="lazy" src="${src}"><span>${name} <i aria-hidden="true">＋</i></span></button>`).join('');
    return `<div class="hq-feature">
      <a class="hq-film" href="${trailer}" target="_blank" rel="noopener noreferrer" aria-label="${t('Zobacz zwiastun w serwisie YouTube','Watch on YouTube')}"><img src="share-rainpunk.jpg" alt="Rainpunk 2091"><span aria-hidden="true">▶</span></a>
      <div><p class="kicker">Rainpunk 2091 &nbsp; / &nbsp; 00:30</p><h2>${t('Nie odwracaj się.','Don’t turn around.')}</h2>
      <p class="hq-copy">${t('Warszawa, 02:17. Ktoś odpowiada na wiadomości z kont zaginionych kobiet. Głos jednej z nich znasz aż za dobrze.','Warsaw, 02:17. Someone is replying to messages from the accounts of missing women. You know one of those voices all too well.')}</p>
      <div class="hq-links">${out(trailer,t('Zwiastun','Trailer')+' · 16:9')}${out(clip,'Shorts · 9:16')}</div>
      <div class="hq-links">${out('https://www.instagram.com/reel/Dhb5iZ1MWX5/','Instagram')}${out('https://facebook.com/reel/1676633540005625/','Facebook')}</div></div>
    </div>
    <div class="hq-block"><div class="hq-row"><h2>${t('Kadry z gry','Game screenshots')}</h2><a href="#rainpunk">Rainpunk 2091 →</a></div>
      <div class="hq-pics">${gallery(0,6)}</div></div>
    <div class="hq-block"><div class="hq-row"><h2>${t('Światy studia','Studio worlds')}</h2>${listen(t('Odsłuch','Listening room'))}</div>
      <div class="hq-pics hq-worlds">${gallery(6,10)}</div></div>
    <div class="hq-block hq-press"><div><p class="kicker">Creative Technology Studio &nbsp; / &nbsp; PL + EN</p><h2>${t('Dla mediów','For the press')}</h2>
      <p class="hq-copy">${t('Logo CTS, dwie grafiki oraz informacje o studiu i grze Rainpunk 2091 po polsku i angielsku.','The CTS logo, two images, and notes on the studio and Rainpunk 2091 in Polish and English.')}</p>
      <div class="hq-links"><a href="CTS-Press-Kit.zip" download>Press kit · ZIP ↓</a><a href="mailto:${contact}">${contact}</a></div></div>
      <img src="share-studio.jpg" loading="lazy" alt="Creative Technology Studio"></div>
    <div class="hq-end"><a href="#projects">${t('Wszystkie projekty','All projects')} →</a><a href="#timeline">${title('timeline',en)} →</a></div>
    <dialog class="hq-view" aria-labelledby="hq-caption">
      <div><span id="hq-caption" aria-live="polite"></span><button type="button" data-close autofocus aria-label="${t('Zamknij','Close')}">×</button></div>
      <img alt=""><div><button type="button" data-move="-1" aria-label="${t('Poprzedni kadr','Previous image')}">←</button><a download>${t('Pobierz oryginał','Download original')} ↓</a><button type="button" data-move="1" aria-label="${t('Następny kadr','Next image')}">→</button></div>
    </dialog>`;
  }
  function html(route,en) {
    const t=i18n(en),story=route==='timeline',other=story?'media':'timeline';
    return `<section class="hq" id="${route}"><div class="hq-title"><div><p class="kicker"><a href="#home">CTS</a> &nbsp; / &nbsp; ${story?'Timeline':t('Archiwum','Archive')}</p>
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
        index=next;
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
