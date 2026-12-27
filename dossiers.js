/* CTS / Project archive. Copy pairs are Polish, English. All story choices are local. */
(() => {
  'use strict';
  const copy = {
    joi: {
      source:['Próbka dialogu', 'Dialogue sample'],
      opening:['Cześć.\nJeszcze się nie znamy.\nAle chciałabym to zmienić.', "Hello.\nWe haven’t met yet.\nI’d like to change that."],
      choices:[
        [['Porozmawiajmy', 'Let’s talk'], ['To zacznijmy od drobiazgu. Co cię dziś rozśmieszyło, choć nikt inny tego nie zauważył?', 'Let’s start small. What made you smile today that nobody else noticed?']],
        [['Wolę ciszę', 'Just sit with me'], ['Dobrze. Zostanę tu chwilę.', 'Okay. I’ll stay here for a while.']]
      ],
      notes:[
        [['Głos', 'Voice'], ['„Dobrze” wypowiedziane z ulgą brzmi inaczej niż „dobrze” po długiej kłótni. Pierwsze próby głosu chcę oprzeć na takich krótkich, polskich zdaniach.', 'There’s a world of difference between a relieved “okay” and one that ends a long argument. I want to start voice tests with short phrases like these in Polish.']],
        [['Pamięć', 'Memory'], ['Chcę, żeby można było zajrzeć do wspomnień JOY, poprawić pomyłkę albo usunąć dany wątek z jej pamięci.', 'I want you to be able to look through JOY’s memories, correct a mistake or erase a thread.']],
        [['Prywatność', 'Privacy'], ['Pierwszy test planuję w trybie samolotowym. Telefon ma wystarczyć do prowadzenia rozmowy, nawet bez dostępu do serwera.', 'I plan to run the first test in airplane mode. The goal is to carry a conversation using only a phone, without reaching a server.']]
      ]
    },
    nexus: {
      selectable:true,
      source:['Model interaktywny', 'Interactive model'],
      choices:[
        [['Pamięć', 'Memory'], ['Wspomnienia zostają na urządzeniu, nawet gdy zmieniasz model.', 'Memories stay on the device when you switch models.']],
        [['Głos', 'Voice'], ['Rytm mowy i barwa głosu tworzą osobną warstwę.', 'Cadence and tone form a separate layer.']],
        [['Osobowość', 'Personality'], ['Ten sam styl rozmowy może towarzyszyć różnym modelom.', 'One conversational style can carry across different models.']]
      ],
      notes:[
        [['Jak sprawdzić pamięć?', 'How do you test memory?'], ['W pierwszej rozmowie opowiem o przedmiocie zostawionym w pociągu. Potem zmienię model i zapytam, po co wracam na dworzec.', 'In a first conversation I’ll mention something I left on a train. Then I’ll switch models and ask why I’m heading back to the station.']],
        [['Jak zmierzyć tempo?', 'How do you measure pace?'], ['Od ostatniego słowa rozmówcy do pierwszego dźwięku odpowiedzi. Chcę sprawdzić też, jak szybko system ustąpi, kiedy mu przerwiesz.', 'From the speaker’s last word to the first sound of a reply. I also want to see how quickly the system yields when interrupted.']],
        [['Dlaczego JOY?', 'Why JOY?'], ['W dłuższej rozmowie łatwo usłyszeć nagłą zmianę tonu czy sposobu zwracania się do ciebie. JOY pomoże mi wychwycić te różnice.', 'In a long conversation a sudden change in tone or the way someone addresses you stands out. JOY will help me spot those shifts.']]
      ]
    },
    parallel: {
      source:['Dwie wersje wtorku   /   06:12', 'Two versions of Tuesday   /   06:12'],
      opening:['W ręku trzymasz bilet w jedną stronę.\nNa peronie ktoś woła cię po imieniu.', 'You’re holding a one-way ticket.\nSomeone on the platform calls your name.'],
      choices:[
        [['Wsiadam', 'Get on'], ['Rok później. Otwierasz własną pracownię nad rzeką. Wśród gości szukasz twarzy z peronu.', 'A year later. You open your own studio by the river. You scan the crowd for the face you saw on the platform.']],
        [['Zostaję', 'Stay'], ['Rok później. Dwie pary butów stoją w przedpokoju. Nad biurkiem wciąż wisi szkic pracowni nad rzeką.', 'A year later. Two pairs of shoes by the door. Above your desk, there’s still a sketch of a studio by the river.']]
      ],
      notes:[
        [['Wspólny początek', 'Common ground'], ['Obie wersje pamiętają ten sam poranek. Kawa z automatu, zgubiona rękawiczka, pociąg opóźniony o siedem minut.', 'Both versions remember that morning. Vending machine coffee, a missing glove, a train running seven minutes late.']],
        [['Pod twoją nieobecność', 'While you were away'], ['Przez tydzień do niego nie zaglądasz. On w tym czasie uczy się gotować, poznaje sąsiadkę i odmawia przyjęcia pracy, o której marzysz.', 'You stay away for a week. In that time, your other self learns to cook, meets the woman next door and turns down your dream job.']],
        [['Wiadomość z drugiej strony', 'A message from the other side'], ['„Dzisiaj znowu byłem na dworcu. Czasem myślę o tym, co by było, gdybym wybrał tak jak ty.”', '“I went back to the station today. Sometimes I wonder what would have happened if I’d made the same choice you did.”']]
      ]
    },
    somnia: {
      source:['Apartament   /   Deszcz za oknem', 'Apartment   /   Rain at the window'],
      noteTitle:['Miejsca', 'Places'],
      selectable:true,
      choices:[
        [['Mżawka', 'Drizzle'], ['Kilka kropel na szybie. Widać jeszcze światła ostatniego pociągu.', 'A few drops on the glass. You can still see the lights of the last train.']],
        [['Deszcz', 'Rain'], ['Za oknem pada już od godziny. Neony rozpływają się na mokrym szkle.', 'It’s been raining for an hour. Neon signs blur behind the wet glass.']],
        [['Ulewa', 'Downpour'], ['Strugi wody zasłaniają miasto. W szybie odbija się tylko lampka przy łóżku.', 'Sheets of water hide the city. All you see in the glass is the reflection of your bedside lamp.']]
      ],
      notes:[
        [['Nad miastem', 'Above the city'], ['Wystarczy odsunąć zasłonę. Z tej wysokości czerwone światła samochodów wyglądają jak żar przesuwający się po ulicach.', 'Pull back the curtain. From this high up, red tail lights look like embers drifting along the streets.']],
        [['Na orbicie', 'In orbit'], ['Za panoramiczną szybą na chwilę znika słońce. W półmroku da się usłyszeć cichy szum powietrza w kabinie.', 'The sun slips out of sight beyond the observation window. In the half-light, you can hear air moving through the cabin.']],
        [['Pod lasem', 'By the forest'], ['Śnieg przykrył już wszystkie ślady przed chatą. Co kilka minut z dachu osuwa się biały puch.', 'Snow has covered every footprint outside the cabin. Every few minutes, a soft drift slides off the roof.']]
      ]
    },
    fragments: {
      source:['Z antologii', 'From the anthology'],
      opening:['Wylosuj początek jednej z trzech historii.', 'Draw a short story at random.'],
      shuffle:true,
      choices:[
        [['Losuj fragment', 'Draw a fragment'], ['01   /   Powrót\nPo czternastu latach odebraliśmy sygnał z zaginionej sondy. Ktoś po drugiej stronie próbował uciszyć szczekającego psa.', '01   /   Return\nFourteen years later, we picked up a signal from the lost probe. Someone on the other end was trying to quiet a barking dog.']],
        [null, ['02   /   Na żądanie\nAutobus zatrzymał się na przystanku, który zburzono przed moim urodzeniem. Wsiadła mama w szkolnym mundurku.', '02   /   Request stop\nThe bus stopped at a shelter torn down before I was born. My mother got on, wearing her school uniform.']],
        [null, ['03   /   Próba głosu\nTrzeciego dnia nauki mowy komputer zaczął się jąkać. Dokładnie w tych miejscach, w których kłamał mój ojciec.', '03   /   Voice test\nOn the third day of speech training, the computer developed a stutter. In exactly the places my father used to stumble when he lied.']]
      ],
      notes:[
        [['Co dzieje się dalej?', 'What happens next?'], ['Odpowiadasz na sygnał z sondy czy pozwalasz, by znowu zamilkła? Każda historia zaczyna się tuż przed chwilą, w której trzeba coś zrobić.', 'Do you answer the probe or let it fall silent again? Each story starts just before you have to act.']],
        [['Jedna podróż', 'One ride'], ['Każdy odcinek ma się zmieścić w kilku przystankach tramwajem. Po wysiadce zostaje czas, żeby pomyśleć o zakończeniu.', 'Each episode is meant to last a few stops on a tram. The walk home gives you time to think about the ending.']],
        [['Wspólny ślad', 'A common thread'], ['W tle każdej historii słychać na chwilę ten sam dźwięk. Ktoś naciska klawisz starego pianina.', 'Listen closely and you’ll hear the same sound in the background of each story. Someone presses a key on an old piano.']]
      ]
    },
    human: {
      source:['Dylemat   /   Ostatnia prośba', 'Dilemma   /   A last request'],
      opening:['Cyfrowa kopia twojego ojca prosi o usunięcie. Siostra chce jeszcze raz z nim porozmawiać. Co robisz?', 'Your father’s digital copy asks to be erased. Your sister wants one more conversation with him. What do you do?'],
      choices:[
        [['Spełniam prośbę', 'Honour his request'], ['Ekran gaśnie. Siostra pyta, czy to on sam nauczył kopię prosić o usunięcie.', 'The screen goes dark. Your sister asks if he taught the copy to ask for this.']],
        [['Czekam na siostrę', 'Wait for her'], ['„A gdyby to ona chciała odejść”, pyta głos ojca, „też kazałbyś jej czekać?”', '“If she were the one asking to leave,” your father’s voice says, “would you make her wait too?”']]
      ],
      noteTitle:['Inne punkty widzenia', 'Other perspectives'],
      notes:[
        [['Zgoda', 'Consent'], ['Przed śmiercią ojciec wyraził zgodę na stworzenie kopii. Nikt nie zapytał go, kto później będzie mógł ją wyłączyć.', 'Your father agreed to the copy before he died. Nobody asked who should have the power to turn it off.']],
        [['Pamięć', 'Memory'], ['Tylko kopia zna zakończenie bajki, którą ojciec opowiadał wam przed snem. Siostra chce ją zapisać dla swojej córki.', 'Only the copy knows the ending of your father’s bedtime story. Your sister wants to write it down for her daughter.']],
        [['Odpowiedzialność', 'Responsibility'], ['Czy decyzja byłaby równie trudna, gdyby prośba przyszła w zwykłej wiadomości tekstowej, bez znajomego głosu?', 'Would the decision be as hard if the request had arrived as plain text, without that familiar voice?']]
      ]
    },
    memento: {
      source:['Kapsuła czasu   /   2046', 'Time capsule   /   2046'],
      opening:['Wiadomość sprzed dwudziestu lat.\nNadawca ma twoje imię.', 'A message from twenty years ago.\nThe sender has your name.'],
      choices:[
        [['Otwórz kapsułę', 'Open the capsule'], ['„Mam nadzieję, że wciąż pamiętasz tę plażę. Na końcu nagrania jest minuta samego morza. Specjalnie dla ciebie.”', '“I hope you still remember this beach. I left you a whole minute of the sea at the end of the recording.”']]
      ],
      reset:['Zamknij kapsułę', 'Close the capsule'],
      noteTitle:['Zawartość kapsuły', 'Inside the capsule'],
      notes:[
        [['Fotografia', 'Photograph'], ['Na odwrocie ktoś ołówkiem zapisał datę. W rogu kadru widać małą dłoń, która ciągnie cię w stronę wody.', 'Someone pencilled a date on the back. At the edge of the frame, a tiny hand pulls you towards the water.']],
        [['Głos', 'Voice'], ['Przed pierwszym zdaniem słychać krótki śmiech. Dziś to właśnie po nim rozpoznajesz swój głos.', 'A brief laugh before the first sentence. That’s how you recognise your own voice today.']],
        [['List', 'Letter'], ['„Nie pytam, ile udało ci się osiągnąć. Chcę tylko wiedzieć, czy wciąż chodzisz latem boso po piasku.”', '“I won’t ask how much you’ve accomplished. All I want to know is whether you still walk barefoot on the sand in summer.”']]
      ]
    },
    afterlife: {
      source:['Symulacja   /   01', 'Simulation   /   01'],
      opening:['Czy chcesz, by twoja cyfrowa kopia żyła dalej?', 'Do you want your digital copy to live on?'],
      choices:[
        [['Tak', 'Yes'], ['Otwierasz oczy. Ktoś ściska cię za rękę.\n„Udało się. Tym razem pamiętasz, jak mam na imię?”', 'You open your eyes. Someone squeezes your hand.\n“It worked. Do you remember my name this time?”']],
        [['Nie', 'No'], ['Ekran gaśnie. Z ciemności dobiega twój własny głos.\n„A mnie nikt nie zapyta?”', 'The screen fades to black. Your own voice breaks the silence.\n“Doesn’t anyone want to ask me?”']]
      ],
      notes:[
        [['Ostatni zapis', 'Last snapshot'], ['Kopia pamięta wszystko do niedzielnego poranka. Na stole stoją dwie filiżanki. W jednej kawa jest jeszcze gorąca.', 'The copy remembers everything up to Sunday morning. There are two cups on the table. The coffee in one is still hot.']],
        [['Rodzinny album', 'Family album'], ['Na zdjęciach z dzieciństwa rozpoznajesz ogród, psa i dziurę w płocie. Dlaczego wszyscy wołają na ciebie innym imieniem?', 'In the childhood photos you recognize the garden, the dog and the hole in the fence. Why does everyone call you by a different name?']],
        [['Druga strona', 'The other side'], ['Za drzwiami słychać kogoś, kto od lat nagrywa dla ciebie wiadomości. W pierwszej z nich prosi cię, żeby nigdy ich nie odtwarzać.', 'Behind the door is someone who’s spent years recording messages for you. The first one asks you never to play them.']]
      ]
    }
  };

  const esc = str => String(str ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 12H22M14 4L22 12L14 20"/></svg>';
  const safeImage = path => esc(window.CTSfiles?.[path] || path);

  window.dossierHTML = (p, en) => {
    // A project needs only a config entry. Add a matching scene to copy for an interactive preview.
    const d = Object.hasOwn(copy, p.id) ? copy[p.id] : {};
    const accent = /^#[0-9a-f]{6}$/i.test(p.color) ? ' style="--dx-accent:'+p.color+'"' : '';
    const t = pair => esc(pair[en ? 1 : 0]);
    const links = (window.CTS.projects || []).filter(x => x.visible !== false);
    const index = links.findIndex(x => x.id === p.id);
    const next = links[(index+1)%links.length];
    const intro = d.selectable ? d.choices[0][1] : d.opening;
    const label = en ? 'Projects' : 'Projekty';
    const noteTitle = d.noteTitle ? t(d.noteTitle) : ['joi','nexus'].includes(p.id) ? (en ? 'Research notes' : 'Notatki z pracowni') : (en ? 'Story fragments' : 'Fragmenty historii');

    return `<article class="cts-dossier dx-${esc(p.id)}" data-scene="0"${accent}>
      <section class="dx-scene">
        <div class="dx-art" aria-hidden="true">
          <img alt="" fetchpriority="high" src="${safeImage(p.image)}">
          <canvas></canvas>
        </div>
        <div class="dx-top">
          <a href="#projects">${arrow}${label}</a>
          <span>${t(p.status)}</span>
        </div>
        <div class="dx-copy">
          <p class="dx-small">${t(p.genre)}</p>
          <h1>${esc(p.name)}</h1>
          <p class="dx-hook">${t(p.hook)}</p>
          ${intro ? `<div class="dx-demo" role="group" aria-label="${t(d.source)}">
            <p class="dx-small">${t(d.source)}</p>
            <p class="dx-response" aria-live="polite" aria-atomic="true">${t(intro)}</p>
            <div class="dx-controls">${d.choices.slice(0, d.shuffle ? 1 : d.choices.length).map(([choice], i) =>
              `<button type="button" data-choice="${i}" ${d.selectable ? 'aria-pressed="'+(i===0)+'"' : ''}>${t(choice)}</button>`).join('')}
              ${d.selectable || d.shuffle ? '' : `<button type="button" data-reset hidden>${t(d.reset || ['Spróbuj ponownie','Try again'])}${arrow}</button>`}
            </div>
          </div>` : ''}
        </div>
      </section>
      <section class="dx-about">
        <div>
          <h2 class="dx-small">${en ? 'Project concept' : 'Koncepcja projektu'}</h2>
          <p>${t(p.description)}</p>
        </div>
        ${d.notes ? `<div class="dx-notes">
          <h2 class="dx-small">${noteTitle}</h2>
          ${d.notes.map(([title,text]) => `<details><summary>${t(title)}</summary><p>${t(text)}</p></details>`).join('')}
        </div>` : ''}
      </section>
      ${links.length > 1 ? `<a class="dx-next" href="#${esc(next.id)}"><span class="dx-small">${en ? 'Next project' : 'Następny projekt'}</span><strong>${esc(next.name)}</strong>${arrow}</a>` : ''}
    </article>`;
  };

  window.startDossier = (p, en) => {
    const page = document.querySelector('main .cts-dossier');
    if (!page || !Object.hasOwn(copy, p.id)) return () => {};
    const data = copy[p.id], lang = en ? 1 : 0;
    const art = page.querySelector('.dx-art'), canvas = art.querySelector('canvas'), ctx = canvas.getContext('2d');
    const scene = page.querySelector('.dx-scene'), response = page.querySelector('.dx-response');
    const options = Array.from(page.querySelectorAll('[data-choice]')), reset = page.querySelector('[data-reset]');
    const clean = new AbortController();
    const on = (el, event, fn) => el.addEventListener(event, fn, {signal:clean.signal});
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const quiet = () => motion.matches || !!page.closest('.quiet, [data-motion="off"], .reduced-motion') || !!navigator.connection?.saveData;
    let mode = 0, visible = true, frame, last = 0, time = 0, dx = 0, dy = 0, x = 0, y = 0, size = 0;
    let lastStory = -1, typing;
    const rainDensity = [.22,.58,1];
    const nexus = p.id === 'nexus';
    const points = Array.from({length: nexus ? 164 : 92}, (_,i) => ({
      u:Math.random(), v:Math.random(), w:Math.random(), f:2.399963*i,
      z:1-2*(i+.5)/164
    }));

    function updateText(text, animate = true) {
      response.textContent = text;
      typing?.cancel();
      if (animate && !quiet() && response.animate) {
        typing = response.animate([{opacity:.12,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:420,easing:'ease-out'});
      }
    }

    // The opening lines are immediately available to assistive technology.
    if (data.opening && !quiet() && p.id !== 'afterlife') {
      const lines = data.opening[lang].split('\n');
      response.replaceChildren(...lines.map((line,i) => {
        const s = document.createElement('span');
        s.textContent = line;
        s.style.setProperty('--dx-i',i);
        return s;
      }));
    }

    function choose(i) {
      if (data.shuffle) {
        const count = data.choices.length;
        // First draw from all stories, then skip the last one shown.
        i = lastStory < 0 ? Math.floor(Math.random()*count) :
          (lastStory + 1 + Math.floor(Math.random()*(count-1))) % count;
        lastStory = i;
        options[0].textContent = en ? 'Draw another' : 'Kolejny fragment';
      }
      mode = i ?? 0;
      page.dataset.scene = i === null ? 0 : i+1;
      updateText((i === null ? data.opening : data.choices[i][1])[lang]);
      if (data.selectable) {
        options.forEach((b,j) => b.setAttribute('aria-pressed',j===i));
      } else if (reset) {
        reset.hidden = i === null;
        options.forEach(b => b.hidden = !reset.hidden);
        (reset.hidden ? options[0] : reset).focus({preventScroll:true});
      }
      refresh();
    }
    options.forEach((button,i) => on(button,'click',() => choose(i)));
    if (reset) on(reset,'click',() => choose(null));

    function drawCore() {
      const spin = time*.21 + x*.86 + mode, tilt = y*.52 - .3;
      const a = Math.cos(spin), b = Math.sin(spin), c = Math.cos(tilt), d = Math.sin(tilt);
      const nodes = points.map((pt,i) => {
        // Sphere, oscillating sound wave, and two entwined strands.
        const radius = Math.sqrt(1-pt.z*pt.z)*.30;
        let l = Math.sin(pt.f)*radius, m = pt.z*.30, n = Math.cos(pt.f)*radius;
        if (mode === 1) {
          l = pt.z*.39;
          m = .2*Math.sin(pt.z*8+time*2)*Math.cos(pt.z*1.5)*Math.sin(i);
          n = Math.cos(i)*.08;
        }
        if (mode === 2) {
          l = .2*Math.sin(pt.z*5+Math.PI*i);
          m = pt.z*.33;
          n = .2*Math.cos(pt.z*5+Math.PI*i);
        }
        const u = mode===1 ? l : l*a-n*b;
        const v = mode===1 ? n : l*b+n*a;
        return [u+.49,m*c-v*d+.43,m*d+v*c];
      });
      ctx.strokeStyle='#7ed7ff';
      ctx.lineWidth=.9/size;
      for(let i=0;i<nodes.length;i++){
        const [u,v,z] = nodes[i];
        if (mode===0) {
          ctx.globalAlpha=.22+z*.31;
          ctx.beginPath();
          for(let j=i+1;j<nodes.length;j++) {
            const [r,s,t] = nodes[j];
            if ((u-r)**2+(v-s)**2+(z-t)**2<.009) {ctx.moveTo(u,v); ctx.lineTo(r,s);}
          }
          ctx.stroke();
        }
        ctx.globalAlpha=.67+z*.94;
        ctx.fillStyle = i%8 ? '#d9faff' : '#ff9586';
        ctx.beginPath(); ctx.arc(u,v,.0035+z*.005,0,Math.PI*2); ctx.fill();
      }
    }

    function paint() {
      if (!ctx || !size) return;
      ctx.setTransform(size,0,0,size,0,0);
      ctx.clearRect(0,0,1,1);
      if (nexus) drawCore();
      else {
        const rain = p.id === 'somnia', joy = p.id === 'joi';
        ctx.fillStyle = joy ? '#f5dcff' : p.color || '#e4f8ff';
        if (rain) {
          ctx.strokeStyle = '#d6e6ff';
          ctx.lineWidth = 1.2/size;
        }
        for(const pt of points) {
          const vel = time*(pt.w+.2), phase = pt.u*44 + vel*.5;
          let u = pt.u, v = pt.v;
          if (rain) {
            if (pt.w > rainDensity[mode]) continue;
            v = (pt.v + time*(.22+pt.w*.42)*(mode+1))%1;
            const len = (.005 + pt.w*.022)*(mode+1);
            ctx.globalAlpha = .12+.35*pt.u;
            ctx.beginPath();
            ctx.moveTo(u,v);
            ctx.lineTo(u+len*.09,v-len);
            ctx.stroke();
            continue;
          } else if (p.id === 'parallel') {
            u = .5 + (pt.u-.5)*(.055 + .035*Math.cos(phase));
            v = (pt.v + time*(.018+pt.w*.06))%1;
          } else if (p.id === 'memento') {
            const spread = page.dataset.scene === '1' ? .92 : .48;
            v = 1-((pt.v + vel*.15)%1);
            u = .5 + (pt.u-.5)*(1-v)*spread + .02*Math.sin(phase);
          } else if (joy) {
            u = .33+pt.u*.42;
            v = .38 + Math.sin(4*u+time*.67+pt.v*.75)*.085 + (pt.w-.5)*.11;
          } else if (p.id === 'afterlife') {
            // Return the fragments to the projected body when the visitor chooses to continue.
            const answers = page.dataset.scene;
            const path = (pt.u + vel * .14) % 1;
            const travel = answers==='1' ? 1-path : path;
            u = .50 + travel*(.36+pt.w*.20) + .032*travel*Math.sin(phase*3);
            v = .39 + pt.v*.25 - travel*(.08+pt.v*.18) + travel*.04*Math.cos(phase);
            if(answers==='2') v += travel*travel*.66;
            const radius=.0011+.0036*pt.w;
            ctx.globalAlpha=Math.sin(path*Math.PI)*.79;
            ctx.fillStyle=pt.w>.87 ? '#ebfbff' : '#102535';
            const left=radius*Math.cos(phase*4), right=radius*Math.sin(phase*4);
            ctx.beginPath();ctx.moveTo(u+left,v+right);ctx.lineTo(u-right,v+left);ctx.lineTo(u-left,v-right);ctx.fill();
            continue;
          }
          if (p.id === 'human' || p.id === 'fragments') {
            v = (v+vel*.032)%1;
            u += .009*Math.sin(phase);
          }
          ctx.globalAlpha = (.18+pt.w*.6)*(.65+.35*Math.sin(phase+time));
          ctx.beginPath(); ctx.arc(u,v,.0009+pt.w*.0026,0,Math.PI*2); ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    }

    function tick(now) {
      if (now-last > (document.body.dataset.quality==='eco'?62:32)) {
        time += Math.min(.08,(now-last)/1000);
        last = now;
        x += (dx-x)*.075;
        y += (dy-y)*.075;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }
    function refresh(){
      cancelAnimationFrame(frame);
      if (!visible || document.hidden || !ctx) return;
      const target = Math.round(Math.min(1300, art.clientWidth*Math.min(devicePixelRatio,2)));
      if (size !== target) canvas.width = canvas.height = size = target;
      if (quiet()) {
        typing?.cancel();
      } else frame = requestAnimationFrame(tick);
      paint();
    }
    if (nexus) {
      on(scene,'pointermove',e => {
        const r = art.getBoundingClientRect();
        dx = Math.max(-1, Math.min(1,2*(e.clientX-r.left)/r.width-1));
        dy = Math.max(-1, Math.min(1,2*(e.clientY-r.top)/r.height-1));
      });
      on(scene,'pointerleave',()=>{dx=dy=0});
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
    observer.observe(art);
    const resize = new ResizeObserver(refresh);
    resize.observe(art);
    const preferences = new MutationObserver(refresh);
    for(const el of [document.documentElement, document.body]) preferences.observe(el,{attributes:true,attributeFilter:['class','data-motion','data-quality']});
    on(motion,'change',refresh);
    on(document,'visibilitychange',refresh);
    refresh();
    return () => {
      clean.abort();
      preferences.disconnect();
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      typing?.cancel();
    };
  };
})();
