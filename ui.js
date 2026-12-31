const $=q=>document.querySelector(q),D=$('dialog'),db=window.diary,esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),today=()=>M.dateKey(),fmt=x=>x?x.split('-').reverse().join('/'):'—',clock=n=>[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(v=>String(v).padStart(2,'0')).join(':'),tabs=['Oggi','Biblioteca','Completati','Sessioni','Sfida annuale','Calendario','Backup e dati'];
let s,page=0,year=new Date().getFullYear(),sort='Data',busy=false,toast;
const btn=(a,t,c='')=>`<button type="button" class="${c}" data-act="${a}">${esc(t)}</button>`,opts=(arr,v)=>arr.map(a=>`<option ${v===a?'selected':''}>${esc(a)}</option>`).join(''),field=(l,n,v='',type='text',extra='')=>`<label>${l}<input name="${n}" type="${type}" value="${esc(v)}" ${extra}></label>`,num=(l,n,v,min=1)=>field(l,n,v,'number','required min='+min),sel=(l,n,arr,v)=>`<label>${l}<select name="${n}">${opts(arr,v)}</select></label>`,row=x=>'<div class="row">'+x+'</div>',card=x=>'<article>'+x+'</article>',book=id=>s.books.find(b=>b.id===id),stats=o=>row(Object.entries(o).map(([k,v])=>`<div class="grow"><small>${k}</small><b>${esc(v)}</b></div>`).join(''));
function notify(t){const o=$('output');o.innerText=t;o.hidden=false;clearTimeout(toast);toast=setTimeout(()=>o.hidden=true,3200)}
async function save(n){if(busy)return;busy=true;try{M.validate(n);await db.save(n);s=n;D.close();render();notify('Salvato sul dispositivo')}finally{busy=false}}
function form(title,html,fn,label='Salva'){
 D.innerHTML=`<form><h3>${title}</h3>${html}<header>${btn('cancel','Annulla')}<button class="primary">${label}</button></header></form>`;
 D.querySelector('form').onsubmit=async e=>{e.preventDefault();try{await fn(Object.fromEntries(new FormData(e.target)))}catch(err){alert(err.message)}};D.showModal()
}
function estimate(b){
 const now=new Date(),end=M.prediction(s,b,now),rate=M.pace(s,b),minutes=Math.ceil((b.total-M.progress(s,b))*60/rate);
 const ordinal=k=>{const [y,m,d]=k.split('-').map(Number);return Date.UTC(y,m-1,d)/86400000};
 const days=end?Math.max(1,ordinal(end)-ordinal(M.dateKey(now))+1):null;
 const measured=M.sum(M.sessionsFor(s,b.id));
 return '<section class="reading-estimate"><strong>Stima di lettura</strong>'+stats({'Giorni rimanenti':days===null?'—':days===1?'1 (oggi)':days,'Tempo residuo':Math.floor(minutes/60)+' h '+minutes%60+' min','Velocità':Math.round(rate*10)/10+' pag/h','Fine prevista':fmt(end)})+'<small>'+ (measured.pages>0&&measured.seconds>0?'Basata sulle sessioni del libro.':'Basata sulla velocità impostata nella routine.')+' Giorni di calendario, incluso oggi.</small></section>';
}
function item(b){
 const i=s.books.indexOf(b),p=M.progress(s,b),done=M.completion(s,b),isbn=b.isbn.replace(/[- ]/g,''),t=M.sum(M.sessionsFor(s,b.id));
 return card(row(`<div class="cover" role="button" tabindex="0" data-act="pickCover:${i}" data-index="${i}" title="Scegli copertina dal dispositivo" style="cursor:pointer;background:${['#27574b','#954b30','#31506a','#74623b'][i%4]}">${esc(b.title[0])}</div>
 <div class="grow"><small>${done?'Finito il '+fmt(done):M.bookStatus(s,b)}</small><h3>${esc(b.title)}</h3>${esc(b.author)}<br><progress max="${b.total}" value="${p}"></progress><small>${p} / ${b.total} pagine · ${clock(t.seconds)}</small><div class="stars">${'★'.repeat(b.rating||0)}</div></div>`)+
 (!done?estimate(b):'')+(b.review?'<p>'+esc(b.review)+'</p>':'<p></p>')+row((!done&&!s.timer?btn('start:'+i,'Leggi','primary')+btn('add:'+i,'+ Sessione'):'')+btn('rate:'+i,done?'Recensione':'Termina')+btn('edit:'+i,'Modifica')))
}
function sessions(list){return list.map(x=>`<div class="line row"><small>${fmt(x.date)}</small><div class="grow">${esc(book(x.bookId).title)}<br><small>${esc(x.category)}</small></div>${x.pages} pag. · ${clock(x.seconds)} ${btn('session:'+s.sessions.indexOf(x),'Modifica')}</div>`).join('')||'Nessuna sessione registrata.'}
function calendar(){
 let totals={};for(const x of s.sessions)totals[x.date]=(totals[x.date]||0)+x.seconds;
 return '<div class="months">'+Array.from({length:12},(_,m)=>{
 let d=new Date(year,m,1,12),html='<h3>'+d.toLocaleString('it',{month:'long'})+'</h3><div class="days">'+'LMMGVSD'.split('').map(l=>'<small>'+l+'</small>').join('')+'<i></i>'.repeat((d.getDay()+6)%7);
 while(d.getMonth()===m){let t=totals[M.dateKey(d)];html+='<span class="'+(t?'read':'')+'" title="'+clock(t||0)+'">'+d.getDate()+'</span>';d=M.addDays(d,1)}
 return card(html+'</div>')}).join('')+'</div>'
}
function backupIsRecent(now=Date.now()){
 return Number.isFinite(lastBackup)&&lastBackup>0&&now>=lastBackup&&now-lastBackup<7*86400000;
}
function backupShortcut(){
 const recent=backupIsRecent();
 const label=recent?'Backup e dati':lastBackup?'Backup da aggiornare':'Backup da fare';
 return btn('tab:6',label,'backup-shortcut'+(recent?'':' backup-overdue'));
}
function updateBackupShortcut(){
 const button=document.querySelector('.backup-shortcut');
 if(!button)return;
 const recent=backupIsRecent();
 button.classList.toggle('backup-overdue',!recent);
 button.textContent=recent?'Backup e dati':lastBackup?'Backup da aggiornare':'Backup da fare';
}
function protectionCard(){
 const hasData=s.books.length||s.sessions.length;
 const status={granted:'Persistenza concessa dal browser', 'not-granted':'Persistenza non concessa',unsupported:'Persistenza non supportata',unknown:'Persistenza non verificata'}[storageState];
 const date=lastBackup?new Date(lastBackup).toLocaleString('it-IT'):'Mai confermato';
 return card('<h3>Protezione del diario</h3><p>Ultimo backup confermato: '+esc(date)+'</p>'+ (hasData&&!backupIsRecent()?'<p class="backup-warning" role="status">⚠ Salva una copia esterna del diario: non risulta un backup confermato negli ultimi sette giorni.</p>':'')+row(btn('export:backup','Salva backup JSON','primary')+btn('persist','Richiedi persistenza'))+'<p>'+esc(status)+'</p><small>La persistenza riduce il rischio di eliminazione automatica, ma non protegge dalla cancellazione dei dati del sito. Salva il JSON in File, iCloud Drive, OneDrive o una cartella esterna al browser. Le copertine personali non sono incluse. Il salvataggio esterno non è automatico.</small>');
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)updateBackupShortcut()});
setInterval(updateBackupShortcut,60000);
function render(){
 $('nav').innerHTML=tabs.map((t,i)=>btn('tab:'+i,['Oggi','Libri','Finiti','Sessioni','Sfida','Anno','Dati'][i],page===i?'active':'')).join('');
 let html='<header><h2>'+tabs[page]+'</h2>'+([4,5].includes(page)?row(btn('prev','‹')+year+btn('next','›')):page<2?btn('edit:-1','+ Libro','primary'):page===3?btn('add:-1','+ Sessione','primary'):'')+'</header>';
 const list=[...s.sessions].sort((a,b)=>b.date.localeCompare(a.date)),day=list.filter(x=>x.date===today()),t=M.sum(day),ch=M.challenge(s,year),running=s.timer;
 if(running)html+=card(row('<div class="grow">'+esc(book(running.bookId).title)+'</div><time>'+clock(Math.floor(M.elapsed(running)/1000))+'</time>'+btn('pause',running.since?'Pausa':'Riprendi')+btn('end','Concludi','primary')+btn('discard','Annulla')));
 if(page===0){html+=card('<div class="home-status">'+offlineMarkup()+backupShortcut()+'</div>');if(!navigator.standalone&&!matchMedia('(display-mode: standalone)').matches)html+=card('<strong>Installa Lectio</strong><br>Su iPhone: Safari → Condividi → Aggiungi alla schermata Home. Su Android o PC: menu del browser → Installa app (se disponibile). Apri l’icona prima di iniziare.');
 const reading=s.books.filter(b=>M.bookStatus(s,b)==='In lettura');
 html+=card(stats({'Pagine oggi':t.pages,'Tempo oggi':clock(t.seconds),'Obiettivo':M.target(new Date(),s.settings)+' min'})+'<progress max="'+M.target(new Date(),s.settings)*60+'" value="'+t.seconds+'"></progress>');
 if(!s.books.length)html+=card('<h3>Il tuo diario di lettura</h3><p>Porta qui libri, recensioni e sessioni da un backup Lectio oppure aggiungi il primo libro.</p>'+row(btn('import','Importa backup JSON','primary')+btn('edit:-1','Aggiungi libro')));
 else html+='<h3>In lettura</h3>'+(reading.map(item).join('')||btn('tab:1','Scegli dalla biblioteca'))+'<h3>Oggi nel diario</h3>'+card(sessions(day));
 }
 if(page===1||page===2){
 let books=page===1?s.books:M.archive(s,sort).map(x=>book(x.id));
 html+='<header><input type="search" placeholder="Titolo o autore…">'+(page===2?'<select id="sort">'+opts(['Data','Stelle','Tempo','Pagine','Titolo','Autore'],sort)+'</select>':'')+'</header><div class="grid">'+(books.map(item).join('')||'Nessun libro da mostrare.')+'</div>'
 }
 if(page===3)html+=card(sessions(list));
 if(page===4)html+=card(stats({'Nuove letture':ch.fresh+' / '+ch.goal.fresh,'Riletture':ch.again+' / '+ch.goal.again,'Libri finiti':ch.list.length})+'<p></p>'+btn('goal','Modifica obiettivi'))+'<div class="grid">'+ch.list.map(x=>item(book(x.id))).join('')+'</div>';
 if(page===5){const r=list.filter(x=>x.date.startsWith(year+'-')),z=M.sum(r);html+=card(stats({'Giorni di lettura':new Set(r.map(x=>x.date)).size,'Pagine registrate':z.pages,'Tempo':clock(z.seconds)}))+'<p>In verde i giorni di lettura. </p>'+calendar()}
 if(page===6)html+=protectionCard()+supportCard()+card('<h3>Preferenze</h3><label class="giftSwitch"><input id="showGift" type="checkbox" '+(giftSetting===true?'checked':'')+'> Mostra la dedica all’avvio</label>'+btn('reread','Rileggi la dedica'))+card('<h3>Lectio sul dispositivo</h3>'+offlineMarkup()+'<p>Installa Lectio dal menu del browser (su iPhone: Condividi → Aggiungi alla schermata Home). Apri la nuova icona prima di importare i dati.</p><small>Il diario è locale. Conserva un backup in File prima di rimuovere l’app. Le immagini personali non sono incluse nel JSON.</small>')+card('<h3>Trasferisci il diario</h3><p>Ogni dispositivo conserva una copia indipendente. L’importazione sostituisce il diario locale.</p>'+row(btn('export:backup','Esporta JSON','primary')+btn('import','Importa JSON')))+card('<h3>Fogli di calcolo</h3>'+row(btn('export:libri','Libri CSV')+btn('export:sessioni','Sessioni CSV')))+card('<h3>Routine</h3>'+btn('routine','Modifica minuti e velocità'))+card('<h3>Privacy</h3><p>Libri, recensioni e sessioni sono salvati in questo browser. Le immagini della fotocamera vengono elaborate sul dispositivo. Per cercare libri e copertine Lectio invia il codice ISBN o l’identificativo del volume a Google Libri e Open Library. I siti esterni ricevono i normali dati di connessione.</p>');
 if(page===6)html+=card('<h3>Informazioni e licenza</h3><p>© 2026 Christian Bracco – CB Software Solutions</p><small>Lectio è gratuita per l’utilizzo. Tutti i diritti riservati sulle componenti originali.</small><p><a href="LICENSE.txt" target="_blank" rel="noopener">Licenza d’uso</a> · <a href="LICENSE-ZXing.txt" target="_blank" rel="noopener">Licenza ZXing-WASM</a></p>');
 $('main').innerHTML=html;if(db.cover)loadCovers();
 if($('#sort'))$('#sort').onchange=e=>{sort=e.target.value;render()};
 const q=$('[type=search]');if(q)q.oninput=()=>document.querySelectorAll('.grid article').forEach(el=>el.hidden=!el.innerText.toLowerCase().includes(q.value.toLowerCase())&&!el.textContent.toLowerCase().includes(q.value.toLowerCase()));
}
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.remove()},true);
function editor(b){
 const t=b||{id:M.uid(),base:0,type:M.TYPES[0]},old=M.sum(M.sessionsFor(s,t.id)).pages;
 form(b?'Modifica libro':'Nuovo libro',scannerPanel(t)+field('Titolo','title',t.title,'text','required')+field('Autore','author',t.author)+row(num('Pagine totali','total',t.total)+num('Pagina attuale','current',old+t.base,old))+'<label><input style="width:auto;display:inline" type="checkbox" name="started" '+(t.started?'checked':'')+'> In lettura anche a pagina zero</label>'+(b?btn('deleteBook:'+s.books.indexOf(b),'Elimina libro'):''),
 f=>{const base=+f.current-old,total=+f.total;return save(M.storeBook(s,{...t,title:f.title.trim(),author:f.author.trim(),volume:volumeFor(t,f.isbn.trim()),isbn:f.isbn.trim(),total,base,type:f.type,started:!!f.started,baseDate:base===total?t.baseDate||today():null,finishedOn:+f.current===total?t.finishedOn:undefined}))})
}
function rate(b){
 form('Recensione · '+esc(b.title),field('Fine lettura','date',M.completion(s,b)||today(),'date','required max="'+today()+'"')+'<input type="hidden" name="rating" value="'+(b.rating||0)+'"><div class="stars">'+[1,2,3,4,5].map(i=>btn('star:'+i,i<=b.rating?'★':'☆')).join('')+'</div><label>La mia recensione<textarea name="review">'+esc(b.review)+'</textarea></label>'+(M.completion(s,b)?'':'<small>Le pagine residue saranno conteggiate senza aggiungere minuti.</small>'),
 f=>save(M.rateBook(s,b,f.date,+f.rating,f.review.trim())),M.completion(s,b)?'Salva':'Termina libro')
}
function session(b,x,t){
 if(!s.books.length)return alert('Prima aggiungi un libro.');
 const seconds=t?Math.max(1,Math.floor(t.ms/1000)):x?.seconds??1800;
 form('Sessione di lettura','<label>Libro<select name="idx" '+(t?'disabled':'')+'>'+s.books.map((v,i)=>'<option value="'+i+'" '+(v===b?'selected':'')+'>'+esc(v.title)+'</option>').join('')+'</select></label>'+row(field('Data','date',x?.date||t?.date||today(),'date','required max="'+today()+'"')+sel('Contesto','category',M.CATEGORIES,x?.category||t?.category||'Altro'))+row(num('Minuti','min',Math.floor(seconds/60),0)+num('Secondi','sec',seconds%60,0)+num('Pagine lette','pages',x?.pages??'',0))+(x?btn('deleteSession:'+s.sessions.indexOf(x),'Elimina sessione'):''),
 f=>{if(+f.sec>59)throw Error('Secondi da 0 a 59');const entry={id:x?.id||M.uid(),date:f.date,seconds:+f.min*60+(+f.sec),pages:+f.pages,category:f.category,bookId:t?b.id:s.books[+f.idx].id};
 return save({...s,timer:t?null:s.timer,sessions:x?s.sessions.map(v=>v===x?entry:v):[...s.sessions,entry]})})
}
async function act(key){
 const [a,k]=key.split(':'),i=+k,b=s.books[i],x=s.sessions[i],t=s.timer;
 switch(a){
 case 'tab':page=i;render();window.scrollTo(0,0);break;
 case 'prev':case 'next':year=Math.max(1900,Math.min(9999,year+(a==='prev'?-1:1)));render();break;
 case 'pickCover':if(await db.pickCover({id:b.id}))render();break;case 'scan':await scan();break;case 'lookup':stopCamera();await lookup();break;case 'stopScan':stopCamera();$('#feedback').textContent='Fotocamera spenta.';break;case 'cancel':D.close();break;
 case 'edit':editor(b);break;
 case 'rate':rate(b);break;
 case 'star':{let h=D.querySelector('[name=rating]');h.value=+h.value===i?0:i;D.querySelectorAll('.stars button').forEach((el,j)=>el.textContent=j<h.value?'★':'☆');break}
 case 'add':session(b);break;
 case 'session':session(book(x.bookId),x);break;
 case 'deleteBook':if(t?.bookId===b.id)throw Error('Concludi il cronometro prima di eliminare il libro.');if(confirm('Eliminare libro, recensione e sessioni dal dispositivo?'))await save({...s,active:s.active===b.id?null:s.active,books:s.books.filter(v=>v!==b),sessions:s.sessions.filter(v=>v.bookId!==b.id)});break;
 case 'deleteSession':if(confirm('Eliminare la sessione?'))await save({...s,sessions:s.sessions.filter(v=>v!==x)});break;
 case 'start':await save({...s,active:b.id,books:s.books.map(v=>v===b?{...v,started:true}:v),timer:{date:today(),bookId:b.id,category:'Altro',ms:0,since:Date.now()}});break;
 case 'pause':await save({...s,timer:{...t,ms:M.elapsed(t),since:t.since?null:Date.now()}});break;
 case 'end':await save({...s,timer:{...t,ms:M.elapsed(t),since:null}});session(book(t.bookId),null,s.timer);break;
 case 'discard':if(confirm('Scartare il tempo non ancora registrato?'))await save({...s,timer:null});break;
 case 'reread':openGift(false);break;case 'routine':form('Routine',num('Minuti feriali','weekday',s.settings.weekday)+num('Minuti festivi','weekend',s.settings.weekend)+num('Pagine per ora','pace',s.settings.pace),f=>save({...s,settings:{weekday:+f.weekday,weekend:+f.weekend,pace:+f.pace}}));break;
 case 'goal':{const g=M.challenge(s,year).goal;form('Sfida '+year,num('Nuove letture','fresh',g.fresh,0)+num('Riletture','again',g.again,0),f=>save({...s,goals:{...s.goals,[year]:{fresh:+f.fresh,again:+f.again}}}));break}
 case 'persist':await requestProtection();render();break;
 case 'export':{const result=await db.export(s,k);if(result){if(k==='backup'){if(result==='verified'||confirm('Hai salvato il file JSON in una cartella esterna al browser (File, Download o cloud)? Conferma solo dopo aver verificato il file.')){await recordBackup();render();notify('Backup confermato')}else notify('Backup non confermato')}else notify('File esportato')}break;}
 case 'import':{const n=await db.import();if(n&&confirm('Importare '+n.books.length+' libri e '+n.sessions.length+' sessioni? Il diario sul dispositivo verrà sostituito.')){page=0;await save(n)}break}
 }}
