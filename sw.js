const C='training-4',F=['./','index.html','manifest.webmanifest','icon-180.png','barlow-latin-400-normal.woff2','barlow-latin-600-normal.woff2','barlow-condensed-latin-700-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('training-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Zuerst aus dem Speicher (Studio ohne Netz), im Hintergrund erneuern
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const net=caches.open(C).then(c=>fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}));
 e.respondWith(caches.match(e.request).then(m=>m||net));e.waitUntil(net.catch(()=>{}))});
