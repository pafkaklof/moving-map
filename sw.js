const C='mm-v5';const A=['./','index.html','lib/pdf.min.js','lib/pdf.worker.min.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* 11. 12. 2026: stránka (index.html) se s internetem bere vždy čerstvá ze sítě (do 4 s), jinak z cache – změny se projeví hned při prvním otevření. Ostatní soubory: cache, na pozadí aktualizace. */
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
  const page=r.mode=='navigate'||/\/(index\.html)?$/.test(new URL(r.url).pathname);
  if(page){e.respondWith(new Promise(res=>{let done=false;const fb=()=>{if(done)return;done=true;caches.match('index.html').then(m=>res(m||caches.match('./')))};const t=setTimeout(fb,4000);
    fetch(r,{cache:'no-store'}).then(n=>{if(n.ok){const cp=n.clone();caches.open(C).then(c=>c.put('index.html',cp))}if(!done){done=true;clearTimeout(t);res(n)}}).catch(()=>{clearTimeout(t);fb()})}));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>{const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>m||caches.match('index.html'));return m||net}))});
