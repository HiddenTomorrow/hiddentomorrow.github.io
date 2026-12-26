/* A transparent layer for each landscape. All positions are in CSS pixels. */
window.atmosphere = function atmosphere(canvas, theme, coords) {
  const ctx = canvas?.getContext('2d', {alpha:true});
  if (!ctx) return () => {};
  const {sin, cos, sqrt, min, max, PI} = Math, TAU = 2*PI;
  const ocean = theme === 'ocean', space = theme === 'singularity', rain = theme === 'rain';
  const {quality, speed=100, intensity=70} = window.CTS || {};
  const amplitude = min(1.35,max(0,intensity/70));
  const lean = navigator.connection?.saveData || navigator.deviceMemory <= 2 || navigator.hardwareConcurrency <= 2;
  const fallback = quality==='cinematic'?'cinematic':lean?'eco':'balanced';
  let low=false, high=false, mode='', step=33, lightMode='classic';
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  let w=0, h=0, scale=1, count=0, t=0, last=0, frame=0, disposed=false, visible=false;
  const fract = x => x - Math.floor(x);
  const fade = x => min(1,max(0,x));
  const alpha = x => fade(x*amplitude);
  // Stable seeds avoid a jump when the viewport changes, e.g. mobile browser bars.
  let seed = 53;
  function rand() { seed = (seed*16807)%2147483647; return seed / 2147483647; }
  const field = Array.from({length:400}, () => ({
    u:rand(), v:rand(), depth:1 / (0.65 + 2.7*rand()), phase:rand()*TAU,
    rate:0.6 + rand()*0.8, a:rand(), b:rand()
  }));

  // Bake optical effects once, then vary the geometry and opacity of the sprites.
  function texture(width,height,paint) {
    const src = document.createElement('canvas');
    src.width=width; src.height=height;
    paint(src.getContext('2d'));
    return src;
  }
  function soft(color,core=false) {
    return texture(64,64,c => {
      const g = c.createRadialGradient(32,32,0,32,32,32);
      g.addColorStop(0,core?'#fff':color);
      g.addColorStop(.14,core?'#fff':color+'c0');
      g.addColorStop(.21,core?color+'bb':color+'90');
      g.addColorStop(.4,color+'50');
      g.addColorStop(1,color+'00');
      c.fillStyle=g; c.fillRect(0,0,64,64);
    });
  }
  const halo = soft(ocean?'#63eeff':rain?'#ff3651':'#ffb457');
  const fleck = soft(ocean?'#81fffd':space?'#ffba81':'#ffce54',true);
  const red = ocean && soft('#ff1a34',true);
  const pearl = !rain && soft('#c5edff',true);
  const beam = ocean && texture(80,240,c => {
    c.scale(1,6); c.translate(40,0);
    const g = c.createRadialGradient(0,0,0,0,0,40);
    g.addColorStop(0,'#a8feff'); g.addColorStop(.35,'#6bfaff82');
    g.addColorStop(.75,'#20cef620'); g.addColorStop(1,'#08c0ff00');
    c.fillStyle=g; c.fillRect(-40,0,80,40);
  });
  const drop = ocean && texture(48,48,c => {
    c.beginPath(); c.arc(24,24,21,0,TAU); c.strokeStyle='#52d7ff70'; c.lineWidth=2; c.stroke();
    c.beginPath(); c.arc(24,24,17,3.8,5.45); c.strokeStyle='#b9ffff'; c.lineWidth=6; c.stroke();
    c.beginPath(); c.arc(24,24,18,.5,1.3); c.strokeStyle='#42deffc9'; c.lineWidth=3; c.stroke();
  });
  const vapor = theme==='genesis' && texture(384,144,c => {
    const cloud = soft('#fffcf4');
    for(let i=0;i<190;i++) {
      const x = rand()*2-1;
      const rise = (1-x*x);
      const size = 8+rise*(18+rand()*62);
      const y = 88 - rise * (rand()*42-6);
      c.globalAlpha = .23;
      c.drawImage(cloud,192+163*x-size*.65,y-size*.5,size*1.3,size);
    }
  });
  function light(sprite,x,y,width,height,opacity) {
    ctx.globalAlpha=alpha(opacity);
    ctx.drawImage(sprite,x-width*.5,y-height*.5,width,height);
  }
  function flare(x,y,size,power) {
    light(halo,x,y,size,size,power*.54);
    light(fleck,x,y,size*1.8,size*.046,power*.9);
    light(fleck,x,y,size*.18,size*.23,power);
  }

  // A loose formation. Orthographic camera at long range, with foreshortening
  // across each bank. Outer primaries trail the upper wings through a stroke.
  function birds(x,y,r,portrait) {
    const u=fract(.35+t/27);
    const gain=fade(u*8)*fade((1-u)*7);
    if(!gain)return;
    const depth=1.27-.42*sin(PI*u);
    const cx=portrait ? w*(.98-.26*u) : (x-1.42*r)*(1-u)+.17*w*u;
    const cy=portrait ? h*(.017+.112*u) : h*(.12-.065*sin(PI*u)+.04*u);
    const bank=.39*sin(TAU*u)-.12;
    const angle=.78-.9*u;
    const ink=lightMode==='night'?'#dce8f9':'#342a22';
    for(let i=0;i<(low?3:6);i++){
      const p=field[i], wing=i%2===0?1:-1;
      const size=(portrait?.034:.029)*r*(.78+.48*p.v)/depth;
      const l=Math.ceil(i*.5);
      const px=cx+size*(3.46*l+1.6*p.a+.44*sin(.83*t+p.phase));
      const py=cy+size*(1.73*l*wing-.9+.74*sin(.6*t+4*p.a));
      const beat=t*(4.4+p.b*.52)+p.phase;
      const flight=fade(1.38*sin(.86*t+p.phase)+.56);
      const pitch=bank+wing*.17*cos(.6*t+p.phase);
      ctx.save();
      ctx.translate(px,py);
      ctx.scale(size,size);
      ctx.fillStyle=ink;
      ctx.globalAlpha=alpha(gain*(.57+p.a*.31));
      ctx.beginPath();ctx.ellipse(0,0,.32,.073,-.03,0,TAU);ctx.fill();
      for(const side of [-1,1]){
        const swing=.2+.68*flight*sin(beat)+side*pitch;
        const tip=swing-.31+.25*flight*sin(beat-.8);
        const dx=side*cos(angle), dy=side*.19;
        const jx=.48*dx*cos(swing)-.078, jy=.48*(dy-sin(swing));
        const tx=jx+.52*dx*cos(tip)+.24, ty=jy+.52*(dy-sin(tip));
        ctx.beginPath();ctx.moveTo(-.145,0);
        ctx.quadraticCurveTo(jx-.21,jy-.16,tx,ty);
        ctx.quadraticCurveTo(jx-.02,jy+.085,.16,.03);
        ctx.fill();
      }
      ctx.restore();
    }
  }
  // An air shuttle seen crossing behind the portal. The cabin, stabilisers
  // and exhaust occupy different depths and turn into the light independently.
  function transit(x,y,r) {
    const u=(t+43)%51/10;
    if(u>=1)return;
    const s=sin(PI*u);
    const px=x+r*(.271-.78*u),py=y-r*(.30+.24*u+.06*s);
    const size=r*(.063+.038*s), yaw=.6-.94*u, gain=fade(7*u)*fade((1-u)*6);
    const speed=cos(yaw);
    ctx.save();ctx.translate(px,py);ctx.rotate(.31-.29*u);
    ctx.scale(size*speed,size);
    const exhaust=ctx.createLinearGradient(.2,0,3.8,0);
    exhaust.addColorStop(0,'#fffae5');exhaust.addColorStop(1,'#ffeece00');
    ctx.globalAlpha=alpha(.75*gain);
    ctx.fillStyle=exhaust;ctx.beginPath();
    ctx.moveTo(.25,-.022);ctx.lineTo(3.8,-.091);ctx.lineTo(3.8,.07);ctx.closePath();ctx.fill();
    for(const side of [-1,1]){
      ctx.beginPath();ctx.moveTo(-.13,0);ctx.lineTo(.22,0);
      ctx.lineTo(.39+side*.4*sin(yaw),side*.16);
      ctx.fillStyle=side>0?'#6a5341':'#9b7955';ctx.fill();
    }
    ctx.fillStyle='#594135';ctx.beginPath();ctx.moveTo(-.56,0);
    ctx.bezierCurveTo(-.27,-.17,.25,-.056,.44,-.039);
    ctx.lineTo(.41,.049);ctx.quadraticCurveTo(-.17,.14,-.56,0);ctx.fill();
    ctx.fillStyle='#ffedae';ctx.fillRect(-.32,-.047,.33,.047);
    ctx.restore();
    flare(px+size*.4,py,size*1.14,gain*(.45+.26*s));
  }
  // Coordinates from the towers in the 960 x 400 reference composition.
  const towers=[[337,227,11,4],[379,217,14,4],[404,167,10,5],[456,111,12,8],
    [469,64,15,12],[509,39,11,14],[419,253,73,4],[657,203,12,4],[695,179,12,6],
    [714,160,7,5],[748,136,9,7],[874,242,14,9],[931,253,20,7],[916,6,40,19]];
  function nightLights(x,y,r){
    const power=lightMode==='dusk'?.54:1;
    for(let i=0;i<(low?32:78);i++){
      const p=field[i], sx=w*p.u, sy=y-r*(.46+.76*p.v);
      const arch=(sx-x)/r, v=(sy-y)/r;
      if(sx>x-1.76*r && (arch*arch+v*v>.32 || arch>.26))continue;
      const dia=(2+5*p.a)*scale;
      light(pearl,sx,sy,dia,dia,power*(.54+.33*sin(t*p.rate+p.phase)));
    }
    const k=r/160;
    for(let i=0;i<towers.length;i++){
      const [left,top,width,n]=towers[i];
      const sx=x+(left-681.6)*k,sy=y+(top-192)*k;
      if(sx>w||sx+width*k<0)continue;
      for(let j=0;j<n;j++){
        const p=field[i*19+j], shine=.78+.22*sin(t*p.rate+p.phase);
        light(fleck,sx+Math.round(p.u*3)*width*k/3,sy+5*k*j,3.8*k,6*k,power*shine*(.4+p.a*.65));
      }
    }
  }
  function heaven({x,y,r}) {
    const portrait=r/h<.34;
    const night=lightMode==='night';
    if(night||lightMode==='dusk')nightLights(x,y,r);
    birds(x,y,r,portrait);
    transit(x,y,r);
    // Thin sliding banks of vapour along the edges of the bridge.
    for(let i=0;i<(low?6:11);i++) {
      const p=field[i], q=fract(p.u+t*(.011+.009*p.a)), span=(.4+.6*p.v)*min(w,h*1.6);
      light(vapor,q*(w+span)-span/2,y+r*(.79+.49*p.b)+7*sin(t*.4+p.phase),
            span,span*.34,(.22+.16*p.rate)*(night?.3:1));
    }
    // Alternating banks emerge from behind the right-hand colonnade.
    for(let i=0;i<4;i++){
      const q=fract(.25*i+t*(.034+.004*i));
      const dx=.42-.93*q, dy=.265+.18*q+.02*sin(.5*t+i);
      light(vapor,x+dx*r,y+dy*r,r*(.77+.08*i),r*.32,
        (night?.18:.55)*sin(PI*q));
    }
    const a=3.65+.55*sin(t*.36);
    flare(x+.71*r*cos(a),y+.028*r+.81*r*sin(a),r*.63,.49+.35*sin(t*.79));
    const b=.23+.64*sin(t*.45);
    flare(x+r*(-.049+.946*cos(b)-.046*sin(b)),y+1.067*r*sin(b),r*.51,.51+.38*sin(t*.84));
    const sun=x-3.92*r;
    if(sun>-r&&!night) {
      flare(sun,y+.64*r,r*1.41,.7+.19*cos(t*.64));
      flare(sun,y+.94*r,r*.74,.52+.24*sin(t*.58));
    }
    // Warm shafts at the horizon, slowly catching on the gold.
    light(night?pearl:halo,x-r*.96,y+r*.48,r*2.7,r*1.2,.15+.09*sin(t*.64));
    light(fleck,x-r*.92,y+r*.56,r*2,r*.05,.2+.15*sin(t*.71));
  }

  const fish=ocean && new Path2D('M-6 0 Q-3 -2 0 -1.3 L1.6 -2.6 L1.5 -1.1 Q3 -0.5 4 0 Q-2 2.8 -6 0');
  const tail=ocean && new Path2D('M0 0 L3 -2.1 Q1.7 0 3 2.1 Z');
  function shoal(x,y,r) {
    // School banks as a group. Tail foreshortening is independent per fish.
    const progress=fract(.235+t/25);
    const angle=progress*TAU;
    const cx=x-r*(1.16+3.26*progress), cy=y+r*(.01+.31*cos(angle));
    if(cx<-.92*r) return;
    const gain=fade(5*progress)*fade(4-4*progress);
    for(let i=11;i<(low?22:30);i++) {
      const p=field[i], beat=p.phase+t*7*p.rate;
      const px=cx+r*((p.a-.42)*1.18+.09*cos(.72*t+p.phase));
      const py=cy+r*((p.b-.5)*.51+.032*cos(.9*t+p.phase));
      const size=r*.009*(1+.45*p.rate);
      ctx.save();
      ctx.translate(px,py);
      ctx.rotate(.4*sin(angle)+.07*sin(beat*.5));
      ctx.scale(size,size);
      ctx.globalAlpha=alpha(gain*(.28+.27*p.a));
      ctx.fillStyle='#001423';
      ctx.fill(fish);
      ctx.translate(3.55,0);
      ctx.scale(.68+.32*cos(beat),1);
      ctx.fill(tail);
      ctx.restore();
      light(fleck,px-1.6*size,py-1.2*size,6*size,1.3*size,gain*(.16+.13*sin(beat*.5)));
    }
  }
  function calf(x,y,r) {
    // A slow pass under the adult. Stay in the open water above the type on tablets.
    const u=fract(.27+t/19);
    const portrait=r/h<.25, cinema=document.body.classList.contains('cinema');
    const narrow=!portrait && !cinema && w/h<1.82;
    const from=x-r*(portrait ? .97 : 1.24);
    const to=portrait ? max(-r*.36,x-r*3.35) : max(cinema ? -r*.46 : w*.444,x-r*3.78);
    const cx=narrow ? w*(.32-.42*u) : from+(to-from)*u;
    const cy=narrow ? h*(.202-.16*u) : y-r*(.272+.858*u-.09*sin(PI*u));
    const span=r*(narrow ? .59 : portrait ? .76 : .91);
    if(cx < -span || cx>w+span) return;
    const shine=sin(PI*u);
    const strength=fade(u*6)*fade((1-u)*4);
    const beat=t*1.6+.4*sin(t*.71);
    // Yaw shortens the nose-to-tail axis as the calf banks away. Roll reveals
    // the separate flukes and pectoral fins in projection.
    const yaw=.74-1.65*u, roll=-.46+.18*sin(t*.41);
    const sy=sin(yaw), cc=cos(yaw), sr=sin(roll), cr=cos(roll);
    const size=span*(.75+.29*shine);
    ctx.save();
    ctx.translate(cx,cy);
    ctx.scale(size,size);
    ctx.rotate(.17+.18*u+.035*sin(beat-.6));
    ctx.globalAlpha=alpha(strength*(.65+.22*shine));
    function pt(a,b,d=0) {
      // The caudal peduncle flexes vertically, with a delayed stroke at the tips.
      const arm=max(0,a-.46);
      const offset=b+.42*arm*arm*sin(beat-2.85*arm);
      return [(a-.46)*cc+(d*cr-offset*sr)*sy,offset*cr+d*sr];
    }
    const M=(...p)=>{ctx.beginPath();ctx.moveTo(...pt(...p))};
    const C=(a,b,c)=>ctx.bezierCurveTo(...pt(...a),...pt(...b),...pt(...c));
    function fin(side) {
      const sideAngle=.75+.21*sin(.72*t+.4*side);
      const depth=.25*side*cos(sideAngle), dy=.255*sin(sideAngle);
      M(.258,.023,.05*side);
      C([.32,dy*.66,depth*.81],[.47,dy,depth],[.544,dy+.027,depth]);
      C([.521,dy-.003,depth],[.417,.043,.1*side],[.35,.03,.044*side]);
      ctx.fillStyle=side>0?'#001723':'#093646';ctx.fill();
    }
    fin(1);
    ctx.fillStyle='#001923';
    for (const side of [1,-1]) {
      M(.864,0);
      C([.867,-.009,.095*side],[.951,-.012,.154*side],[1,.013,.21*side]);
      C([.961,.018,.137*side],[.958,.014,.052*side],[.936,.009,0]);
      ctx.fill();
    }
    M(0,-.013);
    C([.005,-.045],[.11,-.06],[.188,-.08]);
    C([.29,-.093],[.445,-.084],[.548,-.064]);
    C([.619,-.052],[.609,-.096],[.656,-.087]);
    C([.644,-.033],[.79,-.014],[.881,-.011]);
    C([.913,-.004],[.902,.013],[.868,.011]);
    C([.711,.015],[.521,.079],[.346,.089]);
    C([.196,.098],[.042,.042],[.005,.011]);
    ctx.closePath();
    const skin=ctx.createLinearGradient(0,-.082,0,.098);
    skin.addColorStop(0,'#1b5363');
    skin.addColorStop(.21,'#041d2a');
    skin.addColorStop(.69,'#001520');
    skin.addColorStop(1,'#0a3846');
    ctx.fillStyle=skin; ctx.fill();
    ctx.strokeStyle='#4aa4b672'; ctx.lineWidth=.0043;
    M(.008,-.024); C([.06,-.064],[.298,-.091],[.41,-.073]);ctx.stroke();
    ctx.strokeStyle='#1f5364';
    M(.02,.007); C([.083,.015],[.16,-.026],[.235,.004]);ctx.stroke();
    fin(-1);
    ctx.restore();
  }
  function medusae(x,y,r) {
    // The bell contracts to propel each animal. The tethers trail the
    // movement and follow a delayed wave, with different phases at each depth.
    const portrait=r/h<.25;
    for(let i=0;i<(low?1:3);i++){
      const p=field[i+3];
      const u=fract((t+2.7-i*4.2)/43)*2.65;
      if(u>1)continue;
      const pulse=t*(2.5+.34*p.a)+p.phase;
      const scale=r*[.083,.062,.047][i], drift=.11*sin(u*6+i);
      const px=x+r*((portrait?-1.03:-1.12)+drift+(i-1)*.19+.23*u);
      const py=y+r*(.79-1.42*u+.023*sin(pulse));
      const gain=fade(5*u)*fade((1-u)*5)*(.87-.15*i);
      if(px< -scale||px>w+scale||py<0)continue;
      ctx.save();
      ctx.translate(px,py);
      ctx.rotate(.14+.24*cos(u*6+i));
      ctx.scale(scale,scale);
      light(halo,0,-.18,5,4,.28*gain);
      const width=.91+.115*cos(pulse), height=.86-.14*cos(pulse-.4);
      ctx.lineWidth=.04;
      for(let j=0;j<9;j++){
        const f=field[j+13], theta=j*TAU/9+t*.24;
        const root=width*.84*cos(theta), dy=sin(theta)*.14;
        ctx.strokeStyle=j%3?'#98faff':'#789aff';
        ctx.globalAlpha=alpha(gain*(.28+.17*sin(theta)));
        ctx.beginPath();
        ctx.moveTo(root,dy);
        for(let l=1;l<10;l++){
          const v=l/9;
          ctx.lineTo(root*(1-.64*v)+.19*sin(pulse-6*v+f.phase)*v+.32*sin(t*.71-3*v)*v,
            dy+v*(1.4+1.5*f.a+.14*cos(pulse-3*v)));
        }
        ctx.stroke();
      }
      const glint=ctx.createRadialGradient(-.2,-.37,.01,0,-.33,1);
      glint.addColorStop(0,'#defaff7f');
      glint.addColorStop(.42,'#34ccee38');
      glint.addColorStop(.78,'#6bebff97');
      glint.addColorStop(1,'#58a7fcee');
      ctx.globalAlpha=alpha(.85*gain);
      ctx.fillStyle=glint;ctx.strokeStyle='#a2ffff';
      ctx.beginPath();ctx.moveTo(-width,0);
      ctx.bezierCurveTo(-width,-1.34*height,width,-1.34*height,width,0);
      ctx.bezierCurveTo(width,.22,-width,.22,-width,0);
      ctx.fill();ctx.stroke();
      ctx.beginPath();
      for(let j=0;j<7;j++){
        const root=width*cos(j*TAU/7+t*.24);
        ctx.moveTo(0,-height);
        ctx.quadraticCurveTo(root*.84,-height*.73,root,.04);
      }
      ctx.globalAlpha=alpha(gain*.32);
      ctx.stroke();
      light(fleck,-.25,-.68*height,.96,.53,gain*.89);
      ctx.restore();
    }
  }
  function water({x,y,r}) {
    const origin=x-r*2.7, surface=y-r*1.853;
    calf(x,y,r);
    shoal(x,y,r);
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    for(let i=0;i<22;i++) {
      const p=field[i];
      const width=r*(.04+.76*p.v*p.v);
      const a = (p.u-.5)*.88+.06*sin(.49*t+p.phase);
      const top=origin+(p.u-.5)*r*1.69;
      ctx.save();
      ctx.translate(top,surface); ctx.rotate(-a);
      ctx.globalAlpha=alpha(.036+.034*cos(t*p.rate+p.phase));
      ctx.drawImage(beam,-width/2,-1,width,r*(1.65+2.38*p.b));
      ctx.restore();
    }
    // Shifting fragments of light just beneath the surface.
    for(let i=22;i<70;i++) {
      const p=field[i], s=h*(.015+.105*p.b);
      const u=fract(p.u+t*.019*p.rate);
      light(fleck,origin+(u-.5)*r*2.6,surface+r*.15*p.v+3*sin(p.phase+t*.92),s,3+p.b*5,
            (.25+.23*sin(t*p.rate*2+p.phase))*sin(PI*u));
    }
    // Bubbles leave the diver and disperse into the current.
    for(let i=0;i<46;i++) {
      const p=field[i], u=fract(t*.26*p.rate+p.b);
      const dx=u*(.12*sin(2*t+p.phase)-.13*u);
      const opacity=fade(5*u)*(1-u)*(.5+p.a*.45);
      const size=1+r*.032*p.a;
      light(drop,x+r*(-1.39+dx),y+r*(.737-1.18*u),size,size,opacity);
    }
    flare(x+.54*r,y-.68*r,.62*r,.48+.35*sin(.78*t));
    light(red,x-.05*r,y+.963*r,r*1.5,r*.078,.44+.22*sin(t*1.28));
    light(red,x-.29*r,y+.97*r,r*2,r*.46,.168+.074*sin(t*1.28));
    medusae(x,y,r);
    ctx.restore();
  }

  function drift() {
    for(let i=0;i<count;i++) {
      const p=field[i], d=p.depth, angle=t*p.rate*.63+p.phase;
      const speed=(ocean?10:17)*d;
      const bubble=ocean && i%10===0;
      const left = fract(p.u + t*speed*(ocean ? .35 : 1)/(w+70))*(w+70)-35;
      const up = fract(p.v - t*speed*(bubble?3:ocean?1:.42)/(h+60))*(h+60)-30;
      const x=left+(bubble?4:14)*d*sin(angle*(bubble?2.7:.6));
      const y=up+d*(bubble?2:10)*sin(angle);
      const brightness=.55+.45*sin(angle*1.6);
      const size=(ocean?7:10)*d*scale;
      if (bubble) {
        light(drop,x,y,size*.66,size*.7,.21+.34*brightness);
      } else if (p.a<.1) {
        // The largest motes are out of focus.
        light(halo,x,y,size*3,size*3,.05+.18*brightness);
      } else {
        const gain=(.1+.77*brightness*brightness)*min(1,d+.3);
        light(fleck,x,y,size,size,gain);
        if(!ocean && d>.78) {
          ctx.globalAlpha=alpha(gain*.82);
          ctx.fillStyle='#be7709';
          ctx.fillRect(x-.65*d,y-.65*d,1.3*d,1.3*d);
        }
      }
    }
  }

  function meteor(x,y,r) {
    // A rare tangent across the outer field, fading before the lens.
    const u=((t+31)%37)/3.7;
    if(u>=1)return;
    const power=sin(u*PI), portrait=r/h<.238;
    const start=portrait?min(w*.15,x-r*1.35):w*.14;
    const px=start+u*(x-r*.94-start), py=y-r*(1.61-.76*u*u);
    if(py<0)return;
    ctx.save();ctx.translate(px,py);
    ctx.rotate(Math.atan2(1.52*u*r,x-r*.94-start));
    const l=r*(.48+.38*power);
    const stream=ctx.createLinearGradient(-l,0,0,0);
    stream.addColorStop(0,'#ff934400');
    stream.addColorStop(.74,'#ff94557c');
    stream.addColorStop(1,'#fff2dc');
    ctx.globalAlpha=alpha(.91*power);
    ctx.fillStyle=stream;
    ctx.beginPath();ctx.moveTo(0,-.95*scale);
    ctx.quadraticCurveTo(-.56*l,0,-l,.041*l);
    ctx.quadraticCurveTo(-.56*l,.015*l,0,1.1*scale);
    ctx.fill();
    light(fleck,0,0,r*.095,r*.076,power);
    light(halo,-l*.13,0,l*.72,r*.06,power*.47);
    ctx.restore();
  }
  function gravity({x,y,r}) {
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    meteor(x,y,r);
    ctx.translate(x,y);
    // Keplerian falloff: the inner particles move faster than the star field.
    for(let i=0;i<count;i++) {
      const p=field[i], dx=p.u*w-x, dy=p.v*h-y, dist=sqrt(dx*dx+dy*dy);
      if (dist<r*.93) continue;
      const angle=.13*t*Math.pow(r/dist,1.5);
      const lens=1+.088*(r*r)/(dist*dist)*(.7+.3*sin(t*.82+p.phase));
      const X=(dx*cos(angle)-dy*sin(angle))*lens, Y=(dy*cos(angle)+dx*sin(angle))*lens;
      const shine=.42+.35*cos(p.phase+t*p.rate*1.4);
      const s=6*p.depth*scale;
      light(fleck,X,Y,s,s,shine);
      if (p.a<.032) flare(X,Y,s*4,shine*shine);
    }
    // Short tangential wakes in the lens, with a denser equatorial stream.
    ctx.rotate(-.20);
    // Nested caustics. Orbiting highlights tighten around the photon ring.
    const n=low?38:high?105:78;
    for(let i=0;i<(low?12:26);i++){
      const p=field[i], radius=r*(.989+p.a*.26);
      const a=p.phase+.51*t*(r/radius)**1.5, len=.15+.46*p.v;
      const gain=.35+.26*sin(t*.72+p.phase);
      ctx.globalAlpha=alpha(gain);
      ctx.strokeStyle=i%4?'#fc651d':'#fff3c6';
      ctx.lineWidth=scale*(.47+1.4*p.u);
      ctx.beginPath();ctx.arc(0,0,radius,a-len,a);ctx.stroke();
      ctx.save();ctx.translate(radius*cos(a),radius*sin(a));ctx.rotate(a);
      light(halo,0,0,r*.18,r*.47,gain*.64);ctx.restore();
    }
    // Lens compression along the edge-on disk, with Doppler brightening.
    for(let i=0;i<n;i++){
      const p=field[i+111], a=p.phase+t*(.4+p.a*.34);
      const radius=r*(1.11+p.u*1.75), z=sin(a);
      if(z<0 && Math.abs(cos(a)*radius)<r*1.04)continue;
      const mag=1/(1-z*.21), px=radius*cos(a)*mag;
      const py=r*(.19*p.b-.14+.08*z*mag);
      const g=(.18+.32*max(0,z))*fade(3.21-Math.abs(px/r));
      light(fleck,px,py,r*(.08+.39*p.v)*mag,scale*(1+4*p.a),g);
      if(i%3===0)light(halo,px,py,r*.58,r*.1,g*.42);
    }
    for(let i=0;i<n;i++) {
      const p=field[i], orbit=.89+.56*p.u*p.u;
      const a=p.phase+.44*t*Math.pow(orbit,-1.5);
      const gain=.5+.46*sin(t*p.rate+p.phase);
      ctx.globalAlpha=alpha(gain*.47);
      ctx.strokeStyle=i%3?'#ff7925':'#ffd9a8';
      ctx.lineWidth=(.25+.73*p.b)*scale;
      ctx.beginPath(); ctx.arc(0,0,r*orbit,a-.04-.24*p.v,a); ctx.stroke();
      const size=(2+4*p.a)*scale;
      light(fleck,r*orbit*cos(a),r*orbit*sin(a),size,size,gain*.85);
      const u=fract(p.a+t*.14*p.rate);
      const z=4.8*r*(u-.5), row=(p.b-.5)*r*.23;
      light(fleck,z,row,r*(.09+.38*p.u),scale*(1+p.v*3),.6*gain*sin(PI*u));
      light(fleck,z+r*.034,row,size,size,.94*gain*sin(PI*u));
    }
    flare(-r*.86,-.03*r,r*.83,.45+.25*cos(t*.85));
    flare(r*.8,-.028*r,r*.68,.35+.27*sin(t*1.38));
    ctx.restore();
  }

  function shower() {
    const wind=.055+.035*sin(t*.84);
    // Three planes of rain. One stroke for all drops on each plane.
    for(let k=0;k<3;k++) {
      ctx.beginPath();
      for(let i=k;i<count;i+=3) {
        const p=field[i], speed=(260+150*k)*p.rate;
        const y=fract(p.v+speed*t/(h+60))*(h+60)-30;
        const x=fract(p.u-(wind*y+27*t)/(w+12))*(w+12);
        const length=speed*.033;
        ctx.moveTo(x,y); ctx.lineTo(x-wind*length,y+length);
      }
      ctx.strokeStyle='#cbecff'; ctx.globalAlpha=alpha(.09+.055*k);
      ctx.lineWidth=.46+.28*k; ctx.stroke();
    }
    for(let i=0;i<9;i++) {
      const p=field[i];
      const x=w*p.v,y=h*(.43+.4*p.a);
      const gain=.055+.048*sin(t*1.56+p.phase);
      light(halo,x,y,15,32,gain);
    }
  }

  function resize() {
    w=canvas.clientWidth; h=canvas.clientHeight;
    if (!w || !h) return;
    const density=min(devicePixelRatio||1,high?2:1.65,sqrt((low?460000:high?1950000:1280000)/(w*h)));
    canvas.width=Math.round(w*density); canvas.height=Math.round(h*density);
    ctx.setTransform(density,0,0,density,0,0);
    scale=max(.7,min(1.35,sqrt(w*h/670000)));
    count=min(field.length,Math.round((low ? .55 : high?1.21:1)*(rain?175:space?240:180)*scale*scale));
  }
  function paint(now) {
    frame=requestAnimationFrame(paint);
    if (!w || !h || (last && now-last<step-1)) return;
    t+=last?min(.083,(now-last)/1000)*speed/100:0;
    last=now;
    const start=performance.now();
    ctx.clearRect(0,0,w,h);
    if (rain) shower();
    else {
      const pt=coords?.();
      const ring=pt?.r>0?pt:{x:w*.74,y:h*.47,r:h*.34};
      if (space) gravity(ring);
      else {
        if(ocean) water(ring); else heaven(ring);
        drift();
      }
    }
    if (performance.now()-start>14 && step<50) step=50;
  }
  function play() {
    cancelAnimationFrame(frame); frame=last=0;
    if (disposed) return;
    lightMode=document.body.dataset.light||'classic';
    const selected=document.body.dataset.quality||fallback;
    if(mode!==selected){
      mode=selected;low=mode==='eco';high=mode==='cinematic';
      step=1000/(low?18:high?48:30);resize();
    }
    if(!amplitude || !speed || quality==='lite' || media.matches || canvas.closest('.quiet,.reduced-motion,[data-motion="off"]')) {
      ctx.clearRect(0,0,w,h);
    } else if(visible && !document.hidden) {
      frame=requestAnimationFrame(paint);
    }
  }
  const view=new IntersectionObserver(([entry]) => {visible=entry.isIntersecting; play();});
  const size=new ResizeObserver(resize);
  const motion=new MutationObserver(play);
  for(const node of [document.body,document.documentElement])
    motion.observe(node,{attributes:true,attributeFilter:['class','data-motion','data-quality','data-light']});
  view.observe(canvas); size.observe(canvas);
  media.addEventListener('change',play);
  document.addEventListener('visibilitychange',play);
  return () => {
    disposed=true; cancelAnimationFrame(frame);
    view.disconnect(); size.disconnect(); motion.disconnect();
    media.removeEventListener('change',play);
    document.removeEventListener('visibilitychange',play);
    ctx.clearRect(0,0,w,h);
  };
};
