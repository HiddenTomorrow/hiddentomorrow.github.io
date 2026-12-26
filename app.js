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
    sound=false, cinema=false, route, cleanup, rings=0, ringTimer, introTimer, switching=false;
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
  <button id="pickTheme" data-action="settings" aria-haspopup="dialog" aria-controls="settings" title="${t('Zmień motyw','Change theme')}" aria-label="${t('Zmień motyw','Change theme')}"><i></i><span>${worlds[theme].name}</span>${icon('chevron')}</button>
  <div class="langs"><button data-lang="pl" aria-pressed="${!en}">PL</button><span>/</span><button data-lang="en" aria-pressed="${en}">EN</button></div>
  <button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav" data-action="menu">${icon('menu')}</button>`;
  foot.innerHTML=`<div class="footTop"><div><p class="kicker">${t('Kontakt','Contact')} &nbsp; / &nbsp; ${esc(cfg.author)}</p>
  <h2>${tr(cfg.motto)}</h2></div><div class="links">${cfg.email?`<a href="mailto:${esc(cfg.email)}">${esc(cfg.email)} ${icon('up')}</a>`:''}<a href="${esc(cfg.github)}" target="_blank" rel="noopener noreferrer">GitHub ${icon('up')}</a></div></div>
  <div class="footBottom"><button class="brand" data-action="intro" title="${t('Powtórz intro','Replay intro')}">${logo()}</button><small>© ${new Date().getFullYear()} ${esc(cfg.brand)}</small>
  <button data-action="settings">${t('Wygląd i tapety','Themes & wallpapers')}</button>
  <button data-action="motion"></button>${btn('top',t('Na górę','Back to top'),'back')}</div>`;
  motionUI();
}
function apply(){
  body.dataset.theme=html.dataset.theme=theme;
  body.dataset.motion=quiet?'off':'on';
  const w=worlds[theme];
  html.style.setProperty('--accent',w.color);
  html.style.setProperty('--sky',w.sky);
  $('meta[name=theme-color]').content=w.sky;
  if($('#pickTheme'))$('#pickTheme span').textContent=w.name;
  if(cfg.daylight){
    const hour=new Date().getHours();
    body.style.setProperty('--warm',hour<6||hour>=21?.085:hour<9||hour>=17?.05:0);
  }
}
function home(){
  const titles={
    joi:t('Minuta rozmowy bez sieci.','A minute of conversation offline.'),
    nexus:t('Gdzie maszyna trzyma wspomnienia?','Where does a machine keep its memories?'),
    offline:t('Trzy dni bez sieci. Jedna wiadomość.','Three days offline. One message.'),
    afterlife:t('Co po tobie zostanie?','What will remain of you?')
  };
  return `<section id="home">
  <div class="vista"><img class="sceneArt" src="${theme}.webp" fetchpriority="high" alt=""><canvas aria-hidden="true"></canvas>
  <button class="portal" data-action="portal" aria-label="${t('Pierścień CTS','CTS ring')}"></button></div>
  <div class="heroCopy"><h1>${esc(cfg.brand).split(' ').join('<br>')}<span>.</span></h1>
  <a class="explore" href="#studio">${t('Poznaj studio','About the studio')} ${icon('down')}</a></div>
  <div class="sceneTools">${btn('sound',t('Dźwięk otoczenia','Ambient sound'),'muted')}${btn('cinema',t('Tryb filmowy','Cinema mode'),'eye')}</div>
  </section>
  <section id="projects">
  ${game?`<a class="flag" href="#rainpunk"><img src="rain.webp" alt=""><canvas aria-hidden="true"></canvas>
  <div><p class="kicker">${tr(game.status)}</p><h2>${esc(game.name)}</h2></div><span class="launch">${icon('up')}</span></a>`:''}
  <div class="collection"><div class="sectionHead"><h2>${t('Projekty','Projects')}<span>.</span></h2>
  <a href="#journal" class="pulse"><i></i>Studio Pulse ${icon('down')}</a></div>
  <div class="covers">${projects.filter(p=>p!==game).map(p=>`<a href="#${esc(p.id)}"><img loading="lazy" src="${esc(p.image)}" alt="">
  <div><p class="kicker">${tr(p.status)}</p><h3>${esc(p.name)}</h3><span>${titles[p.id]||''}</span></div><span class="launch">${icon('up')}</span></a>`).join('')}</div></div></section>
  <section id="studio"><div class="sculpt"><img loading="lazy" src="ring.webp" alt=""><canvas aria-hidden="true"></canvas><button data-action="portal" class="portal" aria-label="${t('Pierścień CTS','CTS ring')}"></button></div>
  <div class="bio"><p class="kicker">${esc(cfg.author)} &nbsp; / &nbsp; ${t('Założyciel','Founder')}</p><h2>${t('O studiu','The studio')}<span>.</span></h2><p>${tr(cfg.about)}</p><a class="explore" href="#contact">${t('Kontakt','Contact')} ${icon('down')}</a></div></section>
  <section id="journal"><div class="sectionHead"><h2>${t('Dziennik','Journal')}<span>.</span></h2><span class="pulse"><i></i>Studio Pulse</span></div>
  <div class="columns"><div class="notes">${cfg.notes.map(n=>`<details><summary><span class="kicker"><time datetime="${n.date}">${n.date.split('-').reverse().join('.')}</time> &nbsp; / &nbsp; ${esc(n.category)}</span><strong>${tr(n.title)}</strong>${icon('chevron')}</summary><p>${tr(n.body)}</p><a class="explore" href="#${n.link}">${t('Zobacz','Explore')} ${icon('up')}</a></details>`).join('')}</div>
  <div class="statusList">${projects.map(p=>`<a href="#${esc(p.id)}"><strong>${esc(p.name)}</strong><span>${p===game?t('W produkcji','In development'):tr(p.status)}</span>${icon('up')}</a>`).join('')}</div></div></section>`;
}
function startHome(){
  const vista=$('.vista'), art=$('.sceneArt'), hit=$('.vista .portal');
  let point, layer, ring;
  function fit(){
    const w=vista.clientWidth,h=vista.clientHeight, mobile=!cinema&&w/h<1.48;
    const [u,v,r]=worlds[theme].center;
    const height=Math.max(w/2.4,h*(mobile?.615:1)),width=height*2.4;
    const x=Math.min(0,Math.max(w-width,(cinema&&w<h?.51:mobile?.59:.723)*w-u*width));
    const y=mobile?h-height:(h-height)*.49;
    Object.assign(art.style,{left:x+'px',top:y+'px',width:width+'px',height:height+'px'});
    vista.classList.toggle('portrait',mobile);
    point={x:x+u*width,y:y+v*height,r:r*height};
    Object.assign(hit.style,{left:point.x+'px',top:point.y+'px',width:point.r*1.6+'px',height:point.r*1.6+'px'});
    vista.style.transformOrigin=point.x+'px '+point.y+'px';
  }
  fit();
  const ro=new ResizeObserver(fit);ro.observe(vista);
  layer=window.atmosphere($('.vista canvas'),theme,()=>point);
  const rain=game?window.atmosphere($('.flag canvas'),'rain'):null;
  const canvas=$('.sculpt canvas');
  function mountRing(){
    if(ring||quiet)return;
    try{ring=window.createRing(canvas,{color:[1,3,5].map(i=>Math.pow(parseInt(worlds[theme].color.slice(i,i+2),16)/255,1.8)),motion:.87,speed:1,scale:1.5,detail:false,fps:30})}catch{}
  }
  const watch=new IntersectionObserver(([entry])=>{if(entry.isIntersecting)mountRing()},{rootMargin:'160px'});
  watch.observe(canvas);
  return ()=>{ro.disconnect();watch.disconnect();layer();rain?.();ring?.destroy()};
}
function showSettings(){
  settings.setAttribute('aria-labelledby','themeHeading');
  settings.innerHTML=`<div class="dialogHead"><h2 id="themeHeading">${t('Wybierz świat','Choose a world')}</h2>${btn('close',t('Zamknij','Close'),'close')}</div>
  <div class="skins">${Object.entries(worlds).map(([id,w])=>`<div><button data-skin="${id}" aria-pressed="${id===theme}"><img src="${id}.webp" alt=""><strong>${w.name}</strong>${id===theme?icon('check'):''}</button>
  <a download="CTS-${id}.webp" href="${id}.webp" title="${t('Pobierz tapetę','Download wallpaper')} · ${w.name}" aria-label="${t('Pobierz tapetę','Download wallpaper')} · ${w.name}">${icon('download')}</a></div>`).join('')}</div>
  <div class="preferences"><button data-action="motion"></button><span>${t('Tapety','Wallpapers')} ${icon('download')}</span></div>`;
  motionUI();settings.showModal();
}
function motionUI(){
  $$('[data-action=motion]').forEach(b=>{
    b.textContent=t('Animacje','Motion')+' · '+(quiet?t('wył.','off'):t('wł.','on'));
    b.setAttribute('aria-pressed',String(!quiet));b.disabled=motion.matches;
  });
}
function soundUI(){
  const b=$('.sceneTools [data-action=sound]');
  if(b){b.innerHTML=icon(sound?'audio':'muted');b.setAttribute('aria-pressed',sound)}
}
function audio(){
  soundUI();
  if(!sound){ambience.stop();return}
  ambience.play(route==='rainpunk'?'rain':theme).catch(()=>{sound=false;soundUI()});
}
function cinematic(value){
  if(route!=='home')return;
  cinema=value;body.classList.toggle('cinema',value);
  [head,foot,$('#projects'),$('#studio'),$('#journal'),$('.heroCopy')].forEach(el=>el.inert=value);
  const b=$('[data-action=cinema]');
  b.innerHTML=icon(value?'close':'eye');
  b.title=value?t('Zakończ pokaz','Exit cinema'):t('Tryb filmowy','Cinema mode');
  b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',value);
  if(value)window.scrollTo(0,0);
}
function portal(){
  clearTimeout(ringTimer);
  const point=route==='home'&&scrollY>innerHeight*.65?$('.sculpt .portal'):$('.vista .portal');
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
  const opened=keep&&!changed?$$('.notes details').map(d=>d.open):[];
  if(changed||force){
    cleanup?.();route=next;body.dataset.route=route;
    main.innerHTML=p?(p===game?rainHTML(p,en):dossierHTML(p,en)):home();
    if(p===game&&game){
      const label=t('Odgłosy deszczu','Rain sounds');
      $('.rp-hero').insertAdjacentHTML('beforeend','<div class="sceneTools" style="top:22px;bottom:auto">'+btn('sound',label,'muted')+'</div>');
    }
    $$('.notes details').forEach((el,i)=>el.open=!!opened[i]);
    cleanup=p?(p===game?startRain(p,en):startDossier(p,en)):startHome();
    document.title=(p?p.name+' • ':'')+cfg.brand;
    if(changed&&sound){sound=false;audio()}
    soundUI();
    if(changed&&!quiet)main.animate([{opacity:.32},{opacity:1}],{duration:390});
  }
  const dest=document.getElementById(id);
  const top=(id==='home'||!dest||id===route)?0:dest.getBoundingClientRect().top+scrollY-head.offsetHeight-(legacy.includes(id)?$('.rp-index')?.offsetHeight||0:0);
  scrollTo({top:keep?y:top,behavior:force||changed||quiet?'instant':'smooth'});
  if((changed||force)&&!settings.open)main.focus({preventScroll:true});
}
async function changeWorld(key){
  settings.close();if(theme===key||switching)return;
  switching=true;
  const art=new Image();art.src=''+key+'.webp';
  try{await art.decode()}catch{}
  const stage=$('.vista'), mask=$('#jump');
  const animated=!quiet&&stage&&scrollY<100&&!cinema;
  function zoom(el,scale){
    const [x,y]=el.style.transformOrigin.split(' ').map(parseFloat);
    return 'translate('+(el.clientWidth/2-x)+'px,'+(el.clientHeight/2-y)+'px) scale('+scale+')';
  }
  if(animated){
    mask.classList.add('jumping');
    const a=stage.animate([{transform:'scale(1)'},{transform:zoom(stage,4.5),filter:'brightness(1.7)'}],{duration:560,easing:'cubic-bezier(.71,0,.91,.39)',fill:'forwards'});
    await a.finished.catch(()=>{});
  }
  theme=key;pref('appearance:v2',key);apply();
  if(route==='home')navigate(true,true);
  if(sound)audio();
  if(animated){
    $('.vista')?.animate([{transform:zoom($('.vista'),2.6)},{transform:'scale(1)'}],{duration:800,easing:'cubic-bezier(.13,.74,.24,1)'});
    setTimeout(()=>mask.classList.remove('jumping'),780);
  }else if(!quiet)body.animate([{opacity:.45},{opacity:1}],{duration:450});
  switching=false;
}
function skip(){clearTimeout(introTimer);if(intro.open)intro.close()}
function opening(){
  intro.innerHTML=`<div class="wordmark"><span class="brand">${logo()}</span><p>${esc(cfg.brand)}</p></div><button type="button">${t('Pomiń','Skip')} ${icon('up')}</button>`;
  intro.showModal();introTimer=setTimeout(skip,quiet?900:1840);pref('intro2','1',true);
}
function menu(open){
  head.classList.toggle('expanded',open);
  $('#menu').setAttribute('aria-expanded',open);
  $('#menu').innerHTML=icon(open?'close':'menu');
}
function motionChange(){
  if(cinema)cinematic(false);
  quiet=motion.matches||pref('motion')==='off';
  apply();motionUI();navigate(true,true);
}
document.addEventListener('click',event=>{
  if(event.target===settings||event.target===vault){event.target.close();return}
  const b=event.target.closest('button,a');
  if(!b){if(head.classList.contains('expanded')&&!head.contains(event.target))menu(false);return}
  const d=b.dataset;
  if(d.action!=='menu'&&head.classList.contains('expanded'))menu(false);
  if(d.skin){changeWorld(d.skin);return}
  if(d.lang){
    const next=d.lang==='en';if(next===en)return;
    en=next;pref('lang',d.lang);chrome();navigate(true,true);return;
  }
  if(b.matches('a[href^="#"]')&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){
    event.preventDefault();
    if(location.hash!==b.hash)history.pushState(null,'',b.hash);
    navigate();return;
  }
  switch(d.action){
    case 'menu':menu(!head.classList.contains('expanded'));break;
    case 'settings':showSettings();break;
    case 'close':b.closest('dialog')?.close();break;
    case 'portal':portal();break;
    case 'intro':opening();break;
    case 'motion':pref('motion',quiet?'on':'off');motionChange();break;
    case 'sound':sound=!sound;audio();break;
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
if(cfg.daylight)setInterval(apply,600000);
})();
