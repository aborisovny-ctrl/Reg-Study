const CACHE='reg-study-v13';
const ASSETS=['./index.html','./reg-calculations.js?v=13','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS.map(a=>new Request(new URL(a,self.registration.scope),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('reg-study-')&&k!==CACHE&&k!=='reg-study-v12')await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const req=e.request,url=new URL(req.url),scope=new URL(self.registration.scope);
 if(req.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 const shell=req.mode==='navigate'&&(url.pathname===scope.pathname||url.pathname===scope.pathname+'index.html');
 const assets=ASSETS.slice(1).map(a=>new URL(a,scope).href);
 if(shell||assets.includes(url.href)){
 e.respondWith((async()=>{const c=await caches.open(CACHE),key=shell?new URL('index.html',scope).href:req;const hit=await c.match(key);if(hit)return hit;try{const response=await fetch(req,{cache:'no-cache'});if(response.ok)try{await c.put(key,response.clone())}catch{}return response}catch{return new Response('Connect to the internet to load REG Study.',{status:503,headers:{'Content-Type':'text/plain'}})}})());return;
 }
 if(url.pathname===scope.pathname+'reg-calculations.js'&&url.searchParams.get('v')==='12'){e.respondWith((async()=>{const old=await caches.open('reg-study-v12');return (await old.match(req))||fetch(req)})());}
});