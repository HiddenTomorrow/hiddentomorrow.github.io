/* CTS UI locales 2.6 */
// The catalogue is the source of truth. Re-use the original links, images and canvases.
(() => {
  'use strict';
  let remembered = Locale26.read('resume',true)?Number(Locale26.read('position',0))||0:0, hinted = false;
  function mount(root, en, restoreId) {
    const grid = root.matches?.('.covers') ? root : root.querySelector('.collection .covers');
    const cards = grid ? Array.from(grid.children) : [];
    const count = cards.length;
    if (count <= 4) return () => {};

    const phone = matchMedia('(max-width:980px)');
    const reduced = matchMedia('(prefers-reduced-motion:reduce)');
    const still = () => reduced.matches || document.body.dataset.motion === 'off';
    const ctrl = new AbortController();
    const on = (el, event, fn, options) => el.addEventListener(event, fn, {signal:ctrl.signal, ...options});
    const wrap = document.createElement('div');
    wrap.className = 'cs-carousel';
    wrap.setAttribute('role','group');
    wrap.setAttribute('aria-roledescription',en?window.L26("carousel","Karussell","Carrousel"):'karuzela');
    wrap.setAttribute('aria-label',en?window.L26("Studio projects","Studioprojekte","Studioprojecten"):'Projekty studia');
    grid.before(wrap);
    const arrow = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>';
    wrap.innerHTML = '<div class="cs-window"></div><div class="cs-controls">'+
      '<button type="button" class="cs-prev">'+arrow+'</button>'+
      '<div class="cs-steps"></div><button type="button" class="cs-next">'+arrow+'</button>'+
      '<span class="cs-reader" aria-live="polite" aria-atomic="true"></span></div>';
    const viewport = wrap.firstElementChild;
    const steps = wrap.querySelector('.cs-steps');
    const prev = wrap.querySelector('.cs-prev'), next = wrap.querySelector('.cs-next');
    const live = wrap.querySelector('.cs-reader');
    viewport.append(grid);
    const mod = (v,n) => ((v%n)+n)%n;
    let pending=0;
    let mobile, total, index, motion, gesture, stage, hint, blockClick = false;
    const start = pos => mobile ? pos * 4 : pos;
    function page(pos) {
      const first = start(pos);
      return mobile ? cards.slice(first,first+4) : Array.from({length:4},(_,i)=>cards[(first+i)%count]);
    }
    function slot(card,i) {
      card.style.gridArea = mobile ? (1+Math.floor(i/2))+' / '+(1+i%2) : '1 / '+(1+i);
    }
    function show(pos) {
      const current = page(pos);
      const old = document.activeElement;
      const focus = grid.contains(old) ? Array.from(grid.children).slice(0,4).indexOf(old) : -1;
      index=pos;
      remembered=start(pos);if(Locale26.read('resume',true))Locale26.write('position',remembered);
      // DOM order follows the visible left-to-right sequence, including the wrap.
      current.forEach((card,i)=>{
        if(grid.children[i]!==card)grid.insertBefore(card,grid.children[i]);
      });
      for(const [i,card] of cards.entries()){
        const place = current.indexOf(card);
        slot(card,place<0?i%4:place);
        card.inert = place<0;
        card.removeAttribute('data-arriving');
        card.style.removeProperty('transform');
      }
      grid.style.removeProperty('transform');
      wrap.classList.remove('cs-moving');
      if(focus>=0)current[Math.min(focus,current.length-1)].focus({preventScroll:true});
      const names=current.map(c=>c.querySelector('h3')?.textContent).join(', ');
      live.textContent=names;
      for(const [i,step] of Array.from(steps.children).entries()){
        if(i===index) step.setAttribute('aria-current','true');
        else step.removeAttribute('aria-current');
      }
      const color=getComputedStyle(current[0]).getPropertyValue('--hue');
      wrap.style.setProperty('--cs-ink',color||'var(--accent)');
      stage=null;
    }
    function reset(){
      const previous = cards[remembered%count];
      const focus = cards.find(c=>c===document.activeElement);
      const chosen = cards.find(c=>c.dataset.project===restoreId) || focus;
      restoreId=null;
      gesture=null; pending=0;
      motion?.cancel(); motion=null;
      hint?.cancel();
      mobile=phone.matches;
      total=mobile?Math.ceil(count/4):count;
      let pos=mobile?Math.floor(cards.indexOf(previous)/4):cards.indexOf(previous);
      if(chosen&&!page(pos).includes(chosen))pos=mobile?Math.floor(cards.indexOf(chosen)/4):cards.indexOf(chosen);
      prev.setAttribute('aria-label', mobile?(en?window.L26("Previous group","Vorherige Gruppe","Vorige groep"):'Poprzednia grupa'):(en?window.L26("Previous project","Vorheriges Projekt","Vorig project"):'Poprzedni projekt'));
      next.setAttribute('aria-label', mobile?(en?window.L26("Next group","Nächste Gruppe","Volgende groep"):'Następna grupa'):(en?window.L26("Next project","Nächstes Projekt","Volgend project"):'Następny projekt'));
      steps.replaceChildren();
      for(let i=0;i<total;i++){
        const el=document.createElement(mobile?'button':'i');
        if(mobile){
          el.type='button';
          el.setAttribute('aria-label',(en?window.L26("Project group ","Projektgruppe ","Projectgroep "):'Grupa projektów ')+(i+1));
          el.onclick=()=>{if(i!==index)move(Math.sign(i-index),i)};
        } else el.setAttribute('aria-hidden','true');
        steps.append(el);
      }
      show(pos);
    }
    // Place only the entering links beyond the edge. The track moves as a single layer.
    function prepare(dir,target){
      hint?.cancel();
      if(stage?.dir===dir && stage.target===target)return stage;
      const gap=parseFloat(getComputedStyle(grid).columnGap)||0;
      const width=mobile?grid.clientWidth+gap:grid.firstElementChild.getBoundingClientRect().width+gap;
      const incoming=page(target);
      for(const card of cards){
        if(!card.inert)continue;
        const i=incoming.indexOf(card);
        if(i<0){
          card.removeAttribute('data-arriving');
          card.style.removeProperty('transform');
          continue;
        }
        slot(card,i);
        card.dataset.arriving='';
        card.style.transform='translateX('+(dir*width)+'px)';
        const img=card.querySelector('img');
        if(img)img.loading='eager';
      }
      wrap.classList.add('cs-moving');
      stage={dir,target,width};
      return stage;
    }
    function move(dir,target,from=0,fast=false){
      if(gesture)return;
      if(motion){
        // Keep quick clicks, but bound the queue so a held key cannot set off a long tour.
        if(target===undefined){
          pending=Math.max(-3,Math.min(3,pending+dir));
          motion.updatePlaybackRate?.(1.7);
        }
        return;
      }
      target ??= mod(index+dir,total);
      hinted=true;
      hint?.cancel();
      if(still()||!grid.animate){pending=0;show(target);return}
      const {width}=prepare(dir,target);
      const end=target===index?0:-dir*width;
      const timing={duration:target===index?245:Math.max(260,(fast?300:590)*(1-Math.abs(from)/width)),easing:'cubic-bezier(.22,.69,.19,1)'};
      const slide=motion=grid.animate([{transform:'translateX('+from+'px)'},{transform:'translateX('+end+'px)'}],{...timing,fill:'forwards'});
      if(document.body.dataset.quality!=='eco' && target!==index){
        for(const img of grid.querySelectorAll('a:not([inert]) :is(img,.poster-motion), [data-arriving] :is(img,.poster-motion)')){
          img.animate([{transform:'none',opacity:1,filter:'none'},
            {transform:'translateX('+(dir*1.1)+'%) scale(1.035)',opacity:.87,filter:'blur(1.2px)',offset:.4},
            {transform:'none',opacity:1,filter:'none'}],timing);
        }
      }
      slide.onfinish=()=>{
        if(slide!==motion)return;
        motion=null;
        slide.cancel();
        show(target);
        if(pending){
          const step=Math.sign(pending);
          pending-=step;
          move(step,undefined,0,true);
        }
      };
    }
    // Only the two gutters respond to a deliberate mouse hover.
    let edge=0, edgeTimer, power=0;
    function leave(){clearTimeout(edgeTimer);edge=0;wrap.removeAttribute('data-edge')}
    function eligible(){return !mobile && !still() && !gesture && !document.hidden && !C26.quiet() && Locale26.read('edges',true)}
    function roll(){
      if(!edge||!eligible())return leave();
      if(!motion){move(edge);motion?.updatePlaybackRate?.(1+power*.5)}
      edgeTimer=setTimeout(roll,1280-power*555);
    }
    on(window,'pointermove',ev=>{
      if(ev.target?.closest?.('.chapterRail')||ev.pointerType!=='mouse'||ev.buttons||mobile||innerWidth<981)return leave();
      const x=ev.clientX, w=document.documentElement.clientWidth;
      if(x>95&&x<w-95){if(edge)leave();return}
      const r=wrap.getBoundingClientRect(), zone=Math.min(90,Math.max(28,r.left-2));
      const d=Math.min(x,w-x);
      if(d>zone||ev.clientY<r.top+r.height*.12||ev.clientY>r.top+r.height*.78||!eligible())return leave();
      power=Math.max(0,1-d/zone);
      const dir=x<w/2?-1:1;
      if(edge===dir)return;
      leave();edge=dir;wrap.dataset.edge=dir;edgeTimer=setTimeout(roll,480)
    },{passive:true});
    on(window,'blur',leave);on(window,'scroll',leave,{passive:true});on(window,'pointerdown',leave);on(document,'visibilitychange',leave);on(document.documentElement,'mouseleave',leave);on(ctrl.signal,'abort',leave);


    on(prev,'click',()=>move(-1));
    on(next,'click',()=>move(1));
    on(wrap,'keydown',e=>{
      if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();
      move(e.key==='ArrowRight'?1:-1);
    });
    on(grid,'dragstart',e=>e.preventDefault());
    on(grid,'pointerdown',e=>{
      blockClick=false;
      if(!e.isPrimary||e.button!==0||motion||e.ctrlKey||e.metaKey)return;
      hint?.cancel();
      gesture={id:e.pointerId,x:e.clientX,y:e.clientY,dx:0,time:e.timeStamp};
    });
    on(window,'pointermove',e=>{
      if(!gesture||gesture.id!==e.pointerId)return;
      const x=e.clientX-gesture.x, y=e.clientY-gesture.y;
      if(!gesture.drag){
        if(Math.max(Math.abs(x),Math.abs(y))<9)return;
        if(Math.abs(y)>=Math.abs(x)){gesture=null;return}
        gesture.drag=true;
        blockClick=true;
        if(e.buttons && e.pointerType==='mouse')grid.setPointerCapture(e.pointerId);
      }
      const dir=x<0?1:-1;
      const {width}=prepare(dir,mod(index+dir,total));
      gesture.dx=Math.max(-width,Math.min(width,x));
      if(!still())grid.style.transform='translateX('+gesture.dx+'px)';
    },{passive:true});
    function endDrag(e) {
      if(gesture?.id!==e.pointerId)return;
      const g=gesture;
      gesture=null;
      if(!g.drag)return;
      const commit=e.type==='pointerup' && Math.abs(g.dx) > (e.timeStamp-g.time<270?22:Math.min(78,stage.width*.22));
      move(stage.dir,commit?stage.target:index,still()?0:g.dx);
    }
    for(const event of ['pointerup','pointercancel'])on(window,event,endDrag);
    on(grid,'click',e=>{
      if(motion||(blockClick&&e.detail)){
        e.preventDefault();e.stopPropagation();
      }
    },{capture:true});
    on(phone,'change',reset);
    reset();
    // Fetch adjacent art when the gallery approaches, without delaying the homepage hero.
    const warm=new IntersectionObserver(entries=>{
      if(!entries.some(e=>e.isIntersecting))return;
      for(const dir of [-1,1])for(const card of page(mod(index+dir,total))){
        const image=card.querySelector('img');
        if(image)image.loading='eager';
      }
      warm.disconnect();
    },{rootMargin:'320px 0px'});
    warm.observe(viewport);
    const intro=new IntersectionObserver(entries=>{
      if(!entries.some(e=>e.intersectionRatio>=.3))return;
      intro.disconnect();
      if(hinted||still()||gesture||motion||!grid.animate||wrap.matches(':focus-within,:hover'))return;
      hinted=true;
      hint=grid.animate([{transform:'none'},{transform:'translateX(-11px)'},{transform:'none'}],{duration:790,easing:'ease-in-out'});
    },{threshold:.3});
    if(!hinted)intro.observe(viewport);
    return ()=>{
      ctrl.abort();warm.disconnect();intro.disconnect();hint?.cancel();motion?.cancel();motion=null;
      wrap.replaceWith(grid);
      grid.style.removeProperty('transform');
      for(const card of cards){
        card.removeAttribute('data-arriving');
        card.inert=false;
        card.style.removeProperty('grid-area');
        card.style.removeProperty('transform');
        grid.append(card);
      }
    };
  }
  window.CTSCarousel={mount};
})();
