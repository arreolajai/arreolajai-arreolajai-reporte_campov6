const CACHE='pc360-v5-4';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pc360-')&&k!==CACHE).map(k=>caches.delete(k))))])));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;
 let url;try{url=new URL(req.url)}catch{return}
 if(!['http:','https:'].includes(url.protocol)||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{try{const response=await fetch(req);if(response.ok&&response.type==='basic'){const copy=response.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(req,copy)).catch(console.warn))}return response}catch{const cached=await caches.match(req);if(cached)return cached;if(req.mode==='navigate')return await caches.match(new URL('./index.html',self.registration.scope).href)||Response.error();return Response.error()}})());
});