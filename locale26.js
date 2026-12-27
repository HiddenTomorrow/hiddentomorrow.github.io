/* Language choice applies before the first scene. A shared link has priority for that visit. */
(()=>{
'use strict';
const codes=['pl','en','de','nl'],names=['Polski','English','Deutsch','Nederlands'];
const read=(k,f=null)=>{try{return JSON.parse(localStorage.getItem('cts:26:'+k)??'null')??f}catch{return f}};
const write=(k,v)=>{try{localStorage.setItem('cts:26:'+k,JSON.stringify(v));return true}catch{return false}};
let saved;try{saved=localStorage.getItem('cts:lang')}catch{}
const shared=new URL(location.href).searchParams.get('lang')?.toLowerCase();
const detect=()=>[...(navigator.languages||[]),navigator.language].map(l=>(l||'').toLowerCase().split(/[-_]/)[0]).find(l=>codes.includes(l))||'en';
let mode=codes.includes(shared)?shared:codes.includes(saved)?saved:'auto';
const html=document.documentElement;
html.lang=mode==='auto'?detect():mode;
const t=window.T26=(...texts)=>texts[codes.indexOf(html.lang)]??texts[1];
window.L26=(en,de,nl)=>t(en,en,de,nl);
const label=()=>t('Język','Language','Sprache','Taal');
function options(){
 return ['auto',...codes].map((k,i)=>'<option value="'+k+'" '+(mode===k?'selected':'')+'>'+(i?names[i-1]:'Auto · '+detect().toUpperCase())+'</option>').join('')
}
function header(){
 return '<div class="langs"><button type="button" class="lang26-button" aria-label="'+label()+' · '+html.lang.toUpperCase()+'" aria-expanded="false" aria-controls="lang26-menu">'+html.lang.toUpperCase()+' <svg width="12" height="9" viewBox="0 0 12 9" aria-hidden="true"><path d="M1 2l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button><div id="lang26-menu" hidden>'+['auto',...codes].map((k,i)=>'<button data-choose26="'+k+'" aria-pressed="'+(mode===k)+'"><small>'+(i?k.toUpperCase():'◎')+'</small>'+(i?names[i-1]:'Auto · '+detect().toUpperCase())+'</button>').join('')+'</div></div>'
}
function close(focus=false){
 const el=document.querySelector('#lang26-menu');if(!el||el.hidden)return;
 el.hidden=true;el.previousElementSibling.setAttribute('aria-expanded','false');
 if(focus)el.previousElementSibling.focus({preventScroll:true})
}
function choose(next,save=true){
 if(!codes.includes(next)&&next!=='auto')return;
 mode=next;
 if(save){
  try{localStorage.setItem('cts:lang',mode)}catch{}
  const u=new URL(location.href);u.searchParams.delete('lang');history.replaceState(history.state,'',u)
 }
 html.lang=mode==='auto'?detect():mode;
 document.querySelectorAll('dialog[open]').forEach(d=>d.close());
 window.CTSPlayer?.close();
 window.Transmissions?.hide();
 window.refreshContent26();
 dispatchEvent(new Event('cts-language'));
 document.querySelector('.lang26-button')?.focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 const hit=e.target.closest('.lang26-button');
 if(hit){
  const menu=hit.nextElementSibling;menu.hidden=!menu.hidden;hit.setAttribute('aria-expanded',!menu.hidden);
  if(!menu.hidden)menu.querySelector('[aria-pressed=true]').focus({preventScroll:true})
 }else{
  const which=e.target.closest('[data-choose26]');close();
  if(which)choose(which.dataset.choose26)
 }
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')close(true);
 const b=e.target.closest('[data-choose26]');
 if(b&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();(e.key==='ArrowDown'?b.nextElementSibling||b.parentElement.firstChild:b.previousElementSibling||b.parentElement.lastChild).focus()}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('.langs'))close()});
addEventListener('languagechange',()=>{if(mode==='auto'&&detect()!==html.lang&&!document.querySelector('dialog[open]'))choose('auto',false)});
window.Locale26={read,write,codes,header,choose,options,label,refresh:[],share:url=>{const u=new URL(url);u.searchParams.set('lang',html.lang);return u.href}};
})();
