<p align="center">
  <img src="./icon.png" width="104" alt="Icona di Lectio">
</p>

<h1 align="center">Lectio</h1>
<p align="center"><strong>Il tuo diario di lettura, pagina dopo pagina.</strong></p>
<p align="center">Gratuito · Senza pubblicità · Senza registrazione</p>

<p align="center">
  <a href="https://github.com/ChristianBracco/lectio/releases/tag/v0.1.12"><strong>Android · Versione 0.1.12</strong></a>
  &nbsp; · &nbsp;
  <a href="https://christianbracco.github.io/lectio/"><strong>iPhone · Apri in Safari</strong></a>
</p>

> A chi legge in viaggio, a chi ruba una pagina prima di dormire e a chi porta sempre un libro con sé.

Quanto manca alla fine del libro che stai leggendo? Registra una sessione e Lectio stimerà quando lo finirai, tenendo conto del tuo ritmo e del tempo che dedichi alla lettura nei giorni feriali e festivi.

Puoi seguire più libri contemporaneamente, ritrovare le tue recensioni e distinguere le nuove letture dalle riletture nella sfida annuale.

| Dispositivo | Come iniziare | Guida |
| --- | --- | --- |
| Android | [Scarica l’APK 0.1.12 da Expo](https://expo.dev/artifacts/eas/EV2nv6CW5xuNNu0NsgoLACH7DwBF5wy_vLGuwv5zMhw.apk) | [Installa o aggiorna](#android) |
| iPhone | [Apri Lectio in Safari](https://christianbracco.github.io/lectio/) | [Aggiungi alla schermata Home](#iphone) |

[Prima lettura](#prima-lettura) · [Funzioni](#funzioni) · [Backup e ripristino](#backup-e-ripristino) · [Domande frequenti](#domande-frequenti)

## Android

Lectio si installa direttamente sul telefono tramite un file APK. Non occorrono Expo Go, un account Expo o un computer.

### Prima installazione

1. Apri la [release Android 0.1.12](https://github.com/ChristianBracco/lectio/releases/tag/v0.1.12) dal telefono. In **Assets** scegli il file che termina in `.apk`. Puoi anche usare il [download diretto da Expo](https://expo.dev/artifacts/eas/EV2nv6CW5xuNNu0NsgoLACH7DwBF5wy_vLGuwv5zMhw.apk).
2. Apri il file dalla notifica di download o dalla cartella **Download**. Gli archivi **Source code** contengono i sorgenti e non servono per installare l’app.
3. Se Android richiede un’autorizzazione, verifica la provenienza del file e abilita temporaneamente **Consenti da questa origine** per il browser o il gestore file che stai usando.
4. Torna alla schermata di installazione, tocca **Installa** e poi **Apri**. In alto vedrai la versione di Lectio.
5. Se hai abilitato il permesso, cerca **Installa app sconosciute** nelle impostazioni del telefono e disattivalo per la stessa app. Mantieni attivo Google Play Protect.

I nomi dei menu possono cambiare a seconda del telefono. Consulta la [guida ufficiale di Android](https://support.google.com/android/answer/9457058?hl=it) per i dettagli.

### Aggiornamento

1. Apri **Altro → Backup e dati → Esporta backup JSON** e conserva il file fuori dall’app.
2. Scarica il nuovo APK dalle [release di Lectio](https://github.com/ChristianBracco/lectio/releases) e aprilo sullo stesso telefono.
3. Scegli **Aggiorna**. Al termine verifica la versione, i libri e le ultime sessioni.

> Se Android segnala un conflitto o propone una nuova installazione quando hai già Lectio, fermati. **Non disinstallare l’app e non cancellarne i dati.** La versione 0.1.12 ha identificativo `it.lectio.diario` e codice versione `12`.

## Versione web 0.2.6

Le schede dei libri non completati mostrano giorni di calendario rimanenti (oggi incluso), tempo residuo, velocità e data prevista. Prima della prima sessione si usa la velocità configurata nella routine; in seguito quella misurata sul libro.

La PWA è utilizzabile anche in Chrome ed Edge. Installa dal menu del browser quando disponibile. Attendi la conferma verde delle risorse offline in Oggi o Dati; poi prova a chiudere e riaprire l’app in modalità aereo. Non cancellare i dati del sito durante un aggiornamento.

## iPhone

Lectio per iPhone è un’app web installabile dalla schermata di Safari. Non occorre passare dall’App Store.

1. Apri [Lectio](https://christianbracco.github.io/lectio/) in **Safari**. Se hai ricevuto il link in un messaggio, aprilo in Safari prima di continuare.
2. Tocca **Condividi** e scegli **Aggiungi alla schermata Home**.
3. Se compare **Apri come app web**, attiva l’opzione. Conferma con **Aggiungi**.
4. Avvia Lectio dalla nuova icona mentre sei ancora online. In **Dati** attendi la conferma **Lectio pronta per l’utilizzo offline**.

**Aggiungi il primo libro o importa il backup dall’icona sulla Home.** Safari e l’app installata possono conservare copie separate del diario.

Puoi scegliere se mostrare la dedica a ogni apertura. Per rileggerla o cambiare la preferenza, vai in **Dati → Preferenze**.

[Guida Apple alle app web su iPhone](https://support.apple.com/it-it/guide/iphone/iphea86e5236/ios)

## Prima lettura

1. In **Libri**, tocca **+ Libro**. Scansiona il codice a barre sul retro del volume oppure digita l’ISBN e scegli **Cerca per ISBN**. Puoi anche compilare la scheda a mano.
2. Controlla il numero di pagine della tua edizione. Se hai già iniziato il libro, indica la pagina raggiunta e salva.
3. Avvia il cronometro e leggi. Quando concludi la sessione, fai attenzione al nome del campo.

**Esempio.** Hai iniziato a pagina 40 e sei arrivato a pagina 58.

| Dove registri la lettura | Comandi | Numero da inserire |
| --- | --- | --- |
| Android con cronometro | Oggi → Inizia → Termina | **58** in *Pagina raggiunta* |
| Android con sessione manuale | Oggi → + Sessione manuale | **18** in *Pagine lette nella sessione* |
| iPhone con cronometro | Leggi → Concludi | **18** in *Pagine lette* |
| iPhone con sessione manuale | Sessioni → + Sessione | **18** in *Pagine lette* |

Quando finisci un libro, puoi assegnargli da una a cinque stelle e scrivere una recensione personale. Se lo segni come terminato senza aver registrato tutte le pagine, Lectio conteggia quelle mancanti senza aggiungere minuti di lettura.

## Funzioni

| Cosa vuoi fare | Android | iPhone |
| --- | --- | --- |
| Vedere i progressi e la data prevista di fine lettura | Oggi | Oggi |
| Aggiungere un libro o modificare la scheda | Libri | Libri |
| Ritrovare i libri letti e le recensioni | Libri → Completati | Finiti |
| Correggere una sessione | Attività | Sessioni |
| Consultare il calendario delle letture | Attività | Anno |
| Fissare obiettivi per nuove letture e riletture | Sfida | Sfida |
| Personalizzare il tempo di lettura e il ritmo iniziale | Altro | Dati → Routine |

Nell’archivio puoi ordinare i libri per data di conclusione, valutazione, tempo di lettura, pagine, titolo o autore.

## Backup e ripristino

**Ogni dispositivo conserva una copia indipendente del diario.** Non c’è sincronizzazione automatica. Prima di cambiare telefono, rimuovere Lectio o cancellare i dati del browser, esporta un backup e verifica di poterlo ritrovare.

| Operazione | Android | iPhone |
| --- | --- | --- |
| Creare un backup | Altro → Esporta backup JSON | Dati → Esporta JSON |
| Ripristinare il diario | Altro → Ripristina backup JSON | Dati → Importa JSON |
| Esportare per un foglio di calcolo | Altro → Esporta biblioteca CSV / Esporta sessioni CSV | Dati → Libri CSV / Sessioni CSV |

Per trasferire il diario, concludi la sessione in corso, esporta il JSON e salva il file in una cartella accessibile dal nuovo dispositivo. Su iPhone puoi scegliere **Salva su File** e usare iCloud Drive. Apri quindi Lectio sul dispositivo di destinazione e importa il file.

> **L’importazione sostituisce il diario esistente.** Se hai già registrato letture sul secondo dispositivo, esportane prima una copia. Lectio non unisce due archivi.

Il JSON conserva libri, sessioni, recensioni, valutazioni, routine e obiettivi. Le foto personali usate come copertine su iPhone vanno conservate separatamente. I CSV servono per analizzare le letture in un foglio di calcolo.

## Domande frequenti

**Posso leggere e registrare sessioni senza Internet?**

Sì. Su Android il diario funziona offline dopo l’installazione. Su iPhone occorre prima completare il caricamento online. Il sistema può liberare spazio eliminando dati web, quindi conserva un backup aggiornato. La ricerca nei cataloghi e il recupero di nuove copertine richiedono la connessione.

**Lo scanner non riconosce il codice. Come procedo?**

Controlla il permesso della fotocamera e inquadra il codice a barre con una buona illuminazione. In alternativa digita l’ISBN. Se il catalogo non trova la tua edizione, inserisci manualmente titolo, autore e pagine.

**Ho cambiato telefono e la biblioteca è vuota. Come recupero i libri?**

Apri Lectio sul vecchio dispositivo ed esporta il JSON. Se hai già un backup, segui la procedura di [ripristino](#backup-e-ripristino). Non esiste un account online da cui riscaricare il diario.

## Privacy

Le letture e le recensioni restano sul dispositivo, in SQLite su Android e in IndexedDB nella versione web. Lectio non pubblica la tua biblioteca su GitHub.

La fotocamera legge il codice a barre sul dispositivo. Per cercare dati bibliografici e copertine, Lectio può inviare l’ISBN o l’identificativo del volume a Google Libri e Open Library. I servizi esterni ricevono i normali dati di connessione. Il collegamento per le mance apre PayPal.

## Segnalazioni e suggerimenti

[Apri una segnalazione su GitHub](https://github.com/ChristianBracco/lectio/issues). Indica il dispositivo, la versione del sistema operativo, la versione di Lectio e i passaggi per riprodurre il problema. Se usi la versione web, specifica anche il browser.

Le segnalazioni sono pubbliche. Evita di allegare backup personali o schermate con informazioni private.

## Per chi sviluppa

La versione web usa HTML, CSS e JavaScript. Dalla cartella che contiene `index.html`, con Python 3 installato, esegui il comando seguente.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Apri [localhost:8000](http://localhost:8000/). Per l’installazione su telefono usa HTTPS. Quando aggiorni i file dell’app, cambia la chiave della cache in `sw.js` e verifica l’elenco delle risorse offline.

La scansione dei codici a barre nella versione web utilizza [ZXing-WASM](https://github.com/Sec-ant/zxing-wasm). Consulta la [licenza del componente](./LICENSE-ZXing.txt).

## Offrimi un caffè

Se Lectio ti fa compagnia tra una pagina e l’altra e vuoi sostenerne lo sviluppo, puoi offrirmi un caffè. Scegli tu l’importo. Tutte le funzioni restano gratuite.

**[☕ Sostieni Lectio con PayPal](https://paypal.me/CBSoftwareSolutions)**

Buona lettura!

Christian Bracco

## Protezione del diario (0.2.5)

La sezione Protezione del diario è solo in Dati. In Oggi trovi un pulsante rapido che apre Dati: diventa rosso se non hai mai confermato un backup o se quello confermato risale ad almeno sette giorni fa. Dopo la conferma di un nuovo backup il pulsante ritorna normale. In Dati trovi il backup rapido e la data dell’ultimo backup confermato. In Dati puoi richiedere la persistenza del browser: non impedisce la cancellazione volontaria dei dati del sito. Nei browser compatibili puoi scegliere direttamente il file di destinazione; negli altri usa la condivisione o il download e conferma solo dopo aver verificato il file. Il backup esterno richiede un intervento dell’utente. Le copertine personali non sono incluse.

## Licenza e copyright

© 2026 Christian Bracco – CB Software Solutions. Lectio è gratuita per l’utilizzo, ma le componenti originali sono distribuite secondo una [licenza proprietaria d’uso gratuito](LICENSE.txt), non come software open source. Per la condivisione usa il [collegamento ufficiale](https://christianbracco.github.io/lectio/). Le licenze dei componenti di terze parti rimangono invariate, incluso [ZXing-WASM](LICENSE-ZXing.txt).
