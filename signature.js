/* CTS 2.3.1 · utilities shared between the project dossiers and the studio. */
window.Signature=(()=>{
  'use strict';
  const $=s=>document.querySelector(s), cfg=window.CTS;
  const dialog=$('#send'), site='https://ctshq.github.io/';
  const up=document.createElement('button');
  up.className='orbit-up';up.type='button';up.inert=true;
  up.innerHTML='<svg aria-hidden="true" viewBox="0 0 44 44" fill="none" stroke="currentColor"><circle cx="22" cy="22" r="20" pathLength="1"/><path d="M22 30V14m-7 7 7-7 7 7" stroke-width="1.7"/></svg>';
  up.onclick=()=>{
    window.scrollTo({top:0,behavior:document.body.dataset.motion==='off'?'instant':'smooth'});
    $('#main').focus({preventScroll:true});
  };
  document.body.append(up);
  function progress(fraction,visible){
    // Leave room for the original footer controls once they enter the viewport.
    let show=visible&&$('.footBottom').getBoundingClientRect().top>innerHeight;
    // Keep the tap target clear of links and buttons in the underlying section.
    if(show&&innerWidth<1360){
      const r=up.getBoundingClientRect(), y=r.top+22;
      show=![0,-19,19].some(d=>document.elementsFromPoint(r.left+22,y+d)
        .some(el=>!up.contains(el)&&el.closest('a,button,summary,input,select')));
    }
    up.inert=!show;
    up.classList.toggle('raised',show);
    if(show)up.style.setProperty('--remaining',1-Math.min(1,fraction));
  }
  let accent;
  function icon(color){
    if(accent===color)return;
    accent=color;
    const ring=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="l" x2=".28" y2="1"><stop stop-color="#fff"/><stop offset=".48" stop-color="#777987"/><stop offset=".65" stop-color="#262933"/><stop offset="1" stop-color="#eef1ff"/></linearGradient></defs><circle cx="16" cy="16" r="13" fill="#06080e" stroke="url(#l)" stroke-width="5"/><circle cx="16" cy="16" r="10" stroke="${color}" stroke-width="2"/></svg>`;
    $('link[rel=icon]').href='data:image/svg+xml,'+encodeURIComponent(ring);
  }
  const glyph=path=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  function footer(en){
    up.title=en?'Back to top':'Na górę';up.setAttribute('aria-label',up.title);
    if(!configured)return;
    const privacy=document.createElement('details');
    privacy.className='privacy';
    privacy.innerHTML=en?
      '<summary>Privacy</summary><p>CTS stores your preferences and discoveries in this browser. With your permission, GoatCounter measures visits, projects, worlds, referring sites, approximate location and device type. You can change your choice here at any time. <a href="https://www.goatcounter.com/help/privacy" rel="noreferrer" target="_blank">How it works ↗</a></p><label><input type="checkbox"> Allow optional statistics</label>':
      '<summary>Prywatność</summary><p>CTS zapisuje ustawienia i odkrycia w tej przeglądarce. Za Twoją zgodą GoatCounter mierzy odwiedziny, projekty, światy, źródła ruchu, przybliżoną lokalizację i typ urządzenia. Możesz tu zmienić decyzję w każdej chwili. <a href="https://www.goatcounter.com/help/privacy" rel="noreferrer" target="_blank">Jak to działa ↗</a></p><label><input type="checkbox"> Zgadzam się na opcjonalne statystyki</label>';
    $('.footBottom').after(privacy);
    const input=privacy.querySelector('input');
    input.checked=allowed;
    input.onchange=()=>{
      allowed=input.checked;
      try{localStorage.setItem('cts:metrics',allowed?'yes':'no')}catch{}
      if(allowed)visit(document.body.dataset.route,document.body.dataset.theme);
      else queue=[];
    };
  }
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  async function share(kind,key,en){
    const t=(a,b)=>en?b:a;
    const project=cfg.projects.find(p=>p.visible&&p.id===kind);
    const scene=kind==='world';
    const title=scene?cfg.worlds[key].name+' · CTS':project?project.name+' · CTS':cfg.brand;
    const url=site+(scene?'?world='+key:kind==='rainpunk'?'rainpunk.html':project?'#'+project.id:'');
    if(navigator.share&&matchMedia('(pointer:coarse)').matches){
      try{await navigator.share({title,url});return}
      catch(e){if(e.name==='AbortError')return}
    }
    const enc=encodeURIComponent;
    const social=(name,href)=>`<a href="${href}" rel="noopener noreferrer" target="_blank">${name}${glyph('M5 19 19 5M5 5h14v14')}</a>`;
    dialog.innerHTML=`<div class="send-card">
      <div class="dialogHead"><h2 id="send-heading">${t('Udostępnij','Share')}</h2>
      <button class="tool" aria-label="${t('Zamknij','Close')}" data-action="close">${glyph('M6 6l12 12M6 18 18 6')}</button></div>
      <img alt="" src="${scene?cfg.worlds[key].image:kind==='rainpunk'?'share-rainpunk.jpg':project?.image||'share-studio.jpg'}">
      <strong></strong>
      <div class="send-row">${social('Facebook','https://www.facebook.com/sharer/sharer.php?u='+enc(url))}
      ${social('WhatsApp','https://wa.me/?text='+enc(title+' '+url))}</div>
      <label class="copy-field"><input readonly aria-label="URL"><button type="button">${glyph('M9 9h12v12H9zM15 5V3H3v12h2')}<span role="status">${t('Kopiuj link','Copy link')}</span></button></label>
    </div>`;
    $('#send strong').textContent=title;
    const field=$('#send input'), label=$('#send [role=status]');
    field.value=url;
    field.onclick=()=>field.select();
    $('#send .copy-field button').onclick=async()=>{
      try{await navigator.clipboard.writeText(url);label.textContent=t('Skopiowano','Copied')}
      catch{
        field.focus();field.select();
        label.textContent=t('Kopiuj ręcznie','Copy manually');
      }
    };
    dialog.showModal();
  }
  // Enable only after the owner has registered and verified the private dashboard.
  const configured=location.hostname==='ctshq.github.io'&&/^[a-z0-9][a-z0-9-]*$/.test(cfg.goatCode||'');
  let allowed=false,queue=[],loading=false;
  try{allowed=configured&&localStorage.getItem('cts:metrics')==='yes'}catch{}
  function count(hit){
    if(!allowed||!configured||navigator.globalPrivacyControl||navigator.doNotTrack==='1')return;
    if(window.goatcounter?.count){window.goatcounter.count(hit);return}
    if(queue.length<20)queue.push(hit);
    if(loading)return;
    loading=true;
    window.goatcounter={no_onload:true,endpoint:'https://'+cfg.goatCode+'.goatcounter.com/count'};
    const script=document.createElement('script');
    script.src='https://gc.zgo.at/count.js';
    script.referrerPolicy='no-referrer';
    script.onload=()=>{const hits=queue;queue=[];if(window.goatcounter?.count)hits.forEach(count)};
    script.onerror=()=>{queue=[]};
    document.head.append(script);
  }
  function world(key){
    if(Object.hasOwn(cfg.worlds,key))count({path:'world-'+key,title:cfg.worlds[key].name,event:true});
  }
  function visit(route,key){
    const home=route==='home',p=cfg.projects.find(item=>item.id===route);
    if(!home&&!p)return;
    let referrer='';
    try{referrer=new URL(document.referrer).origin}catch{}
    count({path:home?'/':'/'+p.id,title:p?.name||cfg.brand,referrer});
    if(home)world(key);
  }
  return {progress,icon,footer,share,visit,world};
})();
