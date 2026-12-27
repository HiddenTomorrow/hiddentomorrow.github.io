/* CTS Showcase. Built from the live catalogue on each visit. The site owns
   the audio mixer and the visitor's preferences, including muted playback. */
(() => {
  'use strict';
  const page = document.documentElement;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const t = window.T26;
  const read = pair => pair[page.lang === 'pl' ? 0 : 1];
  const two = n => String(n).padStart(2,'0');
  let session;

  function programme() {
    const {worlds,projects,studio,author,brand,motto,extra} = window.CTS;
    const game = projects.find(p=>p.id === 'rainpunk' && p.visible !== false);
    const list = [{
      type:'opening', track:'eclipse', src:worlds.genesis.lights.night, color:'#d7caff',
      logo:'CTS-Diamond-Eclipse.svg', title:brand, line:read(motto), duration:7500
    }];
    const lines = {
      genesis:t('O świcie na moście pojawia się postać.','At dawn, a figure appears on the bridge.','Im Morgengrauen erscheint eine Gestalt auf der Brücke.','Bij zonsopkomst verschijnt er iemand op de brug.'),
      ocean:t('Na dnie oceanu ktoś zostawił otwarte drzwi.','Someone left a door open on the ocean floor.','Am Meeresgrund hat jemand eine Tür offen gelassen.','Op de bodem van de oceaan heeft iemand een deur open laten staan.'),
      singularity:t('Jak blisko podejdziesz do granicy, zza której nie wraca światło?','How close will you get to the point where even light can’t turn back?','Wie nah wagst du dich an die Grenze, hinter der selbst Licht nicht mehr zurückkehrt?','Hoe dicht durf je bij de grens te komen waar zelfs licht niet meer terug kan?'),
      eclipse:t('Na drugim brzegu ktoś wciąż czeka.','On the far shore, someone is still waiting.','Am anderen Ufer wartet noch jemand.','Aan de overkant wacht nog steeds iemand.')
    };
    for (const [key,line] of Object.entries(lines)) {
      const w = worlds[key];
      list.push({type:'world',track:key,src:w.image,focus:w.center[0] * 100,
        color:key==='genesis'?'#ffcf84':w.color,genre:t('Światy studia','Studio worlds','Studiowelten','Studiowerelden'),
        title:w.name,line,duration:8500});
    }
    if (game) list.push({type:'game',track:'rain',src:game.banner,focus:76,color:'#ff638e',
      genre:read(game.status),logo:'rainpunk.svg',title:game.name,line:read(extra['Hasło gry']),duration:9500});
    const scores = {joi:'eclipse',afterlife:'eclipse',nexus:'ocean',parallel:'ocean',somnia:'eclipse',fragments:'singularity',human:'singularity',memento:'genesis'};
    for (const p of projects) {
      if (p.id==='rainpunk' || p.visible===false) continue;
      list.push({type:'concept',project:p.id,track:scores[p.id]||'eclipse',src:p.image,color:p.color,
        genre:read(p.genre),title:p.name,line:read(p.hook),duration:9000});
    }
    list.push({type:'studio',track:'genesis',src:studio.desktop,mobile:studio.mobile,focus:68,
      color:'#ffd19d',genre:read(studio.role),title:author,line:read(studio.bio),duration:9000});
    list.push({type:'closing',track:'eclipse',src:studio.finale,focus:81,color:'#fdb6c5',genre:brand,
      title:t('Każdy wszechświat zaczyna się od pomysłu.','Every universe begins with an idea.','Jedes Universum beginnt mit einer Idee.','Elk universum begint met een idee.'),
      line:author,duration:8500});
    return list;
  }

  const paths = {
    back:'M15 5l-7 7 7 7', next:'M9 5l7 7-7 7',
    pause:'M9 5v14M15 5v14',play:'M7 4.5l12 7.5L7 19.5Z',
    close:'M5 5l14 14M19 5L5 19',
    sound:'M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6M19 6q6 6 0 12',
    mute:'M3 9h4l5-4v14l-5-4H3ZM16 10l5 5M21 10l-5 5'
  };
  function setButton(button,key,label) {
    button.setAttribute('aria-label',label);
    button.title=label;
    button.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[key]+'"/></svg>';
  }

  function buildFrame(scene) {
    const frame=document.createElement('div');
    frame.className='sc26-frame sc26-'+scene.type;
    const art=document.createElement('picture');
    if (scene.mobile) {
      const source=document.createElement('source');
      source.media='(max-aspect-ratio: 1/1)';
      source.srcset=scene.mobile;
      art.append(source);
    }
    const image=new Image();
    image.alt='';
    image.draggable=false;
    image.src=scene.src;
    art.append(image);
    if (scene.type==='concept') {
      frame.dataset.project=scene.project;
      const glow=image.cloneNode();
      glow.className='sc26-glow';
      frame.append(glow);
    }
    if (scene.focus) frame.style.setProperty('--focus',scene.focus+'%');
    const copy=document.createElement('div');
    copy.className='sc26-copy';
    if (scene.genre) {
      const genre=document.createElement('p');
      genre.className='sc26-genre';
      genre.textContent=scene.genre;
      copy.append(genre);
    }
    const title=document.createElement('h2');
    if (scene.logo) {
      const logo=new Image();
      logo.alt=scene.type==='opening'?'':scene.title;
      logo.src=scene.logo;
      logo.draggable=false;
      title.append(logo);
      if (scene.type==='opening') title.append(scene.title);
    } else {
      title.textContent=scene.title;
      if (scene.title.length>8) title.className='sc26-long';
    }
    const line=document.createElement('p');
    line.className='sc26-line';
    line.textContent=scene.line;
    copy.append(title,line);
    frame.append(art,copy);
    return frame;
  }

  function open(inherit=false) {
    if (session?.dialog.open) return;
    if (session) session.close();
    const deck=window.Deck26, scenes=programme();
    const dialog=document.createElement('dialog');
    const listeners=new AbortController();
    const on=(el,name,fn)=>el.addEventListener(name,fn,{signal:listeners.signal});
    const get=sel=>dialog.querySelector(sel);
    const key=k=>get('[data-sc26="'+k+'"]');
    const reduced=()=>motion.matches||document.body.dataset.motion==='off';
    let index=0, paused=reduced(), timer, deadline=0, remaining=0, owned=false, touch;
    const current=()=>document.fullscreenElement||document.webkitFullscreenElement;
    const enter=page.requestFullscreen||page.webkitRequestFullscreen;
    const leave=document.exitFullscreen||document.webkitExitFullscreen;

    dialog.id='cts-showcase';
    dialog.setAttribute('aria-label',t('Pokaz studia CTS','CTS Showcase','CTS-Präsentation','CTS-presentatie'));
    dialog.innerHTML=`
      <div class="sc26-stage" aria-live="off" aria-atomic="true"></div>
      <div class="sc26-top">
        <span lang="en" class="sc26-id">CTS <i></i> Showcase</span>
        <button type="button" data-sc26="audio"></button>
        <button type="button" data-sc26="close" aria-keyshortcuts="Escape"></button>
      </div>
      <div class="sc26-foot">
        <div class="sc26-controls">
          <span class="sc26-count"><b></b> / ${two(scenes.length)}</span>
          <div class="sc26-playback">
            <button type="button" data-sc26="back" aria-keyshortcuts="ArrowLeft"></button>
            <button type="button" data-sc26="play" aria-keyshortcuts="Space" autofocus></button>
            <button type="button" data-sc26="next" aria-keyshortcuts="ArrowRight"></button>
          </div>
        </div>
        <div class="sc26-progress" aria-hidden="true"></div>
      </div>`;
    const stage=get('.sc26-stage');
    const progress=get('.sc26-progress');
    const count=get('.sc26-count b');
    setButton(key('close'),'close',t('Zakończ pokaz','Exit showcase','Präsentation beenden','Presentatie sluiten'));
    setButton(key('back'),'back',t('Poprzednia scena','Previous scene','Vorherige Szene','Vorige scène'));
    setButton(key('next'),'next',t('Następna scena','Next scene','Nächste Szene','Volgende scène'));
    function audioUI() {
      const sound=!!deck?.active;
      setButton(key('audio'),sound?'sound':'mute',sound?
        t('Wycisz dźwięk','Mute','Ton ausschalten','Geluid uitzetten'):
        t('Włącz dźwięk','Enable sound','Ton einschalten','Geluid aanzetten'));
    }
    function sync() {
      clearTimeout(timer);
      if (deadline) remaining=Math.max(0,deadline-performance.now());
      deadline=0;
      const hold=paused||document.hidden;
      dialog.classList.toggle('sc26-hold',hold);
      dialog.classList.toggle('sc26-still',reduced());
      stage.setAttribute('aria-live',paused?'polite':'off');
      setButton(key('play'),paused?'play':'pause',paused?
        t('Odtwórz pokaz','Play showcase','Präsentation abspielen','Presentatie afspelen'):
        t('Wstrzymaj pokaz','Pause showcase','Präsentation pausieren','Presentatie pauzeren'));
      if (hold) return;
      deadline=performance.now()+remaining;
      timer=setTimeout(()=>show(index+1),remaining);
    }
    function show(i) {
      index=(i+scenes.length)%scenes.length;
      const scene=scenes[index];
      deadline=0;
      remaining=scene.duration;
      dialog.style.setProperty('--sc26-color',scene.color);
      dialog.style.setProperty('--sc26-time',remaining+'ms');
      const old=stage.lastElementChild;
      if (old) {
        while (stage.firstElementChild!==old) stage.firstElementChild.remove();
        old.setAttribute('aria-hidden','true');
        old.classList.add('sc26-past');
      }
      stage.append(buildFrame(scene));
      count.textContent=two(index+1);
      const bars=scenes.map((_,n)=>{
        const bar=document.createElement('span');
        if (n<index) bar.className='sc26-done';
        if (n===index) bar.append(document.createElement('i'));
        return bar;
      });
      progress.replaceChildren(...bars);
      sync();
      if (deck) deck.track(scene.track);
      if(scene.type==='world')window.C26?.world(scene.track);
      audioUI();
      // Only warm up the next scene. Mobile connections can opt out.
      if (!navigator.connection?.saveData) {
        const next=scenes[(index+1)%scenes.length];
        const preload=new Image();
        preload.fetchPriority='low';
        preload.src=next.mobile&&matchMedia('(max-aspect-ratio: 1/1)').matches?next.mobile:next.src;
      }
    }
    function exitFullscreen() {
      if (owned && current()===page && leave) {
        owned=false;
        try { Promise.resolve(leave.call(document)).catch(()=>{}); } catch {}
      }
    }
    function close() {
      if (session?.dialog!==dialog) return;
      session=null;
      listeners.abort();
      clearTimeout(timer);
      if (dialog.open) dialog.close();
      dialog.remove();
      exitFullscreen();
      deck?.track(null);
    }
    function fullscreenChanged() {
      if (current()===page) owned=true;
      else if (owned&&!current()) close();
    }
    function play() { paused=!paused; sync(); }
    on(key('back'),'click',()=>show(index-1));
    on(key('next'),'click',()=>show(index+1));
    on(key('play'),'click',play);
    on(key('close'),'click',close);
    if (!deck) key('audio').hidden=true;
    else on(key('audio'),'click',()=>{deck.toggle(!deck.active);audioUI()});
    on(window,'cts-audio',audioUI);
    on(window,'hashchange',close);
    on(window,'pagehide',close);
    on(dialog,'close',close);
    on(dialog,'cancel',e=>{e.preventDefault();close()});
    on(dialog,'keydown',e=>{
      if (e.altKey||e.ctrlKey||e.metaKey) return;
      const actions={Escape:close,' ':play,ArrowLeft:()=>show(index-1),ArrowRight:()=>show(index+1),Home:()=>show(0),End:()=>show(scenes.length-1)};
      if (!Object.hasOwn(actions,e.key)) return;
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) actions[e.key]();
    });
    on(stage,'touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null});
    on(stage,'touchcancel',()=>{touch=null});
    on(stage,'touchend',e=>{
      if (!touch) return;
      const dx=touch.clientX-e.changedTouches[0].clientX;
      const dy=touch.clientY-e.changedTouches[0].clientY;
      touch=null;
      if (Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.4) show(index+(dx>0?1:-1));
    });
    on(document,'visibilitychange',sync);
    on(motion,'change',()=>{if (reduced()) paused=true;sync()});

    window.CTSPlayer?.close();
    window.Transmissions?.hide();
    document.body.append(dialog);
    session={dialog,close};
    dialog.showModal();
    show(0);
    // Native fullscreen is optional. Only release a fullscreen session we started.
    if(inherit&&current()===page){
      owned=true;
      on(document,'fullscreenchange',fullscreenChanged);
      on(document,'webkitfullscreenchange',fullscreenChanged);
    }else if (!current()&&enter&&leave) {
      on(document,'fullscreenchange',fullscreenChanged);
      on(document,'webkitfullscreenchange',fullscreenChanged);
      try {
        Promise.resolve(enter.call(page)).then(()=>{
          if (current()===page) owned=true;
          if (!session) exitFullscreen();
        }).catch(()=>{});
      } catch {}
    }
  }
  window.Showcase26={open,close:()=>session?.close(),get active(){return !!session?.dialog.open}};
})();
