// PILA hors connexion : la version en ligne d'abord, sinon la dernière gardée sur l'appareil
const C='pila';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icone-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),g=await c.match(e.request,{ignoreSearch:true}),f=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await c.put(e.request,r.clone());return r});
  if(!g)return f;f.catch(()=>{});return Promise.race([f.catch(()=>g),new Promise(o=>setTimeout(()=>o(g),5000))])})())});
