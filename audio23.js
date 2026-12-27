/* CTS UI locales 2.6 */
/* One set of sound controls for the header, Observatory and preferences. */
window.CTSPlayer=(()=>{
  'use strict';
  const get=sel=>document.querySelector(sel);
  const panel=document.createElement('section');
  panel.id='aud-panel';
  panel.hidden=true;
  panel.tabIndex=-1;
  panel.setAttribute('role','dialog');
  document.body.append(panel);
  const hint=document.createElement('button');
  hint.type='button';
  hint.onclick=()=>get('.quickSound')?.click();
  hint.className='aud-hint';
  hint.hidden=true;
  document.body.append(hint);
  const eq='<canvas class="aud-eq" width="56" height="48" aria-hidden="true"></canvas>';
  let state, blink, latestHint, frame, lastSample=0;
  const samples=new Uint8Array(1024);
  function paint(now){
    if(now-lastSample>45||!frame){
      lastSample=now;
      const live=state.playing&&document.body.dataset.motion!=='off'&&ambience.meter;
      if(live)ambience.meter.getByteTimeDomainData(samples);
      document.querySelectorAll('.aud-eq').forEach(canvas=>{
        if(!canvas.offsetWidth||canvas.closest('.obs-idle'))return;
        const ctx=canvas.getContext('2d'), {width,height}=canvas;
        const count=width>56?38:5;
        ctx.clearRect(0,0,width,height);
        ctx.strokeStyle=getComputedStyle(canvas).color;
        ctx.lineWidth=count===5?4.5:3.6;
        ctx.lineCap='round';
        ctx.beginPath();
        for(let i=0;i<count;i++){
          const x=(i+.5)*width/count;
          let peak=0;
          if(live)for(let k=Math.floor(i*1024/count);k<(i+1)*1024/count;k++)peak=Math.max(peak,Math.abs(samples[k]-128));
          const envelope=Math.pow(Math.sin(Math.PI*x/width),.68);
          const f=live?Math.min(1,.12+peak*.115):count===5?[.46,.86,.54,1,.32][i]:.12+Math.abs(Math.sin(i*3.86))*.53;
          const h=height*.4*f*envelope;
          ctx.moveTo(x,height/2-h);ctx.lineTo(x,height/2+h);
        }
        ctx.stroke();
      });
    }
    frame=state.playing&&!document.hidden&&document.body.dataset.motion!=='off'?requestAnimationFrame(paint):0;
  }
  function place(){
    const anchor=get('.quickSound');
    if(!anchor)return;
    const r=anchor.getBoundingClientRect();
    for(const node of [panel,hint])if(!node.hidden){
      node.style.left=Math.max(10,Math.min(innerWidth-node.offsetWidth-10,r.left+r.width/2-node.offsetWidth/2))+'px';
      node.style.top=r.bottom+(node===hint?2:8)+'px';
    }
  }
  function close(refocus=false){
    panel.hidden=true;
    const b=get('.quickSound');
    b?.setAttribute('aria-expanded','false');
    if(refocus)b?.focus({preventScroll:true});
  }
  function hideHint(){
    hint.hidden=true;
    clearTimeout(blink);
  }
  function suggest(){
    if(!state||state.playing||state.muted||document.querySelector('dialog[open]')||
       document.body.classList.contains('cinema')||!panel.hidden||document.hidden)return;
    const label=get('.quickSound .aud-label');
    if(label?.offsetWidth)return;
    hint.textContent=state.t('Włącz muzykę',window.L26("Play music","Musik starten","Muziek aan"));
    hint.hidden=false;place();
    clearTimeout(blink);
    blink=setTimeout(hideHint,4100);
  }
  function toggle(anchor){
    hideHint();
    if(!panel.hidden){close();return}
    const {t,icon}=state;
    panel.setAttribute('aria-label',t('Odtwarzacz',window.L26("Player","Player","Speler")));
    panel.innerHTML=`<div class="aud-meta"><img alt=""><div><small></small><strong></strong></div>
      <button type="button" class="aud-close" aria-label="${t('Zamknij',window.L26("Close","Schließen","Sluiten"))}">${icon('close')}</button></div>
      <div class="rangeRow"><button data-action="sound"></button>
      <input id="aud-level" data-level type="range" min="0" max="100" step="1" aria-label="${t('Głośność',window.L26("Volume","Lautstärke","Volume"))}"><output for="aud-level"></output></div>
      <span class="aud-info" role="status"></span>`;
    panel.querySelector('.aud-close').onclick=()=>close(true);
    panel.hidden=false;
    anchor.setAttribute('aria-expanded','true');
    update(state);
    place();
    panel.querySelector('[data-action=sound]').focus({preventScroll:true});
  }
  function update(next){
    const changed=state?.blocked!==next.blocked;
    state=next;
    const {playing,blocked,volume,icon,t,title,world,key,error,muted}=state;
    if(playing||muted)hideHint();
    const label=blocked?t('Wznów muzykę',window.L26("Resume music","Musik fortsetzen","Muziek hervatten")):playing?t('Wycisz muzykę',window.L26("Mute music","Musik stummschalten","Muziek dempen")):t('Włącz muzykę',window.L26("Play music","Musik starten","Muziek aan"));
    const info=error?t('Błąd odtwarzania',window.L26("Playback error","Wiedergabefehler","Afspeelfout")):blocked?label:playing?title:t('Muzyka wyłączona',window.L26("Music off","Musik aus","Muziek uit"));
    if(!panel.hidden){
      panel.querySelector('strong').textContent=title;
      panel.querySelector('small').textContent=world;
      panel.querySelector('.aud-info').textContent=playing?'':info;
    }
    document.querySelectorAll('#aud-panel img,.obs-cover').forEach(img=>{
      const src=key==='rain'?window.CTS.projects.find(p=>p.id==='rainpunk').banner:window.CTS.worlds[key].thumb;
      if(img.getAttribute('src')!==src)img.src=src;
    });
    document.querySelectorAll('[data-action=sound]').forEach(b=>{
      let text=label;
      if(b.classList.contains('quickSound')){
        b.hidden=false;
        if(!b.querySelector('canvas'))b.innerHTML=eq+'<span class="aud-label"></span>';
        b.querySelector('span').textContent=playing?t('Muzyka',window.L26("Music","Musik","Muziek")):label;
        if(playing)text=t('Sterowanie muzyką',window.L26("Music controls","Musiksteuerung","Muziekbediening"))+' · '+title;
        b.setAttribute('aria-controls',panel.id);
        b.setAttribute('aria-expanded',!panel.hidden);
        b.setAttribute('aria-haspopup','dialog');
      }else if(b.hasAttribute('data-speaker')||panel.contains(b)){
        b.innerHTML=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9h4l5-5v16l-5-5H3z${playing?'M16 8q4 4 0 8M19 5q7 7 0 14':'M16 9l6 6m0-6-6 6'}"/></svg>`;
      }else{
        b.innerHTML=icon(playing?'audio':'muted')+(b.classList.contains('musicSwitch')?' '+t('Muzyka',window.L26("Music","Musik","Muziek")):'');
      }
      b.title=text;b.setAttribute('aria-label',text);
      b.setAttribute('aria-pressed',String(playing));
    });
    document.querySelectorAll('#volume,[data-level]').forEach(slider=>{
      slider.value=volume;
      const out=slider.parentElement.querySelector('output');
      if(out)out.value=volume+'%';
    });
    if(get('#audioInfo'))get('#audioInfo').textContent=info;
    if(get('.obs-track'))get('.obs-track').textContent=error?info:title;
    if(changed&&blocked){
      clearTimeout(latestHint);
      latestHint=setTimeout(suggest,440);
    }
    cancelAnimationFrame(frame);frame=0;paint(performance.now());
  }
  document.addEventListener('keydown',e=>{
    if(!panel.hidden&&e.key==='Escape'){
      e.preventDefault();e.stopPropagation();close(true);
    }
  },true);
  function outside(e){
    if(!e.target.closest?.('.quickSound,#aud-panel,.aud-hint')){
      if(!panel.hidden)close();
      hideHint();
    }
  }
  document.addEventListener('pointerdown',outside,true);
  document.addEventListener('focusin',outside);
  window.addEventListener('resize',place);
  window.addEventListener('scroll',()=>{if(!panel.hidden)place();hideHint()},{passive:true});
  document.addEventListener('visibilitychange',()=>{if(state)update(state)});
  return {toggle,update,close,suggest};
})();
