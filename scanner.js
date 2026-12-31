let cameraStream,scanTimeout,scanGeneration=0,searchGeneration=0;
function stopCamera(){
 scanGeneration++;clearTimeout(scanTimeout);
 cameraStream?.getTracks().forEach(t=>t.stop());cameraStream=null;
 const v=D.querySelector('video');if(v){v.srcObject=null;v.parentElement.hidden=true}
}
function endEditor(){stopCamera();searchGeneration++}
D.addEventListener('close',endEditor);
window.addEventListener('pagehide',endEditor);
function scannerPanel(b){
 return row(field('ISBN','isbn',b.isbn)+sel('Tipo','type',M.TYPES,b.type))+
 row(btn('scan','Scansiona ISBN','primary')+btn('lookup','Cerca per ISBN'))+
 '<div hidden><video muted playsinline autoplay style="display:block;width:100%;max-height:240px;background:#102d25;margin:8px 0;border-radius:10px"></video>'+btn('stopScan','Ferma fotocamera')+'</div><small role="status" id="feedback" style="display:block;margin:8px 0">La lettura avviene sul dispositivo. Per la ricerca viene inviato solo il codice ai cataloghi online.</small>'
}
async function lookup(){
 const n=++searchGeneration,form=D.querySelector('form'),f=form.elements,status=$('#feedback'),raw=f.isbn.value;
 status.textContent='Cerco titolo, autore e pagine…';
 try{
 const r=await db.lookup(raw);
 if(n!==searchGeneration||!form.isConnected||raw!==f.isbn.value)return;
 if(!r){status.textContent='Controlla il codice ISBN di 10 o 13 caratteri.';return}
 const {isbn,title,author,pages}=r;
 f.isbn.value=isbn;
 f.isbn.dataset.volume=r.volume||"";f.isbn.dataset.code=isbn;
 for(const [name,value] of Object.entries({title,author,total:pages}))if(value&&!f[name].value.trim())f[name].value=value;
 status.textContent=title?'Trovato: '+title+'. Completati solo i campi vuoti. Verifica le pagine della tua edizione.':'ISBN valido. Nessun risultato disponibile, puoi compilare la scheda a mano.';
 }catch(e){if(n===searchGeneration)status.textContent='Ricerca non disponibile. Inserisci i dati manualmente.'}
}
async function scan(){
 stopCamera();searchGeneration++;
 const n=scanGeneration,v=D.querySelector('video'),status=$('#feedback');
 status.textContent='Consenti a Lectio di usare la fotocamera…';
 try{
 if(!await db.camera())throw Error('denied');
 if(n!==scanGeneration)return;
 const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false});
 if(n!==scanGeneration){stream.getTracks().forEach(t=>t.stop());return}
 cameraStream=stream;v.parentElement.hidden=false;v.srcObject=stream;await v.play();
 if(n!==scanGeneration)return;
 v.scrollIntoView({block:'nearest'});
 status.textContent='Centra il codice a barre orizzontalmente. Avvicina il libro finché le barre sono nitide.';
 const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});
 let frame=0,errors=0;
 const track=stream.getVideoTracks()[0];
 try{if(track.getCapabilities?.().focusMode?.includes('continuous'))await track.applyConstraints({advanced:[{focusMode:'continuous'}]})}catch{}
 async function tick(){
 if(n!==scanGeneration)return;
 if(v.readyState>=2&&v.videoWidth){
 const w=v.videoWidth,h=v.videoHeight;
 // Alternate full frame and a wide central region; portrait frames work too.
 const crop=frame++%2===1,sw=crop?Math.round(w*.90):w,sh=crop?Math.round(h*.70):h;
 c.width=sw;c.height=sh;
 ctx.drawImage(v,(w-sw)/2,(h-sh)/2,sw,sh,0,0,sw,sh);
 let code='';try{code=await window.decodeISBN(ctx.getImageData(0,0,sw,sh));errors=0}catch(e){console.warn('ISBN decoder',e);if(++errors>=3){stopCamera();status.textContent='Motore scanner non disponibile. Ricarica Lectio online o inserisci il codice manualmente.';return}}
 if(n!==scanGeneration)return;
 if(code){D.querySelector('[name=isbn]').value=code;stopCamera();lookup();return}
 if(frame===12)status.textContent='Nessun ISBN ancora: allontana leggermente il libro, poi avvicinalo lentamente. Inquadra tutte le barre e cerca una buona luce.';
 }
 scanTimeout=setTimeout(tick,220)
 }
 await tick()
 }catch(e){if(n!==scanGeneration)return;stopCamera();status.textContent='Fotocamera non disponibile. Controlla i permessi della fotocamera nel browser, oppure scrivi il codice.'}
}
