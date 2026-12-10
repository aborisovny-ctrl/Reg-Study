const CACHE='reg-study-v12';
const ASSETS=['./','./index.html','./reg-calculations.js?v=12','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('reg-study-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 const scope=new URL(self.registration.scope);
 if(!url.pathname.startsWith(scope.pathname))return;
 if(url.pathname.endsWith('/reg-calculations.js')&&url.searchParams.get('v')==='12'){e.respondWith((async()=>{const c=await caches.open(CACHE);const cached=await c.match(req);if(cached)return cached;const response=await fetch(req,{cache:'no-cache'});if(response.ok)try{await c.put(req,response.clone())}catch{}return response})());return;}
 if(req.mode==='navigate'||url.pathname.endsWith('/reg-calculations.js')){
   e.respondWith((async()=>{
     const c=await caches.open(CACHE);
     const key=req.mode==='navigate'?new URL('index.html',scope).href:req;
     try{const response=await fetch(req,{cache:'no-cache'});if(response.ok){try{await c.put(key,response.clone())}catch{}return response}return (await c.match(key))||response}
     catch{const stored=await c.match(key);if(stored)return stored;return new Response('Connect to the internet to load REG Study.',{status:503,headers:{'Content-Type':'text/plain'}})}
   })());return;
 }
 e.respondWith((async()=>{const c=await caches.open(CACHE);return (await c.match(req))||fetch(req)})());
});
