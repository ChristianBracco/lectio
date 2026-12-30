const paypalLink = "https://paypal.me/CBSoftwareSolutions";
function supportCard(){
 if(!paypalLink)return '';
 let link;
 try{link=new URL(paypalLink)}catch{return ''}
 if(link.protocol!=='https:'||link.username||link.password||link.port||!['paypal.me','www.paypal.me','paypal.com','www.paypal.com'].includes(link.hostname)||link.pathname==='/')return '';
 return card('<h3>Offrimi un caffè</h3><p>Lectio è gratuita. Se ti fa compagnia tra una pagina e l’altra, puoi lasciare una mancia a chi l’ha creata.</p><a class="tip" target="_blank" rel="noopener noreferrer" href="'+esc(link.href)+'">Sostieni Lectio con PayPal ↗</a><small>Scegli tu l’importo su PayPal. Nessun pagamento è necessario per usare il diario.</small>');
}
