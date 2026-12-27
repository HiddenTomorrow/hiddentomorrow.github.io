/* Sound Experience · the existing Web Audio mixer owns playback and every fade. */
(() => {
  'use strict';
  const modes=['repeat','sequential','shuffle'];
  const minutes=[15,30,60,90];
  const modeKey='listenMode', timerKey='listenTimer';
  const t=(...copy)=>window.T26(...copy);
  const option=(value,text,selected)=>'<option value="'+value+'"'+(selected?' selected':'')+'>'+text+'</option>';
  const svg=path=>'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
  const caret=svg('M6 9l6 6 6-6');
  const labelMode=()=>t('Odtwarzanie','Playback','Wiedergabe','Afspelen');
  const labelTimer=()=>t('Wyłącznik','Sleep timer','Timer','Slaaptimer');
  const timeLeft=()=>t('Pozostały czas','Time remaining','Verbleibende Zeit','Resterende tijd');
  let ready=false, mode='repeat', target=0, period=0;
  let deadlineID, clockID, cueID, changing=false, lastCue='';
  const countdown=()=>{
    if(!target)return '';
    const seconds=Math.max(0,Math.ceil((target-Date.now())/1000));
    return Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  };
  function options(game){
    const labels=[
      t('W pętli','Repeat','Wiederholen','Herhalen'),
      t('Po kolei','In order','Der Reihe nach','Op volgorde'),
      t('Losowo','Shuffle','Zufällig','Willekeurig')
    ];
    const select=(id,options)=>'<span class="listen26-field"><select id="listen26-'+id+'">'+options+'</select>'+caret+'</span>';
    return '<div class="listen26">'+
      (game?'':'<div><label for="listen26-mode">'+svg('M4 6h13l-3-3m3 3-3 3M20 18H7l3-3m-3 3 3 3M4 6v7m16 5v-7')+labelMode()+'</label>'+
        select('mode',modes.map((m,i)=>option(m,labels[i],m===mode)).join(''))+'</div>')+
      '<div><div class="listen26-head"><label for="listen26-timer">'+svg('M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0')+labelTimer()+'</label>'+
        '<span class="listen26-left" role="timer" aria-label="'+timeLeft()+'">'+countdown()+'</span></div>'+
        select('timer',option(0,t('Wyłączony','Off','Aus','Uit'),!period)+minutes.map(n=>option(n,n+' min',period===n)).join(''))+'</div></div>';
  }

  // The actual deadline is independent of the dialog, screen dimming and timer throttling.
  function paintTime(){
    clearTimeout(clockID);
    const room=document.getElementById('cts-listen');
    if(!room?.open || document.hidden)return;
    const field=room.querySelector('#listen26-timer');
    if(!field)return;
    if(field.value!==String(period))field.value=String(period);
    room.querySelector('.listen26-left').textContent=countdown();
    if(target)clockID=setTimeout(paintTime,1000);
  }
  function arm(){
    clearTimeout(deadlineID);
    if(target){
      const remaining=target-Date.now();
      if(remaining>0){
        deadlineID=setTimeout(arm,Math.min(remaining,90000));
      }else{
        period=target=0;
        Locale26.write(timerKey,null);
        clearTimeout(cueID);
        if(window.Deck26?.active)Deck26.toggle(false);
      }
    }
    paintTime();
  }
  function setTimer(n){
    period=minutes.includes(n)?n:0;
    target=period?Date.now()+period*60000:0;
    Locale26.write(timerKey,target?{target,period}:null);
    arm();
  }

  // Read the decoded loop's position. No second player, autoplay, or guessed track lengths.
  function cue(){
    clearTimeout(cueID);
    const deck=window.Deck26;
    if(changing || mode==='repeat' || document.hidden || !deck?.active)return;
    const pos=window.ambience?.position;
    if(!pos || pos.name==='rain' || document.body.dataset.route==='rainpunk')return;
    const {name,duration,elapsed}=pos;
    if(!Number.isFinite(duration) || !Number.isFinite(elapsed) || duration<=2 || elapsed<0)return;
    const left=duration-(elapsed%duration);
    const key=name+'/'+Math.floor(elapsed/duration);
    if(left>2 || lastCue===key){
      // Re-read the clock after a failed hand-off, once the new loop has begun.
      const delay=left>2?left-2:left+.1;
      if(left>2)lastCue='';
      cueID=setTimeout(cue,Math.max(100,Math.ceil(delay*1000)));
      return;
    }
    if(deck.busy || deck.cinema || window.Showcase26?.active || deck.theme!==name ||
       document.querySelector('dialog[open]:not(#cts-listen)') || (target && target-Date.now()<2500)){
      cueID=setTimeout(cue,450);
      return;
    }
    const ids=Object.keys(CTS.worlds);
    const index=ids.indexOf(name);
    if(index<0 || ids.length<2)return;
    const offset=mode==='shuffle'?1+Math.floor(Math.random()*(ids.length-1)):1;
    const next=ids[(index+offset)%ids.length];
    changing=true;
    lastCue=key;
    Promise.resolve().then(()=>deck.step(next)).catch(()=>{
      // If the next panorama is unavailable the current loop can keep playing.
    }).finally(()=>{changing=false;cue()});
  }
  function refresh(){arm();cue()}
  function boot(){
    if(ready)return;
    ready=true;
    const saved=Locale26.read(modeKey);
    if(modes.includes(saved))mode=saved;
    const sleep=Locale26.read(timerKey);
    if(minutes.includes(sleep?.period) && Number.isSafeInteger(sleep.target) &&
       sleep.target>0 && sleep.target<=Date.now()+sleep.period*60000){
      period=sleep.period;
      target=sleep.target;
    }
    document.addEventListener('change',ev=>{
      const field=ev.target;
      if(field.id==='listen26-timer')setTimer(Number(field.value));
      if(field.id==='listen26-mode' && modes.includes(field.value)){
        mode=field.value;
        Locale26.write(modeKey,mode);
        cue();
      }
    });
    window.addEventListener('cts-audio',refresh);
    window.addEventListener('pageshow',refresh);
    document.addEventListener('visibilitychange',refresh);
    refresh();
  }
  window.Listen26={options,boot};
})();
