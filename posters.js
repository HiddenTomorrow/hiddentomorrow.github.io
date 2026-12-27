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
  const lightsCache=new Map();
  function bloom(g,x,y,r,col,a){
    if(a<.005)return;
    let tile=lightsCache.get(col);
    if(!tile){
      tile=document.createElement('canvas');
      tile.width=tile.height=96;
      const ctx=tile.getContext('2d');
      const glow=ctx.createRadialGradient(48,48,0,48,48,48);
      glow.addColorStop(0,col);glow.addColorStop(1,col+'00');
      ctx.fillStyle=glow;ctx.fillRect(0,0,96,96);
      lightsCache.set(col,tile);
    }
    g.globalAlpha=a;g.drawImage(tile,x-r,y-r,2*r,2*r);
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
    // Point-like corneal reflections, with a second, dimmer highlight.
    const gaze=1.1*sin(t*1.1)+.52*sin(t*2.7), glow=.5+.4*cos(t*2.7);
    bloom(g,316+gaze,94,12,'#c798ff',glow*(1-blink));
    point(g,316+gaze,94,1.8,'#ffffff',1-blink);
    point(g,320+gaze,99,.9,'#a8e8ff',.68*(1-blink));
    bloom(g,251,165,83,'#b65cff',.08+.085*glow);
    // Edge light on loose strands. Roots stay fixed as the tips catch the air.
    for(let i=0;i<8;i++){
      const {a,b,c}=pts[i], dx=5*sin(1.7*t+b*3)+2*cos(3.1*t+a);
      g.beginPath();
      g.moveTo(170+28*a,93+34*b);
      g.bezierCurveTo(195+30*a,162+60*c,259-42*b+dx,231+8*c,195+27*a+dx*2,265+55*b);
      g.lineWidth=i%3?.66:1.28;
      g.strokeStyle=i%3?'#ac80ec':'#0b0810';
      g.globalAlpha=i%3?.09+.18*glow:.62;
      g.stroke();
    }
    // Light travelling along the filaments between temple and cheek.
    for(let i=0;i<9;i++){
      const u=frac(pts[i].b+t*(.21+pts[i].c*.11));
      const x=171+167*u, y=113+u*(24+i*12)+7*sin(u*4+i);
      const power=sin(u*PI)*(.6+.4*sin(i+t*2));
      bloom(g,x,y,7,'#be58ff',.65*power);
      point(g,x,y,1.5,'#fff6ff',power);
    }
    for(let i=0;i<n*.33;i++){
      const {a,b,c}=pts[i], u=frac(a+t*(.11+.09*b));
      const x=171+167*u, y=99+105*u+(c-.5)*68+11*sin(u*5+b*2+t*.45);
      point(g,x,y,.35+b,'#ffe7ff',sin(u*PI)*(.6+.4*sin(14*a+t*3)));
    }
  }
  // Orbital shell. Sort nearby pairs just once, then rotate the vertices together.
  const sphere=pts.slice(0,66).map(({a,b},index)=>{
    const h=2*b-1, r=Math.sqrt(1-h*h);
    return {h,x:r*cos(a*tau),z:r*sin(a*tau),index};
  });
  const links=[];
  for(const a of sphere)for(const b of sphere){
    if(a.index<b.index&&Math.hypot(a.x-b.x,a.h-b.h,a.z-b.z)<.62)links.push([a,b]);
  }
  function nexus(g,t,n){
    const spin=.27*t, c=cos(spin), s=sin(spin), breath=sin(t*2);
    bloom(g,249,216,83+17*breath,'#42caff',.28+.18*breath);
    for(const v of sphere){
      const x=v.x*c-v.z*s, z=v.z*c+v.x*s, y=.917*v.h-.4*z;
      v.d=.4*v.h+.917*z;
      const rad=(165+4*breath)/(1-v.d*.15);
      v.px=249+x*rad; v.py=216+y*rad;
    }
    g.beginPath();
    for(const [a,b] of links){
      if(a.d+b.d<-.3)continue;
      g.moveTo(a.px,a.py);g.lineTo(b.px,b.py);
    }
    g.strokeStyle='#72ceff';g.lineWidth=.9;g.globalAlpha=.32;g.stroke();
    for(const v of sphere){
      const intensity=.58+.41*sin(6*v.h-2*t);
      point(g,v.px,v.py,1.48+.85*v.d,'#a9eeff',(.7+.3*v.d)*intensity);
    }
    for(let i=0;i<min(n/8,16);i++){
      const k=t*.85+12.3*i, u=frac(k);
      const [a,b]=links[(Math.floor(k)*13)%links.length];
      const x=a.px+(b.px-a.px)*u,y=a.py+(b.py-a.py)*u;
      const power=(.68+.16*(a.d+b.d))*sin(u*PI);
      bloom(g,x,y,14,'#399fff',power);
      point(g,x,y,2,'#eeffff',power);
    }
    for(let i=0;i<6;i++){
      const u=frac(i/6+t*.36), az=t*.15+i*2.4+.22*u;
      const x=249+u*216*cos(az), y=216+u*210*sin(az);
      bloom(g,x,y,10,'#359fff',sin(PI*u)*.94);
      point(g,x,y,1.8,'#ffffff',sin(PI*u));
    }
  }
  // New portrait overlays are registered on a 358 × 500 design grid. Keep
  // image landmarks here so regrading or swapping an asset stays local.
  function parallel(g,t,n){
    const seam=179, pulse=.5+.5*cos(t*1.7);
    g.save();
    g.translate(seam,147);g.scale(.085,1);
    bloom(g,0,0,280,'#00fa9a',.13+.25*pulse);
    bloom(g,0,0,190,'#b4ffdc',.2+.22*pulse);
    g.restore();
    for(let i=0;i<2;i++){
      const u=frac(.25*t+.5*i), y=(i?1-u:u)*333;
      bloom(g,seam,y,27,'#46ffb7',.5*sin(PI*u));
      bloom(g,seam,y,6,'#ebffed',sin(PI*u));
    }
    for(let i=0;i<n*.33;i++){
      const {a,b,c}=pts[i], life=frac(a+t*(.15+.18*c));
      const x=seam+(i%2?1:-1)*life*life*(14+52*c);
      point(g,x,38+290*b-life*35,.38+c*.95,'#adffda',.84*sin(PI*life));
    }
  }
  function somnia(g,t,n){
    // Longer rain trails run at varying speeds on the near pane of glass.
    const windows=[[165,181],[257,162],[210,103],[271,67],[258,35],[292,176]];
    windows.forEach(([x,y],i)=>{
      const power=.5+.5*cos(t*(.95+i*.27)+i);
      bloom(g,x,y,18,'#807cff',.24*power);
      point(g,x,y,1,'#c4deff',.76*power);
    });
    for(let i=0;i<n;i++){
      const {a,b,c}=pts[i], bead=i%7===0;
      const u=frac(a+t*(bead?.08+.12*c:.55+.36*c));
      const cx=60+251*b, x=cx+(cx>280?47:cx>100?32:0)+(bead?1.2*sin(13*u+i):1.5*u);
      const top=max(-9,57-x*.28),bottom=x<107?180:min(232,180+(x-116)*.7);
      const y=top+u*(bottom-top);
      const length=bead?6+28*c:3+11*c, power=sin(u*PI)*(.24+.44*c);
      g.globalAlpha=bead?power*.48:power;
      g.lineWidth=bead?.96:.44+.5*c;
      g.strokeStyle='#cbe1ff';
      g.beginPath();g.moveTo(x,y);g.lineTo(x+.24,y-length);g.stroke();
      if(bead){
        bloom(g,x,y,3,'#9bafff',power*.54);
        point(g,x,y,1.08,'#e1faff',power);
      }
    }
  }
  // Light follows the existing broken edges instead of moving the portrait.
  const fractures=[
    [20,44,148,190],[272,60,182,0],[218,142,70,260],
    [358,58,265,103],[242,296,344,383],[220,142,358,205],
    [39,400,98,319],[246,265,270,173],[153,207,96,321]
  ];
  function fragments(g,t){
    fractures.forEach(([x,y,x2,y2],i)=>{
      const phase=frac(t*.166+i*.37);
      if(phase>.26)return;
      const u=phase/.26, k=sin(u*PI);
      const dx=x2-x,dy=y2-y,px=x+u*dx,py=y+u*dy;
      bloom(g,px,py,15,'#ff4328',k*.67);
      g.lineWidth=1.16;g.globalAlpha=k*.8;g.strokeStyle='#ffc9ae';
      g.beginPath();g.moveTo(px-.1*dx*k,py-.1*dy*k);g.lineTo(px,py);g.stroke();
      point(g,px,py,1.4,'#fffada',k);
    });
  }
  function human(g,t,n){
    const u=frac(t*.16), v=sin(PI*u);
    bloom(g,292,143,109,'#f89130',.14*v);
    g.save();
    // A soft amber specular pass across the porcelain.
    g.beginPath();
    g.moveTo(254,158);g.lineTo(282,119);
    g.bezierCurveTo(286,75,322,49,345,48);
    g.bezierCurveTo(342,65,363,94,354,139);
    g.lineTo(336,197);g.lineTo(317,215);g.lineTo(318,193);
    g.lineTo(312,191);g.lineTo(269,233);g.lineTo(260,226);
    g.lineTo(266,206);g.lineTo(259,187);g.lineTo(266,174);g.closePath();
    g.moveTo(294,137);g.lineTo(298,118);g.lineTo(323,122);g.closePath();g.clip('evenodd');
    g.translate(220+168*u,145);g.rotate(.26);g.scale(.23,1);
    bloom(g,0,0,135,'#ffbf56',.44*v);
    bloom(g,0,0,60,'#ffebc1',.3*v);
    g.restore();
    for(let i=0;i<n*.2;i++){
      const {a,b,c}=pts[i], life=frac(a+t*.115);
      point(g,162+b*114+8*sin(t+a),308-191*life,.4+.82*c,'#ffcd81',sin(PI*life)*.65);
    }
  }
  function memento(g,t,n){
    const light=.63+.21*sin(2*t)+.06*cos(12*t);
    const x0=179,y0=294;
    bloom(g,x0,y0,64,'#ff6392',light*.7);
    bloom(g,x0,y0,14,'#fff2eb',light);
    // Specks spread outward from the projector, then dissolve.
    for(let i=0;i<n*.8;i++){
      const {a,b,c}=pts[i], u=frac(a+t*(.095+.09*c));
      const x=x0+(b-.5)*(45+178*u)+3*sin(1.7*t+b*67);
      const y=y0-u*(170+70*c), k=sin(PI*u)*light;
      point(g,x,y,.43+.9*c,'#ffdfec',k);
      if(i%8===0)bloom(g,x,y,6,'#ff7daf',k*.53);
    }
    g.save();
    g.translate(x0,y0-45);g.scale(.29,1);
    bloom(g,0,0,57,'#ffc3cd',light*.35);
    g.restore();
    // Two faint bands of interference travel up the image of the family.
    for(let i=0;i<2;i++){
      const u=frac(.17*t+i*.54), y=221-u*154;
      const x=175-(y<120?19:0), w=y<120?38:81;
      const beam=g.createLinearGradient(x-w,y,x+w,y);
      beam.addColorStop(0,'#ffb0ca00');beam.addColorStop(.5,'#ffdfec');beam.addColorStop(1,'#ffb0ca00');
      g.globalAlpha=light*sin(PI*u)*.27;g.fillStyle=beam;
      g.fillRect(x-w,y,w*2,2);
    }
  }
  // Empty doorway for the rare disappearance. Build a clean plate once from
  // strips of the architecture above and beside the figure; no readback.
  function emptyHall(img){
    const plate=document.createElement('canvas');
    plate.width=plate.height=500;
    const g=plate.getContext('2d'), r=img.naturalWidth/500;
    const strip=(sx,sy,sw,sh,x,y,w,h)=>g.drawImage(img,sx*r,sy*r,sw*r,sh*r,x,y,w,h);
    strip(0,0,500,91,0,0,500,91);
    strip(0,84,500,6,0,91,500,244);
    strip(0,335,500,165,0,335,500,165);
    strip(195,335,21,165,216,335,82,165);
    strip(351,335,43,165,298,335,53,165);
    for(let i=0;i<80;i++){
      g.globalAlpha=i/80;
      strip(308+i*.54,335,1,165,218+i,335,1,165);
    }
    g.globalAlpha=1;
    const light=g.createLinearGradient(190,0,310,0);
    light.addColorStop(0,'#f1fcff00');light.addColorStop(.5,'#f1fcffda');light.addColorStop(1,'#f1fcff00');
    g.fillStyle=light;g.fillRect(190,335,120,165);
    // Dissolve different groups of pixels at slightly different times. This
    // low-res static field avoids a serrated wipe across the coat and reflection.
    const mask=document.createElement('canvas'), cut=document.createElement('canvas');
    mask.width=166;mask.height=210;cut.width=332;cut.height=420;
    const m=mask.getContext('2d'), q=cut.getContext('2d');
    const ink=m.createImageData(166,210), field=new Float32Array(166*210);
    let seed=27207;
    for(let i=0;i<field.length;i++){
      const x=168+2*(i%166), y=80+2*Math.floor(i/166);
      seed=(16807*seed)%2147483647;
      field[i]=x+(seed/2147483647-.5)*53+9*sin(x*.13+y*.28)+7*sin(y*.11)+.09*(y-250);
    }
    return function draw(ctx,u){
      const edge=533-378*u;
      for(let i=0;i<field.length;i++)ink.data[4*i+3]=128+(field[i]-edge)*14;
      m.putImageData(ink,0,0);
      q.globalCompositeOperation='copy';q.drawImage(plate,-168,-80);
      q.globalCompositeOperation='destination-in';q.drawImage(mask,0,0,332,420);
      ctx.globalAlpha=min(1,u*7);
      ctx.drawImage(cut,168,80);
    };
  }
  function afterlife(g,t,n,card){
    const phase=t%21;
    const dissolve=max(0,min(1,(phase-5.3)/1.9,(9.5-phase)/1.5));
    if(dissolve&&card.img.complete&&card.img.naturalWidth){
      card.plate ||= emptyHall(card.img);
      card.plate(g,dissolve);
    }
    bloom(g,245,162,94+60*dissolve,'#e1faff',.35+.25*sin(1.46*t)+.3*dissolve);
    for(let i=0;i<n;i++){
      const {a,b,c}=pts[i], u=frac(a+t*(.12+.09*c));
      const x=250+u*(163+105*c)+sin(u*21+.2*t+c*11)*11*u;
      const y=191+b*138-(b*70+62*c)*u+sin(u*9+c*14)*u*24;
      const size=.76+1.6*c, angle=6*b+t*(1.9+c);
      const dx=size*cos(angle),dy=size*sin(angle);
      g.globalAlpha=.9*sin(PI*u)*(1-.88*dissolve);g.fillStyle=i%8?'#0c1826':'#ffffff';
      g.beginPath();g.moveTo(x+dx,y+dy);g.lineTo(x-dy,y+dx);g.lineTo(x-dx,y-dy);g.fill();
      if(dissolve>0&&dissolve<1){
        const edge=533-378*dissolve, offset=a*(phase<8?124:52);
        g.globalAlpha=min(1,sin(PI*dissolve)*2)*sin(PI*a);
        g.fillStyle=i%5?'#112331':'#dff9ff';
        g.fillRect(edge+offset+sin(t*4+i)*14,188+b*156-offset*.62+14*cos(i+t*3),size*1.4,size);
      }
    }
  }
  const lights=[[144,216],[312,157],[412,143],[500,176],[353,176],[353,223],[422,215]];
  function rainpunk(g,t,n){
    lights.forEach(([x,y],i)=>{
      const power=.28+.16*cos(t*1.5+i*4)+.11*sin(t*3+i*8);
      bloom(g,x,y,15,'#ff2839',power);
      g.fillStyle='#ff5a59';g.globalAlpha=power;g.fillRect(x-5,y-.5,10,1.3);
    });
    for(let i=0;i<3;i++){
      const u=frac(t*.047+i*.31), x=162+262*u;
      bloom(g,x,225,6,'#ffb094',.7*sin(u*PI));point(g,x,225,1.3,'#fffada',sin(u*PI));
    }
    // Rippling, broken reflections locked to the individual towers.
    for(let i=0;i<n;i++){
      const {a,b,c}=pts[i], x0=lights[i%lights.length][0];
      const u=frac(a+t*.055), x=x0+(b-.5)*(7+u*18)+1.6*sin(i+t*2);
      const power=(.16+.14*sin(i+t*3.1))*sin(u*PI);
      g.globalAlpha=power;g.fillStyle=i%5?'#ff3c45':'#ffe6c3';
      g.fillRect(x-2,234+u*93,1+c*7,.38+c*.84);
    }
    const flash=.5+.5*cos(.75*t);
    bloom(g,703,89,43,'#ff3344',.16*flash);
    bloom(g,578,116,6,'#5cf5ff',.14+.09*cos(2*t));
    // Narrow specular highlights travelling down the rain-soaked hair.
    for(let i=0;i<12;i++){
      const {a,b,c}=pts[i],wind=2.2*sin(1.7*t+3*a);
      const left=i<5;
      const x=left?600+13*a:681+13*a, y=left?58+18*b:59+15*b;
      const ax=left?605+18*c:730+10*c, ay=left?91:87;
      const bx=left?611+23*c:740+11*b, by=left?105:158;
      const ex=left?566+24*b+wind:733+15*c+2*wind, ey=left?151+14*a:164+27*a;
      const line=g.createLinearGradient(0,y,0,ey);
      const u=.18+.64*frac(a+t*.27);
      const colour=left?'#b4e8f4':'#ff344d';
      line.addColorStop(u-.18,colour+'00');
      line.addColorStop(u,colour);
      line.addColorStop(u+.18,colour+'00');
      g.strokeStyle=line; g.lineWidth=.5+c*.46;
      g.globalAlpha=sin((u-.18)*PI/.64)*(left?.24:.28+.25*flash);
      g.beginPath();g.moveTo(x,y);g.bezierCurveTo(ax,ay,bx+wind,by,ex,ey);g.stroke();
    }
    for(let i=0;i<10;i++){
      const {a,b,c}=pts[i];
      const life=frac(a+t*.84);
      const x=679+b*53,y=248+(x-677)*.54+c*11;
      g.globalAlpha=.54*sin(life*PI);g.strokeStyle='#ff5a53';g.lineWidth=.64;
      g.beginPath();g.moveTo(x,y);g.lineTo(x+life*3,y+life*2);g.stroke();
    }
  }
  const portraits={parallel,somnia,fragments,human,memento};
  const render={joi:joy,nexus,afterlife,rainpunk,...portraits};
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
        const c=cards.find(o=>o.art===entry.target);if(!c)continue;
        c.visible=entry.isIntersecting&&entry.intersectionRatio>0;
        if(!c.revealed&&c.visible){
          c.revealed=true;
          if((c.rain||cards.indexOf(c)<4)&&!quiet()&&c.el.animate&&c.el.getBoundingClientRect().top>innerHeight*.38){
            c.intro=c.el.animate([{opacity:.63,translate:'0 14px'},{opacity:1,translate:'0 0'}],{
              delay:Math.min(3,cards.indexOf(c))*58,duration:620,easing:'cubic-bezier(.2,.62,.28,1)',fill:'backwards'
            });
          }
        }
      }
      sync();
    },{threshold:.001});
    function fit(c){
      const w=c.art.clientWidth,h=c.art.clientHeight,style=getComputedStyle(c.img);
      if(!w||!h)return;
      const [x,y]=style.objectPosition.split(' ').map(s=>parseFloat(s)/100);
      const quality=document.body.dataset.quality;
      const d=min(devicePixelRatio||1,quality==='eco'?1:quality==='cinematic'?2:1.55,Math.sqrt(1000000/(w*h)));
      const ratio=c.img.naturalWidth/c.img.naturalHeight;
      const sw=c.rain?800:c.portrait?(ratio*500||358):500,sh=c.rain?333:500,scale=max(w/sw,h/sh);
      c.layer.width=Math.round(w*d);c.layer.height=Math.round(h*d);
      const ox=(w-sw*scale)*x,oy=(h-sh*scale)*y;
      const sx=scale*(c.portrait?sw/358:1);
      c.ctx.setTransform(sx*d,0,0,scale*d,ox*d,oy*d);
      c.clear=[-ox/sx,-oy/scale,w/sx+1,h/scale+1];
    }
    const size=new ResizeObserver(entries=>{
      for(const entry of entries){
        const c=cards.find(o=>o.art===entry.target);
        if(c?.running) fit(c);
      }
    });
    function tick(now){
      frame=requestAnimationFrame(tick);
      const q=document.body.dataset.quality, eco=q==='eco', ultra=q==='cinematic';
      if(last&&now-last<(eco?62:ultra?21:32))return;
      const dt=last?min(.12,(now-last)/1000):0;
      last=now;
      for(const c of cards){
        if(!c.running||!c.clear)continue;
        c.time+=dt;
        const idle=c.idle;
        if(idle&&c.previous&&now-c.previous<64)continue;
        c.previous=now;
        const g=c.ctx;
        g.clearRect(...c.clear);
        render[c.id](g,c.time,eco?48:idle?78:ultra?160:108,c);
      }
    }
    function sync(){
      const pause=document.hidden||document.body.classList.contains('cinema')||quiet();
      const selected=focus?.visible?focus:hover?.visible?hover:null;
      let dynamic=0;
      const onscreen=cards.filter(c=>c.visible);
      const auto=!selected&&touch.matches&&!dwell;
      const idleEnabled=!touch.matches&&document.body.dataset.quality!=='eco';
      for(const c of cards){
        if(quiet())c.intro?.cancel();
        const live=c.rain||selected===c||auto;
        const active=!pause&&c.visible&&(live||idleEnabled);
        const activeClass=!pause&&(selected===c||(live&&c.visible));
        const idle=c.idle=active&&!live;
        if(idle!==c.el.classList.contains('poster-idle'))c.el.classList.toggle('poster-idle',idle);
        if(activeClass!==c.el.classList.contains('poster-live')) c.el.classList.toggle('poster-live',activeClass);
        if(active){
          if(!c.running)fit(c);
          dynamic++;
        }
        c.running=active;
      }
      // On touch the row closest to the centre comes into focus after scrolling settles.
      let lit=selected?.visible?selected:null;
      if(auto&&onscreen.length){
        const distance=c=>{const r=c.art.getBoundingClientRect();return Math.abs(r.top+r.height/2-innerHeight/2)};
        lit=onscreen.reduce((a,b)=>distance(a)<distance(b)?a:b);
      }
      for(const c of cards){
        const center=auto&&!pause&&lit&&!lit.rain&&c.visible&&
          Math.abs(c.art.getBoundingClientRect().top-lit.art.getBoundingClientRect().top)<2;
        c.el.classList.toggle('poster-center',!!center);
      }
      if(lit&&!pause)collection.dataset.lit=lit.id;
      else delete collection.dataset.lit;
      if(!dynamic){cancelAnimationFrame(frame);frame=0;last=0}
      else if(!frame)frame=requestAnimationFrame(tick);
    }
    for(const el of document.querySelectorAll('#projects .covers>a, #projects .flag')){
      const id=el.dataset.project||el.hash.substring(1), img=el.querySelector('img');
      const hue=window.CTS?.projects?.find(p=>p.id===id)?.color;
      if(/^#[a-f0-9]{6}$/i.test(hue))el.style.setProperty('--hue',hue);
      if(!Object.hasOwn(render,id)||!img)continue;
      const layer=document.createElement('canvas'), ctx=layer.getContext('2d');
      if(!ctx) continue;
      layer.setAttribute('aria-hidden','true');layer.className='poster-motion';
      const art=el.querySelector('.poster')||el;
      art.append(layer);
      const c={el,art,id,img,layer,ctx,visible:false,running:false,time:0,rain:id==='rainpunk',portrait:Object.hasOwn(portraits,id)};
      if(!img.complete)on(img,'load',()=>{if(c.running)fit(c)});
      cards.push(c);size.observe(art);visible.observe(art);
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
    const prefs=new MutationObserver(records=>{
      if(records.some(r=>r.attributeName==='data-quality'))cards.filter(c=>c.running).forEach(fit);
      sync();
    });
    prefs.observe(document.body,{attributes:true,attributeFilter:['class','data-quality','data-motion']});
    return ()=>{
      clean.abort();visible.disconnect();size.disconnect();prefs.disconnect();
      clearTimeout(dwell);cancelAnimationFrame(frame);delete collection.dataset.lit;
      for(const c of cards){c.intro?.cancel();c.layer.remove();c.el.classList.remove('poster-live','poster-idle','poster-center')}
    };
  };
})();
