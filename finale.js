/* CTS UI locales 2.6 */
/* The first CTS landscape returns at the end. Seven short transmissions,
   kept locally. A day away never costs the visitor an episode. */
(() => {
  'use strict';
  const episodes = () => [
    ['Na brzegu znalazłem aparat. W środku były dwa zdjęcia. Na pierwszym stoję przed pierścieniem w czerwonej kurtce. Drugie jest zupełnie czarne.',
     window.L26("I found a camera by the water. There were two photos on it. In the first, I’m standing in front of the ring in a red jacket. The second is completely black.","Am Ufer fand ich eine Kamera. Darauf waren zwei Fotos. Auf dem ersten stehe ich in einer roten Jacke vor dem Ring. Das zweite ist völlig schwarz.","Aan de waterkant vond ik een camera. Er stonden twee foto’s op. Op de eerste sta ik in een rode jas voor de ring. De tweede is helemaal zwart.")],
    ['Dziś na drugim zdjęciu widać jedną białą kropkę. Pomyślałem, że to kurz na ekranie. Potem kropka zamrugała.',
     window.L26("Today there’s a single white dot in the second photo. I thought it was dust on the screen. Then it blinked.","Heute ist auf dem zweiten Foto ein einzelner weißer Punkt zu sehen. Ich hielt ihn für Staub auf dem Bildschirm. Dann blinzelte er.","Vandaag staat er op de tweede foto één wit stipje. Ik dacht dat het stof op het scherm was. Toen knipperde het.")],
    ['To okno. Znam tę lampę. Wisi nad moim biurkiem w Warszawie. Ktoś położył na krześle czerwoną kurtkę.',
     window.L26("It’s a window. I know that lamp. It hangs over my desk in Warsaw. Someone left a red jacket on the chair.","Es ist ein Fenster. Ich kenne diese Lampe. Sie hängt über meinem Schreibtisch in Warschau. Jemand hat eine rote Jacke über den Stuhl gehängt.","Het is een raam. Die lamp ken ik. Hij hangt boven mijn bureau in Warschau. Iemand heeft een rode jas over de stoel gehangen.")],
    ['Powiększyłem zdjęcie. Na monitorze widzę jezioro, góry i siebie. Ktoś po drugiej stronie właśnie powiększa moje zdjęcie.',
     window.L26("I zoomed in. On the monitor I can see the lake, the mountains and myself. Someone on the other side is zooming in on my photo.","Ich habe das Foto vergrößert. Auf dem Monitor sehe ich den See, die Berge und mich selbst. Jemand auf der anderen Seite vergrößert gerade mein Foto.","Ik heb ingezoomd. Op het beeldscherm zie ik het meer, de bergen en mezelf. Aan de andere kant zoomt iemand in op mijn foto.")],
    ['Podniosłem rękę. Na ekranie w oknie poruszyło się tylko moje odbicie w wodzie. Po chwili ktoś napisał palcem na szybie „Zostań”.',
     window.L26("I waved. On the screen in the window only my reflection in the lake moved. A moment later, someone traced a word on the glass. “Stay.”","Ich winkte. Auf dem Bildschirm hinter dem Fenster bewegte sich nur mein Spiegelbild im See. Kurz darauf schrieb jemand mit dem Finger ein Wort auf die Scheibe. „Bleib.“","Ik zwaaide. Op het scherm achter het raam bewoog alleen mijn weerspiegeling in het meer. Even later schreef iemand met een vinger een woord op het glas. ‘Blijf.’")],
    ['Położyłem aparat tam, gdzie go znalazłem. Z drugiego brzegu dobiegł trzask migawki. Tym razem przypomniałem sobie, kto zrobił pierwsze zdjęcie.',
     window.L26("I put the camera back where I’d found it. A shutter clicked across the lake. This time I remembered who had taken the first photo.","Ich legte die Kamera wieder an ihren Platz. Vom anderen Ufer hörte ich das Klicken eines Auslösers. Diesmal fiel mir ein, wer das erste Foto gemacht hatte.","Ik legde de camera terug waar ik hem had gevonden. Aan de overkant van het meer klikte een sluiter. Deze keer wist ik weer wie de eerste foto had gemaakt.")],
    ['To ja stałem za obiektywem. Miałem tylko sprawdzić, czy po drugiej stronie ktoś pamięta, jak wrócić. W terminalu Agenta K zostawiłem ci odpowiedź. Wpisz ECHO.',
     window.L26("I was the one behind the camera. I’d come to see if anyone on the other side remembered the way home. I left you the answer in Agent K’s terminal. Type ECHO.","Ich selbst stand hinter der Kamera. Ich wollte wissen, ob sich auf der anderen Seite noch jemand an den Heimweg erinnert. Die Antwort habe ich für dich im Terminal von Agent K hinterlegt. Gib ECHO ein.","Ik stond zelf achter de camera. Ik wilde weten of iemand aan de overkant de weg naar huis nog wist. Het antwoord heb ik voor je achtergelaten in de terminal van Agent K. Typ ECHO.")]
  ];
  const key = 'cts:shore:1';
  const count = episodes().length;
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
    const signal = t('Odbierz sygnał',window.L26("Receive signal","Signal empfangen","Signaal ontvangen"));
    return `<section class="end-frame" aria-labelledby="end-title">
      <div class="end-visual">
        <img loading="lazy" decoding="async" draggable="false" alt="">
        <button type="button" class="end-gate" aria-label="${signal}" aria-haspopup="dialog"><i></i></button>
      </div>
      <div class="end-caption">
        <p class="end-maker"></p>
        <h2 id="end-title">${t('Każdy wszechświat',window.L26("Every universe","Jedes Universum","Elk universum"))}<br>${t('zaczyna się od pomysłu',window.L26("begins with an idea","beginnt mit einer Idee","begint met een idee"))}<span>.</span></h2>
        <p class="end-credit">${t('',window.L26("Created by","Von","Gemaakt door"))} <span></span> <b>·</b> ${t('Przy wsparciu AI',window.L26("With AI assistance","Mit Unterstützung von KI","Met hulp van AI"))}</p>
        <button type="button" class="end-signal" aria-haspopup="dialog">
          <span aria-hidden="true">${[4,10,16,6,9,22,10,4,8].map(n=>`<i style="height:${n}px"></i>`).join('')}</span>
          <span>${signal}</span>
        </button>
      </div>
      <dialog class="end-channel" aria-labelledby="end-name">
        <div>
          <header><span id="end-name">${t('Drugi brzeg',window.L26("The far shore","Das andere Ufer","De overkant"))}</span>
            <button type="button" class="tool" aria-label="${t('Zamknij',window.L26("Close","Schließen","Sluiten"))}" autofocus>×</button></header>
          <div class="end-reader" aria-live="polite" aria-atomic="true">
            <p class="kicker"></p><p class="end-body"></p>
          </div>
          <div class="end-controls">
            <button type="button" class="tool" aria-label="${t('Poprzedni sygnał',window.L26("Previous signal","Vorheriges Signal","Vorig signaal"))}">←</button>
            <span></span>
            <button type="button" class="tool" aria-label="${t('Następny sygnał',window.L26("Next signal","Nächstes Signal","Volgend signaal"))}">→</button>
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
      el('.end-signal span:last-child').textContent = !n ? t('Odbierz sygnał',window.L26("Receive signal","Signal empfangen","Signaal ontvangen"))
        : available ? t('Nowy sygnał',window.L26("New signal","Neues Signal","Nieuw signaal")) : t('Drugi brzeg',window.L26("The far shore","Das andere Ufer","De overkant"))+' · '+num(n)+' / '+num(count);
    };
    function render() {
      el('.end-reader .kicker').textContent = t('Sygnał ',window.L26("Signal ","Signal ","Signaal "))+num(index+1)+' / '+num(count);
      message.textContent = episodes()[index][+en];
      el('.end-controls span').textContent = index+1<unlocked ? t('Archiwum',window.L26("Archive","Archiv","Archief"))
        : unlocked === count ? t('Koniec transmisji',window.L26("End of transmission","Übertragung beendet","Einde van de uitzending"))
        : t('Następny sygnał jutro',window.L26("Next signal tomorrow","Nächstes Signal morgen","Volgend signaal morgen"));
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
