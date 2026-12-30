window.M=(()=>{const module={exports:{}};
const TYPES = ['Nuova lettura','Rilettura'];
const CATEGORIES = ['Caffè del mattino','Tram','Pomeriggio','Sera','Altro'];
function dateKey(d=new Date()) { return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'); }
function parseDate(s) { const [y,m,d]=s.split('-').map(Number); return new Date(y,m-1,d,12); }
function validDate(s) { return typeof s==='string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && dateKey(parseDate(s))===s; }
function addDays(d,n) { const x=new Date(d);x.setDate(x.getDate()+n);return x; }
function easter(y) { const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),month=Math.floor((h+l-7*m+114)/31),day=(h+l-7*m+114)%31+1;return new Date(y,month-1,day,12); }
function holiday(d) { return d.getDay()===0||d.getDay()===6||['01-01','01-06','04-25','05-01','06-02','08-15','11-01','12-08','12-25','12-26'].includes(dateKey(d).slice(5))||(d.getFullYear()>=2026&&dateKey(d).slice(5)==='10-04')||dateKey(d)===dateKey(addDays(easter(d.getFullYear()),1)); }
function target(d,settings) { return holiday(d)?settings.weekend:settings.weekday; }
function uid() { return Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10); }
function initial(){return {version:1,settings:{weekday:30,weekend:60,pace:50},goals:{},books:[],sessions:[],active:null,timer:null}}
function sessionsFor(state,id){return state.sessions.filter(s=>s.bookId===id);}
function progress(state,b){return b.base+sessionsFor(state,b.id).reduce((a,s)=>a+s.pages,0);}
function completion(state,b){if(progress(state,b)!==b.total)return null;if(b.base===b.total)return b.baseDate;const last=sessionsFor(state,b.id).filter(s=>s.pages>0).map(s=>s.date).sort().at(-1)||null;return b.finishedOn&&b.finishedOn>last?b.finishedOn:last;}
function sum(sessions){return sessions.reduce((a,s)=>({seconds:a.seconds+s.seconds,pages:a.pages+s.pages}),{seconds:0,pages:0});}
function pace(state,b){const x=sum(b?sessionsFor(state,b.id):state.sessions);return x.pages>0&&x.seconds>0?x.pages*3600/x.seconds:state.settings.pace;}
function elapsed(t,now=Date.now()){return t?Math.max(0,t.ms+(t.since===null?0:Math.max(0,now-t.since))):0;}
function prediction(state,b,from=new Date()){let remaining=(b.total-progress(state,b))*60/pace(state,b);if(remaining<=0)return completion(state,b)||dateKey(from);let d=new Date(from);for(let n=0;n<36525;n++,d=addDays(d,1)){let available=target(d,state.settings);if(n===0)available=Math.max(0,available-sum(state.sessions.filter(s=>s.date===dateKey(d))).seconds/60);remaining-=available;if(remaining<=0)return dateKey(d);}return null;}
function weekStart(d){return addDays(d,-((d.getDay()+6)%7));}
function challenge(state,year){const list=state.books.map(b=>({...b,date:completion(state,b),...sum(sessionsFor(state,b.id))})).filter(b=>b.date&&b.date.slice(0,4)===String(year)).sort((a,b)=>b.date.localeCompare(a.date)||a.title.localeCompare(b.title));return {list,fresh:list.filter(b=>b.type===TYPES[0]).length,again:list.filter(b=>b.type===TYPES[1]).length,goal:state.goals[String(year)]||{fresh:23,again:23}};}
function assert(ok,msg){if(!ok)throw new Error(msg);}
function integer(x,min,max){return Number.isInteger(x)&&x>=min&&x<=max;}
function validate(s){
 assert(s&&s.version===1&&s.settings&&s.goals&&Array.isArray(s.books)&&Array.isArray(s.sessions),'Backup non valido.');
 assert(integer(s.settings.weekday,1,1440)&&integer(s.settings.weekend,1,1440)&&integer(s.settings.pace,1,1000),'Routine non valida.');
 for(const [y,g] of Object.entries(s.goals)){assert(/^\d{4}$/.test(y)&&g&&integer(g.fresh,0,10000)&&integer(g.again,0,10000),'Sfida non valida.');}
 const ids=new Set();
 for(const b of s.books){assert(b&&typeof b.id==='string'&&!ids.has(b.id)&&typeof b.title==='string'&&b.title.trim()&&typeof b.author==='string'&&TYPES.includes(b.type)&&integer(b.total,1,100000)&&integer(b.base,0,b.total)&&typeof b.isbn==='string'&&(b.base===b.total?validDate(b.baseDate):b.baseDate===null),'Dati libro non validi.');assert((b.rating==null||integer(b.rating,0,5))&&(b.review==null||typeof b.review==='string')&&(b.finishedOn==null||validDate(b.finishedOn)),'Recensione non valida.');ids.add(b.id);}
 const sessionIds=new Set();
 for(const x of s.sessions){assert(x&&typeof x.id==='string'&&!sessionIds.has(x.id)&&ids.has(x.bookId)&&validDate(x.date)&&integer(x.pages,0,100000)&&integer(x.seconds,1,604800)&&CATEGORIES.includes(x.category),'Sessione non valida.');sessionIds.add(x.id);}
 for(const b of s.books)assert(progress(s,b)<=b.total,'Le pagine registrate superano il totale del libro.');
 assert(s.active===null||ids.has(s.active),'Libro attivo non valido.');
 if(s.timer!==null){const t=s.timer;assert(t&&ids.has(t.bookId)&&validDate(t.date)&&CATEGORIES.includes(t.category)&&Number.isFinite(t.ms)&&t.ms>=0&&(t.since===null||Number.isFinite(t.since)&&t.since>0),'Cronometro non valido.');assert(progress(s,s.books.find(b=>b.id===t.bookId))<s.books.find(b=>b.id===t.bookId).total,'Libro del cronometro già completato.');}
 return s;
}
function csv(state){const cell=x=>'"'+String(x??'').replace(/"/g,'""')+'"'; const lines=[['Data','Titolo','Autore','Tipo','Contesto','Secondi','Pagine']];for(const s of [...state.sessions].sort((a,b)=>a.date.localeCompare(b.date))){const b=state.books.find(x=>x.id===s.bookId);lines.push([s.date,b.title,b.author,b.type,s.category,s.seconds,s.pages]);}return '\ufeff'+lines.map(r=>r.map(cell).join(';')).join('\r\n');}
function csvBooks(state){const cell=x=>'"'+String(x??'').replace(/"/g,'""')+'"';return '\ufeff'+[['Titolo','Autore','Categoria','Pagine','Pagina raggiunta','Completato il','Secondi registrati','Stelle','Recensione'],...state.books.map(b=>[b.title,b.author,b.type,b.total,progress(state,b),completion(state,b),sum(sessionsFor(state,b.id)).seconds,b.rating||"",b.review||""])].map(r=>r.map(cell).join(';')).join('\r\n');}
module.exports={TYPES,CATEGORIES,dateKey,parseDate,validDate,addDays,easter,holiday,target,uid,initial,sessionsFor,progress,completion,sum,pace,elapsed,prediction,weekStart,challenge,validate,integer,csv,csvBooks};

function bookStatus(state,b){
 const pages=progress(state,b);
 if(pages===b.total)return 'Completati';
 return pages>0||b.started===true||state.timer?.bookId===b.id?'In lettura':'Da leggere';
}
function storeBook(state,b){
 const books=state.books.some(x=>x.id===b.id)?state.books.map(x=>x.id===b.id?b:x):[...state.books,b];
 const reading=bookStatus(state,b)==='In lettura';
 const active=state.timer?state.timer.bookId:reading?b.id:state.active===b.id?null:state.active;
 return {...state,books,active};
}
Object.assign(module.exports,{bookStatus,storeBook});

function todayBooks(state){
 const reading=state.books.filter(b=>bookStatus(state,b)==='In lettura');
 const selected=state.books.find(b=>b.id===(state.timer?.bookId||state.active));
 const current=reading.find(b=>b.id===selected?.id)||reading[0]||selected;
 return {current,others:reading.filter(b=>b.id!==current?.id)};
}
module.exports.todayBooks=todayBooks;

function rateBook(state,b,date,rating,review){
 const last=sessionsFor(state,b.id).filter(s=>s.pages).map(s=>s.date).sort().at(-1);
 assert(validDate(date)&&date<=dateKey()&&(!last||date>=last),'Controlla la data finale e la data dell’ultima lettura.');
 const base=b.base+b.total-progress(state,b);
 return storeBook(state,{...b,base,baseDate:base===b.total?date:null,finishedOn:date,rating,review});
}
function archive(state,by){
 const rows=state.books.filter(b=>completion(state,b)).map(b=>({...b,seconds:sum(sessionsFor(state,b.id)).seconds,date:completion(state,b)}));
 return rows.sort((a,b)=>({'Stelle':(b.rating||0)-(a.rating||0),'Tempo':b.seconds-a.seconds,'Pagine':b.total-a.total,'Titolo':a.title.localeCompare(b.title,'it'),'Autore':a.author.localeCompare(b.author,'it')}[by]||b.date.localeCompare(a.date)||a.title.localeCompare(b.title,'it')));
}
Object.assign(module.exports,{rateBook,archive});
;return module.exports})();
