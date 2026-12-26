/* The first CTS landscape returns at the end. Seven short transmissions,
   kept locally. A day away never costs the visitor an episode. */
(() => {
  'use strict';
  const episodes = [
    ['Na brzegu znalazłem aparat. W środku były dwa zdjęcia. Na pierwszym stoję przed pierścieniem w czerwonej kurtce. Drugie jest zupełnie czarne.',
     'I found a camera by the water. There were two photos on it. In the first, I’m standing in front of the ring in a red jacket. The second is completely black.'],
    ['Dziś na drugim zdjęciu widać jedną białą kropkę. Pomyślałem, że to kurz na ekranie. Potem kropka zamrugała.',
     'Today there’s a single white dot in the second photo. I thought it was dust on the screen. Then it blinked.'],
    ['To okno. Znam tę lampę. Wisi nad moim biurkiem w Warszawie. Ktoś położył na krześle czerwoną kurtkę.',
     'It’s a window. I know that lamp. It hangs over my desk in Warsaw. Someone left a red jacket on the chair.'],
    ['Powiększyłem zdjęcie. Na monitorze widzę jezioro, góry i siebie. Ktoś po drugiej stronie właśnie powiększa moje zdjęcie.',
     'I zoomed in. On the monitor I can see the lake, the mountains and myself. Someone on the other side is zooming in on my photo.'],
    ['Podniosłem rękę. Na ekranie w oknie poruszyło się tylko moje odbicie w wodzie. Po chwili ktoś napisał palcem na szybie „Zostań”.',
     'I waved. On the screen in the window only my reflection in the lake moved. A moment later, someone traced a word on the glass. “Stay.”'],
    ['Położyłem aparat tam, gdzie go znalazłem. Z drugiego brzegu dobiegł trzask migawki. Tym razem przypomniałem sobie, kto zrobił pierwsze zdjęcie.',
     'I put the camera back where I’d found it. A shutter clicked across the lake. This time I remembered who had taken the first photo.'],
    ['To ja stałem za obiektywem. Miałem tylko sprawdzić, czy po drugiej stronie ktoś pamięta, jak wrócić. W terminalu Agenta K zostawiłem ci odpowiedź. Wpisz ECHO.',
     'I was the one behind the camera. I’d come to see if anyone on the other side remembered the way home. I left you the answer in Agent K’s terminal. Type ECHO.']
  ];
  const key = 'cts:shore:1';
  const count = episodes.length;
  const num = n => String(n).padStart(2,'0');
  const date = () => {
    const d = new Date();
    return [d.getFullYear(),num(d.getMonth()+1),num(d.getDate())].join('-');
  };
  let memory;
  function read() {
    try {
      const v = JSON.parse(localStorage.getItem(key));
      if (Number.isInteger(v?.n) && v.n > 0 && v.n <= count && typeof v.day === 'string') memory = v;
    } catch { /* No storage in private mode. */ }
    return memory || {n:0,day:''};
  }
  window.finaleHTML = function(en) {
    const t = (pl,eng) => en ? eng : pl;
    const signal = t('Odbierz sygnał','Receive signal');
    return `<section class="end-frame" aria-labelledby="end-title">
      <div class="end-visual">
        <img loading="lazy" decoding="async" draggable="false" alt="">
        <button type="button" class="end-gate" aria-label="${signal}" aria-haspopup="dialog"><i></i></button>
      </div>
      <div class="end-caption">
        <p class="end-maker"></p>
        <h2 id="end-title">${t('Każdy wszechświat','Every universe')}<br>${t('zaczyna się od pomysłu','begins with an idea')}<span>.</span></h2>
        <p class="end-credit">${t('','Created by')} <span></span> <b>·</b> ${t('Przy wsparciu AI','With AI assistance')}</p>
        <button type="button" class="end-signal" aria-haspopup="dialog">
          <span aria-hidden="true">${[4,10,16,6,9,22,10,4,8].map(n=>`<i style="height:${n}px"></i>`).join('')}</span>
          <span>${signal}</span>
        </button>
      </div>
      <dialog class="end-channel" aria-labelledby="end-name">
        <div>
          <header><span id="end-name">${t('Drugi brzeg','The far shore')}</span>
            <button type="button" class="tool" aria-label="${t('Zamknij','Close')}" autofocus>×</button></header>
          <div class="end-reader" aria-live="polite" aria-atomic="true">
            <p class="kicker"></p><p class="end-body"></p>
          </div>
          <div class="end-controls">
            <button type="button" class="tool" aria-label="${t('Poprzedni sygnał','Previous signal')}">←</button>
            <span></span>
            <button type="button" class="tool" aria-label="${t('Następny sygnał','Next signal')}">→</button>
          </div>
        </div>
      </dialog>
    </section>`;
  };

  window.startFinale = function(en) {
    const t = (pl,eng) => en ? eng : pl;
    const root = document.querySelector('#contact .end-frame');
    const el = s => root.querySelector(s);
    el('.end-visual img').src = window.CTS.studio.finale;
    el('.end-maker').textContent = window.CTS.brand;
    el('.end-credit span').textContent = window.CTS.author;
    const dialog = el('.end-channel');
    const [prev,next] = dialog.querySelectorAll('.end-controls button');
    const message = el('.end-body');
    const abort = new AbortController();
    const options = {signal:abort.signal};
    let index = 0, unlocked = 0, midnight;
    const refresh = () => {
      clearTimeout(midnight);
      const clock = new Date();
      midnight = setTimeout(refresh,clock.setHours(24,0,0,150)-Date.now());
      const {n,day} = read();
      const available = n < count && day < date();
      root.classList.toggle('has-signal',available);
      el('.end-signal span:last-child').textContent = !n ? t('Odbierz sygnał','Receive signal')
        : available ? t('Nowy sygnał','New signal') : t('Drugi brzeg','The far shore')+' · '+num(n)+' / '+num(count);
    };
    function render() {
      el('.end-reader .kicker').textContent = t('Sygnał ','Signal ')+num(index+1)+' / '+num(count);
      message.textContent = episodes[index][+en];
      el('.end-controls span').textContent = index+1<unlocked ? t('Archiwum','Archive')
        : unlocked === count ? t('Koniec transmisji','End of transmission')
        : t('Następny sygnał jutro','Next signal tomorrow');
      prev.disabled = index===0;
      next.disabled = index+1>=unlocked;
    }
    function listen() {
      const {n,day} = read(), today = date();
      unlocked = n;
      if (today>day && n<count) {
        unlocked++;
        memory = {n:unlocked,day:today};
        try { localStorage.setItem(key,JSON.stringify(memory)); }
        catch { /* No persistent storage — allow reading the whole story now. */
          unlocked = count;
          memory.n = count;
        }
      }
      index = n ? unlocked-1 : 0;
      render();
      refresh();
      dialog.showModal();
    }
    prev.onclick = () => {if(index>0){index--;render()}};
    next.onclick = () => {if(index+1<unlocked){index++;render()}};
    dialog.onkeydown = e => {
      if(e.key==='ArrowLeft')prev.click();
      if(e.key==='ArrowRight')next.click();
    };
    el('header button').onclick = () => dialog.close();
    dialog.onclick = e => { if(e.target===dialog)dialog.close() };
    el('.end-gate').onclick = el('.end-signal').onclick = listen;
    window.addEventListener('hashchange',()=>dialog.close(),options);
    window.addEventListener('storage',e=>{if(e.key===key)refresh()},options);
    document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()},options);
    const watch = new IntersectionObserver(([entry]) => {
      root.classList.toggle('in-shot',entry.isIntersecting);
      if(entry.isIntersecting)refresh();
    });
    watch.observe(root);
    refresh();
    return () => {clearTimeout(midnight);abort.abort();watch.disconnect();dialog.close()};
  };
})();