document.onclick=e=>{const a=e.target.closest('[data-act]');if(a&&!busy)act(a.dataset.act).catch(err=>alert(err.message))};
setInterval(()=>{if(s?.timer&&$('time'))$('time').textContent=clock(Math.floor(M.elapsed(s.timer)/1000))},500);
(async()=>{try{s=await db.load()||{...M.initial(),books:[],active:null};await loadProtection();render();if(!await local('protectionNotice')){await local('protectionNotice',true);alert('Il diario è salvato sul dispositivo, nei dati del sito. Cancellarli può eliminare tutte le letture. Salva periodicamente un backup JSON esterno dalla schermata Dati, raggiungibile anche dal pulsante in Oggi.')} }catch(err){$('main').textContent='Impossibile aprire il diario. '+err.message}})();
function volumeFor(b,isbn){
 const d=D.querySelector('[name=isbn]').dataset;
 return d.code===isbn?d.volume:(b.isbn===isbn?b.volume:'')
}
function loadCovers(){
 const nodes=[...document.querySelectorAll('.cover[data-index]')];
 async function worker(){
 while(nodes.length){
 const el=nodes.shift();if(!el.isConnected)return;
 const {id,isbn,volume}=s.books[+el.dataset.index];
 el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.click()}};
 try{
 const src=await db.cover({id,isbn,volume});if(!el.isConnected)continue;
 if(src){const img=new Image();img.alt='Copertina';img.src=src;el.append(img)}
 else el.title=(isbn?'Copertina non trovata':'ISBN mancante')+' · tocca per scegliere una foto dal dispositivo';
 }catch{el.title='Tocca per scegliere una foto dal dispositivo'}
 }}
 for(let i=0;i<4;i++)worker()
}
