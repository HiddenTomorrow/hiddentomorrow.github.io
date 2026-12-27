/* Local, gapless loops. Audio is decoded on demand after opt-in only. */
window.ambience = (() => {
  let cx, master, current, chime, generation=0, enabled=false, level=.15, pending;
  const buffers=new Map(), active=new Set();
  let meter, suspendTimer, depth=1;
  // Retarget a fade from its instantaneous level, including on rapid slider input.
  function hold(param,now){
    const value=param.value;
    if(param.cancelAndHoldAtTime)param.cancelAndHoldAtTime(now);
    else param.cancelScheduledValues(now);
    param.setValueAtTime(value,now);
    return value;
  }
  function levelTo(target, seconds) {
    if(!master)return;
    const gain=master.gain, now=cx.currentTime;
    hold(gain,now);
    gain.linearRampToValueAtTime(target,now+seconds);
  }
  function open(){
    if(!cx){
      cx=new (window.AudioContext||window.webkitAudioContext)();
      master=cx.createGain();master.gain.value=document.hidden?0:level*depth;
      meter=cx.createAnalyser();meter.fftSize=1024;
      master.connect(meter);meter.connect(cx.destination);
      cx.onstatechange=()=>window.dispatchEvent(new Event('cts-audio'));
    }
    if(cx.state!=='running'&&!document.hidden)cx.resume().catch(()=>{});
  }
  async function load(name){
    if(!buffers.has(name)){
      const promise=fetch(name+'.mp3').then(r=>{
        if(!r.ok)throw Error('Missing soundtrack');
        return r.arrayBuffer();
      }).then(data=>cx.decodeAudioData(data));
      buffers.set(name,promise);
      promise.catch(()=>{if(buffers.get(name)===promise)buffers.delete(name)});
    }
    return buffers.get(name);
  }
  function volume(v){
    level=Number.isFinite(v)?Math.min(1,Math.max(0,v)):.15;
    if(!document.hidden)levelTo(level*depth,.055);
  }
  function focus(value) {
    depth=value;
    if(!document.hidden)levelTo(level*depth,.75);
  }
  // Equal-power crossfades keep the centre of a transition from sounding hollow.
  // Short scheduled ramps stay interruptible even on browsers without cancelAndHold.
  function fade(scene,entering,now,seconds){
    const gain=scene.gain.gain, start=hold(gain,now);
    const steps=32;
    for(let i=1;i<=steps;i++){
      const t=i/steps, angle=t*Math.PI/2;
      const target=entering?Math.sin(angle):start*Math.cos(angle);
      gain.linearRampToValueAtTime(target,now+t*seconds);
    }
    if(!entering)for(const node of scene.sources)node.stop(now+seconds+.01);
  }
  function stop(){
    ++generation;enabled=false;pending=null;
    current=null;
    // Include outgoing tails if mute was pressed in the middle of a transition.
    for(const scene of active)fade(scene,false,cx.currentTime,.17);
    if(chime){chime.stop();chime=null}
  }
  // An extra layer of stereo droplets belongs only to Warsaw.
  function rain(){
    const buf=cx.createBuffer(2,5*cx.sampleRate,cx.sampleRate);
    for(let i=0;i<2;i++){
      const data=buf.getChannelData(i);
      let prev=0;
      for(let j=0;j<data.length;j++)data[j]=prev=prev*.82+(.5-Math.random())*.012;
      for(let d=0;d<450;d++){
        const start=Math.floor(Math.random()*(data.length-2400));
        const note=2*Math.PI*(800+Math.random()*1900)/cx.sampleRate;
        for(let j=0;j<2400;j++)data[start+j]+=.016*Math.sin(note*j)*Math.exp(-j/280);
      }
    }
    return buf;
  }
  // Parallel octave and shimmer sends breathe on cycles independent of the dry loop.
  function colour(scene,data){
    const {name,gain,sources}=scene;
    if(name==='rain'||navigator.connection?.saveData)return;
    const underwater=name==='ocean';
    const bass=name==='singularity';
    const start=cx.currentTime;
    const wet=cx.createGain();
    const base=underwater?.053:bass?.095:.061;
    wet.gain.value=base;
    const breath=cx.createOscillator(), amount=cx.createGain();
    breath.frequency.value=1/(bass?36:underwater?47:53);amount.gain.value=base*.96;
    breath.connect(amount).connect(wet.gain);breath.start();sources.push(breath);
    const overtone=cx.createBufferSource(), tone=cx.createBiquadFilter();
    overtone.buffer=data;overtone.loop=true;
    overtone.playbackRate.value=bass||underwater?.5:2;
    tone.type=bass?'lowpass':'bandpass';
    tone.frequency.value=bass?148:underwater?180:name==='eclipse'?610:810;
    tone.Q.value=.63;
    overtone.connect(tone).connect(wet);wet.connect(gain);
    overtone.start(start,data.duration*(underwater?.23:.09));
    sources.push(overtone);
    if(underwater)load('whale').then(sample=>{
      const call=first=>{
        if(scene!==current||!enabled)return;
        const voice=cx.createBufferSource(), distant=cx.createGain();
        voice.buffer=sample;
        distant.gain.value=.14;
        voice.connect(distant).connect(gain);
        voice.onended=()=>{
          sources.splice(sources.indexOf(voice),1);
          call(false);
        };
        sources.push(voice);
        voice.start(cx.currentTime+(first?5:58+Math.random()*25));
      };
      call(true);
    }).catch(()=>{});
  }
  async function play(name){
    open();enabled=true;
    if(pending===name)return;
    const token=++generation;
    pending=name;
    if(current?.name===name){pending=null;return}
    try{
      const data=await load(name);
      if(token!==generation)return;
      const gain=cx.createGain();
      gain.gain.value=0;gain.connect(master);
      const sources=(name==='rain'?[data,rain()]:[data]).map(buffer=>{
        const src=cx.createBufferSource();
        src.buffer=buffer;src.loop=true;src.connect(gain);src.start();return src;
      });
      const scene={name,gain,sources,start:cx.currentTime,duration:data.duration};
      const now=cx.currentTime;
      fade(scene,true,now,current?2.45:3);
      if(current)fade(current,false,now,2.45);
      active.add(scene);
      sources[0].onended=()=>{active.delete(scene);gain.disconnect()};
      current=scene;
      colour(scene,data);
      // Avoid retaining several minutes of decoded stereo PCM on phones.
      for(const key of buffers.keys())if(key!==name&&key!=='ident'&&key!=='whale')buffers.delete(key);
    }catch(error){
      if(token===generation){stop();throw error}
    }finally{
      if(token===generation){pending=null;window.dispatchEvent(new Event('cts-audio'))}
    }
  }
  async function logo(){
    if(!enabled)return;
    try{
      open();
      const data=await load('ident');
      if(!enabled||!document.querySelector('#intro[open]')||cx.state!=='running')return;
      chime?.stop();chime=cx.createBufferSource();chime.buffer=data;chime.connect(master);chime.start();
    }catch{}
  }
  function resume(){
    if(enabled&&cx?.state!=='running'&&!document.hidden)open();
  }
  document.addEventListener('visibilitychange',()=>{
    if(!cx)return;
    clearTimeout(suspendTimer);
    if(document.hidden){
      levelTo(0,.32);
      suspendTimer=setTimeout(()=>{if(document.hidden)cx.suspend().catch(()=>{})},380);
    }else{
      levelTo(level*depth,1.05);
      resume();
    }
  });
  document.addEventListener('click',ev=>{
    if(!ev.target.closest('[data-action="sound"]'))resume();
  },true);
  return {play,stop,logo,volume,focus,get position(){return current&&cx.state==='running'?{name:current.name,elapsed:cx.currentTime-current.start,duration:current.duration}:null},get meter(){return meter},get blocked(){return enabled&&cx?.state!=='running'&&!document.hidden}};
})();
