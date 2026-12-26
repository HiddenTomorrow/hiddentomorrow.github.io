'use strict';
(()=>{
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
const main=$('main'),head=$('header'),foot=$('footer'),gallery=$('#gallery'),intro=$('#intro'),html=document.documentElement;
const preview=new URLSearchParams(location.search).has('preview')&&parent!==window;
const E=v=>String(v??'').replace(/[<>&"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]));
const asset=v=>window.CTSfiles?.[v]||(v.startsWith('img/')?v.slice(4):v);
const src=v=>E(asset(v)), img=(v,cls='',alt='',lazy=true)=>'<img class="'+cls+'" '+(lazy?'loading="lazy" ':'')+'src="'+src(v)+'" alt="'+E(alt)+'" draggable="false">';
function stored(k,val){try{return val===undefined?sessionStorage.getItem('cts:'+k):sessionStorage.setItem('cts:'+k,val)}catch{}}
let cfg=window.CTS,en=stored('lang')==='en',route='home',id='',ring,projectList,game,quiet=matchMedia('(prefers-reduced-motion: reduce)').matches||stored('pause')==='1',lite=false;
const t=(p,e)=>en?e:p, tr=a=>E(a?.[en?1:0]),info=k=>tr(cfg.extra[k]);
const arrow=(direction='upRight')=>'<svg class="arr '+direction+'" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 12h16M12 4l8 8-8 8"/></svg>';
const circle=(d)=>'<span class="circle">'+arrow(d)+'</span>';
const logo=()=>img(cfg.logo||'mark.svg','logo','',false)+'<b>'+E(cfg.short)+'</b>';
const nav=(to,label)=>'<a href="#'+to+'">'+label+'</a>';
const themeKey='cts:appearance:v1';
const palettes={
 obsidian:['Obsidian','#ff2639','#050506','#f8f8f8'],
 horizon:['Horizon','#ff4858','#091219','#f4f6fb'],
 monolith:['Monolith','#bb061f','#f4f3ef','#181818'],
 titanium:['Titanium','#ff694f','#21262e','#f3f5ff'],
 eclipse:['Eclipse','#b599ff','#080616','#f6f0ff'],
 aurora:['Aurora','#42eace','#041717','#e1fffc'],
 afterdark:['After Dark','#ff3c94','#110714','#fff5fd']
};
const chooser=document.createElement('dialog');
chooser.id='themes';chooser.setAttribute('aria-labelledby','themeHeading');
document.body.append(chooser);
function setTheme(key){
 if(!Object.hasOwn(palettes,key)||key===window.CTS.theme){cfg=window.CTS;return}
 const [,accent,background,foreground]=palettes[key];
 cfg={...window.CTS,theme:key,accent,background,foreground,art:''};
}
if(!preview)try{setTheme(localStorage.getItem(themeKey))}catch{}
function themeButton(){
 if(preview)return;
 const b=document.createElement('button');
 b.id='pickTheme';b.title=t('Zmień motyw','Change theme');b.setAttribute('aria-label',b.title);
 b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-controls','themes');
 b.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.6"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/></svg>';
 $('.languages').before(b);
 b.onclick=()=>{
  chooser.innerHTML='<div><strong id="themeHeading">'+t('Motyw','Theme')+'</strong><button aria-label="'+t('Zamknij','Close')+'" id="closeTheme">×</button></div>'+
   Object.entries(palettes).map(([k,[name,a,bg,fg]])=>'<button data-skin="'+k+'" aria-pressed="'+(cfg.theme===k)+'"><i style="background:linear-gradient(130deg,'+fg+','+bg+' 52%,'+a+')"></i>'+name+'</button>').join('');
  chooser.showModal();$('button[aria-pressed=true]',chooser)?.focus({preventScroll:true});
 };
}
chooser.onclick=e=>{
 const btn=e.target.closest('button');
 if(!btn){if(e.target===chooser){const r=chooser.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)chooser.close()}return}
 const key=btn.dataset.skin;
 chooser.close();if(!key)return;
 const anchor=$$('main>section,footer').find(el=>el.getBoundingClientRect().bottom>innerHeight*.32);
 const y=scrollY,offset=anchor?.getBoundingClientRect().top;
 setTheme(key);try{localStorage.setItem(themeKey,key)}catch{}
 render(id,true,true);
 const next=anchor?.id&&document.getElementById(anchor.id);
 scrollTo(0,next&&y>head.offsetHeight?scrollY+next.getBoundingClientRect().top-offset:y);
 $('#pickTheme').focus({preventScroll:true});
};

function chrome(){
 html.lang=t('pl','en'); html.dataset.theme=cfg.theme;
 const style=html.style;
 const [r,g,b]=[1,3,5].map(i=>parseInt(cfg.accent.slice(i,i+2),16));
 style.setProperty('--shift',Math.atan2(Math.sqrt(3)*(g-b),2*r-g-b)*180/Math.PI+'deg');
 for(const [k,v] of Object.entries({bg:cfg.background,fg:cfg.foreground,red:cfg.accent,font:cfg.font,speed:100/cfg.speed,force:cfg.intensity/100}))style.setProperty('--'+k,v);
 html.classList.toggle('day',cfg.daylight&&new Date().getHours()>6&&new Date().getHours()<18);
 lite=cfg.quality==='lite'||(cfg.quality==='auto'&&navigator.connection?.saveData);
 html.classList.toggle('quiet',quiet||lite||!cfg.intensity);
 $('meta[name=theme-color]').content=cfg.background;
 const navHTML=nav('projects',t('Projekty','Projects'))+nav('studio',t('Studio','Studio'))+nav('contact',t('Kontakt','Contact'));
 head.innerHTML='<a href="#home" class="brand" aria-label="'+E(cfg.brand)+'">'+logo()+'</a><nav id="nav">'+navHTML+'</nav><div class="languages"><button data-lang="pl" aria-pressed="'+(!en)+'">PL</button><span>/</span><button data-lang="en" aria-pressed="'+en+'">EN</button></div><button id="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav"><i></i><i></i></button>';
 themeButton();
 const mail=cfg.email?'<a href="mailto:'+E(cfg.email)+'">'+E(cfg.email)+' '+arrow()+'</a>':'';
 const github=cfg.github?'<a href="'+E(cfg.github)+'" target="_blank" rel="noopener noreferrer">GitHub '+arrow()+'</a>':'';
 foot.id='contact';foot.innerHTML='<div class="foothead"><div><p class="label">'+t('Kontakt','Contact')+' / '+E(cfg.author)+'</p><h2>'+tr(cfg.motto)+'</h2></div><div class="contact">'+mail+github+'</div></div><div class="footbase"><button class="brand" data-action="intro" aria-label="'+t('Powtórz intro','Replay intro')+'">'+logo()+'</button><small>© '+new Date().getFullYear()+' '+E(cfg.brand)+'</small><button data-action="motion">'+t('Animacje','Motion')+' · '+((quiet||lite||!cfg.intensity)?t('wył.','off'):t('wł.','on'))+'</button><button data-action="top" aria-label="'+t('Wróć na górę','Back to top')+'">'+circle('up')+'</button></div>';
 if(lite||!cfg.intensity)$('[data-action=motion]').hidden=true;
}
function cover(p,hero=false){
 return '<a data-tile="'+E(p.id)+'" class="poster '+(hero?'feature':'')+'" href="#'+E(p.id)+'">'+img(p.image||'img/horizon.webp','back','',!hero)+'<div class="posterTitle"><span class="label">'+tr(p.status)+'</span><strong>'+E(p.name)+'</strong></div>'+circle()+'</a>';
}
function home(){
 let art=cfg.art||({horizon:'img/horizon.webp',afterdark:'img/city.webp'})[cfg.theme];
 const heading=E(cfg.brand).split(/\s+/).join('<br>');
 const others=projectList.filter(p=>p!==game);
 return '<section id="home" class="hero '+(art?'scenic':'')+'">'+(art?img(art,'back','',false):'<div class="sculpture"><div class="halo"></div>'+img('img/ring.webp','backup','',false)+'<canvas aria-hidden="true"></canvas></div>')+
 '<div class="herotext"><h1 class="dot">'+heading+'</h1><a href="#studio" class="under">'+t('Poznaj studio','About the studio')+arrow('down')+'</a></div></section>'+
 '<section id="projects">'+(game?cover(game,true):'')+
 (others.length?'<div class="sectiontitle"><h2 class="dot">'+t('Projekty','Projects')+'</h2><span class="label">'+t('W przygotowaniu','In development')+'</span></div><div class="tiles">'+others.map(p=>cover(p)).join('')+'</div>':'')+
 '</section><section id="studio" class="scene">'+img('img/horizon.webp','back')+'<div class="mist"></div><article><p class="label">'+E(cfg.author)+' / '+E(cfg.short)+'</p><h2 class="dot">'+t('O studiu','The studio')+'</h2><p class="body">'+tr(cfg.about)+'</p><a class="under" href="#projects">'+t('Poznaj projekty','Explore projects')+arrow('up')+'</a></article></section>'+
 '<section class="timeline"><h2 class="dot">'+t('Historia studia','Timeline')+'</h2><div><p><strong>2026</strong>'+t('Początki','Origins')+' · '+E(cfg.brand)+'</p>'+(game?'<p><strong>2026</strong>'+t('Wersja rozwojowa','Development build')+' · '+E(game.name)+' 2.2</p><p><strong>2027</strong>'+t('Planowana premiera','Planned release')+' · '+E(game.name)+'</p>':'')+'</div></section>';
}
const districts=['Śródmieście','Powiśle','Żelazna','Praga-Północ','Nowa Praga'],characters=['Nera','Jagoda','Iga'];
let district=0,character=0,pic=0,slides=[];
const controls=(key,n,count)=>'<div class="controls"><span class="label" aria-live="polite">0'+(n+1)+' &nbsp; / &nbsp; 0'+count+'</span>'+[-1,1].map(s=>'<button aria-label="'+(s===-1?t('Wstecz','Previous'):t('Dalej','Next'))+'" data-'+key+'="'+s+'">'+circle(s===-1?'left':'right')+'</button>').join('')+'</div>';
function districtPanel(){
 const name=districts[district];
 return img('img/d'+(district+1)+'.webp','back',name,false)+'<article><p class="label">'+t('Warszawa / Dzielnice','Warsaw / Districts')+'</p><h2 class="dot">'+name+'</h2><p class="body">'+info(name)+'</p><a class="under" href="#cast">'+t('Poznaj bohaterki','Meet the characters')+arrow('down')+'</a></article>'+controls('district',district,districts.length)
}
function castPanel(){
 const name=characters[character];
 return img('img/'+name.toLowerCase()+'.webp','portrait face'+character,name,false)+'<article><p class="label">Dossier / 0'+(character+1)+'</p><h2 class="dot">'+name+'</h2><p class="body">'+info(name)+'</p><div class="portraits">'+characters.map((s,i)=>'<button data-person="'+i+'" aria-pressed="'+(i===character)+'">'+img('img/'+s.toLowerCase()+'.webp','face'+i)+'<span>'+s+'</span></button>').join('')+'</div></article>'
}
function rain(){
 slides=['After Dark · '+t('Menu główne','Main menu'),t('Azyl · Salon na 42. piętrze','Haven · 42nd-floor lounge'),t('Jagoda · Rozmowa offline','Jagoda · Offline conversation'),t('Sezon 1 · Pierwszy pogłos','Season 1 · First Echo'),t('Mapa · Prawy brzeg Wisły','Map · East bank of the Vistula'),t('Pulse · Stolik numer siedem','Pulse · Table seven')].map((s,i)=>['img/shot'+(i+1)+'.webp',s]);
 slides.push(['img/city.webp',t('Warszawa nocą','Warsaw at night')],['img/nera.webp','Nera'],['img/d4.webp','Praga-Północ']);
 const cards=(from,to)=>'<div class="shots">'+slides.slice(from,to).map(([v,s],i)=>'<button data-pic="'+(from+i)+'">'+img(v,'',s)+'<span>'+E(s)+arrow()+'</span></button>').join('')+'</div>';
 return '<section class="scene gamehero">'+img(game.image||'img/city.webp','back','',false)+'<div class="drizzle"></div><article><p class="label">'+tr(game.status)+' &nbsp; / &nbsp; 18+</p><h1>'+((game.name==='Rainpunk 2091')?img('img/rainpunk.svg','word',game.name,false):E(game.name))+'</h1><p class="lead">'+info('Hasło gry')+'</p><div class="actions"><a class="cta" href="#story">'+t('Poznaj świat gry','Explore the game')+arrow('down')+'</a><a href="#shots">'+t('Galeria','Gallery')+arrow()+'</a></div></article></section>'+
 '<section class="story" id="story"><div><p class="label">'+t('O grze','About the game')+' / RPG</p><h2 class="dot">'+t('Pierwszy pogłos','First Echo')+'</h2></div><p class="body">'+tr(game.description)+'</p></section>'+
 '<div class="gameplay">'+[
 [t('Życie na 42. piętrze','Life on the 42nd floor'),t('Urządź Azyl, zaplanuj pracę i wydatki. Kiedy zabraknie ci pomysłu na wieczór, porozmawiaj z Jagodą.','Make the Haven your own. Plan your work and spending, or ask Jagoda how to spend a free evening.')],
 [t('Miasto po zmroku','After dark'),t('Przemierzaj pięć dzielnic. W każdej czekają inne miejsca, znajomi i tropy.','Move between five districts, each with its own meeting spots, contacts and leads.')],
 [t('Ślady w Pulse','Traces on Pulse'),t('Czytaj rozmowy, wracaj do wiadomości i szukaj powiązań w szesnastu odcinkach pierwszego sezonu.','Trace connections in old messages and new conversations across the first season’s sixteen episodes.')]
 ].map(([title,copy])=>'<div><h3>'+title+'</h3><p class="body">'+copy+'</p></div>').join('')+'</div>'+
 '<section class="scene district" id="world">'+districtPanel()+'</section>'+
 '<section class="cast" id="cast">'+castPanel()+'</section>'+
 '<section class="galleryblock" id="shots"><p class="label">'+t('Zrzuty z wersji rozwojowej','Development screenshots')+'</p><h2 class="dot">'+t('Rozgrywka','Gameplay')+'</h2>'+cards(0,6)+'<h2 class="dot">'+t('Grafiki koncepcyjne','Concept art')+'</h2>'+cards(6,9)+'</section>'+
 '<section class="journal"><details><summary>'+t('Dziennik produkcji','Devlog')+' · 2.2</summary><p class="body">'+info('Dziennik')+'</p></details><details><summary>'+t('Materiały do pobrania','Media downloads')+'</summary><div class="downloads">'+[['img/rainpunk.svg','Logo · SVG'],['img/city.webp',t('Panorama','Skyline')+' · WebP'],['img/nera.webp','Nera · WebP']].map(([file,label])=>'<a download="'+file.slice(4)+'" href="'+src(file)+'">'+label+arrow('down')+'</a>').join('')+'</div></details><a class="under" href="#projects">'+arrow('left')+t('Wszystkie projekty','All projects')+'</a></section>';
}
function concept(p){
 return '<section class="concept">'+img(p.image||'img/horizon.webp','conceptimg','',false)+'<article><p class="label">'+tr(p.status)+'</p><h1 class="dot">'+E(p.name)+'</h1><p class="body">'+tr(p.description)+'</p><a class="under" href="#projects">'+arrow('left')+t('Wszystkie projekty','All projects')+'</a></article></section>'
}
function closeMenu(){head.classList.remove('opened');$('#menu')?.setAttribute('aria-expanded','false')}
function setupRing(){
 const canvas=$('.sculpture canvas');
 if(!canvas||lite||quiet||!cfg.intensity||preview)return;
 const auto=cfg.quality==='auto',balanced=cfg.quality==='balanced'||auto&&(innerWidth<830||(navigator.hardwareConcurrency||6)<=4);
 try{
 ring=createRing(canvas,{color:[1,3,5].map(i=>Math.pow(parseInt(cfg.accent.slice(i,i+2),16)/255,1.8)),motion:cfg.intensity/80,speed:cfg.speed/100,scale:balanced?1.2:1.75,detail:!balanced,fps:balanced?24:cfg.quality==='cinematic'?60:40});
 if(ring)canvas.parentElement.classList.add('live');
 canvas.onwebglcontextlost=()=>canvas.parentElement?.classList.remove('live');
 }catch(e){console.warn('CTS 2D',e.message)}
}
const rainSections=['story','world','cast','shots'];
let holdUntil=0;
function render(next='home',instant=false,refresh=false){
 projectList=cfg.projects.filter(p=>p.visible);game=projectList.find(p=>p.id==='rainpunk');
 const p=projectList.find(x=>x.id===next)||(rainSections.includes(next)?game:null);
 const dest=p?.id||'home';
 const pageChange=route!==dest||!id, prevRoute=route;
 function paint(){
  if(pageChange||refresh){
   ring?.destroy();ring=null;
   route=dest;chrome();
   main.innerHTML=dest==='home'?home():p===game?rain():concept(p);
   document.title=(p? p.name+' · ':'')+cfg.brand;
   if(p===game&&game){
    if(!html.classList.contains('quiet')){
      const rain=$('.drizzle');
      for(let j=0;j<3;j++){
       const band=document.createElement('i');band.style.setProperty('--delay',j*.18+'s');
       band.style.backgroundPosition=j*71+'px 0';
       rain.append(band);
      }
    }
    swipe($('#world'),s=>changeDistrict(s));swipe($('#cast'),s=>changeCast(s));
   }
   setupRing();
   const title=$('.herotext h1');
   if(title&&cfg.brand!=='Creative Technology Studio')title.classList.add('customName');
  }
  holdUntil=performance.now()+1050;head.classList.remove('hide');closeMenu();id=next;
  for(const a of $$('nav a'))a.classList.toggle('active',a.hash==='#'+next);
  const target=['home','projects','studio','contact',...rainSections].includes(next)?document.getElementById(next):null;
  if(!refresh||pageChange){
   const scroll=target&&!['home','rainpunk'].includes(next)?Math.max(0,target.getBoundingClientRect().top+scrollY-head.offsetHeight+1):0;
   scrollTo({top:scroll,behavior:instant||pageChange||quiet?'instant':'smooth'});
   if(pageChange&&!preview)main.focus({preventScroll:true});
  }
 }
 if(pageChange&&id&&document.startViewTransition&&!html.classList.contains('quiet')&&!instant){
  document.startViewTransition(paint);
 }else paint()
}
function update(next){
 if(location.hash==='#'+next||preview){render(next);return}
 try{history.pushState(null,'','#'+next)}catch{location.hash=next;return}render(next);
}
function changeDistrict(s){district=(district+s+5)%5;$('#world').innerHTML=districtPanel();$('#world [data-district="'+s+'"]').focus({preventScroll:true})}
function changeCast(s){character=(character+s+3)%3;$('#cast').innerHTML=castPanel();$('[data-person="'+character+'"]').focus({preventScroll:true})}
function swipe(el,cb){
 let x,y;
 el.ontouchstart=e=>{if(e.touches.length===1){x=e.touches[0].clientX;y=e.touches[0].clientY}else x=null};
 el.ontouchend=e=>{if(x==null)return;const d=x-e.changedTouches[0].clientX;if(Math.abs(d)>54&&Math.abs(d)>Math.abs(y-e.changedTouches[0].clientY)*1.5)cb(d>0?1:-1);x=null}
}
function photo(index){
 const [a,b]=pic<6?[0,6]:[6,9];pic=a+(index-a+b-a)%(b-a);
 const [v,s]=slides[pic];
 gallery.innerHTML='<button data-action="close" class="close" aria-label="'+t('Zamknij','Close')+'">×</button>'+img(v,'',s,false)+'<div><span>'+E(s)+'</span>'+controls('step',pic-a,b-a)+'</div>';
 if(!gallery.open)gallery.showModal();$('.close',gallery).focus({preventScroll:true})
}
swipe(gallery,s=>photo(pic+s));
let timer;
function skip(){clearTimeout(timer);if(intro.open)intro.close()}
function opening(manual=false){
 if(!manual&&(!cfg.intro||quiet||preview||lite||!cfg.intensity||stored('intro')||location.hash&&location.hash!=='#home'))return;
 stored('intro','1');
 intro.innerHTML='<div class="ident"><div>'+logo()+'</div><p>'+E(cfg.brand)+'</p></div><button data-action="skip">'+t('Pomiń','Skip')+' '+arrow()+'</button>';
 intro.showModal();
 head.classList.remove('hide');const dest=$('header .brand').getBoundingClientRect(),initial=$('.ident div').getBoundingClientRect();
 const f=100/cfg.speed;
 if(!quiet&&cfg.intensity){
 $('.ident div').animate([{transform:'none'},{transform:'translate('+(dest.x-initial.x)+'px,'+(dest.y-initial.y)+'px) scale('+dest.width/initial.width+')'}],{duration:570*f,delay:1400*f,fill:'forwards',easing:'cubic-bezier(.68,0,.24,1)'});
 intro.animate([{opacity:1},{opacity:0}],{duration:420*f,delay:1630*f,fill:'forwards'});
 }
 timer=setTimeout(skip,2050*f)
}
intro.onclick=skip;intro.onwheel=skip;intro.ontouchmove=skip;intro.onclose=()=>intro.getAnimations().forEach(x=>x.cancel());
document.addEventListener('keydown',e=>{
 if(intro.open&&['Escape',' ','Enter','ArrowDown'].includes(e.key))skip();
 if(e.key==='Escape')closeMenu();
 if(gallery.open&&['ArrowLeft','ArrowRight'].includes(e.key))photo(pic+(e.key==='ArrowRight'?1:-1))
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b){closeMenu();return}
 if(b.id==='menu'){b.setAttribute('aria-expanded',head.classList.toggle('opened'));return}
 closeMenu();
 if(b.hasAttribute('download')&&location.protocol==='file:'&&!window.CTSfiles){e.preventDefault();window.open(b.href,'_blank','noopener');return}
 const d=b.dataset;
 if(d.lang){const was=scrollY;en=d.lang==='en';stored('lang',d.lang);render(id,true,true);scrollTo(0,was);return}
 if(d.action==='motion'){quiet=!quiet;stored('pause',quiet?'1':'0');render(id,true,true)}
 if(d.action==='intro')opening(true);
 if(d.action==='top')update(route);
 if(d.action==='close')gallery.close();
 if(d.district)changeDistrict(+d.district);
 if(d.person)changeCast(+d.person-character);
 if(d.pic){pic=+d.pic;photo(pic)}
 if(d.step)photo(pic+(+d.step));
 if(b.getAttribute('href')?.startsWith('#')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
  e.preventDefault();update(b.getAttribute('href').slice(1))
 }
});
let lastY=0;
addEventListener('scroll',()=>{
 let y=scrollY;if(Math.abs(y-lastY)>5||y<8){head.classList.toggle('hide',performance.now()>holdUntil&&y>lastY&&y>130&&!head.classList.contains('opened'));lastY=y}
},{passive:true});
history.scrollRestoration='manual';
addEventListener('hashchange',()=>{gallery.close();skip();render(location.hash.slice(1)||'home')});
render(location.hash.slice(1)||'home',true);opening();
if(preview){
 addEventListener('message',e=>{
 if(e.source!==parent||(location.protocol==='file:'?e.origin!=='null':e.origin!==location.origin)||e.data?.type!=='cts-preview')return;
 cfg=e.data.config;en=e.data.lang==='en';
 const target=e.data.route||'home';let was=id===target?scrollY:null;
 skip();gallery.close();render(target,true,true);if(was!=null)scrollTo(0,was);else if(target==='home')scrollTo(0,0);else document.getElementById(target)?.scrollIntoView();
 });
 parent.postMessage({type:'cts-ready'},location.protocol==='file:'?'*':location.origin)
}
})();
