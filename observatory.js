/* CTS UI locales 2.6 */
'use strict';
/* CTS Observatory. The scene and audio remain owned by the main site. */
window.observatory = ({en, theme, worlds, pure, change, exit}) => {
  const page = document.documentElement, body = document.body, home = document.getElementById('home');
  const controller = new AbortController();
  const on = (el, name, fn) => el.addEventListener(name, fn, {signal: controller.signal});
  let disposed=false;
  // Browsers without the Fullscreen API retain the edge-to-edge CSS layout.
  const current = () => document.fullscreenElement || document.webkitFullscreenElement;
  const leave = document.exitFullscreen || document.webkitExitFullscreen;
  const enter = page.requestFullscreen || page.webkitRequestFullscreen;
  let owned = false;
  const release = () => {
    if (owned && current() === page && leave) {
      owned = false;
      try { Promise.resolve(leave.call(document)).catch(()=>{}); } catch {}
    }
  };
  function fullscreenEvent() {
    if (current() === page) owned = true;
    else if (!current() && owned && !disposed) { owned=false; exit(); }
  }
  if (!current() && enter && leave) {
    on(document,'fullscreenchange',fullscreenEvent);
    on(document,'webkitfullscreenchange',fullscreenEvent);
    try {
      Promise.resolve(enter.call(page)).then(()=>{
        if (current() === page) owned = true;
        if (disposed && !body.classList.contains('cinema')) release();
      }).catch(()=>{});
    } catch {}
  }
  if(pure){
    const dismiss=document.createElement('button');
    dismiss.className='screen-return';
    dismiss.setAttribute('aria-label',en?window.L26("Exit cinema","Kinomodus verlassen","Bioscoopmodus afsluiten"):'Wyjdź z kina');
    home.append(dismiss);
    on(dismiss,'click',exit);
    dismiss.focus({preventScroll:true});
    return ()=>{disposed=true;controller.abort();dismiss.remove();release()};
  }
  const t = (pl, eng) => en ? eng : pl;
  const ids = Object.keys(worlds);
  const oldQuality = body.dataset.quality;
  const pref = (key, value) => {
    try {
      const storageKey = 'cts:observatory:' + key;
      if (value === undefined) return localStorage.getItem(storageKey);
      localStorage.setItem(storageKey, String(value));
    } catch {}
  };
  const labels = {
    left: t('Poprzedni świat',window.L26("Previous world","Vorherige Welt","Vorige wereld")), right: t('Następny świat',window.L26("Next world","Nächste Welt","Volgende wereld")),
    clock: t('Zegar',window.L26("Clock","Uhr","Klok")), timer: t('Automatyczna zmiana świata',window.L26("Rotate worlds every","Welt wechseln alle","Wissel van wereld om de")),
    eco: t('Oszczędzanie energii',window.L26("Power saving","Energiesparmodus","Energiebesparing")), play:t('Pokaz światów',window.L26("World tour","Weltenreise","Wereldreis"))
  };
  const art = {
    left:'M14 5l-7 7 7 7', right:'M10 5l7 7-7 7',
    play:'M8 5L19 12L8 19Z', pause:'M8 5V19M16 5V19',
    clock:'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0Z',
    timer:'M20 5V2m0 3h-4M4 19v3m0-3h4M3 11A9 9 0 0 1 19.8 5M21 13A9 9 0 0 1 4.2 19',
    eco:'M5 18C-2 4 14 7 21 3c-1 18-11 19-16 15Zm-2 3 12-11'
  };
  const icon = key => `<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${art[key]}"/></svg>`;
  const button = key => `<button type="button" aria-label="${labels[key]}" title="${labels[key]}" data-obs="${key}">${icon(key)}</button>`;
  const layer = document.createElement('div');
  layer.className = 'observatory';
  layer.innerHTML = `
    <div class="obs-id obs-hide">CTS <i></i> ${window.L26("Observatory","Observatorium","Observatorium")}</div>
    <div class="obs-face" hidden><time></time><span></span></div>
    <div class="obs-dock obs-hide" role="group" aria-label="${window.L26("CTS Observatory","CTS-Observatorium","CTS-observatorium")}">
      <div class="obs-row obs-player">
        <img class="obs-cover" alt="">
        <div class="obs-titles"><span class="obs-name" aria-live="polite"></span><span class="obs-track"></span></div>
        <div class="obs-cues">${button('left')}${button('play')}${button('right')}</div>
        <canvas aria-hidden="true" width="300" height="66" class="aud-eq"></canvas>
        <div class="obs-audio"><button data-action="sound" data-speaker></button>
          <input type="range" min="0" max="100" step="1" data-level aria-label="${t('Głośność',window.L26("Volume","Lautstärke","Volume"))}">
        </div>
      </div>
      <div class="obs-row">
        ${button('clock')}
        <label title="${labels.timer}">${icon('timer')}<span aria-hidden="true"></span>
          <select aria-label="${labels.timer}">
            <option value="0.5">30 s</option>
            <option value="1">1 min</option>
            ${[5,15,30].map(m=>`<option value="${m}">${m} min</option>`).join('')}
          </select>
        </label>
        ${button('eco')}
      </div>
    </div>`;
  home.append(layer);
  const get = sel => layer.querySelector(sel);
  const clock = get('[data-obs=clock]'), face = get('.obs-face'), eco = get('[data-obs=eco]'), timer = get('select');
  const name = get('.obs-name');
  let showClock = pref('clock') === 'true';
  let save = pref('eco') === 'true' || oldQuality === 'eco';
  const play=get('[data-obs=play]');
  const minutes=Number(pref('minutes'));
  timer.value=[.5,1,5,15,30].includes(minutes)?String(minutes):'0.5';
  let rotating=pref('rotating')===null?pref('minutes')!=='0'&&body.dataset.motion!=='off':pref('rotating')==='true';
  let remaining=0, deadline=0;
  let idleID, clockID, rotateID, keyboard = false, busy = false;
  function refreshName() {
    const key = body.dataset.theme;
    if (ids.includes(key)) theme = key;
    if (name.textContent !== worlds[theme].name) name.textContent = worlds[theme].name;
  }
  refreshName();
  const listener = new MutationObserver(refreshName);
  listener.observe(body, {attributes:true, attributeFilter:['data-theme']});
  const locale = en ? window.L26('en-GB','de-DE','nl-NL') : 'pl-PL';
  const hours = new Intl.DateTimeFormat(locale, {hour:'2-digit', minute:'2-digit', hourCycle:'h23'});
  const day = new Intl.DateTimeFormat(locale, {weekday:'long', month:'long', day:'numeric'});
  function tick() {
    clearTimeout(clockID);
    face.hidden = !showClock; clock.setAttribute('aria-pressed', showClock);
    if (!showClock || document.hidden) return;
    const now = new Date();
    get('time').textContent = hours.format(now);
    get('.obs-face span').textContent = day.format(now);
    clockID = setTimeout(tick, 60100 - Date.now() % 60000);
  }
  function applyEco() {
    if (save) body.dataset.quality = 'eco';
    else if (oldQuality) body.dataset.quality = oldQuality;
    else delete body.dataset.quality;
    eco.setAttribute('aria-pressed', save);
    eco.disabled = oldQuality === 'eco';
  }
  function schedule(reset=false){
    clearTimeout(rotateID);
    if(reset||!remaining)remaining=+timer.value*60000;
    get('label span').textContent=timer.selectedOptions[0].textContent;
    play.title=rotating?t('Zatrzymaj pokaz',window.L26("Pause tour","Reise pausieren","Reis pauzeren")):t('Wznów pokaz',window.L26("Resume tour","Reise fortsetzen","Reis hervatten"));
    play.setAttribute('aria-label',play.title);
    play.setAttribute('aria-pressed',String(rotating));
    play.innerHTML=icon(rotating?'pause':'play');
    deadline=0;
    if(disposed||document.hidden||!rotating||ids.length<2||busy)return;
    deadline=performance.now()+remaining;
    rotateID=setTimeout(()=>step(1,true),remaining);
  }
  function retain(){
    if(deadline)remaining=Math.max(200,deadline-performance.now());
  }
  async function step(by,automatic=false) {
    if (busy || disposed) return;
    busy=true;deadline=0;
    clearTimeout(rotateID);
    try {
      await change(ids[(ids.indexOf(theme)+by+ids.length)%ids.length],automatic);
    } finally {
      busy=false;
      if(!disposed){refreshName();schedule(true)}
    }
  }
  on(play,'click',()=>{
    retain();rotating=!rotating;pref('rotating',rotating);schedule();
  });
  on(get('[data-obs=left]'),'click',()=>step(-1));
  on(get('[data-obs=right]'),'click',()=>step(1));
  on(eco,'click',()=>{ save=!save; pref('eco',save); applyEco(); });
  on(clock,'click',()=>{ showClock=!showClock; pref('clock',showClock); tick(); });
  on(timer,'change',()=>{ pref('minutes',timer.value); schedule(true); });
  function wake() {
    home.classList.remove('obs-idle');
    clearTimeout(idleID);
    if (!keyboard) idleID = setTimeout(()=>home.classList.add('obs-idle'),3600);
  }
  function pointer() { keyboard=false; wake(); }
  on(home,'pointermove',pointer);
  on(home,'pointerdown',pointer);
  on(get('input'),'input',wake);
  on(timer,'change',wake);
  on(home,'focusin',wake);
  on(document,'keydown',event=>{
    if (event.key === 'Escape' || event.ctrlKey || event.altKey || event.metaKey || document.querySelector('dialog[open]')) return;
    keyboard = event.key === 'Tab' || event.target.matches('select,input');
    wake();
    if (event.target.matches('select,input') || event.repeat) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      step(event.key === 'ArrowRight' ? 1 : -1);
    }
  });
  on(document,'visibilitychange',()=>{retain(); tick(); schedule(); wake()});
  tick(); applyEco(); schedule(); wake();

  return transfer => {
    disposed=true; controller.abort(); listener.disconnect();
    clearTimeout(idleID); clearTimeout(clockID); clearTimeout(rotateID);
    layer.remove();
    home.classList.remove('obs-idle');
    if (oldQuality === undefined) delete body.dataset.quality;
    else body.dataset.quality = oldQuality;
    if(!transfer)release();
  };
};
