/* CTS UI locales 2.6 */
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
// Manual world choice survives updates. Auto uses the visitor's device clock only.
function localWorld(){
  const h=new Date().getHours();
  return Object.entries(worlds).find(([,w])=>w.hours?.some(([start,end])=>h>=start&&h<end))?.[0]||cfg.theme;
}
// A shared scene applies to this visit only, never overwriting the visitor's preference.
const linked=new URL(location.href).searchParams.get('world');
const sharedWorld=Object.hasOwn(worlds,linked)?linked:null;
function clearWorldLink(){
  const url=new URL(location.href);
  if(!url.searchParams.has('world'))return;
  url.searchParams.delete('world');
  history.replaceState(history.state,'',url);
}
let autoWorld=!sharedWorld&&saved==='auto', lastHourWorld=localWorld();
let theme=sharedWorld||(autoWorld?lastHourWorld:Object.hasOwn(worlds,saved)?saved:cfg.theme), en=html.lang!=='pl',
    quiet=motion.matches||pref('motion')==='off'||!!navigator.connection?.saveData,
    sound=pref("music")==="on", cinema=false, route, cleanup, rings=0, ringTimer, introTimer, switching=false;
const qualities=['auto','eco','balanced','cinematic'], lighting=['classic','auto','dawn','day','dusk','night'];
let quality=qualities.includes(pref('quality'))?pref('quality'):cfg.quality,
    daylight=lighting.includes(pref('light'))?pref('light'):(cfg.daylight?'auto':'classic'),
    volume=Math.max(0,Math.min(100,Number(pref('volume')??15))),
    refreshScene, endObservatory, backTo, transit, audioError=false;
ambience.volume(volume/100);
function resolvedQuality(){
  if(quality!=='auto')return quality;if(C26.eco)return 'eco';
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
  if(portrait&&worlds[key].mobile)return worlds[key].mobile;
  const light=lightFor(key);
  return worlds[key].lights?.[light]||worlds[key].image||key+'.webp';
}
const t=(pl,eng)=>en?eng:pl, tr=a=>esc(a?.[+en]);
const paths={
  share:'M12 15V2m-5 5 5-5 5 5M5 10H3v11h18V10h-2',
  film:'M2 5h20v14H2zM10 9l5 3-5 3Z',
  clock:'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0',
  up:'M5 19 19 5M5 5h14v14',down:'M12 2v19M4 13l8 8 8-8',
  back:'M12 22V3M4 11l8-8 8 8',close:'M5 5l14 14M19 5 5 19',
  eye:'M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5',
  audio:'M2 10v4M7 6v12M12 2v20M17 7v10M22 10v4',
  muted:'M2 10v4M7 7v10M12 4v16M17 10l5 5m0-5-5 5',
  menu:'M2 8h20M2 16h20',download:'M12 2v14M6 10l6 6 6-6M3 17v4h18v-4',
  check:'M4 12l5 5L20 6',chevron:'M5 9l7 7 7-7'
};
const icon=k=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const logo=()=>cfg.logo || cfg.short!=='HT'
  ? `<img src="${esc(cfg.logo||'ht-mark.svg')}" alt="">${esc(cfg.short)}`
  : '<span class="silver-logo" aria-hidden="true"><span class="disc"></span><span class="letters"></span></span>';
