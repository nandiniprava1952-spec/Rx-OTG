const V='ncd-v11',A=['./','index.html','form.json','manifest.webmanifest','cover-nurses.webp','cover-surgery.webp','cover-hospital.webp','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','icons/apple-touch-icon.png'];
const say=async m=>{for(const c of await self.clients.matchAll({includeUncontrolled:true}))c.postMessage(m)};
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);let n=0;say({t:'progress',p:0});for(const u of A){const r=await fetch(u,{cache:'reload'});if(!r.ok)throw new Error(u);await c.put(u,r);say({t:'progress',p:Math.round(++n/A.length*100)})}})())});
self.addEventListener('message',e=>{if(e.data&&e.data.t==='skip')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>{const n=fetch(e.request).then(x=>{if(x.ok)caches.open(V).then(c=>c.put(e.request,x.clone()));return x}).catch(()=>r);return r||n}))});
