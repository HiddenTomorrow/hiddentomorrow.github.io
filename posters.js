/* Draw in source image space, accounting for object-fit and the mobile crop. */
(() => {
  'use strict';
  const {min,max,sin,cos,PI}=Math, tau=2*PI;
  const frac=x=>x-Math.floor(x);
  const pts=Array.from({length:160},(_,i)=>({
    a:frac(i*.618034+.22), b:frac(i*.41421356+.8), c:frac(i*.73205081+.947)
  }));
  function point(g,x,y,r,col,a){
    g.fillStyle=col;g.globalAlpha=a;g.beginPath();g.arc(x,y,r,0,tau);g.fill();
  }
  function bloom(g,x,y,r,col,a){
    const glow=g.createRadialGradient(x,y,0,x,y,r);
    glow.addColorStop(0,col);glow.addColorStop(1,col+'00');
    g.fillStyle=glow;g.globalAlpha=a;g.fillRect(x-r,y-r,2*r,2*r);
  }
  function joy(g,t,n){
    const phase=t%6.8, blink=max(0,min(1,(phase-1.6)/.085,(1.86-phase)/.15));
    if(blink>0){
      g.save();
      g.scale(500/623,500/623);
      const lid=g.createLinearGradient(360,96,378,139);
      lid.addColorStop(0,'#1b0e1e');lid.addColorStop(.59,'#624059');lid.addColorStop(1,'#291423');
      g.globalAlpha=min(1,blink*2);
      const y1=87+56*blink,y2=71+71*blink;
      g.beginPath();g.moveTo(338,133);g.bezierCurveTo(374,87,406,71,422,138);
      g.bezierCurveTo(406,y2,374,y1,338,133);g.fillStyle=lid;g.fill();
      g.save();g.clip();
      for (const {a,b,c} of pts) {
        point(g,340+a*81,96+42*b,.3+c*.45,c<.5?'#120d23':'#bfa3da',c*.18*blink);
      }
      g.restore();
      g.beginPath();g.moveTo(338,133);g.bezierCurveTo(374,y1,406,y2,422,138);
      g.strokeStyle='#120b1a';g.lineWidth=4;g.stroke();g.lineWidth=.85;
      g.beginPath();
      for(let j=1;j<25;j++){
        const u=j/26,v=1-u;
        const x=338*v*v*v+3*374*v*v*u+3*406*v*u*u+422*u*u*u;
        const y=133*v*v*v+3*y1*v*v*u+3*y2*v*u*u+138*u*u*u;
        g.moveTo(x,y);g.quadraticCurveTo(x-3,y+6*blink,x-9*v,y+(3+pts[j].a*5)*blink);
      }
      g.stroke();
      g.restore();
    }
    const glow=.5+.4*cos(t*2.7);
    bloom(g,316,94,12,'#c798ff',glow*(1-blink));
    point(g,316,94,1.8,'#ffffff',1-blink);
    bloom(g,251,165,83,'#b65cff',.08+.085*glow);
    for(let i=0;i<n*.33;i++){
      const {a,b,c}=pts[i], u=frac(a+t*(.11+.09*b));
      const x=171+167*u, y=99+105*u+(c-.5)*68+11*sin(u*5+b*2+t*.45);
      point(g,x,y,.35+b,'#ffe7ff',sin(u*PI)*(.6+.4*sin(14*a+t*3)));
    }
  }
  function nexus(g,t,n){
    const spin=.56*t;
    bloom(g,249,216,76+18*sin(t*2),'#42caff',.23+.17*sin(t*2));
    for(let i=0;i<n;i++){
      const {a,b,c}=pts[i], h=2*b-1, r=Math.sqrt(1-h*h), az=a*tau+spin;
      const x=r*cos(az), z=r*sin(az), y=.917*h-.4*z, depth=.4*h+.917*z;
      const rad=165/(1-depth*.15);
      const intensity=.51+.48*sin(6*h-2*t);
      point(g,249+x*rad,216+y*rad,1.2+.67*depth+c*.6,'#a9eeff',(.7+.3*depth)*intensity);
    }
    for(let i=0;i<6;i++){
      const u=frac(i/6+t*.36), az=t*.15+i*2.4+.22*u;
      const x=249+u*216*cos(az), y=216+u*210*sin(az);
      bloom(g,x,y,10,'#359fff',sin(PI*u)*.94);
      point(g,x,y,1.8,'#ffffff',sin(PI*u));
    }
  }
  function offline(g,t,n){
    const dark=(t%7>2.23&&t%7<2.66)||(t%7>2.8&&t%7<3.07);
    if(dark){
      g.fillStyle='#192135';g.globalAlpha=.96;
      g.beginPath();g.moveTo(274,168);g.lineTo(287,165);g.lineTo(287,183);g.lineTo(274,187);g.fill();
      bloom(g,280,176,32,'#112335',.7);
    }else bloom(g,280,176,34,'#ffb95e',.41+.12*sin(2*t));
    bloom(g,379,48,15,'#fe1630',.46+.41*sin(4*t));
    for(let i=0;i<n;i++){
      const {a,b,c}=pts[i], age=t*(.063+.141*c);
      const u=frac(a+age*.84+.018*sin(19*a+t))*535-14,v=frac(b+age)*525-12;
      g.globalAlpha=.23+.53*c;g.lineWidth=.6+c*1.6;g.strokeStyle='#e3f7ff';
      g.beginPath();g.moveTo(u,v);g.lineTo(u+3*c*c,v+3.8*c*c);g.stroke();
    }
  }
  function afterlife(g,t,n){
    bloom(g,245,162,94,'#e1faff',.35+.25*sin(1.46*t));
    for(let i=0;i<n;i++){
      const {a,b,c}=pts[i], u=frac(a+t*(.12+.09*c));
      const x=250+u*(163+105*c)+sin(u*21+.2*t+c*11)*11*u;
      const y=191+b*138-(b*70+62*c)*u+Math.sin(u*9+c*14)*u*24;
      const size=.76+1.6*c, angle=6*b+t*(1.9+c);
      const dx=size*cos(angle),dy=size*sin(angle);
      g.globalAlpha=.9*sin(PI*u);g.fillStyle=i%8?'#0c1826':'#ffffff';
      g.beginPath();g.moveTo(x+dx,y+dy);g.lineTo(x-dy,y+dx);g.lineTo(x-dx,y-dy);g.fill();
    }
  }
  const lights=[[144,216],[312,157],[412,143],[500,176],[353,176],[353,223],[422,215]];
  function rainpunk(g,t){
    lights.forEach(([x,y],i)=>{
      const power=.28+.16*cos(t*1.5+i*4)+.11*sin(t*3+i*8);
      bloom(g,x,y,15,'#ff2839',power);
      g.fillStyle='#ff5a59';g.globalAlpha=power;g.fillRect(x-5,y-.5,10,1.3);
    });
    for(let i=0;i<3;i++){
      const u=frac(t*.047+i*.31), x=162+262*u;
      bloom(g,x,225,6,'#ffb094',.7*sin(u*PI));point(g,x,225,1.3,'#fffada',sin(u*PI));
    }
  }
  const render={joi:joy,nexus,offline,afterlife,rainpunk};
  window.startPosters=function(){
    const collection=document.querySelector('#projects .collection');
    if(!collection)return ()=>{};
    const clean=new AbortController(), signal=clean.signal;
    const on=(el,name,fn)=>el.addEventListener(name,fn,{passive:true,signal});
    const touch=matchMedia('(hover: none), (pointer: coarse)'), reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const quiet=()=>reduced.matches||document.body.dataset.motion==='off';
    let frame=0,last=0,focus=null,hover=null,dwell=0;
    const cards=[];
    const visible=new IntersectionObserver(entries=>{
      for(const entry of entries){
        const c=cards.find(o=>o.el===entry.target);if(!c)continue;
        c.visible=entry.isIntersecting;
        if(!c.revealed&&c.visible){
          c.revealed=true;
          if(!quiet()&&c.el.animate&&c.el.getBoundingClientRect().top>innerHeight*.38){
            c.intro=c.el.animate([{opacity:.63,translate:'0 14px'},{opacity:1,translate:'0 0'}],{
              delay:Math.min(3,cards.indexOf(c))*58,duration:620,easing:'cubic-bezier(.2,.62,.28,1)',fill:'backwards'
            });
          }
        }
      }
      sync();
    });
    function fit(c){
      const w=c.el.clientWidth,h=c.el.clientHeight,style=getComputedStyle(c.img);
      if(!w||!h)return;
      const [x,y]=style.objectPosition.split(' ').map(s=>parseFloat(s)/100);
      const quality=document.body.dataset.quality;
      const d=min(devicePixelRatio||1,quality==='eco'?1:quality==='cinematic'?2:1.55,Math.sqrt(1000000/(w*h)));
      const sw=c.rain?800:500,sh=c.rain?333:500,scale=max(w/sw,h/sh);
      c.layer.width=Math.round(w*d);c.layer.height=Math.round(h*d);
      const ox=(w-sw*scale)*x,oy=(h-sh*scale)*y;
      c.ctx.setTransform(scale*d,0,0,scale*d,ox*d,oy*d);
      c.clear=[-ox/scale,-oy/scale,w/scale+1,h/scale+1];
    }
    const size=new ResizeObserver(entries=>{
      for(const entry of entries){
        const c=cards.find(o=>o.el===entry.target);
        if(c?.running) fit(c);
      }
    });
    function tick(now){
      frame=requestAnimationFrame(tick);
      const q=document.body.dataset.quality, eco=q==='eco', ultra=q==='cinematic';
      if(last&&now-last<(eco?62:ultra?21:32))return;
      const dt=last?min(.092,(now-last)/1000):0;
      last=now;
      for(const c of cards){
        if(!c.running)continue;
        const g=c.ctx;c.time+=dt;
        g.clearRect(...c.clear);
        render[c.id](g,c.time,eco?48:ultra?160:108);
      }
    }
    function sync(){
      const pause=document.hidden||document.body.classList.contains('cinema')||quiet();
      const selected=focus||hover;
      let dynamic=0;
      const onscreen=cards.filter(c=>c.visible);
      const auto=!selected&&touch.matches&&!dwell;
      for(const c of cards){
        if(quiet())c.intro?.cancel();
        const active=!pause&&c.visible&&(c.rain||selected===c||auto);
        const activeClass=active||(!pause&&c===selected);
        if(activeClass!==c.el.classList.contains('poster-live')) c.el.classList.toggle('poster-live',activeClass);
        if(active){
          if(!c.running)fit(c);
          dynamic++;
        }
        c.running=active;
      }
      const lit=selected?.visible?selected:auto?onscreen[0]:null;
      if(lit&&!pause)collection.dataset.lit=lit.id;
      else delete collection.dataset.lit;
      if(!dynamic){cancelAnimationFrame(frame);frame=0;last=0}
      else if(!frame)frame=requestAnimationFrame(tick);
    }
    for(const el of document.querySelectorAll('#projects .covers>a, #projects .flag')){
      const id=el.dataset.project||el.hash.substring(1), img=el.querySelector('img');
      if(!Object.hasOwn(render,id)||!img)continue;
      const layer=document.createElement('canvas'), ctx=layer.getContext('2d');
      if(!ctx) continue;
      layer.setAttribute('aria-hidden','true');layer.className='poster-motion';el.append(layer);
      const c={el,id,img,layer,ctx,visible:false,running:false,time:0,rain:id==='rainpunk'};
      cards.push(c);size.observe(el);visible.observe(el);
      on(el,'pointerenter',ev=>{if(ev.pointerType!=='touch'){hover=c;sync()}});
      on(el,'pointerleave',()=>{if(hover===c){hover=null;sync()}});
      on(el,'focus',()=>{if(el.matches(':focus-visible')){focus=c;sync()}});
      on(el,'blur',()=>{if(focus===c){focus=null;sync()}});
    }
    on(window,'scroll',()=>{
      if(!touch.matches||!cards.some(c=>c.visible))return;
      if(!dwell){dwell=-1;sync()}
      else clearTimeout(dwell);
      dwell=setTimeout(()=>{dwell=0;sync()},205);
    });
    on(document,'visibilitychange',sync);on(reduced,'change',sync);on(touch,'change',sync);
    const prefs=new MutationObserver(()=>{cards.filter(c=>c.running).forEach(fit);sync()});
    prefs.observe(document.body,{attributes:true,attributeFilter:['class','data-quality','data-motion']});
    return ()=>{
      clean.abort();visible.disconnect();size.disconnect();prefs.disconnect();
      clearTimeout(dwell);cancelAnimationFrame(frame);delete collection.dataset.lit;
      for(const c of cards){c.intro?.cancel();c.layer.remove();c.el.classList.remove('poster-live')}
    };
  };
})();
