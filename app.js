(() => {
'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const body=document.body, html=document.documentElement, cfg=window.CTS, worlds=cfg.worlds;
const head=$('#mast'), main=$('#main'), foot=$('#contact'), settings=$('#settings'), intro=$('#intro'), vault=$('#archive');
const projects=cfg.projects.filter(p=>p.visible), game=projects.find(p=>p.id==='rainpunk');
const esc=x=>String(x??'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
function pref(k,value,session=false){
  try{
    const store=session?sessionStorage:localStorage;
    if(value===undefined)return store.getItem('cts:'+k);
    store.setItem('cts:'+k,value);
  }catch{}
}
const saved=pref('appearance:v2'), motion=matchMedia('(prefers-reduced-motion: reduce)');
let theme=Object.hasOwn(worlds,saved)?saved:cfg.theme, en=pref('lang')==='en',
    quiet=motion.matches||pref('motion')==='off'||!!navigator.connection?.saveData,
    sound=pref("music")==="on", cinema=false, route, cleanup, rings=0, ringTimer, introTimer, switching=false;
const qualities=['auto','eco','balanced','cinematic'], lighting=['classic','auto','dawn','day','dusk','night'];
let quality=qualities.includes(pref('quality'))?pref('quality'):cfg.quality,
    daylight=lighting.includes(pref('light'))?pref('light'):(cfg.daylight?'auto':'classic'),
    volume=Math.max(0,Math.min(100,Number(pref('volume')??15))),
    refreshScene, endObservatory, backTo, transit, audioError=false;
ambience.volume(volume/100);
function resolvedQuality(){
  if(quality!=='auto')return quality;
  if(navigator.connection?.saveData||navigator.deviceMemory<=2||navigator.hardwareConcurrency<=2)return 'eco';
  return navigator.deviceMemory>=8&&navigator.hardwareConcurrency>=8&&innerWidth>1000?'cinematic':'balanced';
}
function lightFor(key){
  if(key!=='genesis')return 'classic';
  if(daylight!=='auto')return daylight;
  const h=new Date().getHours();
  return h<6||h>=21?'night':h<9?'dawn':h<17?'day':'dusk';
}
const ids=Object.keys(worlds);
function narrow(){
  const v=$('.vista');
  return v ? v.clientWidth/v.clientHeight < (cinema?1.12:1.48) : innerWidth<=760&&innerWidth<innerHeight*1.1;
}
function panorama(key,portrait=narrow()){
  if(key==='eclipse'&&portrait)return 'eclipse-m.webp';
  const light=lightFor(key);
  return ''+(['night','dusk'].includes(light)?light:key)+'.webp';
}
const t=(pl,eng)=>en?eng:pl, tr=a=>esc(a?.[+en]);
const paths={
  up:'M5 19 19 5M5 5h14v14',down:'M12 2v19M4 13l8 8 8-8',
  back:'M12 22V3M4 11l8-8 8 8',close:'M5 5l14 14M19 5 5 19',
  eye:'M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5',
  audio:'M2 10v4M7 6v12M12 2v20M17 7v10M22 10v4',
  muted:'M2 10v4M7 7v10M12 4v16M17 10l5 5m0-5-5 5',
  menu:'M2 8h20M2 16h20',download:'M12 2v14M6 10l6 6 6-6M3 17v4h18v-4',
  check:'M4 12l5 5L20 6',chevron:'M5 9l7 7 7-7'
};
const icon=k=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const logo=()=>`<img src="${esc(cfg.logo||'mark.svg')}" alt="">${esc(cfg.short)}`;
const link=(id,text)=>`<a href="#${id}">${text}</a>`;
const btn=(action,title,graphic,cls='tool')=>`<button type="button" class="${cls}" data-action="${action}" title="${title}" aria-label="${title}">${icon(graphic)}</button>`;
function chrome(){
  html.lang=t('pl','en');
  head.innerHTML=`<a href="#home" class="brand" aria-label="${esc(cfg.brand)}">${logo()}</a>
  <nav id="nav" aria-label="${t('Główne','Main')}">${link('projects',t('Projekty','Projects'))}${link('studio','Studio')}${link('journal',t('Dziennik','Journal'))}${link('contact',t('Kontakt','Contact'))}</nav>
  <button data-action="sound" class="quickSound" hidden></button>
  <button id="pickTheme" data-action="settings" aria-haspopup="dialog" aria-controls="settings" title="${t('Motywy i ustawienia','Themes and settings')}" aria-label="${t('Motywy i ustawienia','Themes and settings')}"><i></i><span>${worlds[theme].name}</span>${icon('chevron')}</button>
  <div class="langs"><button data-lang="pl" aria-pressed="${!en}">PL</button><span>/</span><button data-lang="en" aria-pressed="${en}">EN</button></div>
  <button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav" data-action="menu">${icon('menu')}</button>`;
  foot.innerHTML=`<div class="footTop"><div><p class="kicker">${t('Kontakt','Contact')} &nbsp; / &nbsp; ${esc(cfg.author)}</p>
  <h2>${tr(cfg.motto)}</h2></div><div class="links">${cfg.email?`<a href="mailto:${esc(cfg.email)}">${esc(cfg.email)} ${icon('up')}</a>`:''}<a href="${esc(cfg.github)}" target="_blank" rel="noopener noreferrer">GitHub ${icon('up')}</a></div></div>
  <div class="footBottom"><button class="brand" data-action="intro" title="${t('Powtórz intro','Replay intro')}">${logo()}</button><small>© ${new Date().getFullYear()} ${esc(cfg.brand)}</small>
  <button data-action="settings">${t('Wygląd i tapety','Themes & wallpapers')}</button>
  <button data-action="motion"></button>${btn('top',t('Na górę','Back to top'),'back')}</div>`;
  motionUI();soundUI();
}
function apply(){
  body.dataset.theme=html.dataset.theme=theme;
  body.dataset.motion=quiet?'off':'on';
  const w=worlds[theme];
  html.style.setProperty('--accent',w.color);
  html.style.setProperty('--sky',w.sky);
  $('meta[name=theme-color]').content=w.sky;
  if($('#pickTheme'))$('#pickTheme span').textContent=w.name;
  body.dataset.light=lightFor(theme);
  updateDock();
  if(!cinema)body.dataset.quality=resolvedQuality();
}
function home(){
  const titles={
    joi:t('Minuta rozmowy bez sieci.','A minute of conversation offline.'),
    nexus:t('Gdzie maszyna trzyma wspomnienia?','Where does a machine keep its memories?'),
    offline:t('Trzy dni bez sieci. Jedna wiadomość.','Three days offline. One message.'),
    afterlife:t('Co po tobie zostanie?','What will remain of you?')
  };
  return `<section id="home">
  <div class="vista"><img class="sceneArt" src="${panorama(theme)}" fetchpriority="high" alt=""><canvas aria-hidden="true"></canvas>
  <button class="portal" data-action="portal" aria-label="${t('Pierścień CTS','CTS ring')}"></button></div>
  <div class="heroCopy"><h1>${esc(cfg.brand).split(' ').join('<br>')}<span>.</span></h1>
  <a class="explore" href="#studio">${t('Poznaj studio','About the studio')} ${icon('down')}</a></div>
  ${worldDock()}
  <div class="sceneTools">${btn('sound',t('Muzyka','Music'),'muted')}${btn('cinema',t('CTS Observatory','CTS Observatory'),'eye')}</div>
  </section>
  <section id="projects">
  <div class="collection"><div class="sectionHead"><h2>${t('Projekty','Projects')}<span>.</span></h2>
  <a href="#journal" class="pulse"><i></i>Studio Pulse ${icon('down')}</a></div>
  <div class="covers">${projects.filter(p=>p!==game).map(p=>`<a data-project="${esc(p.id)}" href="#${esc(p.id)}"><img loading="lazy" src="${esc(p.image)}" alt="">
  <div><p class="kicker">${tr(p.status)}</p><h3>${esc(p.name)}</h3><span>${titles[p.id]||''}</span></div><span class="launch">${icon('up')}</span></a>`).join('')}</div></div>
  ${game?`<a class="flag" href="#rainpunk"><img src="rain.webp" alt=""><canvas aria-hidden="true"></canvas>
  <div><p class="kicker">${tr(game.status)}</p><h2>${esc(game.name)}</h2></div><span class="launch">${icon('up')}</span></a>`:''}
  </section>
  ${apartmentHTML(en)}
  <section id="journal"><div class="sectionHead"><h2>${t('Dziennik','Journal')}<span>.</span></h2><span class="pulse"><i></i>Studio Pulse</span></div>
  <div class="columns"><div class="notes">${cfg.notes.map(n=>`<details><summary><span class="kicker"><time datetime="${n.date}">${n.date.split('-').reverse().join('.')}</time> &nbsp; / &nbsp; ${esc(n.category)}</span><strong>${tr(n.title)}</strong>${icon('chevron')}</summary><p>${tr(n.body)}</p><a class="explore" href="#${n.link}">${t('Zobacz','Explore')} ${icon('up')}</a></details>`).join('')}</div>
  <div class="statusList">${projects.map(p=>`<a href="#${esc(p.id)}"><strong>${esc(p.name)}</strong><span>${p===game?t('W produkcji','In development'):tr(p.status)}</span>${icon('up')}</a>`).join('')}</div></div></section>`;
}
function startHome(){
  const vista=$('.vista'), art=$('.sceneArt'), hit=$('.vista .portal');
  let point, layer;
  function fit(){
    const w=vista.clientWidth,h=vista.clientHeight, mobile=!cinema&&w/h<1.48;
    const portrait=theme==='eclipse'&&narrow();
    const [u,v,r]=portrait?worlds.eclipse.portrait:worlds[theme].center;
    const source=panorama(theme);
    if(art.getAttribute('src')!==source)art.src=source;
    const ratio=portrait?1:2.4;
    const height=Math.max(w/ratio,h*(mobile?(portrait?.68:.615):1)),width=height*ratio;
    const x=Math.min(0,Math.max(w-width,(portrait?.50:cinema&&w<h?.51:mobile?.59:.723)*w-u*width));
    const y=mobile?h-height:(h-height)*.49;
    Object.assign(art.style,{left:x+'px',top:y+'px',width:width+'px',height:height+'px'});
    vista.classList.toggle('portrait',mobile);
    point={x:x+u*width,y:y+v*height,r:r*height,mobile:portrait};
    Object.assign(hit.style,{left:point.x+'px',top:point.y+'px',width:point.r*1.6+'px',height:point.r*1.6+'px'});
    vista.style.transformOrigin=point.x+'px '+point.y+'px';
  }
  fit();
  const ro=new ResizeObserver(fit);ro.observe(vista);
  refreshScene=()=>{
    layer?.();
    fit();
    layer=window.atmosphere($('.vista canvas'),theme,()=>point);
  };
  refreshScene();
  const stopPosters=window.startPosters();
  const rain=game?window.atmosphere($('.flag canvas'),'rain'):null;
  const stopApartment=startApartment(en);
  const stopDock=startDock();
  const hero=$('#home');
  function parallax(e){
    if(quiet||cinema||body.dataset.quality==='eco'||e.pointerType!=='mouse')return;
    const rect=hero.getBoundingClientRect();
    vista.style.setProperty('--shift-x',((e.clientX-rect.left)/rect.width-.5)*-10+'px');
    vista.style.setProperty('--shift-y',((e.clientY-rect.top)/rect.height-.5)*-7+'px');
  }
  function neutral(){vista.style.removeProperty('--shift-x');vista.style.removeProperty('--shift-y')}
  hero.addEventListener('pointermove',parallax);hero.addEventListener('pointerleave',neutral);
  return ()=>{refreshScene=null;stopPosters();ro.disconnect();stopApartment();stopDock();layer();rain?.()};
}
function updateWallpaper(){
  const link=$('[data-skin=genesis]+a');
  if(!link)return;
  const e=$('[data-skin=eclipse]+a');
  if(e){
    e.href=panorama('eclipse');
    e.download='CTS-'+e.href.split('/').pop();
  }
  link.href=panorama('genesis');
  const current=$('[data-skin=genesis] img');
  current.src=link.href;
  $('#nowLight').textContent=lightName();
  link.download='CTS-'+link.href.split('/').pop();
}
function showSettings(){
  stopTour();
  settings.setAttribute('aria-labelledby','themeHeading');
  settings.innerHTML=`<div class="dialogHead"><h2 id="themeHeading">${t('Wybierz świat','Choose a world')}</h2>${btn('close',t('Zamknij','Close'),'close')}</div>
  <div class="skins">${Object.entries(worlds).map(([id,w])=>`<div><button data-skin="${id}" aria-pressed="${id===theme}"><img src="${id}.webp" alt=""><strong>${w.name}</strong>${id===theme?icon('check'):''}</button>
  <a download="CTS-${id}.webp" href="${id}.webp" title="${t('Pobierz tapetę','Download wallpaper')} · ${w.name}" aria-label="${t('Pobierz tapetę','Download wallpaper')} · ${w.name}">${icon('download')}</a></div>`).join('')}</div>
  <div class="prefRows">
  <label for="lightSelect">Genesis · ${t('Światło','Light')}<small id="nowLight"></small></label>
  <select id="lightSelect">${lighting.map((v,i)=>`<option value="${v}" ${daylight===v?'selected':''}>${t(['Klasyczne','Pora dnia','Świt','Dzień','Zachód','Noc'][i],['Classic','Local time','Dawn','Day','Sunset','Night'][i])}</option>`).join('')}</select>
  <label for="qualitySelect">${t('Jakość','Quality')}</label>
  <select id="qualitySelect">${qualities.map((v,i)=>`<option value="${v}" ${quality===v?'selected':''}>${['Auto','Eco','Balanced','Cinematic'][i]}</option>`).join('')}</select>
  <button data-action="motion"></button><span class="reduceHelp">${motion.matches?t('Ustawienia systemu','System setting'):''}</span>
  <button data-action="sound" class="musicSwitch"></button><div class="rangeRow"><input id="volume" type="range" min="0" max="100" step="1" value="${volume}" aria-label="${t('Głośność','Volume')}"><output for="volume">${volume}%</output></div>
  </div><div class="prefFooter"><small id="audioInfo" role="status"></small><span>${t('Tapety','Wallpapers')} ${icon('download')}</span></div>`;
  updateWallpaper();motionUI();soundUI();settings.showModal();
}
settings.addEventListener('input',e=>{
  if(e.target.id!=='volume')return;
  volume=+e.target.value;pref('volume',volume);ambience.volume(volume/100);
  $('#settings output').value=volume+'%';
  if(volume>0&&!sound){sound=true;audio()}
  if(volume===0&&sound){sound=false;audio()}
});
settings.addEventListener('change',e=>{
  if(e.target.id==='lightSelect'){
    daylight=e.target.value;pref('light',daylight);apply();updateWallpaper();if(theme==='genesis')refreshScene?.();
  }
  if(e.target.id==='qualitySelect'){
    quality=e.target.value;pref('quality',quality);apply();
  }
});
function motionUI(){
  $$('[data-action=motion]').forEach(b=>{
    b.textContent=t('Animacje','Motion')+' · '+(quiet?t('wył.','off'):t('wł.','on'));
    b.setAttribute('aria-pressed',String(!quiet));b.disabled=motion.matches;
  });
}
function quickMute(){
  const quick=$('.quickSound');
  if(quick)quick.hidden=!sound||((route==='home'||route==='rainpunk')&&scrollY<=60);
}
function soundUI(){
  const blocked=ambience.blocked;
  const label=blocked?t('Wznów muzykę','Resume music'):sound?t('Wycisz muzykę','Mute music'):t('Włącz muzykę','Play music');
  $$('[data-action=sound]').forEach(b=>{
    b.innerHTML=icon(sound&&!blocked?'audio':'muted')+(b.classList.contains('musicSwitch')?' '+t('Muzyka','Music'):'');
    b.title=label;b.setAttribute('aria-label',label);
    b.setAttribute('aria-pressed',String(sound&&!blocked));
  });
  quickMute();
  const info=$('#audioInfo');
  if(info)info.textContent=audioError?t('Błąd odtwarzania','Playback error'):blocked?label:
    (sound?({genesis:'Above the Clouds',singularity:'Beyond Time',ocean:'Abyss',eclipse:'Umbra',rain:'Warsaw After Dark'})[route==='rainpunk'?'rain':theme]:t('Muzyka wyłączona','Music off'));
}
function audio(){
  pref('music',sound?'on':'off');
  audioError=false;
  if(!sound)ambience.stop();
  else ambience.play(route==='rainpunk'?'rain':theme).catch(()=>{sound=false;audioError=true;soundUI()});
  soundUI();
}
window.addEventListener('cts-audio',soundUI);
function cinematic(value){
  if(route!=='home')return;
  stopTour();
  cinema=value;body.classList.toggle('cinema',value);
  [head,foot,$('#projects'),$('#studio'),$('#journal'),$('.heroCopy')].forEach(el=>el.inert=value);
  const b=$('[data-action=cinema]');
  b.innerHTML=icon(value?'close':'eye');
  b.title=value?t('Zakończ pokaz','Exit cinema'):t('Tryb filmowy','Cinema mode');
  b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',value);
  if(value){
    window.scrollTo(0,0);
    endObservatory=window.observatory({en,theme,worlds,change:changeWorld,exit:()=>cinematic(false)});
  }else{endObservatory?.();endObservatory=null}
  b.focus({preventScroll:true});
}
function portal(point){
  clearTimeout(ringTimer);
  if(!quiet)point?.animate([{boxShadow:'0 0 0 0 transparent'},{boxShadow:'0 0 38px 7px var(--accent)'},{boxShadow:'0 0 0 0 transparent'}],{duration:540});
  if(++rings<3){ringTimer=setTimeout(()=>rings=0,2000);return}
  rings=0;
  vault.innerHTML=`${btn('close',t('Zamknij','Close'),'close')}<div><p class="kicker">CTS / ${t('Archiwum wewnętrzne','Internal archive')}</p><h2>Project 00</h2><p>${t('Dostęp przyznany','Access granted')}</p><p>${t('Coś już się obudziło.','Something is already awake.')}</p></div>`;
  vault.showModal();
}
const legacy=['story','world','cast','shots','rp-log'];
function navigate(force=false,keep=false){
  let id=location.hash.slice(1)||'home';
  if(id==='joy')id='joi';
  const p=projects.find(x=>x.id===id)||(legacy.includes(id)?game:null);
  const next=p?.id||'home', changed=route!==next, y=scrollY;
  const leaving=route==='home'&&!!p;
  const card=leaving?bounds($('#projects a[href="#'+p.id+'"]')):null;
  const returning=changed&&next==='home'&&backTo&&(id==='projects'||history.state?.restore===true);
  if(leaving){
    backTo={id:p.id,y:scrollY,width:innerWidth,fromLink:!!card};

  }
  transit?.cancel();
  const opened=keep&&!changed?$$('.notes details').map(d=>d.open):[];
  if(changed||force){
    cleanup?.();route=next;body.dataset.route=route;
    main.innerHTML=p?(p===game?rainHTML(p,en):dossierHTML(p,en)):home();
    if(p===game&&game){
      const label=t('Muzyka i deszcz','Music and rain');
      $('.rp-hero').insertAdjacentHTML('beforeend','<div class="sceneTools" style="top:22px;bottom:auto">'+btn('sound',label,'muted')+'</div>');
    }
    $$('.notes details').forEach((el,i)=>el.open=!!opened[i]);
    cleanup=p?(p===game?startRain(p,en):startDossier(p,en)):startHome();
    document.title=(p?p.name+' • ':'')+cfg.brand;
    if(changed&&sound)audio()
    soundUI();
    if(changed&&!quiet)main.animate([{opacity:.32},{opacity:1}],{duration:390});
  }
  const dest=document.getElementById(id);
  const top=(id==='home'||!dest||id===route)?0:dest.getBoundingClientRect().top+scrollY-head.offsetHeight-(legacy.includes(id)?$('.rp-index')?.offsetHeight||0:0);
  const target=returning?$('#projects a[href="#'+backTo.id+'"]'):null;
  const returnY=returning?(backTo.width===innerWidth?backTo.y:(target?.getBoundingClientRect().top??top)+scrollY-head.offsetHeight-25):0;
  scrollTo({top:returning?returnY:keep?y:top,behavior:force||changed||quiet?'instant':'smooth'});
  if((changed||force)&&!settings.open)(target||main).focus({preventScroll:true});
  if(card)sceneTransition(card,bounds($('.dx-scene,.rp-hero')),false);
  if(target&&backTo.fromLink){
    const small=bounds(target);
    if(small)sceneTransition(small,small,true);
  }
  if(changed&&next==='home')backTo=null;
  track();
}
// An introductory orbit leaves the owner's saved choice alone.
let touring=false, tourTimer, tourVersion=0, tourIndex=0, remaining=0, deadline=0, requested=null;
function lightName(){
  const i=lighting.indexOf(lightFor('genesis'));
  return t(['Klasyczne','Pora dnia','Świt','Dzień','Zachód','Noc'][i],['Classic','Local time','Dawn','Day','Sunset','Night'][i]);
}
function worldDock(){
  return `<div class="worldDock" role="group" aria-label="${t('Odkryj światy','Explore worlds')}">
  ${ids.map(id=>`<button type="button" class="worldKey" aria-pressed="${theme===id}" data-world="${id}" aria-label="${worlds[id].name}" title="${worlds[id].name}"><img alt="" src="thumb-${id}.webp" width="46" height="46"></button>`).join('')}
  <button type="button" data-action="tour" class="tour" ${quiet?'hidden':''}></button>
  <span class="worldName" aria-live="polite"></span></div>`;
}
function updateDock(){
  const dock=$('.worldDock');if(!dock)return;
  for(const btn of dock.querySelectorAll('[data-world]'))btn.setAttribute('aria-pressed',String(btn.dataset.world===theme));
  const toggle=dock.querySelector('.tour');
  toggle.title=touring?t('Zatrzymaj pokaz światów','Stop the world tour'):t('Odtwórz pokaz światów','Play the world tour');
  toggle.setAttribute('aria-label',toggle.title);
  toggle.setAttribute('aria-pressed',String(touring));
  toggle.innerHTML=touring?'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zm5 0h3v10H9z"/></svg>':'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>';
  dock.querySelector('.worldName').textContent=worlds[theme].name;
}
function stopTour(){
  if(!touring)return;
  clearTimeout(tourTimer);touring=false;remaining=0;tourVersion++;
  updateDock();
}
function scheduleTour(ms){
  clearTimeout(tourTimer);remaining=ms;
  if(!touring||document.hidden)return;
  deadline=performance.now()+ms;
  tourTimer=setTimeout(async()=>{
    remaining=0;
    if(document.hidden||scrollY>5||cinema||route!=='home'||$('dialog[open]'))return stopTour();
    const version=tourVersion;
    const next=ids[(ids.indexOf(theme)+1)%ids.length];
    await changeWorld(next,true);
    if(version!==tourVersion)return;
    if(++tourIndex>=ids.length||next!==theme)stopTour();
    else scheduleTour(16660);
  },ms);
}
function beginTour(first=false){
  if(quiet||cinema||switching||route!=='home')return;
  touring=true;tourIndex=0;tourVersion++;
  scheduleTour(first?20000:600);
  updateDock();
}
function startDock(){
  const hero=$('#home'), dock=$('.worldDock');
  const ctrl=new AbortController(), options={signal:ctrl.signal,passive:true};
  let touch;
  hero.addEventListener('touchstart',ev=>{
    touch=ev.touches.length===1&&!ev.target.closest('a,button:not(.portal),select,.observatory')?ev.touches[0]:null;
  },options);
  hero.addEventListener('touchend',ev=>{
    if(!touch)return;
    const x=touch.clientX-ev.changedTouches[0].clientX,y=touch.clientY-ev.changedTouches[0].clientY;
    touch=null;
    if(Math.abs(x)>55&&Math.abs(x)>Math.abs(y)*1.6)
      changeWorld(ids[(ids.indexOf(theme)+Math.sign(x)+ids.length)%ids.length]);
  },options);
  dock.addEventListener('keydown',e=>{
    if(!e.target.dataset.world||!['ArrowRight','ArrowLeft'].includes(e.key))return;
    e.preventDefault();
    const key=ids[(ids.indexOf(e.target.dataset.world)+(e.key==='ArrowRight'?1:-1)+ids.length)%ids.length];
    dock.querySelector('[data-world="'+key+'"]').focus({preventScroll:true});changeWorld(key);
  },{signal:ctrl.signal});
  document.addEventListener('visibilitychange',()=>{
    if(!touring||!remaining)return;
    if(document.hidden){clearTimeout(tourTimer);remaining=Math.max(200,deadline-performance.now())}
    else scheduleTour(remaining);
  },options);
  window.addEventListener('scroll',()=>{if(scrollY>5)stopTour()},options);
  const first=!pref('universe:tour')&&!saved&&!quiet&&(!location.hash||location.hash==='#home');
  if(first){
    pref('universe:tour','seen');dock.classList.add('discover');
    beginTour(true);
  }
  updateDock();
  return ()=>{ctrl.abort();stopTour()};
}
async function changeWorld(key,automatic=false){
  if(!Object.hasOwn(worlds,key))return;
  if(!automatic){stopTour();settings.close();pref('universe:tour','seen')}
  if(switching){if(!automatic)requested=key;return}
  if(theme===key){if(!automatic)pref('appearance:v2',key);return}
  const version=tourVersion;
  switching=true;
  const mask=$('#jump');
  let passage;
  try{
    const art=new Image();art.src=panorama(key);
    try{await art.decode()}catch{return}
    if(automatic&&(tourVersion!==version||document.hidden))return;
    const stage=$('.vista'), animated=!quiet&&stage&&scrollY<100;
    const before=theme;
    if(animated){
      mask.dataset.to=key;mask.dataset.from=before;mask.dataset.light=lightFor(key);
      passage=window.passage(mask,stage,before,key);
      await passage.cover();
    }
    if(automatic&&tourVersion!==version)return;
    theme=key;if(!automatic)pref('appearance:v2',key);apply();
    refreshScene?.();
    if(sound)audio();
    if(animated&&stage.isConnected)await passage.reveal();
    else if(!quiet)main.animate([{opacity:.63},{opacity:1}],{duration:380});
  }finally{
    passage?.destroy();switching=false;
    if(requested){const next=requested;requested=null;changeWorld(next)}
  }
}

function sceneTransition(from,to,reverse){
  if(quiet||body.dataset.quality==='eco'||!from||!to||!from.width||!to.width)return;
  const el=document.createElement('img');
  el.alt='';el.src=from.src;el.className='transitionArt';
  const frame=(box,opacity)=>({left:box.left+'px',top:box.top+'px',width:box.width+'px',height:box.height+'px',opacity});
  const outer=frame({left:0,top:head.offsetHeight,width:innerWidth,height:innerHeight-head.offsetHeight},.94);
  const small=frame(reverse?to:from,1);
  document.body.append(el);
  const sequence=[small,{...outer,offset:reverse?.28:.72},{...outer,opacity:0}];
  transit=el.animate(reverse?sequence.reverse():sequence,{duration:550,easing:'cubic-bezier(.25,.68,.26,1)'});
  transit.finished.catch(()=>{}).finally(()=>el.remove());
}
function bounds(el){
  if(!el)return;
  const r=el.getBoundingClientRect();
  if(r.bottom<head.offsetHeight||r.top>innerHeight)return;
  return {top:r.top,left:r.left,width:r.width,height:r.height,src:el.querySelector('img')?.src};
}
function scrollState(){
  const home=$('#home');
  if(scrollY>5)stopTour();
  if(!home||cinema||quiet||body.dataset.quality==='eco')return;
  const f=Math.min(1,Math.max(0,scrollY/home.clientHeight));
  home.style.setProperty('--progress',f);
}
let scrollFrame=0;
function track(){
  if(scrollFrame)return;
  scrollFrame=requestAnimationFrame(()=>{
    scrollFrame=0;scrollState();
    let active='projects';
    const y=head.offsetHeight+innerHeight*.28;
    if(scrollY+innerHeight>=html.scrollHeight-4)active='contact';
    else for(const id of ['studio','journal','contact']){
      if(document.getElementById(id)?.getBoundingClientRect().top<=y)active=id;
    }
    for(const a of $$('#nav a')){
      if(a.hash==='#'+active)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
    head.classList.toggle('scrolled',scrollY>60);
    quickMute();
  });
}
window.addEventListener('scroll',track,{passive:true});
window.addEventListener('resize',track);
function skip(){clearTimeout(introTimer);if(intro.open)intro.close()}
function opening(){
  intro.innerHTML=`<div class="wordmark"><span class="brand">${logo()}</span><p>${esc(cfg.brand)}</p></div><button type="button">${t('Pomiń','Skip')} ${icon('up')}</button>`;
  intro.showModal();if(sound)ambience.logo();introTimer=setTimeout(skip,quiet?900:1840);pref('intro2','1',true);
}
function menu(open){
  head.classList.toggle('expanded',open);
  $('#menu').setAttribute('aria-expanded',open);
  $('#menu').innerHTML=icon(open?'close':'menu');
}
function motionChange(){
  if(cinema)cinematic(false);
  quiet=motion.matches||pref('motion')==='off';
  apply();motionUI();if(route==='home')navigate(true,true);
}
document.addEventListener('click',event=>{
  if(event.target===settings||event.target===vault){event.target.close();return}
  const b=event.target.closest('button,a');
  if(!b){if(head.classList.contains('expanded')&&!head.contains(event.target))menu(false);return}
  const d=b.dataset;
  if(d.action!=='menu'&&head.classList.contains('expanded'))menu(false);
  if(d.skin||d.world){changeWorld(d.skin||d.world);return}
  if(d.lang){
    const next=d.lang==='en';if(next===en)return;
    en=next;pref('lang',d.lang);chrome();navigate(true,true);return;
  }
  if(b.matches('a[href^="#"]')&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){
    event.preventDefault();
    if(location.hash!==b.hash){
      if(route==='home'&&projects.some(p=>b.hash==='#'+p.id))history.replaceState({restore:true},'');
      history.pushState(null,'',b.hash);
    }
    navigate();return;
  }
  switch(d.action){
    case 'menu':menu(!head.classList.contains('expanded'));break;
    case 'settings':showSettings();break;
    case 'close':b.closest('dialog')?.close();break;
    case 'portal':portal(b);break;
    case 'tour':touring?stopTour():beginTour();break;
    case 'intro':opening();break;
    case 'motion':pref('motion',quiet?'on':'off');motionChange();break;
    case 'sound':
      sound=ambience.blocked||!sound;
      if(sound&&!volume){
        volume=15;pref('volume',15);ambience.volume(.15);
        if($('#volume')){$('#volume').value=15;$('#settings output').value='15%'}
      }
      audio();break;
    case 'cinema':cinematic(!cinema);break;
    case 'top':scrollTo({top:0,behavior:quiet?'instant':'smooth'});break;
  }
});
intro.onclick=skip;intro.onwheel=skip;intro.ontouchmove=skip;
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('dialog[open]')){
    if(cinema)cinematic(false);
    if(head.classList.contains('expanded')){menu(false);$('#menu').focus()}
  }
});
motion.addEventListener('change',motionChange);
history.scrollRestoration='manual';
window.addEventListener('hashchange',()=>{if(cinema)cinematic(false);skip();settings.close();vault.close();menu(false);navigate()});
apply();chrome();navigate();
if(cfg.intro&&!quiet&&!pref('intro2',undefined,true)&&(!location.hash||location.hash==='#home'))opening();
function tick(){
  if(lightFor(theme)!==body.dataset.light){apply();refreshScene?.()}
  if(settings.open)updateWallpaper();
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
setInterval(tick,30000);
})();
