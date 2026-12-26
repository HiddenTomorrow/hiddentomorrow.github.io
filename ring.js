// Revolve a machined cross section. Coordinates are radius, depth and surface class.
window.createRing = function(canvas,options) {
 const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:false,preserveDrawingBuffer:false,failIfMajorPerformanceCaveat:true});
 if(!gl)return;
 const debug=gl.getExtension('WEBGL_debug_renderer_info');
 if(debug&&/swiftshader|llvmpipe|software/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)))return;
 const prog=gl.createProgram();
 function compile(type,src){
  const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  gl.attachShader(prog,s);gl.deleteShader(s)
 }
 compile(gl.VERTEX_SHADER,`
 attribute vec3 pos,norm;
 attribute float surface;
 uniform vec2 angle;
 uniform float aspect;
 varying vec3 N,P,B,world;
 varying float mat;
 void main(){
  float a=angle.x,b=angle.y;
  mat3 yaw=mat3(cos(a),0.,-sin(a), 0.,1.,0., sin(a),0.,cos(a));
  mat3 pitch=mat3(1.,0.,0., 0.,cos(b),sin(b), 0.,-sin(b),cos(b));
  mat3 rot=pitch*yaw;
  world=rot*pos;N=rot*norm;P=pos;B=rot*vec3(-pos.y,pos.x,0.0);mat=surface;
  gl_Position=vec4(world.x/aspect,world.y,-world.z*.25,(1.-world.z/5.)*1.14);
 }`);
 compile(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec3 N,P,B,world;
 varying float mat;
 uniform float time;
 uniform vec3 light;
 float blob(float a,float w){return exp(-a*a*w);}
 float hash(vec2 p){return fract(sin(dot(mod(p,100.0),vec2(12.9898,78.233)))*43758.55);}
 void main(){
  vec3 n=normalize(N);vec3 eye=normalize(vec3(0.,0.,5.)-world);
  float r=length(P.xy), z=P.z;
  float theta=atan(P.y,P.x);
  float k=theta+.19*sin(time*.45);
  float grain=hash(vec2(floor(r*2500.),floor(z*3200.)));
  float scratch=hash(vec2(floor(k*7.),floor(r*1800.+z*2000.)));
  vec3 tangent=normalize(B);
  vec3 refl=reflect(-eye,n);
  float v=abs(dot(eye,n));
  float fres=pow(1.-v,3.);
  vec3 cool=vec3(.86,.91,1.);
  float bevel=mat;
  float plane=.07+.12*cos(k-2.2)+.18*blob(sin(k-.3),6.)+.49*blob(sin(k-.98),16.)+.42*blob(sin(k+1.23),23.)+.1*cos(k*4.);
  float band=dot(refl,normalize(vec3(.39,.91,.2)));
  float sky=.035+.09*(refl.y+1.)+.82*blob(band-.46,42.)+.55*blob(band+.68,72.)+.78*blob(band-.78,280.);
  float lamp=dot(refl,normalize(vec3(-.25,.84,-.58)));
  sky+=1.3*blob(lamp-.71,330.);
  float t=dot(eye,tangent);
  float shine=.25*blob(t+.36,380.)+.095*blob(t-.44,150.);
  float metal=mix(sky,max(.04,plane+shine),.84*pow(abs(n.z),2.));
  metal+=.56*fres;
  if(mat<.5){
    metal=max(.02,plane+shine+.13*(r-.8))+.27*blob(r-.982,28000.)+.15*blob(r-.755,29000.);
  }
  metal*=.77+.32*grain+.14*scratch;
  vec3 c=mix(cool,vec3(1.),metal*.96)*metal;
  float arc=blob(sin((theta-time*.64+.7)*.5),12.);
  float pulse=.35+.55*arc+.20*cos(k*3.);
  float glow=0.;
  if(mat>1.5 && mat<2.5){
    float d=abs(z-.118);
    c*=.47;
    glow=exp(-d*11.)*(.54+pulse*.77);
    glow+=.52*exp(-abs(z+.145)*34.);
    c+=light*glow;
    c+=light*(3.*blob(d,11500.)+1.2*blob(z+.145,43000.));
    c+=vec3(1.,.51,.35)*blob(d,44000.)*(.2+1.6*arc);
  }else if(mat>2.5 && mat<3.5){
    c*=.55+.25*sin(z*410.)+.18*sin(z*915.);
    c+=.16*light*blob(z+.14,1600.);
  }else if(mat>3.5){
    c*=.043;
  }else{
    c+=light*(pulse+.12)*exp(-abs(r-.729)*19.);
    c+=light*.4*blob(sin((theta+1.58)*.5),12.)*pow(1.-r*.5,2.);
  }
  c+=(hash(gl_FragCoord.xy)-.5)*.045;
  gl_FragColor=vec4(c,1.);
 }`);
 gl.linkProgram(prog);
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(prog));
 gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);
 const vertices=[],segments=options.detail?384:224;
 const profile=[[.726,.159,1],[.731,.17,1],[.743,.18,0],[.75,.181,0],[.973,.181,1],[.991,.177,1],[1,.159,3],[1,.141,4],[.995,.137,3],[.995,.125,3],[.999,.121,3],[.999,-.12,4],[.99,-.124,4],[.99,-.137,3],[1,-.143,3],[1,-.165,1],[.98,-.18,0],[.74,-.18,1],[.726,-.163,2],[.726,.159,1]];
 for(let j=1;j<profile.length;j++){
  const [a,b,m]=profile[j-1],[x,y]=profile[j];
  for(let i=0;i<segments;i++){
   for(const [u,w,f] of [[a,b,i],[x,y,i],[x,y,i+1],[a,b,i],[x,y,i+1],[a,b,i+1]]){
    const ang=f*2*Math.PI/segments,cs=Math.cos(ang),sn=Math.sin(ang);
    vertices.push(u*cs,u*sn,w,(b-y)*cs,(b-y)*sn,x-a,m);
   }
  }
 }
 const buff=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buff);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertices),gl.STATIC_DRAW);
 for(const [index,name] of ['pos','norm','surface'].entries()){
  const l=gl.getAttribLocation(prog,name);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,index===2?1:3,gl.FLOAT,false,28,index*12)
 }
 const un=n=>gl.getUniformLocation(prog,n),tm=un('time'),angle=un('angle'),aspect=un('aspect');
 gl.uniform3fv(un('light'),options.color);
 let tx=0,ty=0,cx=0,cy=0,stopped=false,playing=false,raf=0,start=performance.now(),last=0;
 function pointer(e){tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;}
 function draw(now){
   if(stopped)return;
   if(playing)raf=requestAnimationFrame(draw);
   if(playing&&last&&now-last<1000/options.fps-1)return;
   last=now;
   const scale=Math.min(devicePixelRatio||1,options.scale,1350/(canvas.clientWidth||1));
   const w=Math.round(canvas.clientWidth*scale),h=Math.round(canvas.clientHeight*scale);
   if(!w||!h)return;
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
   let t=(now-start)*.001*options.speed*options.motion;
   cx+=(tx-cx)*.07;cy+=(ty-cy)*.07;
   gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform1f(tm,t);gl.uniform1f(aspect,w/h);
   gl.uniform2f(angle,-.64+options.motion*(.18*Math.sin(t*.51)+cx*.42),.34+options.motion*(.14*Math.sin(t*.39)+cy*.43));
   gl.drawArrays(gl.TRIANGLES,0,vertices.length/7);canvas.classList.add('ready')
 }
 function play(b){playing=b&&options.motion>0;cancelAnimationFrame(raf);last=0;if(!stopped)draw(performance.now())}
 const observer=new IntersectionObserver(([e])=>play(e.isIntersecting));observer.observe(canvas);
 const ro=new ResizeObserver(()=>{if(!playing)draw(start)});ro.observe(canvas);
 window.addEventListener('pointermove',pointer);draw(start);
 return {play,destroy(){stopped=true;observer.disconnect();ro.disconnect();window.removeEventListener('pointermove',pointer);cancelAnimationFrame(raf);gl.deleteBuffer(buff);gl.deleteProgram(prog);gl.getExtension('WEBGL_lose_context')?.loseContext()}}
}
