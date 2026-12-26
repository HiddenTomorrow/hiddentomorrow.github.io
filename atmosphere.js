/* A transparent layer for each landscape. All positions are in CSS pixels. */
window.atmosphere = function atmosphere(canvas, theme, coords) {
  const ctx = canvas?.getContext('2d', {alpha:true});
  if (!ctx) return () => {};
  const {sin, cos, sqrt, min, max, PI} = Math, TAU = 2*PI;
  const ocean = theme === 'ocean', space = theme === 'singularity', eclipse = theme === 'eclipse', rain = theme === 'rain';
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
  const vapor = (theme==='genesis'||eclipse) && texture(384,144,c => {
    const cloud = soft(eclipse?'#d9d4f1':'#fffcf4');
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
  // Visible time only. Draw timed events against the same clock as the
  // particles, so returning from another tab never skips half a transit.
  function passage(delay,span,gap) {
    let next=delay+Math.random()*1.8;
    return ()=>{
      if(t>=next+span)next=t+gap*(.75+.5*Math.random());
      return t<next ? 0 : (t-next)/span;
    };
  }
  const arrival=passage(2.4,17,48), curtains=passage(.7,23,41),
        orbit=passage(3.2,17,54), accretion=passage(10,6,36),
        pulse=passage(2.5,12,40), leviathan=passage(21,24,64),
        prominence=passage(3,8.5,21);

  // The gold torus occludes the ship and the sky. Trace the visible
  // aperture and the far skyline in coordinates relative to the ring.
  function windowToSky(x,y,r){
    ctx.beginPath();ctx.ellipse(x+.04*r,y+.035*r,.596*r,.78*r,.12,0,TAU);ctx.clip();
    ctx.beginPath();ctx.moveTo(x-r,y-r);ctx.lineTo(x+r,y-r);
    const skyline=[[1,-.99],[.43,-.54],[.408,-.25],[.38,-.24],[.335,-.15],
      [.252,-.133],[.22,-.048],[.14,-.066],[.11,.02],[.025,0],[-.04,.126],
      [-.17,.145],[-.23,.209],[-.5,.268],[-1,.3]];
    for (const [a,b] of skyline)ctx.lineTo(x+a*r,y+b*r);
    ctx.closePath();ctx.clip();
  }
  // Diffuse ribbons, fine rays and the thin, lower, oxygen-green fringe.
  // Cache the light curtain. Move the folds at different parallax speeds.
  let aurora;
  function polarSky(x,y,r) {
    const u=curtains();
    if(!u)return;
    if(!aurora)aurora=texture(620,160,c=>{
      const g=c.createLinearGradient(0,-95,0,5);
      g.addColorStop(0,'#7f60ff00');g.addColorStop(.4,'#5866ff36');
      g.addColorStop(.81,'#15cde580');g.addColorStop(.945,'#56f4cfc5');g.addColorStop(1,'#27b7ff00');
      c.fillStyle=g;
      for(let j=0;j<620;j++){
        const a=j/620, q=a*TAU;
        const wave=q*1.52+.61*sin(3*q);
        c.save();c.translate(j,96+17*sin(wave)+11*sin(1.91*q+.35)+5*sin(q*5.25+.41)-.027*j);
        c.transform(1,0,.18*cos(q*1.2),.59+.19*sin(q*4)+.15*rand(),0,0);
        c.globalAlpha=sin(a*PI)**2*(.49+.46*rand());
        c.fillRect(-1,-96,2,101);
        c.restore();
      }
    });
    const depth=sin(PI*u);
    ctx.save();ctx.globalCompositeOperation='lighter';
    for(let i=0;i<2;i++) {
      const px=x+r*(-3.12+.46*u+.19*sin(3*u+i));
      const py=y-r*(.82+.13*i-.08*sin(4*u+i));
      ctx.save();ctx.translate(px,py);
      ctx.scale(i?-1:1,1);ctx.rotate(.065+.083*sin(3*u+2*i));
      light(aurora,0,0,r*(3.19-.53*i),r*(1.09+.18*i),(.54-i*.31)*depth);
      ctx.restore();
    }
    windowToSky(x,y,r);
    light(aurora,x+r*(.26-.61*u),y-r*(.51+.067*sin(4*u)),r*2.15,r*.84,.57*depth);
    ctx.restore();
  }

  // A long-range liner. The hull, gold fillets, observation deck and
  // nacelles are separate, foreshortened surfaces lit from above.
  function transit(x,y,r) {
    const u=arrival();
    if(!u)return;
    const night=lightMode==='night', a=sin(PI*u), yaw=-.68+u*1.03;
    const px=x+r*(1.02-2.08*u), py=y-r*(.2+.22*u+.064*a);
    const size=r*(.43+.16*a);
    ctx.save();windowToSky(x,y,r);
    ctx.translate(px,py);ctx.rotate(.168-.128*u);
    ctx.scale(size*cos(yaw),size);
    const tail=ctx.createLinearGradient(.36,0,1.53,0);
    tail.addColorStop(0,night?'#75e4ff':'#fffdf3');
    tail.addColorStop(1,night?'#458eff00':'#ffe6ad00');
    ctx.fillStyle=tail;ctx.globalAlpha=alpha(.65*a*a);
    ctx.beginPath();ctx.moveTo(.32,-.02);ctx.lineTo(1.47,-.027);
    ctx.lineTo(1.48,.027);ctx.lineTo(.32,.009);ctx.fill();
    const ink=night?'#0c182e':'#504337', edge=night?'#abc7e0':'#fff9ec';
    ctx.globalAlpha=alpha(.97);
    // Fins on the top deck.
    for(let i=0;i<3;i++){
      const left=.06-i*.084;
      ctx.fillStyle=night?'#213450':'#9d876f';
      ctx.beginPath();ctx.moveTo(left,-.046);
      ctx.lineTo(left+.14,-.164+i*.026);
      ctx.lineTo(left+.081,-.051);ctx.fill();
    }
    const hull=ctx.createLinearGradient(0,-.091,0,.094);
    hull.addColorStop(0,edge);hull.addColorStop(.32,night?'#36435b':'#d6b98b');
    hull.addColorStop(.58,ink);hull.addColorStop(.78,night?'#030712':'#2f261c');
    hull.addColorStop(1,night?'#374864':'#826340');
    ctx.fillStyle=hull;ctx.beginPath();ctx.moveTo(-.56,.006);
    ctx.bezierCurveTo(-.35,-.056,-.28,-.091,-.04,-.091);
    ctx.lineTo(.39,-.052);ctx.lineTo(.37,.044);
    ctx.bezierCurveTo(.11,.124,-.44,.037,-.56,.006);
    ctx.fill();
    ctx.fillStyle=ink;ctx.fillRect(-.318,-.04,.504,.023);
    ctx.fillStyle=night?'#ffcf68':'#fff6d8';
    for(let i=0;i<19;i++)ctx.fillRect(-.307+i*.026,-.036,.016,.009);
    ctx.fillStyle='#be8b49';ctx.fillRect(-.424,-.006,.67,.009);
    ctx.fillStyle='#fff9d8';ctx.fillRect(-.36,-.007,.39,.005);
    ctx.beginPath();ctx.moveTo(-.22,.024);ctx.lineTo(.14,.013);
    ctx.lineTo(.33+.17*sin(yaw),.103);ctx.lineTo(.14+.15*sin(yaw),.106);
    ctx.fillStyle=ink;ctx.fill();
    for(let i=0;i<2;i++){
      const dx=i?.467:.294+.17*sin(yaw), dy=i?-.043:.092;
      ctx.fillStyle=hull;ctx.beginPath();ctx.ellipse(dx-.107,dy,.136,.026,-.01,0,TAU);ctx.fill();
      ctx.fillStyle=ink;ctx.fillRect(dx-.011,dy-.019,.036,.038);
      light(night?pearl:fleck,dx+.025,dy,.163,.147,.96);
      light(night?pearl:fleck,dx+.046,dy,.29,.031,.8);
    }
    flare(-.3,-.05,.256,.43+.31*sin(u*13));
    ctx.restore();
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
    if(night)polarSky(x,y,r);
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
  // Light approaches along the sea floor, passing behind the metal rim.
  // A local stimulus triggers waves of bioluminescence in the school.
  function deepSignal(x,y,r,u) {
    if(!u)return;
    const dx=.39-3.32*u, dy=.58+.087*sin(u*TAU);
    const px=x+r*dx, py=y+r*dy;
    const dist=Math.hypot((dx-.03)/.74,(dy+.051)/1.04);
    const visible=max(fade((.74-dist)*22),fade((dist-1)*23));
    const power=visible*sin(PI*u)**.7*(.8+.16*sin(t*4.8));
    if(!power)return;
    ctx.save();ctx.globalCompositeOperation='lighter';
    light(halo,px,py,r*1.77,r*1.32,power*.46);
    light(fleck,px,py,r*.69,r*.16,power*.77);
    light(pearl,px,py,r*.104,r*.098,power*.92);
    ctx.translate(px,py);
    const angle=.29*sin(t*.58);
    ctx.rotate(.9+angle);
    ctx.globalAlpha=alpha(.16*power);ctx.drawImage(beam,-.29*r,0,.58*r,r*.83);
    ctx.restore();
  }
  function lanterns(x,y,r,u) {
    if(!u)return;
    const cx=x+r*((r/h<.25?-1.98:-2.66)+(r/h<.25?1.28:1.79)*u), cy=y+r*(.61-.85*u);
    const power=sin(u*PI)**.7;
    const total=low?18:high?57:37;
    for(let i=0;i<total;i++) {
      const p=field[i+56], layer=p.rate, a=t*3.79+p.phase;
      const dx=p.u-.5, dy=p.v-.5;
      const phase=t*.78+3.1*dx+dy;
      const px=cx+r*(dx*1.36+.08*cos(phase)+sin(a)*.008);
      const py=cy+r*(dy*.5-.24*dx+.15*sin(phase)+sin(a*.5)*.021);
      if(px<0||px>w||py<0||py>h)continue;
      const size=r*.0076*layer;
      const flash=.5+.5*cos(-t*2.7+dx*4.2+p.b), glimmer=power*(.25+.75*flash*flash);
      ctx.save();ctx.translate(px,py);ctx.rotate(-.43+.32*cos(phase)+.095*cos(a+.72));
      ctx.scale(-size,size);
      ctx.fillStyle='#061d27';ctx.globalAlpha=alpha(power*.81);
      ctx.fill(fish);
      light(halo,-1,0,21,17,glimmer*.35);
      light(fleck,-.48,-.41,14.7,3.8,glimmer);
      light(pearl,-3,-.56,4.7,4.1,glimmer);
      ctx.translate(3.55,0);ctx.scale(.69+.31*sin(a*1.54),1);
      ctx.fillStyle='#4cf8fea8';ctx.fill(tail);
      ctx.restore();
    }
  }
  function whale(x,y,r,adult=0) {
    // A slow pass under the adult. Stay in the open water above the type on tablets.
    const u=adult||fract(.27+t/19);
    const portrait=r/h<.25, cinema=document.body.classList.contains('cinema');
    const narrow=!portrait && !cinema && w/h<1.82;
    const from=x-r*(portrait ? .97 : 1.24);
    const to=portrait ? max(-r*.36,x-r*3.35) : max(cinema ? -r*.46 : w*.444,x-r*3.78);
    const cx=adult ? x-r*((portrait?.83:1.55)+(portrait?.99:1.74)*u): narrow ? w*(.32-.42*u) : from+(to-from)*u;
    const cy=adult ? y+r*(.26-.26*u+.08*sin(PI*u)): narrow ? h*(.202-.16*u) : y-r*(.272+.858*u-.09*sin(PI*u));
    const span=adult ? r*(portrait?1.06:1.75) : r*(narrow ? .59 : portrait ? .76 : .91);
    if(cx < -span || cx>w+span) return;
    const shine=sin(PI*u);
    const strength=fade(u*6)*fade((1-u)*4);
    const beat=t*(adult?.94:1.6)+.4*sin(t*.71);
    // Yaw shortens the nose-to-tail axis as the calf banks away. Roll reveals
    // the separate flukes and pectoral fins in projection.
    const yaw=.74-1.65*u, roll=-.46+.18*sin(t*.41);
    const sy=sin(yaw), cc=cos(yaw), sr=sin(roll), cr=cos(roll);
    const size=span*(.75+.29*shine);
    ctx.save();
    ctx.translate(cx,cy);
    ctx.scale(size,size);
    ctx.rotate((adult?-.035+.2*u:.17+.18*u)+.035*sin(beat-.6));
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
    if(adult){
      ctx.strokeStyle='#4db5c756';ctx.lineWidth=.0019;
      for(let i=0;i<8;i++){
        const side=i*.0038;
        M(.037+i*.004,.009+side*.73);C([.098,.023+side],[.18,.067+side*.65],[.37,.053+side*.89]);ctx.stroke();
      }
      light(fleck,.181*cc-.46*cc,-.004,.012,.012,strength*.76);
    }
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
    const adult=leviathan(), signal=pulse();
    deepSignal(x,y,r,signal);
    if(adult)whale(x,y,r,adult);
    whale(x,y,r);
    shoal(x,y,r);
    lanterns(x,y,r,signal);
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
  // An orbital habitat drifting across the lens. Project a rotating torus
  // with four spokes and two docking arms, sorting back and front halves
  // around a stationary axial assembly. The rim catches the light of the disk.
  function habitat(x,y,r) {
    const u=orbit();
    if(!u)return;
    const px=x+r*(-1.78+3.46*u), py=y+r*(.82-.25*sin(u*PI)-1.39*u);
    const unit=r*(.148+.116*sin(u*PI));
    const opacity=fade(5*u)*fade(5-5*u);
    const lean=.54+.28*u, spin=t*.27;
    const z=sin(lean), d=cos(lean);
    ctx.save();ctx.translate(px,py);ctx.rotate(.37-.6*u);ctx.scale(unit,unit);
    const tint=ctx.createLinearGradient(-1,-.9,.9,.4);
    tint.addColorStop(0,'#1b1715');tint.addColorStop(.21,'#8a634f');
    tint.addColorStop(.44,'#432d23');tint.addColorStop(.7,'#100d10');tint.addColorStop(1,'#674333');
    function wheel(front) {
      const start=front?0:PI;
      ctx.globalAlpha=alpha(opacity);
      for(let j=0;j<4;j++) {
        const a=spin+j*PI/2;
        if((sin(a)>0)!==front)continue;
        ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(.96*sin(a)*z,.96*cos(a));
        ctx.lineWidth=.066;ctx.strokeStyle=tint;ctx.stroke();
        ctx.lineWidth=.013;ctx.strokeStyle='#d3b39c';ctx.stroke();
      }
      const from=.5*PI-start;
      for(const [offset,width,color] of [[-.055,.147,'#110f13'],[-.035,.112,tint],[.026,.028,'#fff4cd'],[.049,.011,'#452e20']]){
        ctx.beginPath();ctx.ellipse(offset*d,0,z,1,0,from-PI,from);
        ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();
      }
      for(let j=0;j<24;j++) {
        const a=spin+j*PI/12, sn=sin(a), cs=cos(a);
        if((sn>0)!==front)continue;
        ctx.strokeStyle=j%4?'#261d1e':'#f6b985';ctx.lineWidth=.044;
        ctx.beginPath();ctx.moveTo(sn*z-.079*d,cs);
        ctx.lineTo(sn*z+.025*d,cs);ctx.stroke();
        if(j%6===0)light(fleck,sn*z+.064,cs,.21,.21,opacity);
      }
    }
    wheel(false);
    ctx.globalAlpha=alpha(opacity);
    ctx.fillStyle='#160f10';ctx.fillRect(-1.72*d,-.057,3.54*d,.114);
    ctx.fillStyle='#d99c67';ctx.fillRect(-1.72*d,-.061,3.54*d,.025);
    for(const side of [-1,1]){
      const arm=side*1.41*d;
      // Radiators, cargo canisters, couplers and antennae.
      ctx.fillStyle='#231f21';ctx.fillRect(arm-.082,-.56,.156,1.12);
      ctx.fillStyle='#a47652';
      for(let j=0;j<9;j++)ctx.fillRect(arm-.077,-.54+.13*j,.15,.016);
      ctx.fillStyle=tint;ctx.fillRect(arm-.216,-.114,.34,.228);
      ctx.fillStyle='#130e0d';ctx.fillRect(arm-.069,-.138,.061,.276);
      ctx.fillStyle='#eeab70';ctx.fillRect(arm-.22,-.111,.331,.033);
      ctx.strokeStyle='#d9a178';ctx.lineWidth=.016;
      ctx.beginPath();ctx.moveTo(1.58*d*side,-.04);ctx.lineTo(2.1*d*side,-.06);ctx.stroke();
      light(pearl,arm,-.575,.28,.28,opacity*(.55+.45*sin(t*2.7+side)));
    }
    ctx.fillStyle=tint;ctx.beginPath();ctx.ellipse(.012,0,.254,.166,0,0,TAU);ctx.fill();
    flare(.07,-.066,.36,opacity*.82);
    wheel(true);
    ctx.restore();
  }

  // A clump of infalling matter. As the orbit tightens, stretch its image
  // tangentially and split the highlights into two opposing arcs.
  function infall(r,u) {
    if(!u)return;
    const power=sin(u*PI)**1.5;
    const a=2.41+4.4*u*u, radius=(1.61-.64*u)*r;
    const count=low?14:40;
    for(let i=0;i<count;i++) {
      const p=field[i+118];
      const b=a-p.u*(.38+.81*u), local=radius+r*(.11*p.b+.23*p.u);
      const opacity=power*(1-.8*p.u);
      ctx.save();ctx.rotate(b);ctx.translate(local,0);
      light(halo,0,0,r*.18,r*.56,opacity*.56);
      light(fleck,0,0,1.2+scale*p.a*3,r*(.053+.26*p.v),opacity);
      ctx.restore();
    }
    for(const side of [0,PI]){
      const boost=side?.38:1;
      ctx.save();ctx.rotate(a+side);
      light(fleck,radius,0,r*.4,r*.96,power*.76*boost);
      light(halo,radius,0,r*.84,r*1.06,power*.52*boost);
      ctx.strokeStyle='#ffd38d';ctx.lineWidth=scale*1.34;
      ctx.globalAlpha=alpha(power*.71*boost);
      ctx.beginPath();ctx.arc(0,0,r*1.047,-.89,.36);ctx.stroke();
      ctx.restore();
    }
  }
  function gravity({x,y,r}) {
    const fall=accretion(), warp=sin(fall*PI);
    ctx.save();
    ctx.globalCompositeOperation='lighter';
    meteor(x,y,r);
    ctx.translate(x,y);
    // Keplerian falloff: the inner particles move faster than the star field.
    for(let i=0;i<count;i++) {
      const p=field[i], dx=p.u*w-x, dy=p.v*h-y, dist=sqrt(dx*dx+dy*dy);
      if (dist<r*.93) continue;
      const angle=.13*t*Math.pow(r/dist,1.5);
      const lens=1+(.088+.19*warp)*(r*r)/(dist*dist)*(.7+.3*sin(t*.82+p.phase));
      const X=(dx*cos(angle)-dy*sin(angle))*lens, Y=(dy*cos(angle)+dx*sin(angle))*lens;
      const shine=.42+.35*cos(p.phase+t*p.rate*1.4);
      const s=6*p.depth*scale;
      if(warp>0 && dist<r*1.86 && i%3===0) {
        const bend=Math.atan2(Y,X);
        ctx.beginPath();ctx.arc(0,0,dist*lens,bend-.17*warp,bend+.048*warp);
        ctx.globalAlpha=alpha(.43*shine*warp);ctx.strokeStyle='#ffae73';
        ctx.lineWidth=p.depth*scale;ctx.stroke();
      }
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
    infall(r,fall);
    ctx.restore();
    habitat(x,y,r);
  }

  // Eclipse. Two independently composed photographs share one polar
  // coordinate system for the corona. Their horizons and highlights differ.
  function umbra({x,y,r,mobile=r/h<.25,flare:bead=mobile?-.132:.31}){
    const u=prominence(), peak=sin(PI*u)**1.5;
    const px=x+r*cos(bead),py=y+r*sin(bead);
    const pulse=.44+.13*sin(.68*t)+.06*cos(1.7*t)+.44*peak;
    ctx.save();ctx.globalCompositeOperation='lighter';

    // Distant scintillation. Do not scatter stars over the solar disk.
    for(let i=0;i<count;i++){
      const p=field[i], sx=p.u*w, sy=y+r*(mobile?.68:.33)-h*p.v;
      if(sy<0||(!mobile&&sy>y-r*.83+sx*.17))continue;
      if((sx-x)**2+(sy-y)**2<1.035*r*r)continue;
      const intensity=(.58+.4*sin(t*p.rate+p.phase))**2;
      const d=(1.4+p.a*4.4)*scale;
      light(pearl,sx,sy,d,d,intensity*.84);
      if(p.b<.041)light(pearl,sx,sy,d*3,d*.53,intensity*.66);
    }

    // Wisps of plasma. Each curved filament evolves on its own phase;
    // soft fibres join the roots into a continuous breathing corona.
    ctx.save();ctx.translate(x,y);
    const n=low?42:high?130:85;
    for(let i=0;i<n;i++){
      const p=field[i], phase=t*.53*p.rate+p.phase;
      const a=i*TAU/n+.02*sin(phase)+.013*p.a;
      if(!mobile&&sin(a)>.53)continue;
      const d=r*(.042+.24*p.u*p.u)*(.7+.3*sin(phase));
      const drift=d*cos(phase)*.31, c=cos(a), s=sin(a);
      const power=.41+.28*sin(phase+.54);
      ctx.beginPath();ctx.moveTo(r*c,r*s);
      ctx.quadraticCurveTo((r+d*.6)*c,(r+d*.6)*s,
                           (r+d)*c-drift*s,(r+d)*s+drift*c);
      ctx.globalAlpha=alpha(power*.29);
      ctx.lineWidth=scale*(.41+p.v);
      ctx.strokeStyle=i%4?'#dce4ff':'#fedfd2';ctx.stroke();
      if(i%2===0) {
        ctx.save();ctx.rotate(a);
        light(pearl,r+d*.14,0,.24*r+d,.22*r,power*.46);
        light(pearl,r,0,.048*r,.25*r,power*.69);
        ctx.restore();
      }
    }
    if(u){
      // A rare magnetic loop unfurls at the limb and falls back again.
      ctx.rotate(bead-1.08+u*.44);
      const rise=r*(.066+.185*sin(u*PI));
      for(let j=0;j<(low?6:14);j++){
        const span=.025+j*.005, sx=r*cos(span), sy=r*sin(span);
        const length=rise*(1-.28*field[j].u), bend=r*.083*(u-.5);
        ctx.globalAlpha=alpha((.16+.24*field[j].a)*peak);
        ctx.strokeStyle=mobile?'#ffbb7a':'#d8bfff';ctx.lineWidth=.85*scale;
        ctx.beginPath();ctx.moveTo(sx,-sy);
        ctx.bezierCurveTo(sx+length,-sy*2+bend,sx+length*.91,sy*1.6+bend,sx,sy);ctx.stroke();
      }
      light(mobile?fleck:pearl,r*1.04,0,r*.42,r*.51,.6*peak);
    }
    ctx.restore();
    // A diamond of sunlight, on the same axis as the photographed rays.
    ctx.save();ctx.translate(px,py);ctx.rotate(mobile?-.34:-.38);
    light(fleck,0,0,r*.89,r*.71,pulse*.57);
    light(pearl,0,0,r*(1.07+.54*peak),r*.041,pulse);
    light(fleck,0,0,r*.14,r*.15,pulse);
    ctx.rotate(PI*.5);
    light(pearl,0,0,r*.68,r*.017,pulse*.64);ctx.restore();
    ctx.restore();

    // Thin valley fog, with two banks moving at different depths.
    const level=y+r*(mobile?2.16:.785);
    for(let i=0;i<(low?4:9);i++){
      const p=field[i], span=r*(1.17+p.u*1.63);
      const a=fract(t*(.003+.009*p.a)+p.phase/TAU);
      const py=level+r*(mobile?(.76*p.b-.34):(.18*p.b-.09))+.018*r*sin(t*.4+i);
      light(vapor,a*(w+span)-span*.5,py,span,span*.16,.18+p.a*.14);
    }
    if(!mobile) {
      // Broken reflections disappear into the shore as each ripple dies.
      const surface=y+r*.887;
      for(let i=0;i<(low?9:24);i++) {
        const p=field[i], a=fract(p.v+t*.048*p.rate);
        const left=px+r*(.036*a+.08*cos(p.phase+t*.22));
        light(fleck,left,surface+.77*a*r,r*(.06+p.b*.27),2*scale,
             (.14+.22*pulse)*sin(a*PI));
      }
    }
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
      else if (eclipse) umbra(ring);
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
