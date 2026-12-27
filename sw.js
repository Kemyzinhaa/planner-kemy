// Guarda o planner no aparelho para abrir sem internet. Nao toca nos dados.
const C='planner-kemy-app-1',F=['./','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('planner-kemy-app-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 if(r.mode=='navigate'){const rede=fetch(r).then(async x=>{if(x.ok&&!x.redirected){const y=x.clone();await(await caches.open(C)).put('./',y)}return x});
  e.waitUntil(rede.catch(()=>{}));
  e.respondWith((async()=>{const g=await caches.match('./');if(!g)return rede;return Promise.race([rede.then(x=>x.ok?x:g).catch(()=>g),new Promise(k=>setTimeout(()=>k(g),2500))])})());return}
 e.respondWith(caches.match(r).then(g=>g||fetch(r)))});
