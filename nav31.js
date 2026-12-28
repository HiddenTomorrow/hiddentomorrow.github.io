/* Identity · navigation and theme discovery. Existing theme controls own all changes. */
(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const t = window.T26;
  const heart = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M12 21C9 18 2 13.5 2 8.3 2 2.8 9 .9 12 6c3-5.1 10-3.2 10 2.3C22 13.5 15 18 12 21Z"/></svg>';
  const likeText = () => t('Lubię studio','Like the studio','Studio gefällt mir','Vind de studio leuk');
  function addLike(place, hero) {
    if (!place || place.querySelector('.like31')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'like31';
    b.setAttribute('aria-haspopup','dialog');
    b.innerHTML = heart + '<span>' + likeText() + '</span>';
    b.setAttribute('aria-label',likeText());
    b.onclick = () => window.like31(b);
    if (hero) place.prepend(b);
    else place.append(b);
  }
  window.like31 = opener => {
    if ($('#social31')) return;
    const d = document.createElement('dialog');
    d.id = 'social31';
    d.setAttribute('aria-labelledby','social31-title');
    const close = t('Zamknij','Close','Schließen','Sluiten');
    const links = [
      ['Facebook','https://www.facebook.com/hiddentomorrowstudio/',t('Polub na Facebooku','Like on Facebook','Auf Facebook liken','Vind ons leuk op Facebook')],
      ['Instagram','https://www.instagram.com/hiddentomorrowstudio/',t('Obserwuj na Instagramie','Follow on Instagram','Auf Instagram folgen','Volg op Instagram')],
      ['YouTube','https://www.youtube.com/@HiddenTomorrowStudio',t('Subskrybuj na YouTube','Subscribe on YouTube','Auf YouTube abonnieren','Abonneer je op YouTube')]
    ];
    d.innerHTML = '<div><header>'+heart+' Hidden Tomorrow Studio<button aria-label="'+close+'">×</button></header>'+
      '<h2 id="social31-title">'+t('Podoba Ci się nasz świat?','Like our world?','Gefällt dir unsere Welt?','Vind je onze wereld leuk?')+'</h2>'+
      links.map(([name,url,label])=>{
        const icon = $('.cts-social nav a[title="'+name+'"] svg')?.outerHTML || '';
        return '<a href="'+url+'" rel="noopener noreferrer" target="_blank">'+icon+label+' <span aria-hidden="true">↗</span></a>';
      }).join('')+'</div>';
    d.onclick = e => { if (e.target===d || e.target.closest('button')) d.close(); };
    d.onclose = () => { d.remove(); if (opener?.isConnected) opener.focus({preventScroll:true}); };
    document.body.append(d);
    d.showModal();
  };

  let consumed = false;
  const key = 'ht:31:discovered';
  try { consumed = sessionStorage.getItem(key)==='1'; } catch {}
  const hint = 'IntersectionObserver' in window ? new IntersectionObserver(entries=>{
    const item = entries[entries.length-1];
    if (!item.isIntersecting || consumed || !item.target.isConnected) return;
    const b = $('#pickTheme');
    if (!b || document.hidden || !scrollY || document.body.dataset.motion!=='on' ||
        document.body.classList.contains('cinema') || $('#settings[open]')) return;
    finish();
    b.classList.add('flare31');
    setTimeout(()=>b.classList.remove('flare31'),2350);
  },{threshold:0.08}) : null;
  function finish() {
    consumed=true;
    hint?.disconnect();
    try { sessionStorage.setItem(key,'1'); } catch {}
  }
  new MutationObserver(()=>{
    if ($('#settings').open) {
      finish();
      $('#pickTheme')?.classList.remove('flare31');
    }
  }).observe($('#settings'),{attributes:true,attributeFilter:['open']});
  function mount() {
    const theme = $('#pickTheme');
    if (theme && !$('#myHT31')) {
      const caption = theme.querySelector('span');
      const wrap = document.createElement('strong');
      wrap.className = 'caption31';
      wrap.dataset.hint = t('Odkryj światy','Explore worlds','Welten entdecken','Ontdek werelden');
      caption.replaceWith(wrap);
      wrap.append(caption);
      const b = document.createElement('button');
      b.type='button';
      b.id='myHT31';
      b.setAttribute('aria-haspopup','dialog');
      b.innerHTML='<span><svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0Q9 7 16 8Q9 9 8 16Q7 9 0 8Q7 7 8 0"/></svg>My HT</span>';
      b.onclick = () => window.Identity31.open();
      theme.after(b);
      theme.removeAttribute('title');
    }
    addLike($('.cts-social nav'),false);
    addLike($('#home .sceneTools'),true);
    if (hint && !consumed && $('.end-frame')) {
      hint.disconnect();
      hint.observe($('.end-frame'));
    }
  }
  const changes = new MutationObserver(mount);
  for(const id of ['#mast','#contact','#main']) changes.observe($(id),{childList:true});
  mount();
})();
