/* Local, gapless loops. Audio is decoded on demand after opt-in only. */
window.ambience = (() => {
  let cx, master, current, chime, generation=0, enabled=false, level=.15, pending;
  const buffers=new Map();
  function open(){
    if(!cx){
      cx=new (window.AudioContext||window.webkitAudioContext)();
      master=cx.createGain();master.gain.value=level;master.connect(cx.destination);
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
      promise.catch(()=>buffers.delete(name));
    }
    return buffers.get(name);
  }
  function volume(v){
    level=Math.min(1,Math.max(0,v));
    if(master)master.gain.setTargetAtTime(level,cx.currentTime,.025);
  }
  function fade(out,seconds){
    if(!out)return;
    const time=cx.currentTime,g=out.gain.gain;
    if(g.cancelAndHoldAtTime)g.cancelAndHoldAtTime(time);
    else {const v=g.value;g.cancelScheduledValues(time);g.setValueAtTime(v,time)}
    g.linearRampToValueAtTime(0,time+seconds);
    for(const node of out.sources)node.stop(time+seconds+.01);
  }
  function stop(){
    ++generation;enabled=false;pending=null;
    fade(current,.07);current=null;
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
  async function play(name){
    open();enabled=true;
    if(pending===name)return;
    const token=++generation;
    pending=name;
    if(current?.name===name){pending=null;return}
    try{
      const data=await load(name);
      if(token!==generation)return;
      const gain=cx.createGain(), now=cx.currentTime;
      gain.gain.value=0;gain.connect(master);
      const sources=(name==='rain'?[data,rain()]:[data]).map(buffer=>{
        const src=cx.createBufferSource();
        src.buffer=buffer;src.loop=true;src.connect(gain);src.start();return src;
      });
      gain.gain.setValueAtTime(0,now);
      gain.gain.linearRampToValueAtTime(1,now+(current?2.45:3));
      fade(current,2.45);current={name,gain,sources};
      for(const key of buffers.keys())if(buffers.size>3&&key!=='ident'&&key!==name)buffers.delete(key);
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
    if(document.hidden)cx.suspend().catch(()=>{});else resume();
  });
  document.addEventListener('click',ev=>{
    if(!ev.target.closest('[data-action="sound"]'))resume();
  },true);
  return {play,stop,logo,volume,get blocked(){return enabled&&cx?.state!=='running'&&!document.hidden}};
})();
