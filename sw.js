const VER='1.0.0';
const CACHE='rider-'+VER;
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const CDN='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(async c=>{
  await Promise.all(FILES.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>c.put(u,r))));
  try{await c.add(CDN)}catch(_){}
 }));
});
self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));
});
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{
  if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}
  return res;
 }).catch(()=>caches.match('index.html'))));
});
