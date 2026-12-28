/* HT 3.1.0 · Identity. State lives in this browser only. */
window.C26=(()=>{
'use strict';
const t=T26, {read,write}=Locale26,$=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const cfg=window.CTS, projects=cfg.projects.filter(p=>p.visible), get=id=>projects.find(p=>p.id===id);
const list=k=>Array.isArray(read(k))?read(k):[],visited=()=>list('visited').filter(get);
const lastProject=get(read('last'))?.id||'', names=['First Contact','Between Worlds','Night Listener','Digital Presence','The Archivist','Apartment 42','Parallel Reality','Beyond Tomorrow','The Origin','Full Circle'];
const favorite=id=>list('favorites').includes(id);
function saveOnce(k,v){const values=list(k);if(values.includes(v))return false;return write(k,[...values,v])}
function award(i){
 if(!saveOnce('discoveries',i))return;
 if(i!==9&&names.slice(0,9).every((_,j)=>list("discoveries").includes(j))){award(9);window.Transmissions?.reward()}
}
const world=key=>{if(cfg.worlds[key])saveOnce('worlds',key);if(Object.keys(cfg.worlds).every(k=>list('worlds').includes(k)))award(1)};
function chapter(i){if(read("resume",true)&&i>=0&&i<7)write('chapter',i);if(i===6)award(8)}
const quiet=()=>document.hidden||!!(window.Deck26?.cinema||window.Showcase26?.active||$('dialog[open],#lang26-menu:not([hidden]),#mast.expanded,#aud-panel:not([hidden]),.aud-hint:not([hidden]),#jump.jumping,iframe:focus')||document.fullscreenElement);
const labels=()=>({
 home:'My HT',show:'Showcase Mode',transmissions:t('Wiadomości Agenta K','Agent K transmissions','Nachrichten von Agent K','Berichten van Agent K'),
 inbox:t('Skrzynka odbiorcza','Inbox','Posteingang','Postvak IN'),
 favorites:t('Moja kolekcja','My collection','Meine Sammlung','Mijn collectie'),
 discoveries:t('Odkrycia','Discoveries','Entdeckungen','Ontdekkingen'),
 experience:t('Interakcje','Interactions','Interaktionen','Interactie'),
 sound:t('Odsłuch','Listening room','Hörraum','Luisterruimte'),
 themes:t('Światy i wygląd','Worlds and appearance','Welten und Design','Werelden en weergave'),
 about:t('O studiu','About the studio','Über das Studio','Over de studio'),
 privacy:t('Prywatność','Privacy','Datenschutz','Privacy'),
 message:t('Odbierz wiadomość','Receive a message','Nachricht abrufen','Bericht ophalen'),
 offline:'Offline', resume:t('Historia studia','Studio timeline','Studiogeschichte','Studiogeschiedenis')
});
const closeLabel=()=>t('Zamknij','Close','Schließen','Sluiten');
const nav=(k,detail='')=>`<button class="b26-choice" data-go26="${k}"><span>${labels()[k]}</span><small>${detail}</small><i>↗</i></button>`;
const nextLabel=()=>t('Odkryj inną rzeczywistość','Explore another reality','Entdecke eine andere Realität','Ontdek een andere werkelijkheid');
const commands={'transmissions':'transmissions',message:'message',inbox:'inbox',settings:'home',favorites:'favorites',discoveries:'discoveries',showcase:'show'};
const help=()=>Object.entries(commands).map(([k,v])=>`<button data-apt-cmd="${k}"><b>${k.toUpperCase()}</b> ${labels()[v]}</button>`).join('');
function command(k,terminal){
 award(5);if(k==='archive')award(4);
 if(!Object.hasOwn(commands,k))return false;
 terminal.close();open(commands[k],k==='message');return true
}
function pulse(){
 const v=t('światy','worlds','Welten','werelden'), l=t('języki','languages','Sprachen','talen'), n=+(document.documentElement.lang!=='pl');
 const pad=x=>String(x).padStart(2,'0');
 return `<div class="b26-pulse"><span>${pad(Object.keys(cfg.worlds).length)} ${v} &nbsp;·&nbsp; ${pad(Locale26.codes.length)} ${l}</span><a href="#timeline">28.12.2026 · HT 3.1.0 ↗</a></div>
 <details class="pulse26-list"><summary>${pad(projects.filter(p=>['concept','research'].includes(p.phase)).length)} ${t('koncepcji, w tym badania nad NEXUS','concepts, including NEXUS research','Konzepte, inklusive NEXUS-Forschung','concepten, met inbegrip van NEXUS-onderzoek')}</summary>
 ${projects.map(p=>`<a href="#${p.id}"><strong>${p.name}</strong><span>${(p.id==='rainpunk'?p.roadmap[p.stage]:p.status)[n]}${Number.isFinite(p.progress)?' · '+p.progress+'%':''}</span></a>`).join('')}</details>`
}
const letter=()=>t(
 'Wszystko zaczęło się od ciekawości, jednego komiksu i niewielkiego pliku HTML. Chciałem sprawdzić, czy potrafię stworzyć grę, w którą sam chciałbym zagrać. Tak powstał Rainpunk, a wokół niego Hidden Tomorrow Studio. To mój osobisty, niezależny projekt. Stoję za nim sam, korzystając ze wsparcia sztucznej inteligencji. Nie kieruje mną chęć zysku. Największą frajdę sprawia mi chwila, w której udaje się zrobić coś, czego jeszcze wczoraj nie umiałem. Dziękuję, że tutaj jesteś.',
 'It started with curiosity, a comic and a small HTML file. I wanted to see if I could make a game I’d want to play. That became Rainpunk, and Hidden Tomorrow Studio grew around it. This is my personal, independent project. I run it on my own, with help from AI. I’m not in it for profit. My favourite part is the moment I get something working that I didn’t know how to do yesterday. Thank you for being here.',
 'Alles begann mit Neugier, einem Comic und einer kleinen HTML-Datei. Ich wollte wissen, ob ich ein Spiel entwickeln kann, das ich selbst gerne spielen würde. So entstand Rainpunk und daraus Hidden Tomorrow Studio. Es ist mein persönliches, unabhängiges Projekt. Ich betreibe es allein, mit Unterstützung von KI und ohne Gewinnabsicht. Am meisten freue ich mich, wenn mir etwas gelingt, das ich gestern noch nicht konnte. Danke, dass du hier bist.',
 'Het begon met nieuwsgierigheid, een stripverhaal en een klein HTML-bestand. Ik wilde weten of ik een spel kon maken dat ik zelf graag zou spelen. Zo ontstond Rainpunk en daaromheen groeide Hidden Tomorrow Studio. Het is mijn eigen, onafhankelijke project. Ik werk er in mijn eentje aan, met hulp van AI en zonder winstoogmerk. Het mooiste moment is als me iets lukt wat ik gisteren nog niet kon. Dank je dat je hier bent.'
);
const message=()=>`<article class="letter26"><p class="kicker">${t('List od Agenta K','A message from Agent K','Ein Brief von Agent K','Een brief van Agent K')}</p><p>${letter()}</p><strong>— Agent K</strong></article>`;
const dialog=document.createElement('dialog');dialog.id='my26';dialog.setAttribute('aria-labelledby','my26-title');document.body.append(dialog);
const thumb=p=>`<a href="#${p.id}" class="b26-thumb"><img alt="" src="${p.banner||p.image}"><strong>${p.name}</strong><i>↗</i></a>`;
const options=(id,v=true)=>read(id,v)?' checked':'';
function controls(){
 return [['edges',t('Przewijanie przy krawędzi ekranu','Scroll at the screen edges','Blättern am Bildschirmrand','Navigeren via de schermrand')],['whispers',t('Szepty światów','Whispers of the Universe','Flüstern der Welten','Gefluister van de werelden')],['resume',t('Pamiętaj miejsce w studiu','Remember my place','Letzte Position merken','Onthoud waar ik was')]].map(([k,s])=>`<label class="b26-choice">${s}<input type="checkbox" data-enable26="${k}"${options(k)}></label>`).join('')
}
function milestones(){
 const got=list('discoveries');
 const hints=[
 t('Odwiedź projekt','Visit a project','Ein Projekt besuchen','Bezoek een project'),
 t('Poznaj cztery światy','Explore four worlds','Vier Welten erkunden','Verken vier werelden'),
 t('Posłuchaj Eclipse','Listen to Eclipse','Eclipse hören','Luister naar Eclipse'),
 t('Poznaj JOY','Meet JOY','JOY kennenlernen','Ontmoet JOY'),
 t('Otwórz archiwum','Open the archive','Archiv öffnen','Open het archief'),
 t('Odwiedź studio','Visit the studio','Studio besuchen','Bezoek de studio'),
 t('Odwiedź Parallel','Visit Parallel','Parallel besuchen','Bezoek Parallel'),
 t('Poznaj dziewięć projektów','Explore nine projects','Neun Projekte erkunden','Ontdek negen projecten'),
 t('Poznaj historię studia','Read the studio timeline','Studiogeschichte lesen','Lees de studiogeschiedenis'),
 t('Zbierz pozostałe odkrycia','Collect all other discoveries','Alle anderen Entdeckungen sammeln','Verzamel alle andere ontdekkingen')];
 return names.map((n,i)=>`<div class="b26-prize ${got.includes(i)?'won':''}"><b>${got.includes(i)?'✦':'◇'}</b><div>${n}<small>${hints[i]}</small></div></div>`).join('')
}
const favLabel=p=>favorite(p.id)?t('W kolekcji','In collection','Gespeichert','Bewaard'):t('Dodaj do kolekcji','Add to collection','Zur Sammlung','Bewaar in collectie');
function fav(p){return `<button class="fav26" data-fav26="${p.id}" aria-pressed="${favorite(p.id)}" aria-label="${favLabel(p)} · ${p.name}"><svg aria-hidden="true" width="15" height="18" viewBox="0 0 16 20"><path stroke="currentColor" stroke-width="1.5" fill="${favorite(p.id)?'currentColor':'none'}" d="M2 1.5h12v16l-6-4-6 4Z"/></svg> <span>${favLabel(p)}</span></button>`}
const back=()=>t('Wróć do','Back to','Zurück zu','Terug naar');
function home(){
 const last=read('resume',true)&&get(read('last')),ch=read('resume',true)&&read('chapter',0);
 return `<button data-go26="show" class="b26-show"><span>▷ &nbsp; Showcase Mode</span><i>↗</i></button>
 ${last?`<small class="b26-label">${back()}</small>${thumb(last)}`:''}
 ${ch?nav('resume','0'+(ch+1)+' / 07'):''}
 <label class="b26-choice">${Locale26.label()}<select id="lang26-select">${Locale26.options()}</select></label>
 ${nav('discoveries',list('discoveries').length+' / 10')}
 ${['transmissions','inbox','sound','experience','offline','about','privacy'].filter(k=>k!=='privacy'||$('.privacy')).map(k=>nav(k)).join('')}
 <small class="b26-label">HT 3.1.0 &nbsp; / &nbsp; Identity</small>`
}
function jump(ch){
 const rows=all('.hq-chapter');if(!rows[ch])return;
 const y=rows[ch].getBoundingClientRect().top+scrollY-innerHeight*(innerWidth<=720?.5:.23);
 scrollTo({top:y,behavior:'instant'});chapter(ch);
}
function open(k='home',trail=false){
 dialog.classList.remove('profile31');
 window.Transmissions?.hide();CTSPlayer.close();
 for(const d of all('dialog[open]'))if(d!==dialog)d.close();
 if(['show','themes','sound','message','privacy','resume'].includes(k)){
  dialog.close();
  if(k==='show'){Showcase26.open(Deck26.prepare())}
  if(k==='themes')$('#pickTheme').click();
  if(k==='sound')CTSSound.open();
  if(k==='message')Transmissions.message(trail);
  if(k==='privacy'&&$('.privacy')){$('.privacy').open=true;$('.privacy summary').focus();$('.privacy').scrollIntoView({block:'center'})}
  if(k==='resume'){const ch=read('chapter',0);if(location.hash!=='#timeline')location.hash='timeline';setTimeout(()=>jump(ch),120)}
  return
 }
 dialog.innerHTML=`<div class="bar26"><div>${k==='home'?'<small>HIDDEN TOMORROW STUDIO</small>':'<button data-go26="home">← &nbsp; My HT</button>'}<h2 id="my26-title">${labels()[k]}</h2></div><button data-close26 aria-label="${closeLabel()}" autofocus>×</button></div><div class="inside26"></div>`;
 const box=dialog.querySelector('.inside26');
 if(k==='inbox')Transmissions.inbox(box);
 else if(k==='transmissions'){box.innerHTML=nav('message')+nav('inbox')+'<div></div>';Transmissions.settings(box.lastElementChild)}
 else if(k==='offline')Offline26.panel(box);
 else if(k==='about')box.innerHTML='<small>HT 3.1.0 · Identity</small>'+message()+'<a class="b26-action" href="#timeline">'+labels().resume+' →</a>';
 else if(k==='experience')box.innerHTML=controls();
 else if(k==='discoveries')box.innerHTML=milestones();
 else if(k==='favorites'){
  box.innerHTML=list('favorites').map(get).filter(Boolean).map(p=>'<div class="b26-fav">'+thumb(p)+fav(p)+'</div>').join('')||'<p>'+t('Na karcie projektu wybierz „Dodaj do kolekcji”.','Choose “Add to collection” on a project page.','Wähle auf einer Projektseite „Zur Sammlung“.','Kies op een projectpagina ‘Bewaar in collectie’.')+'</p><a class="b26-action" href="#projects">'+t('Projekty','Projects','Projekte','Projecten')+' →</a>'
 }else if (window.Identity31) Identity31.mount(box,home());
 else box.innerHTML=home();
 if(trail && k==='transmissions')window.Identity31?.signalLink(box);
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;dialog.querySelector('[data-close26]').focus({preventScroll:true})
}

const order=['joi','nexus','afterlife','memento','parallel','human','fragments','somnia','rainpunk'];
function onward(p){
 const ids=[...order.filter(get),...projects.map(p=>p.id).filter(k=>!order.includes(k))];
 const n=get(ids[(ids.indexOf(p.id)+1)%ids.length]);
 const copy=(n.hook||n.description)[+(document.documentElement.lang!=='pl')];
 return `<section class="next26" style="--next:${n.color||'#ff8299'}"><div class="next26-top"><small>${nextLabel()}</small>${fav(p)}</div><a href="#${n.id}"><img width="156" height="144" loading="lazy" src="${n.image||n.banner}" alt=""><div><strong>${n.name}</strong><p>${copy}</p></div><i>↗</i></a></section>`
}
const whispers=()=>({
 eclipse:t('Nawet ciemność pozostawia ślad światła.','Even darkness leaves a trace of light.','Selbst die Dunkelheit hinterlässt eine Spur von Licht.','Zelfs de duisternis laat een spoor van licht achter.'),
 genesis:t('Każdy wszechświat zaczyna się od możliwości.','Every universe begins with a possibility.','Jedes Universum beginnt mit einer Möglichkeit.','Elk universum begint met een mogelijkheid.'),
 singularity:t('Co się stanie, kiedy inteligencja zacznie się zastanawiać?','What happens when intelligence begins to wonder?','Was geschieht, wenn Intelligenz anfängt, sich Fragen zu stellen?','Wat gebeurt er als intelligentie zich dingen begint af te vragen?'),
 ocean:t('Gdzieś pod powierzchnią ciszy coś wciąż pamięta.','Somewhere beneath the silence, something remembers.','Irgendwo unter der Stille erinnert sich noch etwas.','Ergens onder de stilte is er iets dat zich nog herinnert.')
});
function whisper(){
 const line=$('.whisper26');if(!line)return;
 line.textContent=whispers()[Deck26.theme];
 if(document.body.dataset.motion!=='off')line.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.8},{opacity:0}],{duration:8200,fill:'forwards'})
}
function cinema(pure){
 if(pure){
  if(read('whispers',true)&&document.body.dataset.motion!=='off'){
   $('.screen-return')?.insertAdjacentHTML('beforeend','<span class="whisper26"></span>');whisper()
  }
  return
 }
 $('.obs-id')?.insertAdjacentHTML('beforeend','<button class="b26-screen" data-go26="show">▷ Showcase</button>');
 if(read('whispers',true)){$('.observatory')?.insertAdjacentHTML('beforeend','<p class="whisper26"></p>');whisper()}
}
const io=new IntersectionObserver(rows=>{
 for(const r of rows){
  r.target.classList.toggle('away26',!r.isIntersecting);
  if(r.isIntersecting&&r.target.id==='studio'&&r.intersectionRect.height>80)award(5)
 }
},{threshold:[0,.12,.4]});
function route(id,key){
 io.disconnect();
 if(window.Transmissions)Transmissions.hide();
 const p=get(id),ch=read('resume',true)&&read('chapter',0);
 if(p){
  saveOnce('visited',id);if(read('resume',true))write('last',id);
  award(0);if(id==='joi')award(3);if(id==='parallel')award(6);
  if(visited().length===projects.length)award(7);
  $('#main').insertAdjacentHTML('beforeend',onward(p))
 }else if(id==='timeline'){
  $('#timeline .hq-end')?.insertAdjacentHTML('beforebegin',message());
  if(ch)$('#timeline .hq-title').insertAdjacentHTML('afterend',`<button class="b26-action" data-chapter26="${ch}">${back()} · 0${ch+1} / 07 ↘</button>`)
 }else if(id==='media'){
  $('#media .hq-title').insertAdjacentHTML('afterend',`<button data-go26="show" class="b26-show"><span>▷ &nbsp; Showcase Mode</span><i>↗</i></button>`)
 }else{
  world(key);
  if(read('resume',true)&&get(read('last')))$('#projects')?.insertAdjacentHTML('beforeend',`<a class="back26" href="#${get(read('last')).id}">${back()} · ${get(read('last')).name} ↗</a>`)
 }
 all('#studio,#projects,.next26,.hq-chapter,.rp-hero,.dx-scene').forEach(el=>io.observe(el))
}
document.addEventListener('click',e=>{
 const hit=e.target.closest('button,a');
 if(e.target===dialog||hit?.hasAttribute('data-close26')||dialog.open&&dialog.contains(hit)&&hit?.tagName==='A')dialog.close();
 if(!hit)return;
 const d=hit.dataset;
 if(d.go26)open(d.go26);
 if(d.chapter26)jump(+d.chapter26);
 if(d.fav26&&get(d.fav26)){
  const id=d.fav26;
  write('favorites',favorite(id)?list('favorites').filter(k=>k!==id):[...list('favorites'),id]);
  const fromDialog=dialog.contains(hit);
  for(const node of all('[data-fav26="'+id+'"]'))node.outerHTML=fav(get(id));
  if(fromDialog)open('favorites');
  else document.querySelector('[data-fav26="'+id+'"]')?.focus({preventScroll:true})
 }
});
dialog.addEventListener('change',e=>{
 if(e.target.id==='lang26-select'){Locale26.choose(e.target.value);open('home')}
 if(e.target.dataset.enable26)write(e.target.dataset.enable26,e.target.checked)
});
window.addEventListener('hashchange',()=>dialog.close());
function performanceCheck(){
 if(Deck26.quality!=='auto'||document.body.dataset.motion==='off'||document.body.dataset.quality==='eco')return;
 let previous,count=0,slow=0;
 function sample(now){
  if(document.hidden||Deck26.quality!=='auto'||document.body.dataset.motion==='off')return;
  if(previous&&now-previous>42)slow++;
  previous=now;
  if(++count<110)requestAnimationFrame(sample);
  else if(slow>58&&!Deck26.cinema&&!Showcase26.active)Deck26.autoEco()
 }
 requestAnimationFrame(sample)
}
function boot(){
 window.Listen26?.boot();
 setTimeout(performanceCheck,5200);
 new MutationObserver(whisper).observe(document.body,{attributes:true,attributeFilter:['data-theme']});
 const guard=new MutationObserver(()=>{
  if($('#archive[open]'))award(4);
  if(quiet())Transmissions.hide()
 });
 guard.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open','hidden']});
 setInterval(()=>{if(ambience.position?.name==='eclipse'&&ambience.position.elapsed>1&&Deck26.active&&!document.hidden)award(2)},2400);
}
return {quiet,boot,visited,lastProject,world,open,route,chapter,pulse,help,command,cinema,eco:false,audioOptions:game=>window.Listen26?.options(game)||''}
})();
