/* Identity · a local story, with no authentication or private area. */
window.Identity31=(()=>{
'use strict';
const t=T26, dlg=document.querySelector('#my26'), store='identity31', routes=['hello','echo','message','signal','0217','future','agent k'];
const state=Object.assign({nick:'',started:false,secrets:[],visits:0,since:Date.now(),tries:0,until:0},Locale26.read(store,{}));
const save=()=>Locale26.write(store,state);
state.secrets=[...new Set(Array.isArray(state.secrets)?state.secrets.filter(i=>Number.isInteger(i)&&i>=1&&i<=7):[])];
state.nick=typeof state.nick==='string'?state.nick.slice(0,40):'';
state.visits=(Number(state.visits)||0)+1;
save();
const nick=()=>state.nick, count=()=>state.secrets.length;
const next=()=>routes.find((k,i)=>!state.secrets.includes(i+1))||'finale';
function award(n){
 if(!state.secrets.includes(n)){state.secrets.push(n);save()}
}
const worlds=()=>Object.keys(CTS.worlds).filter(k=>Locale26.read('worlds',[])?.includes?.(k));
const incoming=()=>worlds().length===4&&!state.received;
function discovered(){
 if(worlds().length!==2||state.hint||document.querySelector('dialog[open]'))return;
 state.hint=true;save();
 const el=document.createElement('span');el.className='found31';el.role='status';
 el.textContent=t('Nowy świat · odkryto 2 z 4','New world · 2 of 4 discovered','Neue Welt · 2 von 4 entdeckt','Nieuwe wereld · 2 van 4 ontdekt');
 document.body.append(el);setTimeout(()=>el.remove(),2900);
}
function dot(){document.body.classList.toggle('ht31-unread',incoming())}
dot();
new MutationObserver(dot).observe(document.body,{attributes:true,attributeFilter:['data-theme']});
const open=()=>C26.open('home');
const who=()=>t('Kim jesteś?','Who are you?','Wer bist du?','Wie ben je?');
const anon=()=>t('Kontynuuj bez nicku','Continue without a nickname','Ohne Namen fortfahren','Doorgaan zonder naam');
const local=()=>t('Profil i postępy zostają w tej przeglądarce.','Your profile and progress stay in this browser.','Profil und Fortschritt bleiben in diesem Browser.','Je profiel en voortgang blijven in deze browser.');
const button=(id,label,cls='')=>'<button type="button" class="'+cls+'" data-id31="'+id+'">'+label+'</button>';
let view='',box,legacy,timer;
function render(id,html){
 clearTimeout(timer);
 view=id;dlg.dataset.view31=id;
 box.innerHTML=html;dlg.scrollTop=0;
 if(dlg.open)dlg.querySelector('[data-close26]').focus({preventScroll:true});
}
function chooser(){
 const prompt=t('Wpisz swój nick','Enter a nickname','Dein Spitzname','Vul je bijnaam in');
 render('join',`<h3>${who()}</h3>
 <div class="id-grid"><form class="id-guest" id="join31">
 <label for="nick31">${t('Wchodzę jako gość','Enter as a guest','Als Gast eintreten','Verder als gast')}</label>
 <div><input id="nick31" maxlength="24" autocomplete="off" required placeholder="${prompt}" aria-label="${prompt}"><button aria-label="${t('Wejdź','Enter','Weiter','Verder')}">→</button></div>
 </form>${button('agent','<span>'+t('Jestem Agentem K','I am Agent K','Ich bin Agent K','Ik ben Agent K')+'</span><b aria-hidden="true">K</b>','id-agent')}</div>
 <div class="id-row">${button('anon',anon(),'id-link')}${button('legacy',t('Ustawienia','Settings','Einstellungen','Instellingen'),'id-link')}</div>
 <small>${local()}</small>`);
 const input=box.querySelector('input');input.value=nick();
 box.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  const v=input.value.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,'').trim();
  if(!v){input.value='';input.focus();return}
  if(/^agentk$/i.test(v.normalize('NFKC').replace(/[^a-z0-9]/gi,'')))return pin();
  begin(v);
 };
}
function begin(v){
 state.nick=v;state.started=true;save();
 render('access','<div class="id-connect" role="status">'+t('Nawiązywanie połączenia…','Connecting…','Verbinden…','Verbinden…')+'</div>');
 const instant=document.body.dataset.motion==='off';
 timer=setTimeout(()=>{
  if(!dlg.open||!box.isConnected)return;
  box.firstChild.textContent='ACCESS GRANTED';
  timer=setTimeout(()=>{if(dlg.open&&box.isConnected)dashboard()},instant?80:570);
 },instant?10:720);
}
const secretLabel=()=>t('Sekrety','Secrets','Geheimnisse','Geheimen');
const endLabel=()=>t('Odbierz ostatnią transmisję','Receive final transmission','Letzte Übertragung empfangen','Laatste signaal ontvangen');
function dashboard(){
 const w=CTS.worlds[Deck26.theme];
 const newSignal=incoming();
 const n=next();
 const date=new Date(Number(state.since)||Date.now()).toLocaleDateString(document.documentElement.lang);
 const tile=(attr,label,img)=>`<button ${attr} style="--tile:url('${img}')">${label}</button>`;
 render('desk',`<div class="id-land" style="--scene:url('${w.image}')">
 <small>● ${t('GOŚĆ','GUEST','GAST','GAST')} &nbsp; / &nbsp; ${w.name}</small><h3></h3>
 <div>${t('Pierwsza wizyta','First visit','Erster Besuch','Eerste bezoek')} · ${date} &nbsp; / &nbsp; ${t('Wizyty','Visits','Besuche','Bezoeken')} · ${state.visits}</div></div>
 <div class="id-meter"><strong>${secretLabel()} &nbsp; ${count()}/7</strong>${routes.map((_,i)=>'<i class="'+(state.secrets.includes(i+1)?'on':'')+'"></i>').join('')}</div>
 ${newSignal?'<div class="id-incoming">INCOMING TRANSMISSION<p>'+t('Cztery światy. Jeden sygnał. Sprawdź terminal.','Four worlds. One signal. Check the terminal.','Vier Welten. Ein Signal. Öffne das Terminal.','Vier werelden. Eén signaal. Open de terminal.')+'</p></div>':''}
 <div class="id-tiles">${tile('data-go26="favorites"',t('Moje projekty','My projects','Meine Projekte','Mijn projecten'),'city.webp')}${tile('data-go26="transmissions"',t('Transmisje','Transmissions','Nachrichten','Berichten'),'ht-room.webp')}${tile('data-id31="terminal"','Terminal','ht-guest.webp')}</div>
 ${button('continue',n==='finale'?endLabel()+' →':t('Następny trop','Next clue','Nächste Spur','Volgende aanwijzing')+' · '+n.toUpperCase()+' →','id-primary')}
 <div class="id-row">${button('join',t('Zmień tożsamość','Switch identity','Identität wechseln','Andere identiteit'),'id-link')}${button('agent','Agent K ↗','id-link')}</div>
 <details class="id-tools"><summary>${t('Ustawienia i narzędzia','Settings and tools','Einstellungen und Werkzeuge','Instellingen en hulpmiddelen')}</summary>${legacy}</details>
 <small>${local()}</small>`);
 box.querySelector('h3').textContent=t('Witaj, ','Welcome, ','Willkommen, ','Welkom, ')+(nick()||t('gościu','guest','Gast','gast'))+'.';
}
function tools(){render('tools',button('back','← My HT','id-link')+'<button class="b26-choice" data-go26="favorites">'+t('Moje projekty','My projects','Meine Projekte','Mijn projecten')+' ↗</button>'+legacy)}
function mount(el,old){
 box=el;legacy=old;dlg.classList.add('profile31');
 if(state.started)dashboard();else chooser();
}
function agent(){open();pin()}
function pin(){
 if(state.until && state.until<=Date.now()){state.tries=0;state.until=0;save()}
 const locked=state.until>Date.now();
 const msg=locked?t('Terminal zablokowany do','Terminal locked until','Terminal gesperrt bis','Terminal vergrendeld tot')+' '+new Date(state.until).toLocaleString(document.documentElement.lang,{dateStyle:'short',timeStyle:'short'}):
 state.tries===2?t('Na pewno jesteś Agentem K? Ostatnia próba.','Are you really Agent K? Last attempt.','Bist du wirklich Agent K? Letzter Versuch.','Ben je echt Agent K? Laatste poging.'):
 state.tries===1?t('Nieprawidłowy kod. Zostały 2 próby.','Invalid code. 2 attempts left.','Falscher Code. Noch 2 Versuche.','Ongeldige code. Nog 2 pogingen.'):
 t('Ta tożsamość już istnieje.','This identity already exists.','Diese Identität existiert bereits.','Deze identiteit bestaat al.');
 render('pin',`<div class="id-conflict">
 <small>${locked?'ACCESS REVOKED':state.tries?'ACCESS DENIED':'IDENTITY CONFLICT'}</small>
 <h3>${t('Jest tylko jeden Agent K.','There is only one Agent K.','Es gibt nur einen Agent K.','Er is maar één Agent K.')}</h3>
 <p role="status">${msg}</p>
 ${locked?'<p>'+t('Za ciekawość masz ode mnie ostatni fragment sygnału.','Curiosity earned you the last signal fragment.','Deine Neugier hat das letzte Fragment freigeschaltet.','Je nieuwsgierigheid leverde het laatste fragment op.')+'</p>':
 '<small>'+t('Gra fabularna · wybierz 4 losowe cyfry. Nie używaj prawdziwego PIN-u.','Story mode · pick 4 random digits. Never use your real PIN.','Spiel · Wähle 4 Zufallsziffern. Keine echte PIN verwenden.','Spel · Kies 4 willekeurige cijfers. Gebruik nooit je echte pincode.')+'</small>'}
 </div>${locked?button('continue',count()===7?endLabel()+' →':secretLabel()+' · '+count()+'/7 →','id-primary'):`
 <div id="code31" aria-live="polite">○ ○ ○ ○</div><div class="id-keys">${'1234567890'.split('').map(v=>button('digit',v)).join('')}${button('del','⌫')}${button('try','OK')}</div>`}
 <div class="id-row">${button('back','← My HT','id-link')}${button('visitor',t('Wróć jako gość','Return as guest','Als Gast zurück','Terug als gast'),'id-link')}</div>`);
 digits=0;keypad();
}
// Only a counter. The game never stores, compares or submits any digits.
let digits=0;
function keypad(op){
 const line=box.querySelector('#code31');if(!line)return;
 if(op==='digit'&&digits<4)digits++;
 if(op==='del'&&digits)digits--;
 if(op==='try'&&digits===4){
  const current=Locale26.read(store,{});
  if(current.until>Date.now()){state.until=current.until;pin();return}
  state.tries=Math.max(state.tries,current.until?0:Number(current.tries)||0)+1;
  if(state.tries>=3){state.until=Date.now()+86400000;award(7)}
  save();pin();return
 }
 line.textContent=('● '.repeat(digits)+'○ '.repeat(4-digits)).trim();
 box.querySelector('[data-id31="try"]').disabled=digits!==4;
}
function finale(){
 if(count()!==7)return open();
 open();render('ending',`<div class="id-final"><small>TRANSMISSION &nbsp; 07 / 07</small><h3>${t('Sygnał odebrany.','Signal received.','Signal empfangen.','Signaal ontvangen.')}</h3></div>
 <p>${t('Mało kto dociera aż tutaj. Kiedy zaczynałem, chciałem tylko sprawdzić, czy potrafię stworzyć jedną grę. Teraz po drugiej stronie ekranu jest ktoś, kto odnalazł wszystkie siedem sygnałów. Dziękuję za Twój czas i ciekawość.','Few make it this far. I started out wondering if I could make one game. Now someone on the other side of the screen has found all seven signals. Thank you for your time and curiosity.','Nur wenige kommen so weit. Ich wollte wissen, ob ich ein Spiel entwickeln kann. Jetzt hat jemand auf der anderen Seite des Bildschirms alle sieben Signale gefunden. Danke für deine Zeit und Neugier.','Weinigen komen zo ver. Ik wilde weten of ik één game kon maken. Nu heeft iemand aan de andere kant van het scherm alle zeven signalen gevonden. Bedankt voor je tijd en nieuwsgierigheid.')}</p>
 <p>${t('Do zobaczenia po drugiej stronie jutra.','See you on the other side of tomorrow.','Bis auf der anderen Seite von morgen.','Tot aan de andere kant van morgen.')}<br>— Agent K</p>
 <a class="id-primary" href="ht-signal.webp" download="Hidden-Tomorrow-0217.webp">${t('Pobierz tapetę','Download wallpaper','Hintergrund laden','Wallpaper downloaden')} ↓</a>
 <div class="id-row">${button('heart','♡ '+t('Lubię studio','Like the studio','Studio gefällt mir','Vind de studio leuk'))}${button('end',t('Zakończ transmisję','End transmission','Übertragung beenden','Uitzending sluiten'))}</div>`);
}
function terminal(cmd='archive'){
 dlg.close();Transmissions.hide();state.received=worlds().length===4;save();dot();
 if(window.openTerminal31)return openTerminal31(cmd);
 window.addEventListener('hashchange',()=>requestAnimationFrame(()=>window.openTerminal31?.(cmd)),{once:true});
 location.hash='studio';
}
async function ocean(){await Deck26.chooseWorld('ocean');terminal('signal')}
function signalLink(el){
 const b=document.createElement('button');b.textContent='SIGNAL →';b.className='signal31';b.onclick=()=>terminal('signal');el.append(b);
}
const actions={join:chooser,anon:()=>begin(''),agent:pin,legacy:tools,back:open,visitor:()=>{state.started=true;save();dashboard()},terminal:()=>terminal(),continue:()=>next()==='finale'?finale():terminal(next()),heart:b=>window.like31(b),end:()=>dlg.close()};
dlg.addEventListener('click',e=>{
 const b=e.target.closest('[data-id31]');if(!b)return;
 const op=b.dataset.id31;
 if(Object.hasOwn(actions,op))actions[op](b);else keypad(op)
});
dlg.addEventListener('keydown',e=>{
 if(view!=='pin'||!dlg.classList.contains('profile31')||e.metaKey||e.ctrlKey||e.altKey||!box.querySelector('#code31'))return;
 const op=/^[0-9]$/.test(e.key)?'digit':e.key==='Backspace'?'del':e.key==='Enter'&&digits===4?'try':'';
 if(op){e.preventDefault();keypad(op)}
});
return {discovered,nick,count,award,next,open,mount,agent,finale,ocean,signalLink};
})();
