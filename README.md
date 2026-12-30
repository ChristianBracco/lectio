<p align="center">
  <img src="./icon.png" alt="Lectio" width="104">
</p>

<h1 align="center">Lectio</h1>

<p align="center">
  Un diario personale per ricordare cosa leggi, quanto tempo dedichi alla lettura e cosa ti lascia ogni libro.
</p>

<p align="center">
  <strong><a href="https://christianbracco.github.io/lectio/">Apri Lectio</a></strong> ·
  <a href="#installazione-su-iphone">Installa su iPhone</a> ·
  <a href="#backup-e-ripristino">Salva il diario</a>
</p>

> A chi legge in viaggio, a chi ruba una pagina prima di dormire e a chi porta sempre un libro con sé.

Lectio è gratuita, senza pubblicità e senza registrazione. Puoi usarla nel browser o aggiungerla alla schermata Home dell’iPhone. Ogni lettore ha una biblioteca personale sul proprio dispositivo.

## Installazione su iPhone

1. Apri [Lectio](https://christianbracco.github.io/lectio/) in **Safari**.
2. Tocca **Condividi** e scegli **Aggiungi alla schermata Home**.
3. Se compare **Apri come app web**, attiva l’opzione e tocca **Aggiungi**.
4. Avvia Lectio dalla nuova icona mentre sei ancora online. In **Dati**, attendi che compaia **Diario disponibile offline**.

Apri Lectio dall’icona anche per aggiungere il primo libro o importare un backup. Safari e l’app nella schermata Home possono conservare copie separate del diario.

## La prima lettura

1. In **Libri**, tocca **+ Libro**. Scansiona il codice a barre sul retro del volume oppure digita l’ISBN e scegli **Cerca per ISBN**. Puoi anche inserire i dati a mano.
2. Controlla il numero di pagine della tua edizione. Se hai già iniziato il libro, indica la pagina raggiunta e salva.
3. Tocca **Leggi** per avviare il cronometro. Quando scegli **Concludi**, inserisci le pagine lette nella sessione. Se sei passato da pagina 40 a pagina 58, scrivi **18**.
4. A fine libro, scegli **Termina** per registrare la data, assegnare fino a cinque stelle e scrivere una recensione.

## Esplora il diario

| Sezione | Cosa puoi fare |
| --- | --- |
| Oggi | Controllare i minuti di lettura, le pagine del giorno e la data prevista di fine libro. |
| Libri | Cercare per titolo o autore e scegliere una copertina dalle tue foto. |
| Finiti | Ordinare i libri per data, stelle, tempo, pagine, titolo o autore. |
| Sessioni | Aggiungere una lettura senza cronometro o correggere una registrazione. |
| Sfida | Fissare obiettivi annuali distinti per nuove letture e riletture. |
| Anno | Vedere sul calendario i giorni in cui hai letto e i totali dell’anno. |
| Dati | Personalizzare la routine, rileggere la dedica e gestire i backup. |

## Backup e ripristino

**Il diario è locale.** Lectio non sincronizza automaticamente dispositivi, browser o indirizzi web diversi. Prima di cambiare telefono, rimuovere l’app o cancellare i dati del browser, salva una copia del diario.

- **Salva** con **Dati → Esporta JSON**. Su iPhone scegli **Salva su File** e conserva una copia, per esempio su iCloud Drive.
- **Ripristina** con **Dati → Importa JSON**. Controlla il numero di libri e sessioni prima di confermare. L’importazione **sostituisce** il diario presente sul dispositivo. Esportalo prima se vuoi conservarlo.
- **Analizza** le letture con **Libri CSV** e **Sessioni CSV**. Per ripristinare il diario completo usa il JSON.

Il backup JSON comprende libri, sessioni, recensioni, valutazioni, routine e obiettivi. Le foto personali usate come copertine restano sul dispositivo e vanno conservate separatamente.

## Offline e privacy

Dopo il primo caricamento completo puoi usare il diario senza connessione finché il dispositivo conserva i file dell’app. Il sistema può liberare spazio eliminando dati locali. Esporta periodicamente un backup.

- Il diario viene salvato in **IndexedDB** sul dispositivo. Lectio non carica la tua biblioteca su GitHub.
- La fotocamera serve a leggere il codice a barre. Le immagini vengono elaborate sul dispositivo.
- La ricerca dei dati bibliografici e delle copertine richiede Internet. Lectio può inviare l’ISBN o l’identificativo del volume a Google Libri e Open Library.
- Il link per le mance apre PayPal. Tutte le funzioni restano gratuite.

## Per chi sviluppa

Lectio è una Progressive Web App in HTML, CSS e JavaScript. La versione web si avvia senza compilazione. Dalla cartella che contiene `index.html`, con Python 3 installato, esegui

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Apri [localhost:8000](http://localhost:8000/). Per l’installazione su telefono usa un sito HTTPS. Quando aggiorni i file dell’app, cambia la chiave della cache in `sw.js` e verifica l’elenco delle risorse offline.

La scansione dei codici a barre utilizza [ZXing-WASM](https://github.com/Sec-ant/zxing-wasm). Consulta la [licenza del componente](./LICENSE-ZXing.txt).

## Offrimi un caffè

Se Lectio ti fa compagnia tra una pagina e l’altra e vuoi contribuire al suo sviluppo, puoi scegliere liberamente l’importo.

**[☕ Sostieni Lectio con PayPal](https://paypal.me/CBSoftwareSolutions)**

Buona lettura!

Christian Bracco
