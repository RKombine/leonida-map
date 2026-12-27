// Keeps the map's own files on the phone so it opens with no signal. Contacts no other site.
const NAME='collect-map-9ad5ffa1b6',FILES=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('collect-map-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
 e.respondWith(caches.open(NAME).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>{const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&FILES.some(f=>u.pathname.endsWith(f.replace('./','/'))))c.put(e.request,r.clone());return r});if(hit){net.catch(()=>{});return hit}return net})))});
