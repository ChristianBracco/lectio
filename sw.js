const key='lectio-public-020',files=['./','index.html','shared.js','reader.js','mobile.js','ui.js','supporto.js','scanner.js','style.css','app.webmanifest','icon.png','zxing_reader.wasm'];
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const path=u.pathname.slice(new URL(self.registration.scope).pathname.length);
 if(!files.includes(path||'./'))return;
 e.respondWith(caches.open(key).then(c=>c.match(path||'./')).then(r=>r||fetch(e.request)))
}
