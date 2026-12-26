/* CTS / Project archive. Copy pairs are Polish, English. All story choices are local. */
(() => {
  'use strict';
  const copy = {
    joi: {
      kind:['Asystentka AI', 'AI companion'],
      hook:['A gdyby technologia potrafiła za tobą tęsknić?', 'What if technology could miss you?'],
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
      kind:['Laboratorium AI', 'AI lab'],
      hook:['Co zostaje, gdy wymienisz umysł maszyny?', 'What remains when you replace the mind of a machine?'],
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
    offline: {
      kind:['Thriller psychologiczny', 'Psychological thriller'],
      hook:['Trzy dni bez sieci. Jedna nowa wiadomość.', 'Three days offline. One new message.'],
      source:['Zakopane   /   02:17   /   Nieznany nadawca', 'Zakopane   /   02:17   /   Unknown sender'],
      opening:['Nie otwieraj im.\nOni wiedzą, jak brzmi mój głos.', 'Don’t let them in.\nThey know what my voice sounds like.'],
      choices:[
        [['Odpisz', 'Reply'], ['„Gdzie jesteś?”\nW kieszeni twojego brata wibruje telefon. Bateria od wczoraj leży na stole.', '“Where are you?”\nThe phone in your brother’s pocket vibrates. Its battery has been on the table since yesterday.']],
        [['Spójrz przez wizjer', 'Look through the peephole'], ['Na korytarzu stoi twój brat. Ten drugi, tuż za tobą, przestaje oddychać.', 'Your brother is standing in the corridor. The other one, right behind you, stops breathing.']]
      ],
      notes:[
        [['Hotel', 'The hotel'], ['Zasypaną drogą nikt nie przejedzie do rana. W recepcji leży lista gości z wczoraj. Ktoś dopisał na niej twoje nazwisko drugi raz.', 'Snow has cut off the road until morning. Someone has added your name a second time to yesterday’s guest list at reception.']],
        [['Nadajnik', 'The tower'], ['Co noc światło na maszcie gaśnie na siedem sekund. Wtedy przez hotelowy radiowęzeł słychać kroki na śniegu.', 'Every night the beacon goes dark for seven seconds. That’s when footsteps in the snow come over the hotel speakers.']],
        [['Pokój 12', 'Room 12'], ['Klucz do dwunastki wisi na miejscu. Nocny portier przysięga, że od dwóch dni ktoś zamawia tam śniadanie dla czterech osób.', 'The key to room twelve hangs on its hook. The night porter swears someone there has ordered breakfast for four two days in a row.']]
      ]
    },
    afterlife: {
      kind:['Science fiction', 'Science fiction'],
      hook:['A jeśli śmierć jest tylko przejściem?', 'What if death was only a transition?'],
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
    const d = copy[p.id];
    const t = pair => esc(pair[en ? 1 : 0]);
    const links = (window.CTS.projects || []).filter(x => x.visible !== false);
    const index = links.findIndex(x => x.id === p.id);
    const next = links[(index+1)%links.length];
    const isNexus = p.id === 'nexus';
    const intro = isNexus ? d.choices[0][1] : d.opening;
    const label = en ? 'Projects' : 'Projekty';
    const noteTitle = ['joi','nexus'].includes(p.id) ? (en ? 'Research notes' : 'Notatki z pracowni') : (en ? 'Story fragments' : 'Fragmenty historii');

    return `<article class="cts-dossier dx-${p.id}" data-scene="0">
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
          <p class="dx-small">${t(d.kind)}</p>
          <h1>${esc(p.name)}</h1>
          <p class="dx-hook">${t(d.hook)}</p>
          <div class="dx-demo" role="group" aria-label="${t(d.source)}">
            <p class="dx-small">${t(d.source)}</p>
            <p class="dx-response" aria-live="polite" aria-atomic="true">${t(intro)}</p>
            <div class="dx-controls">${d.choices.map(([choice], i) =>
              `<button type="button" data-choice="${i}" ${isNexus ? 'aria-pressed="'+(i===0)+'"' : ''}>${t(choice)}</button>`).join('')}
              ${isNexus ? '' : `<button type="button" data-reset hidden>${en?'Try again':'Spróbuj ponownie'}${arrow}</button>`}
            </div>
          </div>
        </div>
      </section>
      <section class="dx-about">
        <div>
          <h2 class="dx-small">${en ? 'Project concept' : 'Koncepcja projektu'}</h2>
          <p>${t(p.description)}</p>
        </div>
        <div class="dx-notes">
          <h2 class="dx-small">${noteTitle}</h2>
          ${d.notes.map(([title,text]) => `<details><summary>${t(title)}</summary><p>${t(text)}</p></details>`).join('')}
        </div>
      </section>
      ${links.length > 1 ? `<a class="dx-next" href="#${esc(next.id)}"><span class="dx-small">${en ? 'Next project' : 'Następny projekt'}</span><strong>${esc(next.name)}</strong>${arrow}</a>` : ''}
    </article>`;
  };

  window.startDossier = (p, en) => {
    const page = document.querySelector('main .cts-dossier');
    if (!page) return () => {};
    const data = copy[p.id], lang = en ? 1 : 0;
    const art = page.querySelector('.dx-art'), canvas = art.querySelector('canvas'), ctx = canvas.getContext('2d');
    const scene = page.querySelector('.dx-scene'), response = page.querySelector('.dx-response');
    const options = Array.from(page.querySelectorAll('[data-choice]')), reset = page.querySelector('[data-reset]');
    const clean = new AbortController();
    const on = (el, event, fn) => el.addEventListener(event, fn, {signal:clean.signal});
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const quiet = () => motion.matches || !!page.closest('.quiet, [data-motion="off"], .reduced-motion') || !!navigator.connection?.saveData;
    let mode = 0, visible = true, frame, last = 0, time = 0, dx = 0, dy = 0, x = 0, y = 0, size = 0;
    let effect, typing;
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
    if (!nexus && !quiet() && p.id !== 'afterlife') {
      const lines = data.opening[lang].split('\n');
      response.replaceChildren(...lines.map((line,i) => {
        const s = document.createElement('span');
        s.textContent = line;
        s.style.setProperty('--dx-i',i);
        return s;
      }));
    }

    function choose(i) {
      mode = i ?? 0;
      page.dataset.scene = i === null ? 0 : i+1;
      updateText((i === null ? data.opening : data.choices[i][1])[lang]);
      if (nexus) {
        options.forEach((b,j) => b.setAttribute('aria-pressed',j===i));
      } else {
        reset.hidden = i === null;
        options.forEach(b => b.hidden = !reset.hidden);
        (reset.hidden ? options[0] : reset).focus({preventScroll:true});
      }
      effect?.cancel();
      if (!quiet() && p.id === 'offline' && art.animate) {
        effect = art.animate([
          {transform:'translateX(0)'},{transform:'translateX(-1.6%)',filter:'contrast(1.7)'},
          {transform:'translateX(1%)'},{transform:'translateX(0)'}], {duration:260,easing:'steps(3)'});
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
        const snow = p.id === 'offline', joy = p.id === 'joi';
        ctx.fillStyle = snow ? '#edffff' : joy ? '#f5dcff' : '#e4f8ff';
        for(const pt of points) {
          const vel = time*(pt.w+.2), phase = pt.u*44 + vel*.5;
          let u = pt.u, v = pt.v;
          if (snow) {
            u = (u+vel*.034+.013*Math.sin(phase))%1;
            v = (v+vel*.10)%1;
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
        effect?.cancel();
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
      effect?.cancel();
      typing?.cancel();
    };
  };
})();