const link=(id,text)=>`<a href="#${id}">${text}</a>`;
const btn=(action,title,graphic,cls='tool')=>`<button type="button" class="${cls}" data-action="${action}" title="${title}" aria-label="${title}">${icon(graphic)}</button>`;
let stopFinale;
function chrome(){
  stopFinale?.();
  head.classList.remove('expanded');

  head.classList.toggle('floating',(!route||route==='home')&&scrollY<75);
  head.innerHTML=`<a href="#home" class="brand" aria-label="${esc(cfg.brand)}">${logo()}</a>
  <nav id="nav" aria-label="${t('Główne',window.L26("Main","Hauptmenü","Hoofdmenu"))}">${link('projects',t('Projekty',window.L26("Projects","Projekte","Projecten")))}${link('studio','Studio')}${link('journal',t('Dziennik',window.L26("Journal","Tagebuch","Dagboek")))}${link('media',window.L26("Media","Medien","Media"))}${link('contact',t('Kontakt',window.L26("Contact","Kontakt","Contact")))}</nav>
  <button data-action="sound" class="quickSound" hidden></button>
  <button id="pickTheme" data-action="settings" aria-haspopup="dialog" aria-controls="settings" title="${t('Motywy i ustawienia',window.L26("Themes and settings","Welten und Einstellungen","Werelden en instellingen"))}" aria-label="${t('Motywy i ustawienia',window.L26("Themes and settings","Welten und Einstellungen","Werelden en instellingen"))}"><i></i><span>${worlds[theme].name}</span>${icon('chevron')}</button>
  ${Locale26.header()}
  <button id="menu" aria-label="${window.L26('Menu','Menü','Menu')}" aria-expanded="false" aria-controls="nav" data-action="menu">${icon('menu')}</button>`;
  foot.innerHTML=`<div class="footTop"><div><p class="kicker">${t('Kontakt',window.L26("Contact","Kontakt","Contact"))} &nbsp; / &nbsp; ${esc(cfg.author)}</p>
  <h2>${tr(cfg.motto)}</h2></div><div class="links"><button type="button" class="send-icon" data-action="share" aria-label="${t('Udostępnij',window.L26("Share","Teilen","Delen"))}" title="${t('Udostępnij',window.L26("Share","Teilen","Delen"))}">${icon('share')}<span>${t('Udostępnij',window.L26("Share","Teilen","Delen"))}</span></button>${cfg.email?`<a href="mailto:${esc(cfg.email)}">${esc(cfg.email)} ${icon('up')}</a>`:''}<a href="${esc(cfg.github)}" target="_blank" rel="noopener noreferrer">GitHub ${icon('up')}</a></div></div>
  ${finaleHTML(en)}
  <p class="studio-signature" lang="${window.L26("en","de","nl")}">${window.L26("One human. Multiple intelligences. Infinite worlds.","Ein Mensch. Viele Intelligenzen. Unendliche Welten.","Eén mens. Vele intelligenties. Oneindig veel werelden.")}</p>
  ${CTSHub.footer(en)}
  <div class="footBottom"><button class="brand" data-action="intro" aria-label="${t('Powtórz intro',window.L26("Replay intro","Intro wiederholen","Intro opnieuw afspelen"))} · ${esc(cfg.short)}" title="${t('Powtórz intro',window.L26("Replay intro","Intro wiederholen","Intro opnieuw afspelen"))}">${logo()}</button><small>© ${new Date().getFullYear()} ${esc(cfg.brand)} · v${esc(cfg.version)}</small>
  <button data-action="settings">${t('Wygląd i tapety',window.L26("Themes & wallpapers","Welten und Hintergründe","Werelden en achtergronden"))}</button>
  <button data-action="motion"></button>${btn('top',t('Na górę',window.L26("Back to top","Nach oben","Naar boven")),'back')}</div>`;
  foot.querySelector('.hq-foot').insertAdjacentHTML('beforeend','<button class="my26-open" data-go26="home">My HT ↗</button>');
  Signature.footer(en);
  stopFinale=startFinale(en);
  const nav=$('#nav');
  const focusLink=e=>{
    if(!e.target.matches('a'))return;
    nav.style.setProperty('--pin',Array.from(nav.children).indexOf(e.target));
  };
  nav.onpointerover=nav.onfocusin=focusLink;
  nav.onpointerleave=nav.onfocusout=()=>nav.style.removeProperty('--pin');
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
  html.dataset.light=body.dataset.light=lightFor(theme);
  Signature.icon(w.color);
  updateDock();
  if(!cinema)body.dataset.quality=resolvedQuality();
}
function home(){
  return `<section id="home">
  <div class="vista"><img class="sceneArt" src="${panorama(theme)}" fetchpriority="high" alt=""><canvas aria-hidden="true"></canvas>
  <button class="portal" data-action="portal" aria-label="${t('Pierścień HT',window.L26("HT ring","HT-Ring","HT-ring"))}"></button></div>
  <div class="heroCopy"><h1${cfg.brand==='Hidden Tomorrow Studio'?' class="silver-title"':''}>${esc(cfg.brand).split(' ').join('<br>')}<span>.</span></h1>
  <a class="explore" href="#studio">${t('Poznaj studio',window.L26("About the studio","Über das Studio","Over de studio"))} ${icon('down')}</a></div>
  ${worldDock()}
  <div class="sceneTools">${btn('screen',t('Tryb kinowy · stuknij ekran, aby wrócić',window.L26("Cinema mode · tap to return","Kinomodus · Zum Zurückkehren tippen","Bioscoopmodus · Tik om terug te gaan")),'film')}${btn('cinema',t(window.L26("HT Observatory","HT-Observatorium","HT-observatorium"),window.L26("HT Observatory","HT-Observatorium","HT-observatorium")),'eye')}</div>
  </section>
  <nav class="chapterRail" aria-label="${t('Sekcje strony',window.L26("Page chapters","Seitenabschnitte","Onderdelen van de pagina"))}">
    ${[['home',t('Światy',window.L26("Worlds","Welten","Werelden"))],['projects',t('Projekty',window.L26("Projects","Projekte","Projecten"))],...(game?[['production','Rainpunk']]:[]),['studio','Agent K'],['journal',t('Dziennik',window.L26("Journal","Tagebuch","Dagboek"))],['contact',t('Kontakt',window.L26("Contact","Kontakt","Contact"))]].map(([id,label])=>`<a href="#${id}" aria-label="${label}"><span>${label}</span></a>`).join('')}
  </nav>
  <section id="projects">
  ${collectionHTML(en)}
  ${game?`<a id="production" class="flag" href="#rainpunk"><img loading="lazy" decoding="async" src="${esc(game.banner||'rain.webp')}" alt=""><canvas aria-hidden="true"></canvas>
  <div><p class="kicker">${tr(game.status)}</p><h2>${esc(game.name)}</h2></div><span class="launch">${icon('up')}</span></a>`:''}
  ${game?rainProgressHTML(en):''}
  </section>
  ${apartmentHTML(en)}
  <section id="journal"><div class="kicker logLabel">03 &nbsp; / &nbsp; ${t("Zapiski ze studia",window.L26("Studio notes","Notizen aus dem Studio","Notities uit de studio"))}</div><div class="sectionHead"><h2>${t('Dziennik',window.L26("Journal","Tagebuch","Dagboek"))}<span>.</span></h2><button class="pulse" data-pulse aria-haspopup="dialog"><i></i>Studio Pulse</button></div>
  <div class="columns"><div class="notes">${cfg.notes.map(n=>`<details><summary><span class="kicker"><time datetime="${n.date}">${n.date.split('-').reverse().join('.')}</time> &nbsp; / &nbsp; ${esc(n.category)}</span><strong>${tr(n.title)}</strong>${icon('chevron')}</summary><p>${tr(n.body)}</p><a class="explore" href="#${n.link}">${t('Zobacz',window.L26("Explore","Entdecken","Ontdek meer"))} ${icon('up')}</a></details>`).join('')}<a class="explore hq-log" href="#timeline">${t('Historia studia',window.L26("Studio timeline","Studiogeschichte","Studiogeschiedenis"))} ${icon('up')}</a></div>
  <div class="statusList">${projects.map(p=>`<a href="#${esc(p.id)}"><strong>${esc(p.name)}</strong><span>${p===game?t('W produkcji',window.L26("In development","In Entwicklung","In ontwikkeling")):tr(p.status)}${Number.isFinite(p.progress)?' · '+p.progress+'%':''}</span>${icon('up')}</a>`).join('')}</div></div></section>`;
}
function startHome(){
  const vista=$('.vista'), art=$('.sceneArt'), hit=$('.vista .portal');
  let point, layer;
  function fit(){
    const w=vista.clientWidth,h=vista.clientHeight, mobile=!cinema&&w/h<1.48;
    head.style.setProperty('--heroHeight',h+'px');
    const portrait=worlds[theme].portrait&&narrow();
    const [u,v,r]=portrait?worlds[theme].portrait:worlds[theme].center;
    const source=panorama(theme);
    if(art.getAttribute('src')!==source)art.src=source;
    const ratio=portrait?(worlds[theme].portraitRatio||1):(worlds[theme].ratio||2.4);
    const height=Math.max(w/ratio,h*(mobile?(portrait?.68:.615):1)),width=height*ratio;
    const x=Math.min(0,Math.max(w-width,(portrait?.50:cinema&&w<h?.51:mobile?.59:w>=981?.663:.707)*w-u*width));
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
    layer=window.atmosphere($('.vista canvas'),worlds[theme].effect||theme,()=>point);
  };
  refreshScene();
  const stopCollection=startCollection(en);
  const stopCarousel=window.CTSCarousel.mount($("#projects"),en,backTo?.id);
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
  return ()=>{refreshScene=null;stopPosters();stopCarousel?.();stopCollection?.();ro.disconnect();stopApartment();stopDock();layer();rain?.()};
}
function updateWallpaper(){
  const link=$('[data-skin=genesis]+a');
  if(!link)return;
  const e=$('[data-skin=eclipse]+a');
  if(e){
    e.href=panorama('eclipse');
    e.download='HT-'+e.href.split('/').pop();
  }
  link.href=panorama('genesis');
  const current=$('[data-skin=genesis] img');
  current.src=link.href;
  $('#nowLight').textContent=lightName();
  $('.localTime time').textContent=new Date().toLocaleTimeString(html.lang,{hour:'2-digit',minute:'2-digit'});
  for(const button of $$('.skins [data-skin]')){
    const active=button.dataset.skin===theme;
    button.setAttribute('aria-pressed',String(active));
    button.querySelector('svg')?.remove();
    if(active)button.insertAdjacentHTML('beforeend',icon('check'));
  }
  link.download='HT-'+link.href.split('/').pop();
}
function showSettings(){
  stopTour();
  settings.setAttribute('aria-labelledby','themeHeading');
  settings.innerHTML=`<div class="dialogHead"><h2 id="themeHeading">${t('Wybierz świat',window.L26("Choose a world","Welt wählen","Kies een wereld"))}</h2>${btn('close',t('Zamknij',window.L26("Close","Schließen","Sluiten")),'close')}</div>
  <button type="button" class="localTime" data-action="automatic" aria-pressed="${autoWorld}">${icon('clock')} <span>${t('Świat według godziny',window.L26("Match local time","Welt nach Ortszeit","Wereld op basis van lokale tijd"))}</span><time></time><i></i></button>
  <div class="skins">${Object.entries(worlds).map(([id,w])=>`<div><button data-skin="${id}" aria-pressed="${id===theme}"><img src="${esc(w.image||id+'.webp')}" alt=""><strong>${w.name}${id==='eclipse'?'<small class="seal" lang="'+window.L26('en','de','nl')+'">'+window.L26('Studio Signature','Handschrift des Studios','Handtekening van de studio')+'</small>':''}</strong>${id===theme?icon('check'):''}</button>
  <a download="HT-${id}.webp" href="${esc(w.image||id+'.webp')}" title="${t('Pobierz tapetę',window.L26("Download wallpaper","Hintergrundbild herunterladen","Achtergrond downloaden"))} · ${w.name}" aria-label="${t('Pobierz tapetę',window.L26("Download wallpaper","Hintergrundbild herunterladen","Achtergrond downloaden"))} · ${w.name}">${icon('download')}</a></div>`).join('')}</div>
  <div class="prefRows">
  <label for="lightSelect">Genesis · ${t('Światło',window.L26("Light","Licht","Licht"))}<small id="nowLight"></small></label>
  <select id="lightSelect">${lighting.map((v,i)=>`<option value="${v}" ${daylight===v?'selected':''}>${t(['Klasyczne','Pora dnia','Świt','Dzień','Zachód','Noc'][i],[window.L26("Classic","Klassisch","Klassiek"),window.L26("Local time","Ortszeit","Lokale tijd"),window.L26("Dawn","Morgengrauen","Dageraad"),window.L26("Day","Tag","Dag"),window.L26("Sunset","Sonnenuntergang","Zonsondergang"),window.L26("Night","Nacht","Nacht")][i])}</option>`).join('')}</select>
  <label for="qualitySelect">${t('Jakość',window.L26("Quality","Qualität","Kwaliteit"))}</label>
  <select id="qualitySelect">${qualities.map((v,i)=>`<option value="${v}" ${quality===v?'selected':''}>${['Auto',window.L26("Eco","Öko","Eco"),window.L26("Balanced","Ausgewogen","Evenwichtig"),window.L26("Cinematic","Kino","Filmisch")][i]}</option>`).join('')}</select>
  <button data-action="motion"></button><span class="reduceHelp">${motion.matches?t('Ustawienia systemu',window.L26("System setting","Systemeinstellung","Systeeminstelling")):''}</span>
  <button data-action="sound" class="musicSwitch"></button><div class="rangeRow"><input id="volume" type="range" min="0" max="100" step="1" value="${volume}" aria-label="${t('Głośność',window.L26("Volume","Lautstärke","Volume"))}"><output for="volume">${volume}%</output></div>
  </div><button class="send-scene"  data-action="share-world">${icon('share')}${t('Udostępnij świat',window.L26("Share world","Welt teilen","Wereld delen"))} · ${worlds[theme].name}</button><div class="prefFooter"><small id="audioInfo" role="status"></small><span>${t('Tapety',window.L26("Wallpapers","Hintergründe","Achtergronden"))} ${icon('download')}</span></div>`;
  updateWallpaper();motionUI();soundUI();settings.showModal();
}
document.addEventListener('input',e=>{
  if(!e.target.matches('#volume,[data-level]'))return;
  volume=+e.target.value;pref('volume',volume);ambience.volume(volume/100);
  if((volume>0)!==sound||ambience.blocked){sound=volume>0;audio()}
  else soundUI();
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
    b.textContent=t('Animacje',window.L26("Motion","Animationen","Animaties"))+' · '+(quiet?t('wył.',window.L26("off","aus","uit")):t('wł.',window.L26("on","an","aan")));
    b.setAttribute('aria-pressed',String(!quiet));b.disabled=motion.matches;
  });
}
function soundUI(){
  const blocked=ambience.blocked, gameAudio=route==='rainpunk';
  CTSPlayer.update({t,icon,volume,blocked,playing:sound&&!blocked,muted:pref('music')==='off',
    key:gameAudio?'rain':theme,world:gameAudio?'Rainpunk 2091':worlds[theme].name,
    title:gameAudio?'Warsaw After Dark':worlds[theme].track||worlds[theme].name,error:audioError});
}
let showTrack=null;
function audio(){
  pref('music',sound?'on':'off');
  audioError=false;
  ambience.focus(showTrack||route==='home'||route==='rainpunk'?1:.38);
  if(!sound)ambience.stop();
  else ambience.play(showTrack||(route==='rainpunk'?'rain':theme)).catch(()=>{sound=false;audioError=true;soundUI()});
  soundUI();
}
function musicChoice(on){
  sound=on;
  if(sound&&!volume){
    volume=15;pref('volume',15);ambience.volume(.15);
  }
  audio();
}
window.addEventListener('cts-audio',soundUI);
function cinematic(value,plain=false,transfer=false){
  if(route!=='home')return;
  stopTour();
  const pure=value?plain:body.classList.contains('screen-only');
  cinema=value;body.classList.toggle('cinema',value);
  body.classList.toggle('screen-only',value&&pure);
  $('.portal').inert=value&&pure;
  if(value&&pure)document.activeElement?.blur();
  [head,foot,$('#projects'),$('#studio'),$('#journal'),$('.heroCopy')].forEach(el=>el.inert=value);
  const b=$('[data-action=cinema]');
  b.innerHTML=icon(value?'close':'eye');
  b.title=value?t('Zakończ pokaz',window.L26("Exit cinema","Kinomodus verlassen","Bioscoopmodus afsluiten")):window.L26("HT Observatory","HT-Observatorium","HT-observatorium");
  b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',value);
  if(value){
    window.scrollTo(0,0);
    CTSPlayer.close();
    endObservatory=window.observatory({en,theme,worlds,pure,change:changeWorld,exit:()=>cinematic(false)});C26.cinema(pure);
  }else{endObservatory?.(transfer);endObservatory=null}
  track();soundUI();
  if(pure&&!value)$('[data-action=screen]').focus({preventScroll:true});
  if(!pure)b.focus({preventScroll:true});
}
function portal(point){
  clearTimeout(ringTimer);
  if(!quiet)point?.animate([{boxShadow:'0 0 0 0 transparent'},{boxShadow:'0 0 38px 7px var(--accent)'},{boxShadow:'0 0 0 0 transparent'}],{duration:540});
  if(++rings<3){ringTimer=setTimeout(()=>rings=0,2000);return}
  rings=0;
  vault.innerHTML=`${btn('close',t('Zamknij',window.L26("Close","Schließen","Sluiten")),'close')}<div><p class="kicker">HT / ${t('Archiwum wewnętrzne',window.L26("Internal archive","Internes Archiv","Intern archief"))}</p><h2>${window.L26("Project 00","Projekt 00","Project 00")}</h2><p>${t('Dostęp przyznany',window.L26("Access granted","Zugriff gewährt","Toegang verleend"))}</p><p>${t('Coś już się obudziło.',window.L26("Something is already awake.","Etwas ist schon wach.","Er is al iets wakker."))}</p></div>`;
  vault.showModal();
}
const legacy=['story','world','cast','shots','rp-log'];
function navigate(force=false,keep=false){
  let id=location.hash.slice(1)||'home';
  if(id==='joy')id='joi';
  const p=projects.find(x=>x.id===id)||(legacy.includes(id)?game:null);
  const hub=id==='media'||id==='timeline';
  const next=p?.id||(hub?id:'home'), changed=route!==next, y=scrollY;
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
    if(p?.color)head.style.setProperty("--ink",p.color);else head.style.removeProperty("--ink");
    main.innerHTML=hub?CTSHub.html(id,en):p?(p===game?rainHTML(p,en):dossierHTML(p,en)):home();
    if(p){
      const anchor=$(p===game?'#rp-log':'.dx-about');
      anchor.insertAdjacentHTML('afterend',projectRoadmap(p,en));
    }
    if(p===game&&game){
      const label=t('Muzyka i deszcz',window.L26("Music and rain","Musik und Regen","Muziek en regen"));
      $('.rp-hero').insertAdjacentHTML('beforeend','<div class="sceneTools" style="top:22px;bottom:auto">'+btn('sound',label,'muted')+'</div>');
    }
    $$('.notes details').forEach((el,i)=>el.open=!!opened[i]);
    cleanup=hub?CTSHub.start(id,en):p?(p===game?startRain(p,en):startDossier(p,en)):startHome();
    document.title=(hub?CTSHub.title(id,en)+' • ':p?p.name+' • ':'')+cfg.brand;
    C26.route(route,theme);if(changed)Signature.visit(route,theme);
    if(changed&&sound)audio();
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
  return t(['Klasyczne','Pora dnia','Świt','Dzień','Zachód','Noc'][i],[window.L26("Classic","Klassisch","Klassiek"),window.L26("Local time","Ortszeit","Lokale tijd"),window.L26("Dawn","Morgengrauen","Dageraad"),window.L26("Day","Tag","Dag"),window.L26("Sunset","Sonnenuntergang","Zonsondergang"),window.L26("Night","Nacht","Nacht")][i]);
}
function worldDock(){
  return `<div class="worldDock" role="group" aria-label="${t('Odkryj światy',window.L26("Explore worlds","Welten entdecken","Verken de werelden"))}">
  ${ids.map(id=>`<button type="button" class="worldKey" aria-pressed="${theme===id}" data-world="${id}" aria-label="${worlds[id].name}" title="${worlds[id].name}"><img alt="" src="${esc(worlds[id].thumb||'thumb-'+id+'.webp')}" width="46" height="46"></button>`).join('')}
  <span class="worldName" aria-live="polite"></span>
  <button type="button" data-action="tour" class="tour"></button></div>`;
}
function updateDock(){
  const dock=$('.worldDock');if(!dock)return;
  for(const btn of dock.querySelectorAll('[data-world]'))btn.setAttribute('aria-pressed',String(btn.dataset.world===theme));
  const toggle=dock.querySelector('.tour');
  toggle.title=touring?t('Zatrzymaj pokaz światów',window.L26("Stop the world tour","Weltenreise beenden","Stop de wereldreis")):t('Odtwórz pokaz światów',window.L26("Play the world tour","Weltenreise starten","Start de wereldreis"));
  toggle.setAttribute('aria-label',toggle.title);
  toggle.setAttribute('aria-pressed',String(touring));
  toggle.innerHTML=touring?'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 3h3v10H4zm5 0h3v10H9z"/></svg>':'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2l10 6-10 6z"/></svg>';
  toggle.insertAdjacentHTML('beforeend',`<span class="full">${touring?t('Zatrzymaj',window.L26("Stop tour","Reise beenden","Reis stoppen")):t('Pokaz światów',window.L26("World tour","Weltenreise","Wereldreis"))}</span><span class="brief">${touring?window.L26("Stop","Stopp","Stop"):t('Pokaz',window.L26("Tour","Tour","Tour"))}</span>`);
  dock.querySelector('.worldName').textContent=worlds[theme].name;
}
let progressAnim;
function stopTour(){
  if(!touring)return;
  progressAnim?.cancel();clearTimeout(tourTimer);touring=false;remaining=0;tourVersion++;
  updateDock();
}
function scheduleTour(ms){
  clearTimeout(tourTimer);remaining=ms;
  if(!touring||document.hidden)return;
  deadline=performance.now()+ms;
  if(progressAnim?.playState==='paused')progressAnim.play();
  else{
    progressAnim?.cancel();
    progressAnim=$('.tour')?.animate([{'--sweep':'0%'},{'--sweep':'100%'}],{duration:ms,fill:'forwards'});
  }
  tourTimer=setTimeout(async()=>{
    remaining=0;
    if(document.hidden||scrollY>5||cinema||route!=='home'||$('dialog[open]'))return stopTour();
    const version=tourVersion;
    const next=ids[(ids.indexOf(theme)+1)%ids.length];
    await changeWorld(next,true);
    if(version!==tourVersion)return;
    if(++tourIndex>=ids.length||next!==theme)stopTour();
    else scheduleTour(cfg.tour.step);
  },ms);
}
function beginTour(first=false){
  if(cinema||switching||route!=='home')return;
  touring=true;tourIndex=0;tourVersion++;
  scheduleTour(first?cfg.tour.first:1100);
  updateDock();
}
function startDock(){
  const hero=$('#home'), dock=$('.worldDock');
  const ctrl=new AbortController(), options={signal:ctrl.signal,passive:true};
  let touch;
  hero.addEventListener('touchstart',ev=>{
    touch=!body.classList.contains("screen-only")&&ev.touches.length===1&&!ev.target.closest('a,button:not(.portal),select,.observatory')?ev.touches[0]:null;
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
    if(document.hidden){progressAnim?.pause();clearTimeout(tourTimer);remaining=Math.max(200,deadline-performance.now())}
    else scheduleTour(remaining);
  },options);
  window.addEventListener('scroll',()=>{if(scrollY>5)stopTour()},options);
  const first=!pref('universe:tour')&&autoWorld&&!quiet&&(!location.hash||location.hash==='#home');
  if(first){
    pref('universe:tour','seen');dock.classList.add('discover');
    beginTour(true);
  }
  updateDock();
  return ()=>{ctrl.abort();stopTour()};
}
async function changeWorld(key,automatic=false){
  if(!Object.hasOwn(worlds,key)||body.classList.contains('screen-only'))return;
  if(!automatic){
    stopTour();settings.close();pref('universe:tour','seen');
    clearWorldLink();autoWorld=false;
    if(theme!==key&&!quiet&&matchMedia('(pointer:coarse)').matches)navigator.vibrate?.(9);
  }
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
    const firstManual=!automatic&&!Locale26.read('worlds',[]).includes(key);
    const before=theme;
    if(animated){
      mask.dataset.to=key;mask.dataset.from=before;mask.dataset.light=lightFor(key);
      passage=window.passage(mask,stage,before,key);
      await passage.cover();
    }
    if(automatic&&tourVersion!==version)return;
    theme=key;C26.world(key);if(!automatic){pref('appearance:v2',key);Signature.world(key)}apply();
    refreshScene?.();
    if(sound)audio();
    if(animated&&stage.isConnected)await passage.reveal();
    else if(!quiet)main.animate([{opacity:.63},{opacity:1}],{duration:380});
    if(firstManual)window.Identity31?.discovered();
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
  const sequence=[small,{...outer,offset:reverse?.32:.68},{...outer,opacity:0,transform:'scale(1.055)'}];
  transit=el.animate(reverse?sequence.reverse():sequence,{duration:690,easing:'cubic-bezier(.25,.68,.26,1)'});
  transit.finished.catch(()=>{}).finally(()=>el.remove());
}
function bounds(el){
  if(!el)return;
  el=el.querySelector('.poster')||el;
  const r=el.getBoundingClientRect();
  if(!r.width||!r.height||r.right<=0||r.left>=innerWidth||r.bottom<head.offsetHeight||r.top>innerHeight)return;
  return {top:r.top,left:r.left,width:r.width,height:r.height,src:el.querySelector('img')?.src};
}
function scrollState(){
  const home=$('#home');
  if(scrollY>5)stopTour();
  if(!home||cinema||quiet||body.dataset.quality==='eco')return;
  const f=Math.min(1,Math.max(0,scrollY/home.clientHeight));
  home.style.setProperty('--progress',f);
  for(const area of [$('.collection'),$('#journal')]){
    const r=area.getBoundingClientRect();
    if(r.bottom>0&&r.top<innerHeight)area.style.setProperty('--drift',Math.round((r.top-innerHeight)/(innerHeight+r.height)*58)+'px');
  }
}
let scrollFrame=0;
function track(){
  if(scrollFrame)return;
  scrollFrame=requestAnimationFrame(()=>{
    scrollFrame=0;scrollState();
    let active=route==='home'?'home':route==='media'||route==='timeline'?'media':'projects';
    const y=head.offsetHeight+innerHeight*.28;
    if(scrollY+innerHeight>=html.scrollHeight-4)active='contact';
    else for(const id of ['projects','production','studio','journal','contact']){
      if(document.getElementById(id)?.getBoundingClientRect().top<=y)active=id;
    }
    const ratio=scrollY/Math.max(1,html.scrollHeight-innerHeight);
    head.style.setProperty('--read',Math.min(1,Math.max(0,ratio)));
    Signature.progress(ratio,!cinema&&scrollY>innerHeight*.95);
    const rail=$('.chapterRail');
    if(rail){
      const arrow=$('.cs-next')?.getBoundingClientRect();
      const near=arrow&&arrow.width&&Math.abs(arrow.top+arrow.height/2-innerHeight/2)<rail.offsetHeight/2+30;
      rail.style.top=near?(arrow.top+arrow.height/2<innerHeight*0.5?'77%':'25%'):'';
      rail.inert=cinema||scrollY<90;
      rail.classList.toggle('visible',!rail.inert);
      for(const a of rail.children){
        if(a.hash==='#'+active)a.setAttribute('aria-current','location');
        else a.removeAttribute('aria-current');
      }
    }
    if(active==='production')active='projects';
    for(const a of $$('#nav a')){
      if(a.hash==='#'+active)a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    }
    const floating=route==='home'&&scrollY<75;
    head.classList.toggle('scrolled',!floating);
    head.classList.toggle('floating',floating);

  });
}
window.addEventListener('scroll',track,{passive:true});
window.addEventListener('resize',track);
function skip(){
  clearTimeout(introTimer);
  if(intro.open){
    intro.close();
    if(ambience.blocked||!sound)CTSPlayer.suggest();
  }
}
function opening(){
  const ask=pref('music')===null;
  intro.classList.toggle('aud-invite',ask);
  intro.classList.remove('aud-hold');
  intro.style.setProperty('--intro-view','url("'+panorama(theme)+'")');
  intro.setAttribute('aria-label',cfg.brand);
  intro.innerHTML=`<div class="wordmark"><span class="brand">${logo()}</span>
    ${ask?`<div class="aud-choice">
      <small>${t('Najlepiej w słuchawkach',window.L26("Best with headphones","Am besten mit Kopfhörern","Het mooist met een koptelefoon"))}</small>
      <button type="button" data-intro="on">${icon('audio')} ${t('Wejdź z muzyką',window.L26("Enter with music","Mit Musik starten","Start met muziek"))}</button>
      <button type="button" data-intro="off">${t('Kontynuuj bez dźwięku',window.L26("Continue without sound","Ohne Ton fortfahren","Ga verder zonder geluid"))}</button>
      </div>`:''}</div><button type="button">${t('Pomiń',window.L26("Skip","Überspringen","Overslaan"))} ${icon('up')}</button>`;
  intro.showModal();if(sound)ambience.logo();
  introTimer=setTimeout(skip,ask?5700:quiet?900:3500);pref('intro233','1',true);
}
intro.onkeydown=e=>{
  if(e.key==='Tab'&&intro.classList.contains('aud-invite')){
    clearTimeout(introTimer);intro.classList.add('aud-hold');
  }
};
function menu(open){
  head.classList.toggle('expanded',open);
  $('#menu').setAttribute('aria-expanded',open);
  $('#menu').innerHTML=icon(open?'close':'menu');
  if(open){
    stopTour();
    $('#nav a').focus({preventScroll:true});
  }
}
document.addEventListener('focusin',e=>{
  if(head.classList.contains('expanded')&&!head.contains(e.target))menu(false);
});
// Preserve the native pointer. Only draw a thin light around interactive art.
const pointerLight=document.createElement('i');
pointerLight.className='pointerLight';
pointerLight.setAttribute('aria-hidden','true');
body.append(pointerLight);
let litTarget;
function clearLight(){
  litTarget=null;
  pointerLight.classList.remove('lit');
}
document.addEventListener('pointermove',ev=>{
  if(ev.pointerType!=='mouse'||quiet||cinema||body.dataset.quality==='eco')return clearLight();
  const el=ev.target.closest('.poster,.flag,.end-gate,.vista .portal');
  if(!el){if(litTarget)clearLight();return}
  pointerLight.style.transform='translate3d('+ev.clientX+'px,'+ev.clientY+'px,0)';
  if(el!==litTarget){litTarget=el;pointerLight.classList.add('lit')}
},{passive:true});
document.addEventListener('pointerleave',clearLight);
document.addEventListener('pointerdown',clearLight);
window.addEventListener('scroll',clearLight,{passive:true});
window.addEventListener('blur',clearLight);
function motionChange(){
  if(cinema)cinematic(false);
  quiet=motion.matches||pref('motion')==='off';
  apply();motionUI();if(route==='home')navigate(true,true);
}
document.addEventListener('click',event=>{
  if(event.target===settings||event.target===vault){event.target.close();return}
  const b=event.target.closest('button,a');
  if(!b){if(head.classList.contains('expanded'))menu(false);return}
  const d=b.dataset;
  if(d.action!=='menu'&&head.classList.contains('expanded'))menu(false);
  if(d.skin||d.world){changeWorld(d.skin||d.world);return}
  if(d.lang){
    const next=d.lang==='en';if(next===en)return;
    en=next;pref('lang',d.lang);chrome();navigate(true,true);return;
  }
  if(b.matches('a[href^="#"]')&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){
    event.preventDefault();
    if(b.closest('#nav,.chapterRail')&&route==='home')document.getElementById(b.hash.slice(1))?.setAttribute('tabindex','-1');
    if(location.hash!==b.hash){
      if(route==='home'&&projects.some(p=>b.hash==='#'+p.id))history.replaceState({restore:true},'');
      history.pushState(null,'',b.hash);
    }
    navigate();
    if(b.closest('#nav,.chapterRail'))document.getElementById(b.hash.slice(1))?.focus({preventScroll:true});
    return;
  }
  switch(d.action){
    case 'automatic':
      clearWorldLink();autoWorld=!autoWorld;
      pref('appearance:v2',autoWorld?'auto':theme);
      b.setAttribute('aria-pressed',String(autoWorld));
      if(autoWorld){
        lastHourWorld=localWorld();
        settings.close();
        changeWorld(lastHourWorld,true);
      }
      break;
    case 'menu':menu(!head.classList.contains('expanded'));break;
    case 'settings':showSettings();break;
    case 'close':b.closest('dialog')?.close();break;
    case 'portal':portal(b);break;
    case 'tour':touring?stopTour():beginTour();break;
    case 'intro':opening();break;
    case 'motion':pref('motion',quiet?'on':'off');motionChange();break;
    case 'sound':
      if(b.classList.contains('quickSound')){
        if(!sound||ambience.blocked)musicChoice(true);
        CTSPlayer.toggle(b);
      }else musicChoice(ambience.blocked||!sound);
      break;
    case 'screen':cinematic(true,true);break;
    case 'share-world':case 'share':
      Signature.share(d.action==='share-world'?'world':route,theme,en);
      break;
    case 'cinema':cinematic(!cinema);break;
    case 'top':scrollTo({top:0,behavior:quiet?'instant':'smooth'});break;
  }
});
intro.onclick=e=>{
  const choice=e.target.closest('button')?.dataset.intro;
  if(choice)musicChoice(choice==='on');
  skip();
};
intro.onwheel=skip;intro.ontouchmove=skip;
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('dialog[open]')){
    if(cinema)cinematic(false);
    if(head.classList.contains('expanded')){menu(false);$('#menu').focus()}
  }
});
motion.addEventListener('change',motionChange);
history.scrollRestoration='manual';
window.addEventListener('hashchange',()=>{if(cinema)cinematic(false);skip();$('#send').close();settings.close();vault.close();menu(false);navigate()});
window.Deck26={
 toggle:musicChoice, get active(){return sound},get theme(){return theme},get cinema(){return cinema},
 get busy(){return switching||touring},get quality(){return quality},
 chooseWorld:changeWorld, step(k){return changeWorld(k,true)},track(k){showTrack=k;if(sound)audio()},
 prepare(){const moving=cinema&&!!(document.fullscreenElement||document.webkitFullscreenElement);stopTour();if(cinema)cinematic(false,false,moving);menu(false);CTSPlayer.close();return moving},
 autoEco(){if(quality==='auto'&&!cinema){C26.eco=true;apply()}}
};
window.addEventListener('cts-language',()=>{en=html.lang!=='pl';chrome();navigate(true,true);Transmissions.refresh()});
apply();chrome();navigate();
if(cfg.intro&&!quiet&&!pref('intro233',undefined,true)&&(!location.hash||location.hash==='#home'))opening();
else if(!sound)CTSPlayer.suggest();
function tick(){
  if(autoWorld&&!touring&&!switching&&!cinema&&!document.hidden&&!$('dialog[open]')&&localWorld()!==lastHourWorld){
    lastHourWorld=localWorld();
    changeWorld(lastHourWorld,true);
  }
  if(lightFor(theme)!==body.dataset.light){apply();refreshScene?.()}
  if(settings.open)updateWallpaper();
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()});
setInterval(tick,30000);
})();
