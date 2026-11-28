// Increment version on every app release.
const prefix='lifeos:'+self.registration.scope+':',cacheName=prefix+'10.0.0';
const files=['./','./index.html','./exercises.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png','./brand-violet.png','./brand-ice.png','./brand-crimson.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(cacheName);await c.addAll(files.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})));})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cacheName)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;const nav=e.request.mode==='navigate'&&['./','./index.html'].some(p=>new URL(p,self.registration.scope).pathname===u.pathname);if(nav||files.some(p=>new URL(p,self.registration.scope).href===u.href))e.respondWith((async()=>{const c=await caches.open(cacheName);return await c.match(nav?new URL('./index.html',self.registration.scope).href:e.request)||fetch(e.request)})());});
