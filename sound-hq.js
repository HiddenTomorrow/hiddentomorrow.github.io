/* CTS UI locales 2.6 */
/* CTS Listening Room. Reuse the site's mixer, equaliser, consent and preferences. */
(() => {
  'use strict';
  const player=window.CTSPlayer, cfg=window.CTS, body=document.body;
  if (!player || !cfg || window.CTSSound) return;
  const panel=document.getElementById('aud-panel');
  const t=(pl,en)=>document.documentElement.lang!=='pl'?en:pl;
  const label=()=>t('Odsłuch',window.L26("Listening room","Hörraum","Luisterruimte"));
  const pauseLabel=()=>t('Wygaś ekran',window.L26("Dim screen","Bildschirm abdunkeln","Scherm dimmen"));
  const game=()=>body.dataset.route==='rainpunk';
  const room=document.createElement('dialog');
  room.id='cts-listen';
  room.setAttribute('aria-labelledby','cts-listen-name');
  body.append(room);
  const find=s=>room.querySelector(s);
  const refresh=()=>window.dispatchEvent(new Event('cts-audio'));
  const glyph=path=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
  const opener=document.createElement('button');
  opener.type='button';
  opener.className='listen-open';
  opener.setAttribute('aria-haspopup','dialog');
  opener.setAttribute('aria-controls',room.id);
  let returnTo, timer;
  function showLink(){
    if (!panel.hidden && !panel.contains(opener)){
      opener.innerHTML=label()+glyph('M6 17 17 6M6 6h11v11');
      panel.append(opener);
    }
  }
  if(panel){
    new MutationObserver(showLink).observe(panel,{childList:true});
    showLink();
  }
  function updateArt(){
    const key=body.dataset.theme;
    const world=cfg.worlds[key];
    const rain=game();
    const art=find('.listen-art');
    art.src=rain?cfg.projects.find(p=>p.id==='rainpunk').banner:
      world.lights?.[body.dataset.light]||world.image;
    art.style.objectPosition=(rain?65:world.center[0]*100)+'% 50%';
    find('.listen-world').textContent=rain?'Rainpunk 2091':world.name;
    find('#cts-listen-name').textContent=rain?'Warsaw After Dark':world.track||world.name;
    room.querySelectorAll('[data-world]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.world===key)));
    refresh();
  }
  const toneChange=new MutationObserver(()=>{if(room.open)updateArt()});
  function dim(on){
    const backdrop=find('.listen-wake');
    if(!backdrop)return;
    clearTimeout(timer);
    room.classList.toggle('listen-dim',on);
    find('.listen-main').inert=on;
    backdrop.hidden=!on;
    if(on){
      backdrop.classList.remove('listen-asleep');
      backdrop.focus({preventScroll:true});
      timer=setTimeout(()=>backdrop.classList.add('listen-asleep'),2600);
    }else{
      find('.listen-night').focus({preventScroll:true});
    }
  }
  function open(){
    if (room.open || body.classList.contains('screen-only'))return;
    returnTo=panel?.contains(document.activeElement)?document.querySelector('.quickSound'):document.activeElement;
    player.close();
    room.innerHTML=`
      <div class="listen-main">
        <img class="listen-art" alt="">
        <div class="listen-top">
          <span lang="${window.L26("en","de","nl")}">CTS <i></i> ${window.L26("Sound Experience","Klangwelt","Klankwereld")}</span>
          <button type="button" class="listen-close" aria-label="${t('Zamknij odsłuch',window.L26("Close listening room","Hörraum schließen","Luisterruimte sluiten"))}" autofocus>${glyph('M5 5l14 14M19 5 5 19')}</button>
        </div>
        <div class="listen-info">
          <div class="listen-line">
            <span class="listen-world"></span>
            <canvas width="360" height="88" class="aud-eq" aria-hidden="true"></canvas>
          </div>
          <h2 lang="en" aria-live="polite" id="cts-listen-name"></h2>
          <div class="listen-controls">
            <button type="button" data-action="sound" data-speaker></button>
            <input id="cts-listen-vol" type="range" min="0" max="100" step="1" data-level aria-label="${t('Głośność',window.L26("Volume","Lautstärke","Volume"))}">
            <output for="cts-listen-vol"></output>
            <button type="button" class="listen-night">${glyph('M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z')}${pauseLabel()}</button>
          </div>
        </div>
        ${game()?'':'<div class="listen-worlds" role="group" aria-label="'+t('Zmień świat i jego muzykę',window.L26("Change the world and its music","Welt und Musik wechseln","Wissel van wereld en muziek"))+'"></div>'}
      </div>
      <button type="button" class="listen-wake" hidden>${t('Dotknij ekranu lub naciśnij klawisz, aby wrócić',window.L26("Tap or press any key to return","Tippen oder Taste drücken, um zurückzukehren","Tik of druk op een toets om terug te gaan"))}</button>`;
    find('.listen-info').insertAdjacentHTML('beforeend',C26.audioOptions(game()));
    if(!game())for(const [id,world] of Object.entries(cfg.worlds)){
      const button=document.createElement('button');
      button.type='button';
      button.dataset.world=id;
      const title=world.name+' · '+world.track;
      button.title=title;
      button.setAttribute('aria-label',title);
      const img=new Image();
      img.src=world.thumb; img.alt='';
      const span=document.createElement('span');
      span.textContent=world.name;
      button.append(img,span);
      find('.listen-worlds').append(button);
    }
    find('.listen-close').onclick=()=>room.close();
    find('.listen-wake').onclick=()=>dim(false);
    find('.listen-night').onclick=()=>dim(true);
    room.showModal();
    updateArt();
    toneChange.observe(body,{attributes:true,attributeFilter:['data-theme','data-light']});
  }
  function close(){if(room.open)room.close()}
  room.addEventListener('keydown',e=>{
    if(room.classList.contains('listen-dim')&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
      e.preventDefault();e.stopPropagation();dim(false);
    }
  });
  room.addEventListener('cancel',e=>{
    if(room.classList.contains('listen-dim')){e.preventDefault();dim(false)}
  });
  room.addEventListener('close',()=>{
    if(room.open)return;
    clearTimeout(timer);
    toneChange.disconnect();
    room.classList.remove('listen-dim');
    room.replaceChildren();
    if(returnTo?.isConnected && returnTo.getClientRects().length)returnTo.focus({preventScroll:true});
    else if(!document.querySelector('dialog[open]'))document.querySelector('.quickSound')?.focus({preventScroll:true});
    returnTo=null;
  });
  window.addEventListener('hashchange',close);
  opener.onclick=open;
  window.CTSSound={open,close};
})();
