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
    return `<a ${hue} data-project="${esc(p.id)}" href="#${esc(p.id)}">
      <div class="poster">
        <img loading="lazy" src="${esc(p.image)}" alt="">
        <span class="cs-index" aria-hidden="true">${count(i+1)}</span>
        <span class="launch">${arrow}</span>
        <h3>${esc(p.name)}</h3>
        <div class="cs-reveal"><p>${tr(p.hook,en)}</p><strong>${en?'Explore project':'Odkryj projekt'} ${arrow}</strong></div>
      </div>
      <span class="cs-genre">${tr(p.genre,en)}</span>
      ${progress(p,en)}
    </a>`;
  }
  window.collectionHTML = en => {
    const cards=projects().filter(p=>p.id!=='rainpunk');
    return `<div class="collection">
      <div class="cs-label">01 &nbsp; / &nbsp; ${en?'Studio collection':'Kolekcja studia'}</div>
      <div class="sectionHead"><h2>${en?'Projects':'Projekty'}<span>.</span><sup>${count(projects().length)}</sup></h2>
      <button class="pulse" type="button" data-pulse aria-haspopup="dialog"><i></i>Studio Pulse</button></div>
      <div class="covers">${cards.map((p,i)=>card(p,i,en)).join('')}</div>
    </div>`;
  };

  function milestones(p,en){
    const stage = p.stage;
    const desc = (i) => i===stage?(en?'Current':'Obecnie'):i<stage?(en?'Complete':'Gotowe'):(en?'Planned':'Plan');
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
        <a href="#rainpunk">${en?'Explore the game':'Poznaj grę'} ${arrow}</a>
        <p>${p.features.map(x=>tr(x,en)).join(' · ')}</p>
      </div>
      <div class="cs-development">
        <div class="cs-meta"><strong>${label(p,en)}</strong>
        ${log?`<a href="#rp-log">${en?'Devlog':'Dziennik gry'} · ${date(log.date)}</a>`:''}</div>
        ${milestones(p,en)}
      </div></div>`;
  };
  window.projectRoadmap = (p,en) => {
    if(!p.roadmap?.length)return '';
    const value=percent(p);
    return `<details class="cs-road" data-project="${esc(p.id)}">
      <summary><strong>${en?'Project roadmap':'Etapy projektu'}</strong><span>${label(p,en)}${value===null?'':' · '+value+'%'}</span></summary>
      <div class="cs-road-body">
        <div>${progress(p,en)}<small>${value===null?tr(p.status,en):en?'Estimated progress, set by the studio.':'Postęp szacowany przez studio.'}</small></div>
        ${milestones(p,en)}
      </div>
    </details>`;
  };

  function pulseHTML(en){
    const list=projects();
    const groups=[
      ['production','W produkcji','In development'],['research','Badania','Research'],['concept','Koncepcje','Concepts'],
      ['waiting','Oczekujące','Waiting'],['released','Wydane','Released']
    ];
    const lead=list.find(p=>p.id==='rainpunk');
    return `<div class="dialogHead">
      <h2 class="pulse" id="pulse-title"><i></i>Studio Pulse</h2>
      <button class="tool" aria-label="${en?'Close':'Zamknij'}" data-exit autofocus><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M5 19 19 5"/></svg></button>
    </div>
    <dl><div><dt>${en?'Projects':'Projekty'}</dt><dd>${count(list.length)}</dd></div>
      ${groups.map(([id,pl,eng])=>{const n=list.filter(p=>p.phase===id).length;return n?`<div><dt>${en?eng:pl}</dt><dd>${count(n)}</dd></div>`:''}).join('')}</dl>
    ${lead?`<a href="#rainpunk" class="cs-lead"><img src="${esc(lead.banner||'rain.webp')}" alt=""><small>${en?'Main project':'Główny projekt'}</small><strong>${esc(lead.name)}</strong>${arrow}</a>`:''}
    <h3 class="cs-label">${en?'Latest entries':'Ostatnie wpisy'}</h3>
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
