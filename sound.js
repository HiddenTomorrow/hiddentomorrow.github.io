// Synthesized environmental sound. Created only after a gesture.
window.ambience = (() => {
  let context, current;
  function stop(){
    if(!current)return;
    const {gain,nodes}=current, now=context.currentTime;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setTargetAtTime(0,now,.13);
    nodes.forEach(n=>n.stop(now+1));
    current=null;
  }
  async function play(name){
    context ??= new (window.AudioContext||window.webkitAudioContext)();
    stop();
    const cx=context, gain=cx.createGain(), nodes=[], now=cx.currentTime;
    current={gain,nodes};
    gain.gain.value=0;
    gain.connect(cx.destination);
    const buffer=cx.createBuffer(2,cx.sampleRate*5,cx.sampleRate);
    for(let i=0;i<2;i++){
      const data=buffer.getChannelData(i);
      for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1;
    }
    const bands={
      genesis:[[430,.15,.07],[2800,.016,.18],[870,.045,.095]],
      singularity:[[82,.35,.1],[158,.08,.19],[470,.013,.047]],
      ocean:[[180,.28,.12],[550,.065,.19],[1080,.018,.125]],
      rain:[[520,.15,.16],[3500,.04,.22],[7500,.021,.38]]
    };
    for(const [hz,vol,rate] of bands[name]){
      const source=cx.createBufferSource(),filter=cx.createBiquadFilter(), level=cx.createGain();
      source.buffer=buffer;source.loop=true;
      filter.type='bandpass';filter.frequency.value=hz;
      filter.Q.value=name==='singularity'?3:.65;
      level.gain.value=vol;
      source.connect(filter).connect(level).connect(gain);
      const tide=cx.createOscillator(), swell=cx.createGain();
      tide.frequency.value=rate;swell.gain.value=vol*.56;
      tide.connect(swell).connect(level.gain);
      tide.start();source.start(0,Math.random()*4);
      nodes.push(source,tide);
    }
    gain.gain.linearRampToValueAtTime(.62,now+1.25);
    await cx.resume();
  }
  document.addEventListener('visibilitychange',()=>{
    if(context && current) (document.hidden ? context.suspend() : context.resume()).catch(()=>{});
  });
  return {play,stop};
})();
