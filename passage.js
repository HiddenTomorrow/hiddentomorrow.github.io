/* Short, procedural interludes. The landscape changes only under a solid frame. */
window.passage=(mask,stage,from,to)=>{
  const canvas=document.createElement('canvas'), c=canvas.getContext('2d',{alpha:false});
  const eco=document.body.dataset.quality==='eco';
  const scale=Math.min(1.35,Math.sqrt((eco?380000:1550000)/(innerWidth*innerHeight)));
  const w=canvas.width=Math.round(innerWidth*scale),h=canvas.height=Math.round(innerHeight*scale);
  const a=Math.hypot(w,h), tau=2*Math.PI;
  const particles=Array.from({length:eco?56:190},()=>[Math.random(),Math.random(),Math.random(),Math.random()]);
  mask.append(canvas);
  mask.classList.add('jumping');
  let motion,frame;
  const cut=(v)=>Math.max(0,Math.min(1,v));
  function paint(p){
    if(!c)return;
    const night=mask.dataset.light==='night';
    const ocean=to==='ocean', singular=to==='singularity', eclipse=to==='eclipse';
    const air=from==='ocean',gravity=from==='singularity';
    const tint=ocean?'#8ff5ff':singular?'#ffa36e':eclipse?'#eee5ff':night?'#ffd18a':'#ffe6a8';
    const x=w*.5, y=h*(.5+(air?.12:0)*(.5-p));
    const r=Math.max(1,a*(singular?.014+p*p*.73:eclipse?.5-.46*p:to==='genesis'?.32*(1-p):.013));
    let grad=c.createRadialGradient(x,y,0,x,y,a*.62);
    grad.addColorStop(0,ocean?'#4fb8c7':singular?'#d37542':eclipse?'#f9ecff':night?'#b97852':'#fff4d8');
    grad.addColorStop(.52,ocean?'#064563':singular?'#46170b':eclipse?'#4b4358':night?'#232033':'#eec18a');
    grad.addColorStop(1,ocean?'#000e22':singular?'#0c0305':eclipse?'#08080c':night?'#08091c':'#86401e');
    c.fillStyle=grad;c.fillRect(0,0,w,h);
    c.save();c.translate(x,y);
    c.globalCompositeOperation='lighter';
    if(air||ocean){
      const waterline=h*(1.3*p-.66)*(air?1:-1);
      for(let j=0;j<20;j++){
        c.beginPath();
        for(let i=-w/2;i<w/2+12;i+=10){
          c.lineTo(i,waterline+j*2*scale+Math.sin(20*i/w+8*p+j*.1)*h*.023+Math.sin(41*i/w-9*p)*h*.01);
        }
        c.strokeStyle='rgba(137,231,255,'+.15*(1-j/20)+')';c.stroke();
      }
    }
    for(const [u,v,z,k] of particles){
      const angle=tau*u+(gravity||singular?1.9:.32)*p*(1-v);
      const d=(v+.055)*a*.54*(singular?(1-.78*p):.26+p*1.35);
      const dx=Math.cos(angle)*d,dy=Math.sin(angle)*d;
      c.globalAlpha=.12+.62*k;
      c.strokeStyle=(ocean&&p<.37)||p<.24?'#fff':tint;c.lineWidth=scale*(.45+z*2);
      c.beginPath();
      if(ocean&&p>.38){
        const by=dy-h*(p-.38)*z*.35;
        c.arc(dx,by,1+z*3,0,tau);
      }else{
        const stretch=singular?.21:eclipse?.02:.085;
        c.moveTo(dx,dy);c.lineTo(dx*(1+stretch*k),dy*(1+stretch*k));
      }
      c.stroke();
    }
    c.globalAlpha=1;
    if(!ocean){
      if(singular){
        c.save();c.rotate(-.27);c.scale(1,.18);
        for(let j=0;j<36;j++){
          c.beginPath();c.arc(0,0,r*(1+j*.043),p*4+j*.44,p*4+j*.44+3);
          c.lineWidth=r*.023;c.strokeStyle='#ff75232f';c.stroke();
        }
        c.restore();
      }
      c.globalCompositeOperation='source-over';
      c.shadowColor=tint;c.shadowBlur=28*scale;c.beginPath();c.arc(0,0,r,0,tau);
      c.fillStyle=singular?'#030202':'#0a0a11';c.fill();
      c.strokeStyle=tint;c.lineWidth=2*scale;c.stroke();c.shadowBlur=0;
      if(!singular){
        c.translate(r*.96,r*.28);c.scale(1,.135);
        const size=a*.38;grad=c.createRadialGradient(0,0,0,0,0,size);
        grad.addColorStop(0,'#fff');grad.addColorStop(.15,'#ffd9a8ad');grad.addColorStop(1,'#ffd9a800');
        c.fillStyle=grad;c.fillRect(-size,-size,size*2,size*2);
      }
    }
    c.restore();
  }
  function animate(enter){
    const len=enter?570:755;
    const [x,y]=stage.style.transformOrigin.split(' ').map(parseFloat);
    const scale=enter?({singularity:3.8,ocean:2.6,eclipse:1.55,genesis:3.1})[to]:1.62;
    const depth=from==='ocean'?14:from==='eclipse'?-6:0;
    const zoom='translate('+(stage.clientWidth/2-x)+'px,'+(stage.clientHeight/2-y+depth)+'px) scale('+scale+')';
    const path=[{transform:'scale(1)'},{transform:zoom}];
    motion=stage.animate(enter?path:path.reverse(),{duration:len,easing:enter?'cubic-bezier(.68,0,.91,.39)':'cubic-bezier(.13,.74,.24,1)',fill:'forwards'});
    const began=performance.now();
    function draw(now){
      const f=cut((now-began)/len);
      mask.style.opacity=enter?cut((f-.25)*1.6):cut(1.13-1.42*f);
      paint(enter?f*.43:.43+f*.57);
      if(f<1)frame=requestAnimationFrame(draw);
    }
    draw(began);
    return motion.finished.catch(()=>{}).then(()=>{
      cancelAnimationFrame(frame);motion.cancel();mask.style.opacity=enter?'1':'0';
    });
  }
  return {cover:()=>animate(true),reveal:()=>animate(false),destroy(){
    cancelAnimationFrame(frame);motion?.cancel();canvas.remove();mask.style.removeProperty('opacity');mask.classList.remove('jumping');
  }};
};
