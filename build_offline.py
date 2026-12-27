"""Build the CTS service worker from the final site. Usage: python build_offline.py [site_root]"""
import hashlib,json,sys
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
root=Path(sys.argv[1] if len(sys.argv)>1 else Path(__file__).parent)
links={}
class Inspect(HTMLParser):
 def handle_starttag(self,tag,items):
  opts=dict(items)
  ref=opts.get('src') if tag=='script' else opts.get('href') if tag=='link' and opts.get('rel') in ('stylesheet','manifest','icon','apple-touch-icon','preload') else None
  if not ref:return
  parts=urlsplit(ref)
  if parts.netloc or parts.scheme:return
  stem=parts.path.rsplit('/',1)[-1]
  assert (root/stem).is_file(),stem
  links[stem]=stem+('?'+parts.query if parts.query else '')
Inspect().feed((root/'index.html').read_text())
manifest={}
for path in sorted(root.iterdir()):
 if not path.is_file() or path.name=='sw.js' or path.suffix not in {'.css','.js','.webp','.jpg','.png','.svg','.webmanifest','.woff2','.mp3','.html','.zip'}: continue
 if path.suffix in ('.js','.css') and path.name not in links:continue
 if path.suffix=='.zip' and path.name!='CTS-Press-Kit.zip':continue
 data=path.read_bytes()
 manifest[path.name]=[links.get(path.name,path.name),hashlib.sha256(data).hexdigest(),len(data)]
assert 'offline26.js' in manifest and 'index.html' in manifest and len([n for n in manifest if n.endswith('.mp3')])==7
source=r"""/* CTS offline. Generated from the release. All data stays on this origin.
   Existing cache entries are immutable. Never clear a visitor's stored data. */
'use strict';
const assets=__FILES__;
const scope=self.registration.scope,root=new URL(scope),cacheName='cts-offline-content-v1';
const url=path=>new URL(path,scope).href;
const audio=Object.keys(assets).filter(s=>s.endsWith('.mp3'));
const shell=Object.keys(assets).filter(s=>!audio.includes(s)&&!s.endsWith('.zip'));
const key=name=>url(name+'?cts-content='+assets[name][1]);
const cache=()=>caches.open(cacheName);
const cached=async name=>(await cache()).match(key(name),{ignoreVary:true});
async function save(name,response) {
  if(!response.ok||response.status!==200||response.redirected)throw Error('Asset unavailable');
  const bytes=await response.clone().arrayBuffer();
  const hex=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(n=>n.toString(16).padStart(2,'0')).join('');
  if(hex!==assets[name][1])throw Error('Asset revision mismatch');
  await (await cache()).put(key(name),response);
}
async function prepare(names){
  const files=names.slice();
  async function next(){
    while(files.length){
      const name=files.shift();
      if(!(await cached(name)))await save(name,await fetch(url(assets[name][0]),{cache:'reload',credentials:'omit'}));
    }
  }
  await Promise.all(Array.from({length:5},next));
}
self.addEventListener('install',event=>event.waitUntil(prepare(shell)));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
// Dynamic page content must be current when online, with the verified local
// revision as fallback. Varying query parameters (languages, themes) are local.
async function fresh(request,name){
  const controller=new AbortController();
  const id=setTimeout(()=>controller.abort(),5000);
  try{
    const response=await fetch(request,{cache:'no-cache',signal:controller.signal});
    if(response.ok){clearTimeout(id);return response}
    return await cached(name)||response;
  }catch{return await cached(name)||Response.error()}
  finally{clearTimeout(id)}
}
self.addEventListener('fetch',event=>{
  const request=event.request,u=new URL(request.url);
  if(request.method!=='GET'||u.origin!==root.origin||!u.pathname.startsWith(root.pathname)||request.headers.has('Range'))return;
  const name=u.pathname.slice(root.pathname.length)||'index.html';
  if(!Object.prototype.hasOwnProperty.call(assets,name))return;
  if(/\.(?:html|css|js|webmanifest)$/.test(name)){
    event.respondWith(fresh(request,name));return;
  }
  // Audio is cached only after an explicit download. Save the press kit
  // only when the visitor follows its original download link.
  if(name.endsWith('.zip')){
    const response=cached(name).then(r=>r||fetch(request));
    event.respondWith(response);
    event.waitUntil(response.then(r=>save(name,r.clone())).catch(()=>{}));
    return;
  }
  event.respondWith(cached(name).then(r=>r||fetch(request)));
});
async function info(){
  const keys=new Set((await (await cache()).keys()).map(req=>req.url));
  const has=name=>keys.has(key(name));
  const total=names=>names.reduce((size,name)=>size+assets[name][2],0);
  return {ready:shell.every(has),bytes:total(Object.keys(assets).filter(has)),
    sound:audio.filter(has).length,tracks:audio.length,musicBytes:total(audio)};
}
self.addEventListener('message',event=>{
  const task=event.data?.type,port=event.ports[0];
  if(task==='cts-apply'){event.waitUntil(self.skipWaiting());return}
  if(!port||!['cts-music','cts-status','cts-repair'].includes(task))return;
  event.waitUntil((async()=>{
    try{
      if(task==='cts-music')await prepare(audio);
      if(task==='cts-repair')await prepare(shell);
      port.postMessage(await info());
    }catch{port.postMessage({error:true})}
  })());
});
"""
(root/'sw.js').write_text(source.replace('__FILES__',json.dumps(manifest,ensure_ascii=False,indent=1)))
print('Offline shell:',len(manifest)-8,'files,',sum(n[2] for k,n in manifest.items() if not k.endswith(('.zip','.mp3'))),'bytes. 7 optional audio files and on-demand ZIP.')
