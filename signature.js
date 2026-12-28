/* CTS UI locales 2.6 */
/* CTS 2.3.3 · utilities shared between the project dossiers and the studio. */
window.Signature=(()=>{
  'use strict';
  const $=s=>document.querySelector(s), cfg=window.CTS;
  const dialog=$('#send'), site='https://hiddentomorrow.github.io/';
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
    const ring=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="l" x2=".25" y2="1"><stop stop-color="#fff"/><stop offset=".55" stop-color="${color}"/><stop offset="1" stop-color="#fff"/></linearGradient></defs><circle cx="15" cy="15" r="13.8" fill="#06080e" stroke="url(#l)" stroke-width="2.3"/><path d="M5 0Q6 6 14 6Q6 7 5 15Q4 7 0 6Q4 5 5 0" fill="#fff"/></svg>`;
    $('link[rel=icon]').href='data:image/svg+xml,'+encodeURIComponent(ring);
  }
  const glyph=path=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
  function footer(en){
    up.title=en?window.L26("Back to top","Nach oben","Naar boven"):'Na górę';up.setAttribute('aria-label',up.title);
    const bar=document.createElement('div');
    bar.className='cts-social';
    bar.innerHTML=`
      <style>
        .cts-social{margin:0 var(--pad);display:flex;align-items:flex-start;gap:4px 18px;flex-wrap:wrap;padding-bottom:24px}
        .cts-social .privacy{margin:0;padding:0;min-width:0}
        .cts-social nav{display:flex;gap:2px;align-items:center}
        .cts-social nav a[target]{display:grid;place-items:center;width:44px;height:44px;color:#cad2df;border-radius:50%;transition:background .22s,color .22s}
        .cts-social nav a[target]:is(:hover,:focus-visible){color:white;background:color-mix(in srgb,var(--accent) 23%,transparent)}
        .cts-social nav a:focus-visible{outline:2px solid var(--accent)}
        .cts-social svg{width:21px;height:21px}
      </style>
      <nav aria-label="${en?window.L26("HT social media","HT in den sozialen Medien","HT op sociale media"):'Media społecznościowe HT'}">
      ${[
        ['Instagram','https://www.instagram.com/hiddentomorrowstudio/','<rect x="2.5" y="2.5" width="19" height="19" rx="5.6"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.6" cy="6.5" r=".65" fill="currentColor"/>'],
        ['Facebook','https://www.facebook.com/hiddentomorrowstudio/','<path stroke="none" fill="currentColor" d="M14 23v-10h3.5l.55-4H14V6.6C14 5.3 14.5 5 16 5h2.2V1.4C17.3 1.2 16.3 1 15 1c-3.5 0-5.4 2-5.4 5.5V9H6v4h3.6v10Z"/>'],
        ['YouTube','https://www.youtube.com/@HiddenTomorrowStudio','<rect x="1.5" y="5" width="21" height="14" rx="4.4"/><path d="M10 9v6l5-3Z" fill="currentColor" stroke="none"/>']
      ].map(([name,url,shape])=>`<a href="${url}" target="_blank" rel="noopener noreferrer" aria-label="HT · ${name}" title="${name}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">${shape}</svg></a>`).join('')}
      </nav>`;
    $('.footBottom').after(bar);
    if(!configured)return;
    const privacy=document.createElement('details');
    privacy.className='privacy';
    privacy.innerHTML=en?
      window.L26("<summary>Privacy</summary><p>HT stores your preferences and discoveries in this browser. With your permission, GoatCounter measures visits, projects, worlds, referring sites, approximate location and device type. You can change your choice here at any time. <a href=\"https://www.goatcounter.com/help/privacy\" rel=\"noreferrer\" target=\"_blank\">How it works ↗</a></p><label><input type=\"checkbox\"> Allow optional statistics</label>","<summary>Datenschutz</summary><p>HT speichert deine Einstellungen und Entdeckungen in diesem Browser. Mit deiner Zustimmung erfasst GoatCounter Besuche, Projekte, Welten, verweisende Seiten, ungefähren Standort und Gerätetyp. Du kannst deine Wahl hier jederzeit ändern. <a href=\"https://www.goatcounter.com/help/privacy\" rel=\"noreferrer\" target=\"_blank\">So funktioniert es ↗</a></p><label><input type=\"checkbox\"> Optionale Statistik erlauben</label>","<summary>Privacy</summary><p>HT bewaart je voorkeuren en ontdekkingen in deze browser. Met jouw toestemming meet GoatCounter bezoeken, projecten, werelden, verwijzende sites, locatie bij benadering en het soort apparaat. Je kunt je keuze hier altijd aanpassen. <a href=\"https://www.goatcounter.com/help/privacy\" rel=\"noreferrer\" target=\"_blank\">Zo werkt het ↗</a></p><label><input type=\"checkbox\"> Optionele statistieken toestaan</label>"):
      '<summary>Prywatność</summary><p>HT zapisuje ustawienia i odkrycia w tej przeglądarce. Za Twoją zgodą GoatCounter mierzy odwiedziny, projekty, światy, źródła ruchu, przybliżoną lokalizację i typ urządzenia. Możesz tu zmienić decyzję w każdej chwili. <a href="https://www.goatcounter.com/help/privacy" rel="noreferrer" target="_blank">Jak to działa ↗</a></p><label><input type="checkbox"> Zgadzam się na opcjonalne statystyki</label>';
    bar.prepend(privacy);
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
    const title=scene?cfg.worlds[key].name+' · HT':project?project.name+' · HT':cfg.brand;
    const url=Locale26.share(site+(scene?'?world='+key:kind==='rainpunk'?'rainpunk.html':project?(['joi','afterlife','nexus','parallel','somnia','fragments','human','memento'].includes(project.id)?project.id+'.html':'#'+project.id):['media','timeline'].includes(kind)?'#'+kind:''));
    if(navigator.share&&matchMedia('(pointer:coarse)').matches){
      try{await navigator.share({title,url});return}
      catch(e){if(e.name==='AbortError')return}
    }
    const enc=encodeURIComponent;
    const social=(name,href)=>`<a href="${href}" rel="noopener noreferrer" target="_blank">${name}${glyph('M5 19 19 5M5 5h14v14')}</a>`;
    dialog.innerHTML=`<div class="send-card">
      <div class="dialogHead"><h2 id="send-heading">${t('Udostępnij',window.L26("Share","Teilen","Delen"))}</h2>
      <button class="tool" aria-label="${t('Zamknij',window.L26("Close","Schließen","Sluiten"))}" data-action="close">${glyph('M6 6l12 12M6 18 18 6')}</button></div>
      <img alt="" src="${scene?cfg.worlds[key].image:kind==='rainpunk'?'ht-rainpunk.jpg':project?.image||'ht-share.jpg'}">
      <strong></strong>
      <div class="send-row">${social('Facebook','https://www.facebook.com/sharer/sharer.php?u='+enc(url))}
      ${social('WhatsApp','https://wa.me/?text='+enc(title+' '+url))}</div>
      <label class="copy-field"><input readonly aria-label="URL"><button type="button">${glyph('M9 9h12v12H9zM15 5V3H3v12h2')}<span role="status">${t('Kopiuj link',window.L26("Copy link","Link kopieren","Link kopiëren"))}</span></button></label>
    </div>`;
    $('#send strong').textContent=title;
    const field=$('#send input'), label=$('#send [role=status]');
    field.value=url;
    field.onclick=()=>field.select();
    $('#send .copy-field button').onclick=async()=>{
      try{await navigator.clipboard.writeText(url);label.textContent=t('Skopiowano',window.L26("Copied","Kopiert","Gekopieerd"))}
      catch{
        field.focus();field.select();
        label.textContent=t('Kopiuj ręcznie',window.L26("Copy manually","Manuell kopieren","Handmatig kopiëren"));
      }
    };
    dialog.showModal();
  }
  // Enable only after the owner has registered and verified the private dashboard.
  const configured=location.hostname==='hiddentomorrow.github.io'&&/^[a-z0-9][a-z0-9-]*$/.test(cfg.goatCode||'');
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
    if(!home&&!p&&!['media','timeline'].includes(route))return;
    let referrer='';
    try{referrer=new URL(document.referrer).origin}catch{}
    count({path:home?'/':'/'+route,title:p?.name||(home?cfg.brand:'HT · '+route),referrer});
    if(home)world(key);
  }
  return {progress,icon,footer,share,visit,world};
})();
