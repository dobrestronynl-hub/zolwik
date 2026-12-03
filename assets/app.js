(()=>{'use strict';const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');if(menu&&nav){const close=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')};menu.addEventListener('click',()=>{const state=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(state))});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})}const form=document.querySelector('#quote-form');if(!form)return;const stage1=form.querySelector('[data-step="1"]'),stage2=form.querySelector('[data-step="2"]'),success=form.querySelector('[data-step="3"]'),indicator=form.querySelector('#step-indicator'),label=form.querySelector('#step-label'),progress=form.querySelector('.progress span');function stage(n){stage1.hidden=n!==1;stage2.hidden=n!==2;success.hidden=n!==3;indicator.textContent=n===3?'GOTOWE':`KROK ${n} / 2`;label.textContent=n===1?'Skąd i dokąd?':n===2?'Co przewozimy?':'Twoja przeprowadzka';progress.style.width=n===1?'50%':'100%'}const date=form.querySelector('[name=date]');const now=new Date();date.min=new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10);form.querySelector('[data-next]').addEventListener('click',()=>{const inputs=[...stage1.querySelectorAll('input,select')];if(!inputs.every(el=>el.reportValidity()))return;stage(2);stage2.querySelector('select').focus()});form.querySelector('[data-back]').addEventListener('click',()=>{stage(1);stage1.querySelector('input').focus()});form.addEventListener('submit',e=>{e.preventDefault();if(stage2.hidden)return;const fd=new FormData(form);const val=k=>String(fd.get(k)||'nie podano').trim();form.querySelector('.summary').textContent=`Trasa: ${val('from')} – ${val('to')}\nTermin: ${val('date')}\nRodzaj: ${val('type')}\nWielkość: ${val('size')}\nDostęp: ${val('access')}\nZakres pomocy: ${val('help')}${fd.get('note')?'\nUwagi: '+val('note'):''}`;stage(3);success.querySelector('h3').focus()});form.querySelector('[data-reset]').addEventListener('click',()=>{form.reset();stage(1);stage1.querySelector('input').focus()})})();


/* V5: scroll-triggered entrances, hero playback and accessible motion preferences. */
(()=>{'use strict';
 const mq=window.matchMedia('(prefers-reduced-motion: reduce)');
 const saver=Boolean(navigator.connection&&navigator.connection.saveData);
 const intro=document.querySelector('#zw-intro');
 const afterIntro=fn=>{if(!intro||intro.hidden||mq.matches){fn();return}let done=false;let observer;let timer;const finish=()=>{if(done)return;done=true;observer?.disconnect();clearTimeout(timer);fn()};observer=new MutationObserver(()=>{if(intro.hidden)finish()});observer.observe(intro,{attributes:true,attributeFilter:['hidden']});timer=setTimeout(finish,2400)};
 const reduced=()=>mq.matches;
 function setupMotion(){
  if(reduced()||!('IntersectionObserver' in window))return;
  const selected=new Set();let observer;
  const cleanup=el=>{el.classList.remove('zw-pending','zw-enter');el.removeAttribute('data-zw-motion');el.style.removeProperty('--zw-delay');observer?.unobserve(el)};
  const show=el=>{if(!el.classList.contains('zw-pending'))return;el.classList.remove('zw-pending');el.classList.add('zw-enter');observer.unobserve(el);setTimeout(()=>cleanup(el),1800)};
  observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)show(entry.target)}},{rootMargin:'0px 0px -3% 0px',threshold:.08});
  const group=(selector,kind='up',step=90,base=0)=>{document.querySelectorAll(selector).forEach((el,i)=>{if(selected.has(el))return;selected.add(el);el.dataset.zwMotion=kind;el.style.setProperty('--zw-delay',String(base+Math.min(i*step,360))+'ms');el.classList.add('zw-pending');observer.observe(el)})};
  group('.hero-grid > div > .eyebrow','line',0);group('.hero-grid h1','up',0,100);group('.hero-grid > div > .lead','up',0,240);group('.hero-grid .actions','up',0,340);group('.hero-grid .hero-note','line',0,410);group('.hero-grid > .scene','scale',0,180);
  group('.brand-story .section-top > div','left');group('.brand-story .section-top > p','right',0,110);
  group('#uslugi .section-top > div','up');group('#uslugi .section-top > p','up',0,100);group('.service','line',95);
  group('.coverage .wrap > div:first-child','left');group('.citylist > a','right',55);
  group('.how-intro','left');group('.step','up',120);
  group('.estimate-copy','left');group('.formbox','scale',0,100);
  group('.faq-grid > div:first-child','up');group('.faq > details','line',80);
  group('.subhero .breadcrumbs','line');group('.subhero .eyebrow','line',0,70);group('.subhero h1','up',0,120);group('.subhero .lead','up',0,220);group('.subhero .btn','up',0,300);group('.subcontent .article > h2,.subcontent .article > p,.subcontent .article > ul','up',55);group('.subcontent .aside','scale',0,120);
  group('.foot-top > div','up',110);group('.foot-bottom','line',0,60);
  document.addEventListener('animationend',e=>{if(e.animationName.startsWith('zw-in-')&&selected.has(e.target))cleanup(e.target)});
  document.addEventListener('focusin',e=>{for(const el of selected){if(el===e.target||el.contains(e.target))cleanup(el)}});
  const revealAnchor=()=>{if(!location.hash)return;let target;try{target=document.getElementById(decodeURIComponent(location.hash.slice(1)))}catch{}if(target){for(const el of selected)if(target===el||target.contains(el)||el.contains(target))cleanup(el)}};
  window.addEventListener('hashchange',revealAnchor);revealAnchor();
  const route=document.querySelector('.routeband');if(route){const routeObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){route.classList.add('zw-route-active');routeObserver.disconnect()}},{threshold:.2});routeObserver.observe(route)}
  mq.addEventListener?.('change',()=>{if(reduced()){observer.disconnect();for(const el of selected)cleanup(el);route?.classList.remove('zw-route-active')}});
 }
 function setupFilm(){
  const video=document.querySelector('#hero-film'),button=document.querySelector('.film-toggle');if(!video||!button)return;
  let userPaused=reduced()||saver,visible=true,ready=false,failed=false;
  const label=button.querySelector('span');
  const sync=()=>{const playing=!video.paused&&!video.ended;button.classList.toggle('is-playing',playing);const copy=playing?'Wstrzymaj film':'Odtwórz film';button.setAttribute('aria-label',copy);if(label)label.textContent=copy};
  const play=()=>{if(!ready||failed||userPaused||!visible||document.hidden)return;if(!video.getAttribute('src'))video.src=video.dataset.src;video.muted=true;video.play().catch(()=>sync())};
  const pause=()=>{video.pause();sync()};
  button.hidden=false;sync();video.addEventListener('play',sync);video.addEventListener('pause',sync);video.addEventListener('ended',sync);
  video.addEventListener('error',()=>{failed=true;pause();button.hidden=true});
  button.addEventListener('click',()=>{if(video.paused){userPaused=false;ready=true;visible=true;play()}else{userPaused=true;pause()}});
  if('IntersectionObserver' in window){visible=false;const obs=new IntersectionObserver(entries=>{const entry=entries[entries.length-1];visible=entry.isIntersecting;if(visible)play();else pause()},{threshold:.15});obs.observe(video)}
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else play()});
  mq.addEventListener?.('change',()=>{if(reduced()){userPaused=true;pause()}});
  afterIntro(()=>{ready=true;play()});
 }
 setupFilm();afterIntro(setupMotion);
})();
