const key='lectio-public-026';
const files=['./','index.html','shared.js','reader.js','mobile.js','ui.js','supporto.js','scanner.js','style.css','app.webmanifest','icon.png','icon-192.png','icon-512.png','zxing_reader.wasm','LICENSE.txt','LICENSE-ZXing.txt'];
const urls=files.map(f=>new URL(f,self.registration.scope).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key);
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);u.search='';u.hash='';
 const url=e.request.mode==='navigate'&&(u.href===urls[0]||u.href===urls[1])?urls[0]:u.href;
 if(!urls.includes(url))return;
 e.respondWith((async()=>{const cache=await caches.open(key);return (await cache.match(url))||fetch(e.request)})());
});
self.addEventListener('message',e=>{
 if(e.data?.type!=='LECTIO_OFFLINE_CHECK'||!e.ports[0])return;
 e.waitUntil((async()=>{try{const cache=await caches.open(key);const missing=[];for(const url of urls){const r=await cache.match(url);if(!r||!r.ok)missing.push(url)}e.ports[0].postMessage({version:'0.2.6',ready:missing.length===0,missing});}catch{e.ports[0].postMessage({version:'0.2.6',ready:false})}})());
});
