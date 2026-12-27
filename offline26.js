/* CTS offline controls. No automatic music downloads or forced page reloads. */
(() => {
  'use strict';
  const t=window.T26;
  const supported=window.isSecureContext && 'serviceWorker' in navigator && 'caches' in window;
  let registration,activePanel,busy='',feedback='',failed=false,sequence=0;
  const mb=bytes=>new Intl.NumberFormat(document.documentElement.lang,{maximumFractionDigits:1}).format(bytes/1000000)+' MB';
  const attached=()=>activePanel&&activePanel.isConnected;
  const ask=(type='cts-status')=>new Promise((resolve,reject)=>{
    const worker=registration?.active;
    if(!worker){reject();return}
    const channel=new MessageChannel();
    const timer=setTimeout(()=>{channel.port1.close();reject()},type==='cts-status'?6000:120000);
    channel.port1.onmessage=event=>{
      clearTimeout(timer);
      channel.port1.close();
      if(event.data?.error)reject();else resolve(event.data);
    };
    worker.postMessage({type},[channel.port2]);
  });
  const button=(key,label,disable=false)=>`<button class="b26-action" type="button" data-local26="${key}" ${busy||disable?'disabled':''}>${label}</button>`;
  function updateBadge(){
    document.documentElement.toggleAttribute('data-cts-update',!!registration?.waiting);
    document.querySelectorAll('[data-cts-update-note]').forEach(node=>node.hidden=!registration?.waiting);
  }
  async function render(){
    updateBadge();
    if(!attached())return;
    const turn=++sequence,box=activePanel;
    const online=navigator.onLine;
    let info,usage;
    if(registration?.active)try{info=await ask()}catch{}
    try{usage=(await navigator.storage?.estimate())?.usage}catch{}
    if(turn!==sequence||!box.isConnected)return;
    const pending=!!registration?.waiting;
    const state=!supported?
      t('Tryb offline wymaga bezpiecznego połączenia i obsługi pamięci przeglądarki.','Offline mode requires a secure connection and browser storage.','Der Offline-Modus benötigt eine sichere Verbindung und Browserspeicher.','De offlinemodus vereist een beveiligde verbinding en browseropslag.'):
      info?.ready?t('Strona jest dostępna offline.','The site is available offline.','Die Website ist offline verfügbar.','De website is offline beschikbaar.'):
      failed||registration?.active?t('Brakuje części plików offline. Spróbuj ponownie po połączeniu z internetem.','Offline files are incomplete. Try again when online.','Einige Offline-Dateien fehlen. Versuche es mit Internetverbindung erneut.','Sommige offlinebestanden ontbreken. Probeer het opnieuw als je online bent.'):
      t('Przygotowuję pliki offline…','Preparing offline files…','Offline-Dateien werden gespeichert…','Offlinebestanden worden opgeslagen…');
    const storage=usage===undefined?'':t('Łącznie w tej przeglądarce','Site storage in this browser','Websitespeicher in diesem Browser','Websiteopslag in deze browser')+' · '+mb(usage);
    const song=t('Dźwięk','Audio','Audio','Audio');
    const isBusy={
      music:t('Pobieranie dźwięku…','Downloading audio…','Audio wird geladen…','Audio wordt gedownload…'),
      check:t('Sprawdzanie…','Checking…','Prüfung läuft…','Controleren…'),
      refresh:t('Aktualizacja…','Updating…','Aktualisierung läuft…','Bijwerken…'),
      repair:t('Zapisywanie…','Saving…','Speichern…','Opslaan…')
    };
    box.innerHTML=`
      <div style="display:grid;gap:14px;line-height:1.55">
        <p><strong>${online?'Online':'Offline'} · CTS ${window.CTS.version}</strong><br>${state}</p>
        ${info?`<p>${t('Bieżąca kopia','Current copy','Aktuelle Kopie','Huidige kopie')} · ${mb(info.bytes)}<br>${song} · ${info.sound} / ${info.tracks} <br><small>${storage}</small></p>`:''}
        ${info&&!info.ready?button('repair',t('Uzupełnij pliki','Get missing files','Fehlende Dateien laden','Ontbrekende bestanden ophalen'),!online):''}
        ${info&&info.sound<info.tracks?button('music',t('Pobierz dźwięk offline','Download offline audio','Audio offline speichern','Audio offline opslaan')+' · '+mb(info.musicBytes),!online):''}
        <p><small>${t('Pliki zostają na tym urządzeniu, dopóki przeglądarka przechowuje dane strony. Filmy z YouTube i zewnętrzne odnośniki wymagają internetu.','Files stay on this device while your browser retains the site data. YouTube videos and external links require internet access.','Die Dateien bleiben auf diesem Gerät, solange der Browser die Websitedaten speichert. YouTube-Videos und externe Links benötigen eine Internetverbindung.','De bestanden blijven op dit apparaat zolang je browser de websitegegevens bewaart. Voor YouTube-video’s en externe links heb je internet nodig.')}</small></p>
        ${pending?button('refresh',t('Nowa wersja · Odśwież stronę','Update available · Reload','Neue Version · Neu laden','Nieuwe versie · Herladen')):supported?button('check',t('Sprawdź aktualizacje','Check for updates','Nach Updates suchen','Controleren op updates'),!online):''}
        <div role="status" aria-live="polite">${busy?isBusy[busy]:feedback}</div>
      </div>`;
    box.querySelectorAll('[data-local26]').forEach(el=>el.onclick=()=>run(el.dataset.local26));
  }
  async function run(task){
    if(busy)return;
    busy=task;feedback='';render();
    try{
      if(task==='music')await ask('cts-music');
      if(task==='repair')await ask('cts-repair');
      if(task==='check'){
        if(!registration||failed)await register();
        if(registration)await registration.update();
        if(!registration||failed)throw Error();
        if(!registration.installing&&!registration.waiting)feedback=t('Masz aktualną wersję.','You’re up to date.','Du bist auf dem neuesten Stand.','Je gebruikt de nieuwste versie.');
      }
      if(task==='refresh'){
        if(!registration?.waiting){location.reload();return}
        navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload(),{once:true});
        registration.waiting.postMessage({type:'cts-apply'});
        return;
      }
    }catch{
      feedback=t('Nie udało się dokończyć. Sprawdź połączenie oraz miejsce na urządzeniu.','Could not finish. Check your connection and free space.','Vorgang fehlgeschlagen. Prüfe Verbindung und freien Speicher.','Niet voltooid. Controleer je verbinding en de vrije ruimte op je apparaat.');
    }
    busy='';render();
  }
  const watched=new WeakSet();
  function observe(worker){
    if(!worker||watched.has(worker))return;
    watched.add(worker);
    worker.addEventListener('statechange',()=>{
      if(worker.state==='redundant'&&!registration.active)failed=true;
      if(worker.state==='installed'||worker.state==='activated')feedback='';
      setTimeout(render,40);
    });
  }
  async function register(){
    if(!supported)return;
    try{
      const reg=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
      failed=false;
      if(registration!==reg){
        registration=reg;
        reg.addEventListener('updatefound',()=>{observe(reg.installing);render()});
      }
      observe(reg.installing);observe(reg.waiting);observe(reg.active);
    }catch{failed=true}
    render();
  }
  if(supported){
    if(document.readyState==='complete')register();else addEventListener('load',register,{once:true});
    addEventListener('online',render);addEventListener('offline',render);
    navigator.serviceWorker.addEventListener('controllerchange',render);
  }
  function panel(container){
    activePanel=document.createElement('div');
    activePanel.className='cache26';
    container.replaceChildren(activePanel);
    render();
  }
  window.Offline26={panel,refresh:render};
})();
