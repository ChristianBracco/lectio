const opened=new Promise((resolve,reject)=>{
 const r=indexedDB.open('lectio.iphone',1);
 r.onupgradeneeded=()=>r.result.createObjectStore('local');
 r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)
});
async function local(k,value){
 const base=await opened;return new Promise((ok,no)=>{
 const tx=base.transaction('local',value===undefined?'readonly':'readwrite'),st=tx.objectStore('local');
 const req=value===undefined?st.get(k):st.put(value,k);
 tx.oncomplete=()=>ok(req.result);tx.onabort=()=>no(tx.error)
 })
}
function choose(accept){return new Promise(resolve=>{
 const f=document.createElement('input');f.type='file';f.accept=accept;f.onchange=()=>resolve(f.files[0]);f.oncancel=()=>resolve(null);f.click()
})}
function normalizeCode(raw){
 const a=raw.replace(/[-\s]/g,'').toUpperCase();
 if(/^97[89]\d{10}$/.test(a)&&[...a].reduce((r,x,i)=>r+Number(x)*(i%2?3:1),0)%10===0)return a;
 if(/^\d{9}[\dX]$/.test(a)&&[...a].reduce((r,x,i)=>r+(x==='X'?10:Number(x))*(10-i),0)%11===0){
 const p='978'+a.slice(0,9);return p+(10-[...p].reduce((r,x,i)=>r+Number(x)*(i%2?3:1),0)%10)%10
 }return ''
}
async function catalogJSON(url){
 const c=new AbortController(),timer=setTimeout(()=>c.abort(),6500);
 try{const r=await fetch(url,{signal:c.signal,credentials:'omit'});return await r.json()}finally{clearTimeout(timer)}
}
window.diary={
 async load(){const n=await local('journal');return n?M.validate(n):null},
 async save(n){M.validate(n);await local('journal',n);backupDirty=true;try{await local('backupDirty',true)}catch{}},
 async import(){const file=await choose('.json,application/json');if(file)return M.validate(JSON.parse(await file.text()))},
 async export(n,k){
 const json=k==='backup',name='Lectio-'+M.dateKey()+'-'+k+(json?'.json':'.csv'),file=new File([json?JSON.stringify(n,null,2):k==='libri'?M.csvBooks(n):M.csv(n)],name,{type:json?'application/json':'text/csv'});
 if(json&&typeof window.showSaveFilePicker==='function'){try{const handle=await window.showSaveFilePicker({suggestedName:name,types:[{description:'Backup Lectio',accept:{'application/json':['.json']}}]});const writer=await handle.createWritable();await writer.write(file);await writer.close();return 'verified'}catch(e){if(e.name==='AbortError')return false}}
 if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]});return true}catch(e){if(e.name==='AbortError')return false}}
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);return true
 },
 camera:()=>!!navigator.mediaDevices?.getUserMedia,
 async lookup(raw){
 const isbn=normalizeCode(raw);if(!isbn)return null;const out={isbn};
 try{const r=await catalogJSON('https://www.googleapis.com/books/v1/volumes?q=isbn:'+isbn),x=r.items?.find(i=>i.volumeInfo?.industryIdentifiers?.some(v=>normalizeCode(v.identifier)===isbn));
 if(x){const b=x.volumeInfo;Object.assign(out,{title:b.title,author:b.authors?.join(', '),pages:b.pageCount,volume:x.id})}}catch{}
 if(!out.title||!out.pages||!out.author)try{const r=await catalogJSON('https://openlibrary.org/api/books?bibkeys=ISBN:'+isbn+'&jscmd=data&format=json'),b=r['ISBN:'+isbn];out.title||=b.title;out.author||=b.authors?.map(a=>a.name).join(', ');out.pages||=b.number_of_pages}catch{}
 return out
 },
 async cover({id,isbn,volume}){
 const photo=await local('photo:'+id);if(photo)return photo;
 const code=normalizeCode(isbn);if(!code)return null;
 const cached=await local('cover:'+code);if(cached)return cached;
 const urls=['https://covers.openlibrary.org/b/isbn/'+code+'-M.jpg?default=false'];
 if(volume&&/^[\w-]+$/.test(volume))urls.unshift('https://books.google.com/books/content?id='+volume+'&printsec=frontcover&img=1&zoom=1');
 for(const url of urls)try{const im=new Image();im.src=url;await im.decode();if(im.width>30){try{await local('cover:'+code,photoData(im))}catch{}return url}}catch{}
 },
 async pickCover({id}){const f=await choose('image/*');if(!f)return false;const im=new Image();im.src=URL.createObjectURL(f);try{await im.decode();await local('photo:'+id,photoData(im));return true}finally{URL.revokeObjectURL(im.src)}}
};
function photoData(im){const c=document.createElement('canvas'),r=Math.min(1,640/Math.max(im.width,im.height));c.width=im.width*r;c.height=im.height*r;c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/jpeg',.85)}
ZXingWASM.prepareZXingModule({overrides:{locateFile:()=>new URL('zxing_reader.wasm',document.baseURI).href}});
window.validISBN=raw=>{const code=String(raw||'').replace(/\D/g,'');return /^97[89]\d{10}$/.test(code)&&[...code].reduce((sum,d,i)=>sum+Number(d)*(i%2?3:1),0)%10===0?code:''};
let nativeDetector;
window.decodeISBN=async data=>{
 if(nativeDetector===undefined){nativeDetector=null;try{if('BarcodeDetector' in window&&(await BarcodeDetector.getSupportedFormats()).includes('ean_13'))nativeDetector=new BarcodeDetector({formats:['ean_13']})}catch{}}
 if(nativeDetector)try{for(const r of await nativeDetector.detect(data)){const code=validISBN(r.rawValue);if(code)return code}}catch{}
 const results=await ZXingWASM.readBarcodes(data,{formats:['EAN13'],tryHarder:true,tryRotate:true,tryInvert:true,tryDownscale:true});
 for(const r of results){const code=validISBN(r.text);if(code)return code}return '';
};
let offline='Verifica delle risorse offline…',offlineReady=false;
function offlineMarkup(){return '<span data-offline role="status" class="offline-status '+(offlineReady?'offline-ready':'')+'">'+offline+'</span>'}
function setOffline(message,ready=false){offline=message;offlineReady=ready;document.querySelectorAll('[data-offline]').forEach(o=>{o.textContent=message;o.classList.toggle('offline-ready',ready)})}
async function checkOffline(){
 if(!('serviceWorker' in navigator)){setOffline('Modalità offline non supportata');return}
 const worker=navigator.serviceWorker.controller;
 if(!worker){setOffline('Preparazione offline: attendi il primo caricamento online');return}
 const channel=new MessageChannel();
 try{const result=await new Promise((resolve,reject)=>{const timeout=setTimeout(()=>reject(Error('timeout')),4000);channel.port1.onmessage=e=>{clearTimeout(timeout);resolve(e.data)};worker.postMessage({type:'LECTIO_OFFLINE_CHECK'},[channel.port2])});
 if(result.version==='0.2.6'&&result.ready)setOffline('✓ Lectio pronta per l’utilizzo offline',true);
 else setOffline('Risorse offline incomplete: ricarica quando sei online');
 }catch{setOffline('Verifica offline non riuscita: ricarica quando sei online')}finally{channel.port1.close()}
}
if('serviceWorker' in navigator){
 const initialController=navigator.serviceWorker.controller;let reloading=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(initialController&&navigator.serviceWorker.controller!==initialController&&!reloading){reloading=true;location.reload();return}checkOffline()});
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{checkOffline();if(navigator.onLine)reg.update().catch(()=>{})}).catch(()=>setOffline('Modalità offline non attiva'));
 window.addEventListener('online',()=>{checkOffline();navigator.serviceWorker.getRegistration().then(r=>r?.update()).catch(()=>{})});
 window.addEventListener('offline',checkOffline);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkOffline()});
}else setOffline('Modalità offline non supportata');
const gift=document.getElementById('gift');
let giftSetting;
function openGift(ask){
 document.getElementById('giftChoice').hidden=!ask;
 document.getElementById('enter').hidden=ask;
 gift.showModal();
 gift.scrollTop=0;
}
async function rememberGift(value,close){
 const input=document.getElementById('showGift');
 if(input)input.disabled=true;
 try{
  await local('showGiftAtLaunch',value);
  giftSetting=value;
  if(close)gift.close();
 }catch{alert('Non riesco a salvare la preferenza. Controlla lo spazio disponibile.')}
 finally{if(input){input.checked=giftSetting===true;input.disabled=false}}
}
document.getElementById('giftYes').onclick=()=>rememberGift(true,true);
document.getElementById('giftNo').onclick=()=>rememberGift(false,true);
document.getElementById('enter').onclick=()=>gift.close();
document.addEventListener('change',e=>{if(e.target.id==='showGift')rememberGift(e.target.checked,false)});
local('showGiftAtLaunch').then(value=>{
 giftSetting=value;
 if(value!==false)openGift(value===undefined)
}).catch(()=>{});
document.addEventListener('focusin',e=>{if(e.target.matches('input,textarea'))setTimeout(()=>e.target.scrollIntoView({block:'center'}),350)});

let backupDirty=true,lastBackup=null,storageState='unknown';
async function loadProtection(){
 try{lastBackup=await local('lastBackup')||null;backupDirty=(await local('backupDirty'))!==false}catch{}
 await refreshStorage();
}
async function refreshStorage(){
 try{storageState=navigator.storage?.persisted?(await navigator.storage.persisted()?'granted':'not-granted'):'unsupported'}catch{storageState='unknown'}
}
async function requestProtection(){
 try{if(navigator.storage?.persist)await navigator.storage.persist()}catch{}
 await refreshStorage();
}
async function recordBackup(){
 lastBackup=Date.now();backupDirty=false;
 await local('lastBackup',lastBackup);await local('backupDirty',false);
}
function backupDue(){return backupDirty&&(!lastBackup||Date.now()-lastBackup>=7*86400000)}
