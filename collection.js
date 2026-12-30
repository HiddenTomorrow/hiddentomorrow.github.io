/* CTS UI locales 2.6 */
// Project cards, dossier timelines and Studio Pulse share the same editorial data.
(() => {
  'use strict';
  const cfg = window.CTS;
  const projects = () => cfg.projects.filter(p => p.visible);
  const esc = x => String(x ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const tr = (pair,en) => esc(pair?.[en?1:0]);
  const count = n => String(n).padStart(2,'0');
  const percent = p => Number.isFinite(p.progress) ? Math.min(100, Math.max(0,p.progress)) : null;
  const arrow = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M5 5h14v14"/></svg>';
  const date = value => '<time datetime="'+esc(value)+'">'+esc(value.split('-').reverse().join('.'))+'</time>';
  const label = (p,en) => tr(p.id==='rainpunk'?p.roadmap[p.stage]:p.status,en);

  function progress(p,en){
    const value=percent(p);
    return `<span class="cs-stage"><span>${label(p,en)}</span>${value===null?'':`<b>${value}%</b>`}</span>
      ${value===null?'':`<span class="cs-line" aria-hidden="true" style="--pct:${value}%"><i></i></span>`}`;
  }
  function card(p,i,en){
    const hue=/^#[0-9a-f]{6}$/i.test(p.color)?`style="--hue:${p.color}"`:"";
    const active=p.id===cfg.activeProject;
    const label=window.T26('Teraz tworzymy','In focus','Im Fokus','Nu in beeld');
    return `<a ${hue} ${active?'data-in-focus':''} data-project="${esc(p.id)}" href="#${esc(p.id)}">
      <div class="poster">
        <img loading="lazy" src="${esc(p.image)}" alt="">
        ${active?`<span aria-hidden="true" class="cs-active-light"></span><span class="cs-active"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1C13 7 6 9 8 14c-2-1-2-3-2-4C0 18 7 23 12 23s9-4 9-9c0-4-3-8-6-10 2 4 0 6 0 6C15 6 14 3 12 1Z"/><path fill="#582811" d="M12 12c.5 2-3 4-3 6a3 3 0 0 0 6 0c0-2-1-4-3-6Z"/></svg>${esc(label)}</span>`:`<span class="cs-index" aria-hidden="true">${count(i+1)}</span>`}
        <span class="launch">${arrow}</span>
        <h3>${esc(p.name)}</h3>
        <div class="cs-reveal"><p>${tr(p.hook,en)}</p><strong>${en?window.L26("Explore project","Zum Projekt","Bekijk het project"):'Odkryj projekt'} ${arrow}</strong></div>
      </div>
      <span class="cs-genre">${tr(p.genre,en)}</span>
      ${progress(p,en)}
    </a>`;
  }
  window.collectionHTML = en => {
    const cards=projects().filter(p=>p.id!=='rainpunk');
    return `<div class="collection">
      <div class="cs-label">01 &nbsp; / &nbsp; ${en?window.L26("Studio collection","Studiokollektion","Studiocollectie"):'Kolekcja studia'}</div>
      <div class="sectionHead"><h2>${en?window.L26("Projects","Projekte","Projecten"):'Projekty'}<span>.</span><sup>${count(projects().length)}</sup></h2>
      <button class="pulse" type="button" data-pulse aria-haspopup="dialog"><i></i>Studio Pulse</button></div>
      <div class="covers">${cards.map((p,i)=>card(p,i,en)).join('')}</div>
    </div>`;
  };

  function milestones(p,en){
    const stage = p.stage;
    const desc = (i) => i===stage?(en?window.L26("Current","Aktuell","Huidig"):'Obecnie'):i<stage?(en?window.L26("Complete","Abgeschlossen","Afgerond"):'Gotowe'):(en?window.L26("Planned","Geplant","Gepland"):'Plan');
    return `<ol class="cs-path">${p.roadmap.map((title,i)=>
      `<li ${i===stage?'aria-current="step"':i<stage?'class="cs-done"':''}><span class="cs-reader">${desc(i)} </span>${tr(title,en)}</li>`).join('')}</ol>`;
  }
  const lastRainNote = () => cfg.notes.find(note=>note.link==='rainpunk');
  window.rainProgressHTML = en => {
    const p=projects().find(x=>x.id==='rainpunk');
    if(!p) return '';
    const log=lastRainNote();
    return `<div class="cs-production">
      <div class="cs-features">
        <a href="#rainpunk">${en?window.L26("Explore the game","Spiel entdecken","Ontdek de game"):'Poznaj grę'} ${arrow}</a>
        <p>${p.features.map(x=>tr(x,en)).join(' · ')}</p>
      </div>
      <div class="cs-development">
        <div class="cs-meta"><strong>${label(p,en)}</strong>
        ${log?`<a href="#rp-log">${en?window.L26("Devlog","Entwicklertagebuch","Ontwikkeldagboek"):'Dziennik gry'} · ${date(log.date)}</a>`:''}</div>
        ${milestones(p,en)}
      </div></div>`;
  };
  window.projectRoadmap = (p,en) => {
    if(!p.roadmap?.length)return '';
    const value=percent(p);
    return `<details class="cs-road" ${p.id===cfg.activeProject?'open':''} data-project="${esc(p.id)}">
      <summary><strong>${en?window.L26("Project roadmap","Projektphasen","Projectfasen"):'Etapy projektu'}</strong><span>${label(p,en)}${value===null?'':' · '+value+'%'}</span></summary>
      <div class="cs-road-body">
        <div>${progress(p,en)}<small>${value===null?tr(p.status,en):en?window.L26("Estimated progress, set by the studio.","Fortschritt nach Einschätzung des Studios.","Voortgang volgens de inschatting van de studio."):'Postęp szacowany przez studio.'}</small></div>
        ${milestones(p,en)}
      </div>
    </details>`;
  };

  function pulseHTML(en){
    const list=projects();
    const groups=[
      ['production','W produkcji',window.L26("In development","In Entwicklung","In ontwikkeling")],['research','Badania',window.L26("Research","Forschung","Onderzoek")],['concept','Koncepcje',window.L26("Concepts","Konzepte","Concepten")],
      ['waiting','Oczekujące',window.L26("Waiting","Vorgemerkt","In de wacht")],['released','Wydane',window.L26("Released","Veröffentlicht","Uitgebracht")]
    ];
    const lead=list.find(p=>p.id==='rainpunk');
    return `<div class="dialogHead">
      <h2 class="pulse" id="pulse-title"><i></i>Studio Pulse</h2>
      <button class="tool" aria-label="${en?window.L26("Close","Schließen","Sluiten"):'Zamknij'}" data-exit autofocus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M5 19 19 5"/></svg></button>
    </div>
    <dl><div><dt>${en?window.L26("Projects","Projekte","Projecten"):'Projekty'}</dt><dd>${count(list.length)}</dd></div>
      ${groups.map(([id,pl,eng])=>{const n=list.filter(p=>p.phase===id).length;return n?`<div><dt>${en?eng:pl}</dt><dd>${count(n)}</dd></div>`:''}).join('')}</dl>
    ${C26.pulse()}${lead?`<a href="#rainpunk" class="cs-lead"><img src="${esc(lead.banner||'rain.webp')}" alt=""><small>${en?window.L26("Main project","Hauptprojekt","Hoofdproject"):'Główny projekt'}</small><strong>${esc(lead.name)}</strong>${arrow}</a>`:''}
    <h3 class="cs-label">${en?window.L26("Latest entries","Neueste Einträge","Laatste berichten"):'Ostatnie wpisy'}</h3>
    ${cfg.notes.slice(0,3).map((n,i)=>`<a class="cs-entry" href="#journal" data-note="${i}">${date(n.date)}<strong>${tr(n.title,en)}</strong>${arrow}</a>`).join('')}`;
  }
  window.startCollection = en => {
    const control=new AbortController();
    const dialog=document.createElement('dialog');
    dialog.className='cs-pulse';
    dialog.setAttribute('aria-labelledby','pulse-title');
    dialog.innerHTML=pulseHTML(en);
    document.querySelector('#projects').append(dialog);
    document.querySelectorAll('[data-pulse]').forEach(button=>{
      button.setAttribute('aria-haspopup','dialog');
      button.addEventListener('click',()=>{dialog.showModal();dialog.scrollTop=0},{signal:control.signal});
    });
    dialog.addEventListener('click',ev=>{
      const link=ev.target.closest('a,button');
      if(!link){
        if(ev.target!==dialog)return;
        const r=dialog.getBoundingClientRect();
        if(ev.clientX>=r.left&&ev.clientX<=r.right&&ev.clientY>=r.top&&ev.clientY<=r.bottom)return;
      }
      dialog.close();
      if(link?.dataset.note!==undefined){
        const entries=document.querySelectorAll('#journal details');
        entries.forEach((entry,i)=>entry.open=i===Number(link.dataset.note));
        const note=entries[Number(link.dataset.note)];
        requestAnimationFrame(()=>{
          if(!note?.isConnected)return;
          note.querySelector('summary').focus({preventScroll:true});
          note.scrollIntoView({block:'start',behavior:document.body.dataset.motion==='off'?'instant':'smooth'});
        });
      }
    });
    const observer=new IntersectionObserver(changes=>{
      for(const entry of changes) if(entry.isIntersecting){
        entry.target.classList.add('cs-seen');observer.unobserve(entry.target);
      }
    });
    document.querySelectorAll('.covers .cs-line').forEach(line=>observer.observe(line));
    return ()=>{control.abort();observer.disconnect();dialog.close();dialog.remove()};
  };
})();
